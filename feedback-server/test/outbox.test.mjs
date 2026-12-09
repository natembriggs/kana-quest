// The outbox and delivery-health queries, run for real: against SQLite built
// from this Worker's own migrations, through a minimal stand-in for D1's
// prepare/bind/all/first API. D1 is SQLite, so this checks the actual SQL —
// which rows the sweep picks up and what /health reports — rather than a
// mock that would agree with whatever the query says.
//
// Needs Node 22.5+ (node:sqlite). Run with `npm test` in this directory.

import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { DatabaseSync } from 'node:sqlite';

import { deliveryHealth, outboxBatch } from '../src/db.js';

const MIN = 60 * 1000;
const DAY = 24 * 60 * MIN;
const NOW = Date.UTC(2026, 11, 9, 12, 0, 0);

function d1() {
  const sqlite = new DatabaseSync(':memory:');
  for (const file of fs.readdirSync(new URL('../migrations/', import.meta.url)).sort()) {
    sqlite.exec(fs.readFileSync(new URL(`../migrations/${file}`, import.meta.url), 'utf8'));
  }
  const db = {
    prepare(sql) {
      let args = [];
      const stmt = {
        bind(...values) { args = values; return stmt; },
        async all() { return { results: sqlite.prepare(sql).all(...args) }; },
        async first() { return sqlite.prepare(sql).get(...args) ?? null; },
        async run() { return { meta: { changes: sqlite.prepare(sql).run(...args).changes } }; },
      };
      return stmt;
    },
    insert(row) {
      const full = {
        receipt_hash: 'h', category: 'other', status: 'accepted', status_updated_at: row.created_at,
        updated_at: row.created_at, pending_payload: '{"title":"t"}', ...row,
      };
      const keys = Object.keys(full);
      sqlite.prepare(`INSERT INTO feedback_requests (${keys.join(',')}) VALUES (${keys.map(() => '?').join(',')})`)
        .run(...keys.map((k) => full[k]));
    },
  };
  return db;
}

test('a report that failed for longer than 30 days is still retried, at most hourly', async () => {
  const db = d1();
  // Sent 40 days ago, failing on a dead credential ever since; last attempt
  // two hours ago — due for its hourly retry.
  db.insert({
    id: 'old-due', created_at: NOW - 40 * DAY, updated_at: NOW - 2 * 60 * MIN,
    status: 'delivery_failed', failure_reason: 'GitHub 401 on /repos/x/y/issues',
  });
  // Same, but retried ten minutes ago — not again until the hour is up.
  db.insert({
    id: 'old-recent', created_at: NOW - 40 * DAY, updated_at: NOW - 10 * MIN,
    status: 'delivery_failed', failure_reason: 'GitHub 401 on /repos/x/y/issues',
  });
  // A fresh failure is retried every sweep, however recently it was tried.
  db.insert({
    id: 'fresh-failed', created_at: NOW - DAY, updated_at: NOW - 5 * MIN,
    status: 'delivery_failed', failure_reason: 'GitHub 401 on /repos/x/y/issues',
  });
  assert.deepEqual((await outboxBatch(db, NOW)).sort(), ['fresh-failed', 'old-due']);
});

test('the sweep skips filed reports, in-flight attempts and rows whose text is gone', async () => {
  const db = d1();
  db.insert({ id: 'filed', created_at: NOW - DAY, github_issue_number: 7, status: 'submitted', pending_payload: null });
  db.insert({ id: 'in-flight', created_at: NOW - MIN, create_started_at: NOW - 30 * 1000 });
  db.insert({ id: 'stale-claim', created_at: NOW - 10 * MIN, create_started_at: NOW - 5 * MIN });
  db.insert({ id: 'purged', created_at: NOW - 60 * DAY, status: 'delivery_failed', pending_payload: null });
  assert.deepEqual(await outboxBatch(db, NOW), ['stale-claim']);
});

test('the sweep takes the newest reports first, so an old backlog cannot starve a new one', async () => {
  const db = d1();
  for (let i = 0; i < 25; i += 1) {
    db.insert({ id: `old-${i}`, created_at: NOW - (40 + i) * DAY, updated_at: NOW - 2 * 60 * MIN, status: 'delivery_failed' });
  }
  db.insert({ id: 'new', created_at: NOW - MIN });
  const batch = await outboxBatch(db, NOW);
  assert.equal(batch.length, 20);
  assert.equal(batch[0], 'new');
});

test('/health delivery is ok when nothing has waited long', async () => {
  const db = d1();
  db.insert({ id: 'just-sent', created_at: NOW - 2 * MIN });
  db.insert({ id: 'filed', created_at: NOW - DAY, github_issue_number: 3, status: 'submitted', pending_payload: null });
  assert.deepEqual(await deliveryHealth(db, NOW), { ok: true, stuck: 0, oldestMinutes: 0, lastFailure: null });
});

test('/health delivery fails once a report is stuck, and says why', async () => {
  const db = d1();
  db.insert({
    id: 'stuck', created_at: NOW - 25 * 60 * MIN, updated_at: NOW - 3 * MIN,
    status: 'delivery_failed', failure_reason: 'GitHub 401 on /repos/x/y/issues',
  });
  db.insert({ id: 'just-sent', created_at: NOW - 2 * MIN });
  assert.deepEqual(await deliveryHealth(db, NOW), {
    ok: false, stuck: 1, oldestMinutes: 25 * 60, lastFailure: 'GitHub 401 on /repos/x/y/issues',
  });
});
