# Stories — implementation plan

Status: **shipped and live** as the fourth thing to do in the app, reached via
a **Stories** card on the home screen. Phases 0–8 (see §12) are done: the
reader, the library, tap-for-pronunciation/furigana/definition/
sentence-translation, exposure-based furigana hiding shared with vocabulary,
`profile.stories` with sync/merge, the end card, and 42 stories — seven at every
level L1–L6 (grown from the 24-story/four-per-level count this document
originally shipped with, via `29cef88`, "Add a fifth story at every reading
level", then a sixth round, and six original stories added on 16 September 2026).

**Phase 9's machinery is now built, its content is not.** Chapters work end to
end — `src/library.js`, series validation in the build, a series as one
expandable library card, `title · 2/3` in the reader, a next-chapter hand-off,
and an idle prefetch of the chapter after this one — but no shipped story yet
has more than one part. Two of the 42, `fushigi-no-kuni-no-alice` and
`oz-no-mahoutsukai`, carry a non-null `series` object tagging which canonical
work they adapt while being a single complete part of it (`of: 1`), and the
library lists those as standalone. Writing an actual serialization is what
remains. See §12.1 for how sourcing landed, which differs from this document's
original plan.

§8.7 (the shelf's read-state filter and ordering) and §8.8 (covers and inline
illustrations) are **built**. All 48 stories have painted WebP covers, including
the six newest original stories completed on 18 September 2026.
Pinocchio's cover was completed on 18 September 2026 by editing a user-supplied
illustration to remove the puppet's hat and match the library's painted style.
`ari-to-hato` and `neko-no-ie` each carry two hand-drawn inline pictures.
`kasa-jizou` now carries three painted WebP illustrations: the 17 September
pilot replaces its SVGs with cover-quality artwork, loaded lazily and cached
by image content version. On 18 September the user approved a simpler
storybook treatment: broad colours, restrained texture and background detail,
while retaining the cover's palette and characters. Those three replacements
total 262.2 KiB, 41.2% smaller than the original paintings.
The cat-story pilot retains theme-aware SVG
(see `assets/stories/ART-DIRECTION.md`). Cover originals,
credits and export instructions are recorded under `assets/stories/`. §8.9 — a
"currently reading" badge, a "new"/"edited" badge, and a new-content dot on the
level strip and the home Stories card, all layered on top of the existing
three filter chips rather than adding more of them — is **written up, not
built**.

Named in `vocab-plan.md` §10 as the feature vocabulary was partly built for;
this is that feature written out.

A fifth thing to do in the app, and the first one that is not practice.
A learner opens a short story pitched at their level and **reads it**. They
scroll. Nothing is asked of them, nothing is scored, and the app forms no
opinion about how it went. A word they don't know is one tap for its
pronunciation, a second tap for what it means, and one more for the whole
sentence in English. From that card they can reach the word's, the kanji's or
the kana's own detail screen and add it to a study list **if they choose to** —
the app never does it for them.

That last point is the design. Reading is an end in itself: the way a
learner meets a reading for the fifth time and stops needing the furigana, the
way vocabulary stops being a list and starts being something people say. Every
temptation to instrument it — a comprehension question at the end, an
auto-enrolment of every word tapped, a reading streak — is a temptation to
turn it back into the quiz the rest of the app already is, and is refused
throughout.

The one thing the app **does** quietly keep is the exposure counter
`vocab-plan.md` §5.3 already built, because that is what makes furigana fade
out of a learner's stories on its own without anybody asking for it.

---

## 1. What this is, and what it is not

### 1.1 The shape of one reading session

1. Home screen → **Stories**.
2. The library opens on the learner's own reading level, with the episode
   they are part-way through at the top.
3. They tap it. The reader is the story and almost nothing else: title, text,
   a thin progress line.
4. They scroll and read. Unknown word → tap → pronunciation. Tap again →
   definition, plus *Translate this sentence*, plus a way through to the
   word's or the kanji's full detail screen.
5. They stop wherever they stop. Reopening the library returns them there.
6. At the end: no quiz. A short end card listing what they tapped, each with
   an **Add** button they may or may not press, and the next episode.

### 1.2 What it is not

- **Not a test.** No comprehension questions, no "did you understand this",
  no self-grading, no score. The one time the app asks the learner anything
  is the end card's optional *Add to study list*.
- **Not a course.** Stories have no chunks, no Leitner boxes, no due dates,
  no "add 5 more". They are not a `kind` in the `MODES` table and they do not
  appear in the mode picker. Nothing in `srs.js` schedules them.
- **Not automatic enrolment.** Tapping a word for its meaning does not add it
  to anything. §7.5 is the whole list of things a tap deliberately does *not*
  do, and it is worth reading as a design statement rather than a limitation.
- **Not a dictionary reader.** The app cannot parse arbitrary Japanese pasted
  in — see §3.3. Every story is prepared at build time. This is a real
  constraint and it shapes §4 entirely.

### 1.3 The one architectural rule

> **A story is authored once, in ordinary Japanese, and rendered differently
> for every learner.**

There is no hiragana edition and kanji edition of the same episode. There is
one tokenised text, and a render pipeline (§5) that decides — from the
learner's own progress, on the fly, every time the reader opens — whether a
given word appears as `でんしゃ`, `でんしゃ` with spaces around it, `電車`
with furigana, or `電車` bare.

Everything in §5 and §6 follows from this, and so does the fact that the
level ladder in §2 is about **vocabulary and grammar only**. Script is not a
property of a story. It is a property of a reader.

The alternative — authoring an easy and a hard version of every text — was
rejected on three counts. It multiplies the authoring cost by the number of
script stages, exactly when §4 says authoring is the expensive part; it makes
"show me this in kanji now that I've started kanji" a different *file* rather
than a re-render; and it guarantees the two versions drift, because nothing
mechanical keeps a hiragana edition in step with an edit to the kanji one.

---

## 2. Levels

### 2.1 A level is vocabulary plus grammar, and nothing else

Two things make a text hard for a beginner and they move together:

- **Which words are in it.** Already a solved problem: every vocab entry
  carries `lv` (`f`/`h`/`a`) and a unit id (`vocab-plan.md` §2.1), and
  `src/data/vocab-lookup.js` maps a surface straight to its unit.
- **Which grammar is in it.** Not solved, and the user's instruction is
  explicit: *"Stories limited to simple vocab should have simpler grammar as
  well."* A text made only of Core words but written in the causative-passive
  with three subordinate clauses is not a beginner text, and a level that
  only counts vocabulary would happily pass it.

So a level is a **pair** — a vocabulary ceiling and a grammar tier — presented
to the learner as one number, and enforced at build time as two separate
checks (§4.6).

### 2.2 The ladder

| Level | Shown as | Vocabulary allowed | Grammar tier | Sentence length | Episode length |
| --- | --- | --- | --- | --- | --- |
| **L1** | First steps | Core (`C1`–`C6`) only | ≤ G1 | ≤ 8 tokens | 8–15 sentences |
| **L2** | Getting going | + themes 1.x–2.x, `lv:'f'` | ≤ G2 | ≤ 12 | 15–25 |
| **L3** | Everyday | + all `lv:'f'` | ≤ G3 | ≤ 16 | 25–40 |
| **L4** | Wider world | + all `lv:'h'` | ≤ G4 | ≤ 22 | 40–60 |
| **L5** | Confident | + all `lv:'a'` | ≤ G5 | unrestricted | 60–120 |
| **L6** | Unabridged | unrestricted | ≤ G6 | — | a real chapter |

Cumulative, like the vocab tiers themselves: L3 means "L2 and more", never
"instead of L2".

Every column is a **ceiling, not a target**. An L4 story written in G2 grammar
is an easy read at a wide vocabulary, which is a perfectly good thing for a
story to be; only grammar *above* the tier breaks the promise the level makes.
Same for length: over the maximum is an error, under the minimum is a warning,
because a tight complete tale two sentences short of its band beats the two
sentences of padding a hard error would ask for.

**Script is not part of the ladder.** Katakana is allowed at every level,
on the same terms as any other word: use it where Japanese uses it. It used
to have a column here — none at L1, four distinct words at L2, and before
that a *minimum* of twelve katakana characters in every L3+ story — and each
version made the corpus worse. The minimum kept every Japanese folk tale out
of L3; the cap had the L1 Lion and the Mouse call its lion しし rather than
ライオン, trading a word every English speaker already knows for one no
Japanese child says. Katakana is readable at every level because §5.6 renders
it with hiragana ruby, and that ruby never hides by exposure until the learner
starts katakana. The build reports per-level katakana coverage rather than
enforcing anything (§4.6).

The `K*` kanji-words group (`vocab-plan.md` §13) is deliberately **not** part
of any level's allowance. It is a bonus group assembled from example words on
kanji pages rather than a curriculum, and letting it in would quietly widen
L1's ~110-word ceiling to several hundred.

### 2.3 The grammar tiers, concretely

A tier is a **whitelist of inflections and auxiliaries**, because that is what
a build-time check can actually verify (§4.6). Each is cumulative.

| Tier | Adds |
| --- | --- |
| **G1** | です/ます/ました/ません, は を に で と も, い- and な-adjectives in predicate position, あります/います, numbers and counters, a direct quotation (「ありがとう」と言いました). One clause per sentence. |
| **G2** | て-form linking two clauses, 〜ている, 〜たい, 〜ましょう, から (reason), が (but), short quotations with と |
| **G3** | plain forms (dictionary, た, ない), short relative clauses, 〜ので/〜けど, 〜と思う, potential 〜える/〜られる, 〜たり |
| **G4** | conditionals (〜たら/〜ば/〜と/〜なら), 〜ながら, 〜そう/〜よう/〜らしい, 〜てしまう/〜ておく/〜てみる, comparatives |
| **G5** | passive, causative, 〜なければならない, 〜べき, polite honorific/humble forms, nested relative clauses |
| **G6** | unrestricted, including literary and pre-war forms (〜であった, 〜ぬ, 〜ざる) — this is the tier Aozora texts land in unedited (§4.2) |

The tiers are a **guide to authoring and a gate on import**, not a claim to
linguistic completeness. Their job is to stop an L2 episode from containing a
causative, and they do that.

### 2.4 Choosing a level, and moving between them

The learner picks a level once, and it sticks:

```js
profile.settings.readingLevel = 'L2';   // stamped via stampSetting()
```

Storing it in `settings` rather than in a new top-level field is deliberate —
it inherits the per-field, latest-wins settings merge (`sync-plan.md` §0.2)
with no new merge code at all, which is exactly the right rule for a
preference.

**The first time**, there is no setting, and asking a nine-year-old "what is
your Japanese reading level?" is a bad question. So the library **suggests**
one from what the app already knows (§5.1's script stage plus the vocab units
they have started), pre-selects it, and says so in one line: *"Starting you at
Getting going — you can change this any time."* The suggestion is a starting
point, never a ceiling.

**Every level is always reachable.** The library's header is a level strip:

```
   ‹  L1   [ L2 ]   L3  ›            First steps · Getting going · Everyday
```

The learner's own level is the selected chip and the one the library opens on;
the neighbours are one tap away and every level is reachable by scrolling the
strip. Levels are **never locked** — a learner who wants to look at L5 may,
and a learner who finds L2 hard drops to L1 without the app having an opinion
about it. Changing the strip changes what the library lists; it does **not**
change `readingLevel` unless the learner confirms with a small *Make this my
level* affordance that appears when they have browsed away from their own.
Browsing and committing being different actions is the whole point of the
"defaults to their level, easier and harder easy to see" requirement.

### 2.5 Sizing, and what an "episode" is

Three nouns, one data shape:

- a **story** — self-contained, one sitting (a folk tale, a scene);
- a **chapter** — one part of something longer that was written whole;
- an **episode** — one part of something serialized, written to be read a
  part at a time.

All three are the same record (§3.1) with a different `series`/`part`. The
learner-facing word throughout the UI is **episode** for anything in a series
and **story** for anything standalone; nothing else distinguishes them.

The lengths in §2.2 are chosen so that one L1–L3 episode is **three to eight
minutes** of reading for someone at that level, tapping a few words. Short
enough to finish on a bus, which is where the resume feature (§9) stops being
theoretical and starts being the reason anybody finishes anything.

---

## 3. The data

### 3.1 One story

A `series` is `{ id, part, of, name }`, or `null`. The build validates a
series across all its parts (`validateSeries` in `tools/build_story_data.mjs`):
parts are unique, agree about the name and length, and **all sit at the same
level** — a series is read straight through, so a part that jumps a level
mid-way is a cliff the learner meets with no warning. A *gap* in the numbering
is allowed, since a part withdrawn or not yet written should not fail the
build, and `nextInSeries` walks the manifest rather than incrementing, so it
steps over one cleanly.

```js
{
  id:     'momotaro-1',
  title:  { ja: 'ももたろう', en: 'Momotarō' },
  series: { id: 'momotaro', part: 1, of: 4, name: 'Momotarō' },  // or null
  level:  'L2',
  gram:   'G2',                      // the tier it was checked against (§4.6)
  blurb:  'An old couple find a boy inside a peach.',
  source: {
    kind:  'public-domain',          // public-domain | original | adapted
    text:  'Aozora Bunko #12345',    // where it came from, or 'Kana Quest'
    by:    'Kusuyama Masao',         // writer of this exact text, never silently omitted
    credit:'Retold by',              // Written by | Retold by | Adapted by | Translated by
    notes: 'Adapted and abridged.',  // what we changed, honestly (§4.2)
    licence: 'Public domain (Japan, author d. 1954). Translation © Kana Quest.',
  },
  hash:   'f3c1a0',                  // content hash — see §3.5
  nw:     ['もも', 'おじいさん'],       // words above `level`, deliberately admitted (§4.6)
  body: [                            // paragraphs
    [                                // sentences
      {
        en: 'Long ago, in a certain place, there lived an old man and an old woman.',
        t: [ /* tokens — §3.2 */ ],
      },
    ],
  ],
}
```

`body` being paragraphs-of-sentences-of-tokens rather than one flat token
list matters twice over: the sentence is the unit the translation attaches to
(§7.3) and the unit a resume position points at (§3.5), and the paragraph is
the unit the reader lays out.

### 3.2 One token

```js
{
  s: '行きました',             // surface, as written in ordinary Japanese
  k: 'いきました',             // kana form, in NATIVE orthography (§5.3)
  d: '行く',                  // dictionary/vocab id to look up, or null
  ruby: [[0,'い']],           // per-kanji alignment, vocab-plan.md §3.2's shape
  pos: 'v',                  // n | v | adj | adv | part | aux | pn | punct | num
  g: 'went',                 // what it means HERE, in THIS form — always present
  df: '行く',                 // dictionary form, when this is an inflected form
  cf: 'polite past',         // what that form is, when df is present
}
```

Eight fields, and every one of them earns its place — see
`story-writing-guide.md` for the authoring rules that produce them:

- **`s`** is what a kanji-stage reader sees. **`k`** is what a kana-stage
  reader sees, and — critically — it is the *native* kana spelling, so
  コーヒー stays katakana and 電車 becomes ひらがな. Katakana is never
  transliterated into the text itself; the hiragana a learner needs goes
  *above* it as derived ruby instead, computed at render time and not stored
  (§5.6).
- **`d`** is the vocab id (`vocab-plan.md` §3.3: the dictionary surface form,
  `開く|ひらく` where a homograph forced it). `null` for particles,
  punctuation, and any word the vocab curriculum simply doesn't contain — a
  perfectly ordinary case, since the curriculum is ~1,900 words and a story
  is not written from a word list. §7.2 says what the definition card shows
  when `d` is null.
- **`ruby`** is the identical per-kanji alignment vocabulary already ships,
  produced by the identical `align_word()`. This is the single largest
  dividend of `vocab-plan.md` §3.2 having been built for stories from the
  start: story furigana needs no new alignment code and — because the third
  element is the credited base reading — reading a word can feed the same
  exposure keys a quiz answer does (§6.2).
- **`pos`** drives three things and nothing else: whether the token is
  tappable at all (`punct` is not), whether it gets a space in the
  hiragana-only rendering (§5.2), and whether the definition card says "a
  name" rather than looking up a gloss (`pn`).
- **`g`** is the token's meaning *in this context, in this form* — "went",
  not "to go". Required on every non-punctuation token, which is what lets a
  story use words the curriculum has never heard of and still explain every
  one of them. It is the card's headline, and the reason `d: null` is an
  ordinary case rather than a dead end.
- **`df` / `cf`** turn an inflected form into a lesson rather than a
  mystery: the card reads *"went — polite past of 行く — to go"*. They come
  as a pair; one without the other fails the build.

Inflected forms carry the surface as written, the dictionary form to look up,
and what the form *is*. The reader shows what was written; the card explains
the meaning in that form and then where it comes from — *"went / polite past
of 行く — to go"* — which is a genuinely useful thing for a learner to be told
and falls straight out of the format.

**Tokens are units a learner would look up, not morphemes.** 住んでいました is
one token, not 住んで + い + まし + た: four cards where one belongs, three of
them saying nothing usable. The full tokenisation rules — verb chains,
suffixes, idioms, proper nouns, and never splitting a word — are in
`story-writing-guide.md` §2.

### 3.3 Why the text is pre-tokenised

`vocab-plan.md` §10 already stated the constraint and it is worth restating
as the reason this whole feature has a build pipeline:

**A browser has no morphological analyser.** Nothing on the phone can tell
that 食べました is 食べる, that 電車で is two tokens, or where one word ends
and the next begins — and Japanese has no spaces to help. Shipping a
tokeniser and a dictionary to a phone is out of the question (MeCab plus
UniDic is tens of megabytes; the entire app today is a few).

Therefore: **every story is tokenised at build time**, by
`tools/build_story_data.py`, and the phone only ever renders a token array it
was handed. Three consequences, all of which are fine and one of which is
load-bearing:

1. The app cannot read arbitrary text. It reads *our* stories. That is the
   feature as specified.
2. Tokenisation errors are fixable in one place and ship as data.
3. The hiragana-with-spaces rendering the user asked for — the thing that
   makes a first story readable at all — is **free**, because tokenisation is
   exactly the operation that knows where the spaces go. It would be
   impossible without this.

### 3.4 Files and lazy loading

Exactly the pattern `kanji-expansion-plan.md` §4 established and
`vocab-plan.md` §3.4 reused, for the third time and for the same reasons:

| File | What's in it | Loaded |
| --- | --- | --- |
| `src/data/story-manifest.js` | `STORIES`: id → `{title, series, level, blurb, hash, length}` for every story | eagerly, small (~200 bytes each) |
| `src/data/story-<id>.js` | `STORY` — the full record above, body included | lazily, when the reader opens it |

The manifest carries everything the **library** needs and nothing the reader
needs, so browsing every level costs no fetches at all. An episode is roughly
40 bytes per token: an L2 episode of ~250 tokens is ~10 KB, an L6 chapter of
3,000 tokens is ~120 KB. Both are unremarkable next to the ~200 KB kanji
grade files already being fetched on demand.

`ensureStoryLoaded(id)` mirrors `ensureVocabUnitLoaded` down to the
in-flight-promise dedupe, and goes through the same `withLoading()` wrapper,
so a slow fetch shows the same spinner as everything else.

**Service worker:** `story-manifest.js` joins `SHELL` in `sw.js`; individual
stories do not, for exactly the reason the kanji grade files don't — they are
fetched lazily and land in the cache opportunistically the first time they're
read. Offline reading of an episode you have *not* opened before is an open
question (§11.6), not a phase-1 requirement.

### 3.5 A saved position needs a content hash

A resume position is `{ p: 3, s: 1 }` — paragraph 3, sentence 1. It is
deliberately not a scroll offset: font size, script stage and furigana
visibility all change the pixel height of the same text, so a saved offset
points somewhere different the moment any of them changes, and they change
often.

But a sentence index has its own failure: **fix a typo in paragraph 1 and
split a sentence, and every saved position after it is now off by one.** For a
learner mid-way through an L6 chapter that is a genuinely annoying bug and an
invisible one.

So every story carries `hash` — a short hash of its `body`, computed by the
build script. A saved position stores the hash it was taken against. On
resume:

- hashes match → restore exactly;
- hashes differ → **clamp to the start of the saved paragraph** and show a
  one-line note (*this story has been updated — we've put you near where you
  left off*).

Paragraph-level clamping rather than restarting, because a paragraph index
survives most edits and being a paragraph out is a two-second inconvenience,
where being sent back to the start of a chapter is enough to stop someone
reading.

Two refinements (2026-09-24). The hash leaves out each token's `d`: which
curriculum entry a word links to changes every time the vocabulary list
grows, and it moves no sentence. And an edit that keeps every paragraph's
sentence count, like a word swap or a reading fix, can keep old positions:
`tools/story_src/hash-aliases.json` lists the earlier hashes, the build emits
them as `was`, and the reader resumes a position saved against any of them.
The first use was the story-vocabulary review, which changed 100 sentences
and relinked most of the corpus.

### 3.6 Translations

Every sentence has an English translation, and it is **sentence-for-sentence,
not word-for-word** — the user's requirement, and the right one: word-glossed
Japanese teaches people to read Japanese as badly-ordered English, which is
the single most common way self-taught readers get stuck.

Three authoring rules, which are also build-time checks:

1. **Every sentence has exactly one `en`.** No sentence may be left
   untranslated, and no translation may span two sentences — otherwise
   "translate this sentence" has nothing coherent to show. Where the natural
   English merges two Japanese sentences, the *authoring* splits the English
   too, even at some cost in elegance, because the alignment is what the
   feature is.
2. **Natural English, not glossed Japanese.** 「頭が痛い」is *"I have a
   headache"*, not *"as for head, it hurts"*. The word-level explanation is
   what the definition card is for; the sentence translation's job is to tell
   the learner what the sentence *means*.
3. **The translation is ours.** For a public-domain Japanese text, an existing
   published English translation is a separate copyrighted work and is not
   free to use just because the Japanese is (§4.2). Every translation in this
   app is written for it.

---

## 4. Where the stories come from

This is the long pole, exactly as `vocab-plan.md`'s phase 0 was, and mostly
not programming.

### 4.1 The honest summary

There is a **large** supply of free Japanese text and an almost **complete
absence** of free Japanese text at beginner level with a redistributable
licence. The two halves of the plan are therefore different in kind:

- **The top of the ladder (L5–L6) can be imported.** Public-domain literature
  exists in quantity, is genuinely good, and is already annotated with
  readings.
- **The bottom of the ladder (L1–L4) has to be written.** There is no corpus
  of licence-clean texts pitched at a 110-word vocabulary and G1 grammar,
  because that text only exists as a teaching product, and teaching products
  are not public domain.

Both halves are worth doing, and the second half is where the user's stated
long-term intention already points: *"Will eventually create a lot more of
our own stories, tailored to different levels and serialized."* Phase 1 does
what free sources can do; phase 2 does what only authoring can.

### 4.2 Aozora Bunko

[Aozora Bunko](https://www.aozora.gr.jp/) is the usable source, and it is
usable for a reason that is easy to miss:

**Its texts already carry ruby.** The Aozora file format marks readings
inline — `｜電車《でんしゃ》` — because the works were transcribed from
printed books that had furigana. That is a per-word reading, hand-checked by
a human transcriber, for a substantial fraction of the kanji in the corpus.
It does not replace tokenisation (it says nothing about word boundaries for
kana-written words, and nothing about dictionary forms) but it is an excellent
**check** on the tokeniser's output: where Aozora's ruby and UniDic's reading
disagree, a human looks. That check is worth building (§4.6).

What is actually there, for our purposes:

- **Children's stories and folk tales.** Kusuyama Masao's and Ogawa Mimei's
  fairy tales, Japanese retellings of Grimm and Andersen, 昔話 collections.
  Short, narrative, and the closest thing the corpus has to graded material.
- **Miyazawa Kenji.** Public domain, widely loved, written for children,
  and short. 「注文の多い料理店」 is a natural early import.
- **Akutagawa, Sōseki, Dazai.** L6 material, and the reason L6 exists.

**Licence.** Works whose author died more than 70 years ago are public domain
in Japan; Aozora states each work's status on its page and the site's own
terms permit reuse. Two things must be got right rather than assumed, and
both belong in `source.licence` per story:

1. **Status is per work, not per site.** Some Aozora works are hosted with the
   rights-holder's permission under specific conditions, including
   no-derivatives terms. Those are unusable here, because everything we do is
   a derivative: we abridge, we re-tokenise, we translate. **Only works marked
   public domain are imported**, and the build script refuses anything else
   rather than leaving it to a human to remember.
2. **The transcription is somebody's work too.** Aozora asks for
   acknowledgement of the transcribers. Every imported story credits the
   source file, the work and the author in `source`, and the reader screen
   shows it (§8.3) rather than burying it in a build script comment.

**Language.** Pre-war Japanese is not modern Japanese: 〜であった, historical
kana usage (旧仮名遣い) in older transcriptions, vocabulary that has shifted.
For L6 this is a feature. For anything below it, an Aozora text must be
**adapted** — modernised, abridged, simplified — at which point it is our
writing built on a public-domain skeleton, and `source.kind` says `adapted`
and `source.notes` says what we did. Being straightforward about that in the
data is cheaper than being vague about it and having to reconstruct it later.

### 4.3 What is not usable, and why it is worth writing down

Each of these looks like an answer and is not. Recording why saves the next
person the same afternoon:

| Source | Why not |
| --- | --- |
| **NPO 多読 (Tadoku) free graded readers** | Exactly the right level and exactly the wrong licence: the free readers are generally CC **BY-NC-ND**. *ND* forbids derivatives, and re-tokenising, re-rendering and translating are derivatives. Unusable no matter how well they fit. |
| **福娘童話集 and similar folk-tale sites** | Free to *read*, not freely licensed. Ordinary copyright. |
| **Textbook and JLPT practice readers** | Copyrighted teaching products. Also the exact market a free app should not be quietly copying. |
| **NHK News Web Easy** | Simplified Japanese with furigana, superb material, ordinary copyright, and explicit terms against redistribution. Linkable, not importable. |
| **Machine-translated or LLM-generated text, shipped unchecked** | Not a licence problem, a quality one. See §4.5. |
| **Japanese Wikipedia / Wikisource** | CC BY-SA, so usable, but not stories — and BY-SA is *viral*: importing it would make the containing work share-alike. Wikisource does hold some public-domain literature that overlaps Aozora; prefer the Aozora copy, which has the ruby. |

### 4.4 The gap at the bottom

Nothing free fills L1–L3, and it is worth being precise about why: an L1 text
has to be built from a **110-word vocabulary with one-clause sentences**, and
text like that is only ever produced deliberately, by a teacher or a
publisher, for money. It does not occur naturally and it does not fall out of
copyright, because it is recent by construction.

So L1–L3 is authored. That is not a setback — it is what the user already
planned to do, and doing it first at the bottom of the ladder is the right
order, because the bottom is where a learner is most likely to give up and
where a well-pitched story is worth the most.

### 4.5 Writing our own

The intended shape, once phase 1 has proved the pipeline:

- **Serialized.** A small cast, one setting, an episode that ends somewhere.
  Serialization is what makes a graded reader something a learner returns to
  rather than finishes: the vocabulary ceiling stops being a constraint the
  reader notices and becomes the reason the sentences feel easy.
- **One series per level band**, running for as many episodes as it stays
  good, with a natural progression: a series that starts at L2 may end at L3,
  and the level is per episode, so it can.
- **Written against the constraint, not trimmed to it.** The build gate (§4.6)
  reports every out-of-level word, so the loop is: draft, check, revise.
  Writing to a word list is a skill; the gate is what makes it learnable.
- **Drafting may be LLM-assisted, and so may shipping.** A model is good at
  producing plausible Japanese to a word list and less reliable at the things
  that matter here — collocation, register, whether a sentence is actually
  something a person would say, and whether the English translation says what
  the Japanese says. There is no native-speaker review gate before an episode
  ships: a fluent reader spot-checks some stories after the fact, and learners
  report the rest through the feedback button. `source.kind: 'original'` is
  therefore a claim about provenance; quality rests on the care taken while
  writing and on those corrections landing.
- **New words are declared, not smuggled.** A graded reader that never
  introduces anything teaches nothing; `nw` (§3.1) lists the words an episode
  uses above its level on purpose. The gate allows a handful — five is the
  proposed cap for L1–L3 — and fails the build on unlisted ones.

### 4.6 The build pipeline

`tools/build_story_data.py`, following `build_vocab_data.py`'s conventions
(same directory, same generated-file header, same "do not hand-edit"):

**Input** — one file per story in `tools/story_src/`, in a light markup that a
human can write and diff:

```
---
id: momotaro-1
level: L2
series: momotaro/1of4
source: aozora:12345 | adapted
title: ももたろう / Momotarō
---

むかしむかし、あるところに おじいさんと おばあさんが すんでいました。
> Long ago, in a certain place, there lived an old man and an old woman.

おじいさんは 山へ しばかりに いきました。
> The old man went to the mountains to cut firewood.
```

One Japanese sentence per line, its translation on the `>` line beneath it,
blank line between paragraphs. Text is written in **ordinary Japanese with
kanji** regardless of the level (§1.3) — the renderer handles the rest.

**Steps:**

1. **Tokenise** with `fugashi` + `unidic-lite`. Surface, lemma, reading and
   part of speech all come out of UniDic directly. New Python dependency,
   pinned in the build script's own header the way the existing tools pin
   theirs.
2. **Resolve** each content token's lemma against `VOCAB_LOOKUP` to fill `d`.
   Words absent from the curriculum get `d: null` and are counted in the
   level report.
3. **Align** each kanji token with `align_word()` — imported from
   `build_kanji_data.py`, the same function `build_vocab_data.py` imports, so
   story ruby and vocab ruby cannot disagree about 三十日. A failed alignment
   yields `ruby: null` (whole-word ruby), exactly as vocab does.
4. **Cross-check against Aozora ruby**, for imported texts: where the source
   file's `《》` reading and UniDic's reading disagree, fail the build with
   both readings printed. This catches the tokeniser mis-reading a name or
   picking the wrong homograph, which is the single most likely error in the
   whole pipeline and is invisible in the output.
5. **Level gate.** Every content token must be in the level's vocabulary
   allowance (§2.2), on the function-word whitelist, marked `pn`, or listed
   in `nw`. Report every failure with its sentence, and exit non-zero.
6. **Grammar gate.** Check UniDic's inflection type and auxiliary lemma per
   token against the tier's whitelist (§2.3). A causative auxiliary in a G2
   text fails the build. This is a coarse check and it is honestly labelled
   as one — it catches the inflectional half of grammar, not clause structure
   — with sentence length standing in for the rest.
7. **Emit** `story-<id>.js` and update `story-manifest.js`, with `hash`
   computed over the emitted body.

**Reproducibility.** The output is deterministic given the input — the
lesson `build_vocab_data.py` learned the hard way with its `set()`-before-
`shuffle` bug (see `vocab-plan.md` §12 phase 9). Nothing here iterates an
unordered collection into ordered output.

**What the gates actually are.** Steps 1, 3, 4 and most of 5–6 were never
built; §12.1 says why and what replaced them. What
`tools/build_story_data.mjs` enforces today, on hand-tokenised source:

| Enforced (build fails) | Reported (build continues) |
| --- | --- |
| every sentence translated, every token glossed | sentences under the level's guide |
| ruby positions cover every kanji position | per-level katakana coverage |
| `df`/`cf` present together; every `d` resolves | |
| sentence count over the level's maximum, or under an absolute floor of 6 | |
| lookup tokens per sentence over the level's guide | |
| grammar tier above the level's | |
| every level has at least one story | |

Two of those used to be stricter and were making the corpus worse rather than
better: **exactly six stories per level**, which meant the corpus could only
grow six at a time in lockstep, and **at least twelve katakana characters per
L3+ story**, which is why no Japanese folk tale sits above L2. Both are now
reported, not enforced. The katakana *cap* that replaced the minimum (none at
L1, four words at L2) went the same way for the opposite reason (§2.2).

---

## 5. How one text is rendered for one learner

### 5.1 The script stage, derived rather than asked

```js
function scriptStage(profile)  // 'kana' | 'kanji'
```

- **`kana`** — no kanji started.
- **`kanji`** — any kanji has been enrolled in Definition, Yomi or Writing, or
  has a progress record in one of them.

There used to be a third stage, `hira`, for a learner who had not started
katakana. It is gone. Katakana now carries its own derived hiragana ruby
(§5.6), so it needs no stage of its own — and that was the only thing `hira`
ever did differently. Measured across all 22,596 shipped tokens,
`toHiragana(k) === k` for every token whose kana form contains no katakana, so
the two stages produced identical text everywhere else.

Merging them is not only a simplification. A stage is a fact about a learner's
whole profile, and katakana is not: someone who studied vocabulary and kanji
long before katakana was at stage `kanji` and therefore got furigana on every
kanji and no help at all with ウサギ. §5.6 decides katakana **per word**, from
the characters that learner has actually met, which answers that case
correctly without a stage having to.

The kanji test must use the `KANJI_STUDY_MODES` set already defined in
`app.js`, **never** a bare "is this key in `study`" check. `study` is keyed by
bare item with no mode namespacing, so a single-kanji vocab word (水, 船)
enrolled in `vmeaning` writes the very same key the kanji would — the exact
bug `vocab-plan.md` phase 3b found and fixed in `isKanjiKnown`. Repeating it
here would make a learner who studied the *word* 水 suddenly start seeing
kanji in every story.

For `kanji`, one more thing is derived — the **frontier unit**: the
furthest-along kanji unit with any introduced item, in `KANJI_UNIT_IDS` order.
`'1'`, `'2'`, `'3'`… `'8-1'`… That is what §5.4's window is measured from.

All of this is recomputed on entering the reader, not stored. It is cheap, and
storing it would mean a learner who has just enrolled their first kanji keeps
reading kana-only stories until something remembers to invalidate a cache.

### 5.2–5.3 Stage `kana` — native kana orthography, spaced

*(§5.3 used to describe a separate mixed-kana stage; it merged into this one
when `hira` went away. Both numbers point here.)*

Every token renders as `k`, its **native** kana spelling: katakana words in
katakana, everything else in hiragana. A space goes between tokens, with
sentence punctuation attached to the preceding token.

```
むかしむかし、 ある ところに おじいさんと おばあさんが すんで いました。
```

Spacing is per **token**, which puts particles as their own space-separated
units (`おじいさん は`) — and that is deliberately *not* what we want, because
Japanese children's books attach particles to their host (`おじいさんは`). So
the render pipeline applies one grouping rule: **a `part` or `aux` token joins
the preceding token without a space.** That reproduces 分かち書き as actually
printed in Japanese beginner books, and it costs one line.

Katakana words carry hiragana ruby until the learner has met their characters
(§5.6); apart from that, nothing here has kanji to reveal, but every token is
still tappable: tap one gives romaji, tap two gives the definition (§7).

### 5.4 Stage `kanji`, frontier grades 1–3 — a window of two units

The rule the user specified: *show all non-studied kanji in the unit they are
learning plus the next one.* So while the frontier unit is `'1'`, `'2'` or
`'3'`:

- A word renders in **kanji** if every kanji in it belongs to the frontier
  unit or the next one, **or** is already studied (a studied kanji is never
  taken away, whatever unit it came from).
- Otherwise the word renders in **kana** (`k`), exactly as stage `kana` would
  have rendered it.

**Per word, not per character.** 電車 with 電 in the window and 車 outside it
renders as `でんしゃ`, never as `電しゃ`. Mixed kanji-kana inside a single word
is not something Japanese does, it makes the word unrecognisable, and it
teaches a shape the learner will never see anywhere else. The user's own
framing — *"decision made by word not kanji"* — points the same way, and §6
keeps the furigana decision per word for the same reason.

Spacing **stops** at this stage. Kanji does the job spaces were doing: it
marks where words begin. Continuing to space a kanji text would be the one
rendering in this plan that looks like nothing a learner will ever meet
outside the app.

Furigana on everything shown in kanji, subject to §6.

### 5.5 Stage `kanji`, frontier grade 4 and beyond — everything

From frontier unit `'4'` onward, the window is gone: **every** word renders in
its written form `s`, with furigana subject to §6. This is the user's
instruction and it is also simply what reading is. A learner at grade-4 kanji
who only ever saw grade-1-to-5 kanji in stories would be reading a Japanese
that does not exist.

The furigana rules do all the work from here on. Passive exposure to kanji
they have not formally studied is the point.

### 5.6 Katakana, and the reading above it

This section used to argue the opposite of what it now says, and the earlier
reasoning is worth keeping because the mistake in it is instructive.

The argument was: コーヒー in hiragana is こーひー, which is not a word anybody
writes; the choice-flavoured alternatives (こうひい, こおひい) are worse, being
historical spellings that would actively mislead; therefore a hiragana-stage
learner cannot be shown a loanword honestly, and L1/L2 stories must contain no
katakana at all.

**The error is in the last step.** Ruby is not a spelling. こーひー is not
offered as how コーヒー is written — it is offered as how it is *said*, one
mora at a time, which is exactly what furigana is for. And hiragana with ー is
ordinary modern Japanese: らーめん on a shop sign, すごーい in a text message.
It is informal, not wrong. こうひい is the genuinely misleading one, a pre-war
transcription of a kind nobody has written in eighty years — and, unhelpfully,
precisely what `wanakana.toHiragana` returns unless
`convertLongVowelMark: false` is passed, which is why the flag is load-bearing
rather than a stylistic preference.

So the rule is the same bargain the app already strikes with kanji:

> **Katakana is always shown as katakana, with hiragana ruby above it until
> the learner has met its characters.**

Four consequences:

1. **Decided per word, never per character** — §5.4's rule, for §5.4's reason.
   白ウサギ shows しろ over 白 and うさぎ over ウサギ together, or shows neither.
   A word annotated half-on, half-off is a visual stutter mid-sentence.
2. **The ruby is derived, never authored.** `reader.js`'s `rubySpansFor` finds
   the katakana runs in the text that is actually on screen and transliterates
   them. 36 shipped stories gained katakana ruby without a single token being
   re-authored, and no future story has to carry it either.
3. **§6's rules apply unchanged.** A katakana word is judged by
   `exposureWordKey(token.s)`, the same key a kanji word uses, so it earns its
   hidden default after four sightings, can be muted by hand, and stops being
   re-annotated on its fourth printing in one story. **No new storage and no
   new merge code.** What a katakana word does *not* write is per-character
   kana keys: the per-kanji keys are shared with the vocab quiz deliberately
   (§6.2), but feeding the kana SRS from reading is a far stronger claim than
   anyone asked for.
4. **"Known" means the characters the course teaches.** ー, ・, the sokuon ッ
   and the small vowels that make ファ/ティ are not items in the katakana
   course, so they never gate a run: a learner who knows フ and ア can decode
   ファ. A run of nothing but untaught characters (a lone ヴ) stays unknown and
   keeps its ruby, which is the right answer for a character never covered.

Romaji is still one tap further up the ladder, for anyone who wants it.

5. **Before the learner starts katakana, the ruby is obligatory.** §6.1's
   exposure rule would otherwise hide こーひー after four sightings, and
   seeing a word four times does not teach anyone its characters. So while
   the learner has no claim on any katakana character, a word with a
   katakana span keeps its ruby however often it has been seen; only their
   own mute hides it. Once katakana is started, the ordinary rules apply.

**What this leaves of the authoring constraint** is nothing at all. Katakana
is allowed at every level (§2.2), and the only question is the one asked of
every word: is this what a Japanese speaker would write? The L1/L2 cap this
replaced existed because a learner's first page seemed to have no room for a
second script; in practice it pushed authors to swap free loanwords for rare
native ones, which is the opposite of what a beginner needs.

### 5.7 The pipeline in one place

`src/reader.js`, pure and testable without a DOM:

```js
// view = { stage, frontier, studied, exposure, muted, settings }
export function renderSentence(sentence, view)   // -> [{ text, ruby, space, tappable, i }]
```

One function, no DOM, returns a flat list of render instructions per token.
`app.js` turns that into spans. Two payoffs, both real:

- **Testable.** The whole of §5 and §6 — every stage, every window edge, every
  furigana rule — is unit-testable against a synthetic profile with no
  browser, which is exactly how `test/store.js` already tests merge logic.
- **Cheap to re-render.** A tap patches one token's span in place, never the
  paragraph, so scroll position is untouchable by design. A settings change
  (§8.4) re-renders the visible paragraphs and re-anchors on the sentence the
  learner was reading.

`src/furigana.js` — the standalone reveal-ladder component `vocab-plan.md`
phase 8 calls for — is extracted as part of this work if it has not landed
already, and both the quiz and the reader render through it. Two
implementations of "kanji with optional ruby that reveals on tap" would drift
within a month.

---

## 6. Furigana: when it shows, when it stops

### 6.1 Four rules, one OR

A word carries ruby when it has kanji on screen (§5.4) or katakana the learner
may not have met (§5.6) — often both at once, as 白ウサギ does. That ruby is
**hidden by default** if any of:

1. **Every annotated part of it is in a study list.** For kanji: any list, not
   just Yomi (`definition`, `recognition`, `writing`, and the vocab modes
   `vmeaning`, `vrecall`), or the word's own surface is enrolled as a vocab
   word. For katakana: every character the katakana course teaches within the
   run is enrolled or introduced. The user's instruction, and `vocab-plan.md`
   §5.2's principle: a learner with any claim at all on a character should get
   the chance to recall it, since a tap is cheap and a missed recall is not.
2. **The word has been seen four times in stories with its ruby showing**
   (§6.2, §6.3) — except a word with katakana in it, for a learner who has
   not started katakana at all (§5.6 point 5).
3. **The learner muted it by hand** — the existing `muted` map and its "hide
   furigana in future" affordance, reachable from the definition card.
4. It carries no ruby at all, in which case there is nothing to hide.

Otherwise the ruby shows. A learner who has never met a character is never
asked to guess at it — that is the *"automatically show furigana if it's not
in any of their study lists"* half of the specification, and it is what makes
stage `kanji` safe to switch on the day a learner enrols their first kanji.

**Per word, all-or-nothing, and rule 1 is an AND across the whole word.** 電車
shows both readings or neither; 白ウサギ counts as known only once 白 *and*
ウサギ both are. This diverges from the vocab quiz, which hides per kanji
position — and it should, because the two are doing different jobs. The quiz
is *testing* precisely the part the learner is supposed to know, so partial
hiding is exactly right there. A story is being *read*, and a word with one
ruby on and one off is a visual stutter mid-sentence for no teaching benefit
at all.

### 6.2 Counting by word, and still feeding the quiz

The user's instruction is unambiguous: *"keep track of how many times each
word was viewed (decision made by word not kanji)"*. The vocab quiz counts
per (kanji, reading). Both are right for their own surface, and the resolution
is that they are **two readings of one shared ledger**:

The reader, on counting an exposure for a word, writes **both**:

- `word:電車` — the key the story's own §6.1 rule 2 reads. Already a legal key
  shape: `exposureWordKey()` exists and vocab uses it for jukujikun words.
- `電:でん` and `車:シャ` — one per ruby position, using the credited base
  reading `ruby[i][2]`, the currency the vocab quiz reads.

Each side then decides on its own key and neither has to understand the
other's. And the second half of that write is what delivers the promise
`vocab-plan.md` §10.5 made and could not keep on its own:

> *A learner who reads a lot should find furigana quietly disappearing from
> the words they have been reading, having never opened a quiz.*

Reading is where exposure happens at volume. Without the per-kanji write,
reading forty episodes would advance nothing in the quiz, and §10.5 would
have been an aspiration the feature it was written for didn't honour.

The cost is a larger `exposure` map — one extra key per distinct *word* met in
a story, on top of the per-reading keys. Bounded by the number of kanji words
a learner actually reads, each an 8-element list of integers. A heavy reader
might reach a few thousand keys, a few hundred KB. Watch it; §11.5 keeps the
cheaper alternative on the table.

### 6.3 What counts as a view

Inherited wholesale from `vocab-plan.md` §5.3, with one deliberate change:

- **Only where furigana was actually shown.** A word already hidden by rule 1
  or 3 accrues nothing — there was nothing to see.
- **A revealed ruby counts.** The learner tapped, the learner saw it. That is
  what an exposure is.
- **Frozen at the threshold.** Once promoted, a word's furigana is hidden, so
  by construction it stops accruing. The counter settles at four.
- **At most one per episode, per word.** *This is the change.* Vocab's rule is
  one per session, which is right for a quiz that shows a word once. A story
  may print 電車 nine times in one episode, and that is one encounter with
  the word, not nine. The dedupe set lives on the reader's own state,
  `reader.counted`, keyed by exposure key and cleared when a different story
  opens.

  There is a second, independent reason this cap has to stay, discovered
  while trying to lift it: `mergeExposure` (§6.4) collapses timestamps within
  a minute of each other as one event, because that is what stops two devices
  double-counting a synced encounter. Nine occurrences recorded seconds apart
  would therefore survive locally and then silently collapse to one on the
  first sync — a word promoted before syncing and demoted after it. Whatever
  in-story repetition earns, it cannot be earned by writing more timestamps.

#### Repetition inside one story

The episode cap above is right about *encounters* and wrong about *this
page*. Momotarō prints 鬼 eight times; a learner who has just been given
おに three times in the paragraphs above does not need it a fourth. So there
is a second rule, running alongside the exposure counter and never touching
it:

> **The fourth and later printings of a word within one story do not show
> furigana by default.**

- **Positional, not scroll-based.** The rule is about the *n*th occurrence in
  the text, computed once when the story opens (`storyOccurrenceIndex` in
  `reader.js`, pure and testable). So hiding begins on the fourth occurrence
  at the latest however the learner moves through the story — no dependency
  on what has been scrolled past, and no possibility of the same word
  flickering between states as they scroll back and forth.
- **It only ever adds hiding.** ORed with §6.1's rules: a word already
  studied, earned or muted is hidden from its *first* appearance, and this
  never un-hides anything.
- **Keyed by the exact surface on the page**, not the lemma — 鬼 and 鬼が島's
  島 count separately, and 帰り does not count toward 帰る.
- **It is display only.** It writes nothing to the profile and does not
  advance the exposure counter: a story that repeats a word is not the same
  as meeting it on four separate occasions, which is the thing §6.1's rule 2
  is measuring. Reading Momotarō leaves 鬼 with exactly one exposure, as it
  should.
- **The reader's own "Always show furigana" setting still wins** (§8.4) — an
  explicit choice beats an automatic rule.
- A tap reveals, as everywhere else.
- **Re-reading counts again.** Coming back to the same episode a week later is
  a genuine second encounter. The app-session dedupe (a `Set` that survives
  until the app is closed) stops a same-sitting re-scroll from counting twice,
  which is the only case worth guarding.
- **Exposure is recorded when a paragraph has been *read past*, not merely
  displayed.** A paragraph counts when it has been on screen **and then
  scrolled off the top** of it, via an `IntersectionObserver` on each
  paragraph. Both halves are required: a paragraph flicked past on the way
  to the bottom, or one sitting above where a resumed story reopens, is off
  the top of the screen without ever having been on it, and must not count.
- **The last screenful is counted by a "Finished reading!" button**, at the
  end of the text. Nothing at the bottom of a document can scroll off the top
  of the screen, so without this the final paragraphs could never accrue at
  all. Tapping it credits every paragraph that was actually displayed and no
  others — flicking to the bottom and tapping it does not credit the middle.
  It is also what opens the end card (§8.5).

  > **Reversed decision, and why.** The first implementation counted a
  > paragraph after two seconds at half-visible, on the reasoning that the
  > cost of a wrong call either way was one count out of four. That was wrong
  > in the direction that matters. Exposure **takes help away** — it is the
  > mechanism that stops handing a learner furigana — so its errors are not
  > symmetric: over-counting silently removes support from words nobody
  > looked at, while under-counting merely delays a convenience. Text
  > scrolled past on the way somewhere else, or left on screen while the
  > phone was put down, both cleared a two-second dwell bar. "I scrolled past
  > this" and "I say I finished this" are evidence a learner actually
  > produced; time-on-screen is a proxy for it, and a bad one.

### 6.4 Storage and merge: none of it is new

Story exposures go in the **same `profile.exposure` map**, through the same
`addExposure()`, and merge through the same `mergeExposure()` — union of
timestamp lists, 60-second dedupe window, newest 8 kept, tombstones honoured.
`vocab-plan.md` §8 did that work and property-tested it in `test/store.js`;
this feature adds keys to it and nothing else.

That is the argument, made concrete, for `EXPOSURE_THRESHOLD` and the whole
exposure mechanism having been put in `srs.js` rather than in the vocab
module. **Zero new merge code** is the headline number for this section.

### 6.5 When exposure was wrong

Vocab's demotion rule (two unambiguous reveals of a promoted reading clear its
evidence) applies unchanged, and in stories it is *more* reliable, not less:
because the story decision is per word, a reveal is **always** unambiguous —
it is about that word, full stop. There is no "which of the three hidden
readings failed" problem to worry about.

So: revealing furigana on a word that was hidden **by exposure** is a
demotion strike against `word:<surface>`; two strikes clear it and the word
shows its furigana again. Revealing a word hidden by **study enrolment** or by
**manual mute** does nothing — those are the learner's own stated intent, and
overruling them is not the app's business.

The per-kanji keys are not struck in stories. A story reveal is evidence about
the word; blaming one of its kanji's readings would be the ambiguous case
vocab already declines to act on.

---

## 7. Tapping

Three rungs, then a door out. The first two are `vocab-plan.md` §5.2's ladder,
reused as a component; the third and fourth are new and are what makes a story
readable without a dictionary in the other hand.

### 7.1 Tap one — pronunciation

What that means depends on the stage, which is the user's own specification:

| Stage | Tap one shows |
| --- | --- |
| `hira`, `kana` | **romaji** beneath the word — `toRomaji(k)`, plus the *said:* line where it differs (`pronunciationFor()`) |
| `kanji`, furigana currently hidden | **furigana** — the ruby appears over the word |
| `kanji`, furigana already showing | **romaji**, for the learner whose kana is the problem rather than the kanji |

Rendered in place, under or over the word, without a card and without moving
anything: the line box is sized for ruby from the start so revealing one never
reflows the paragraph. A paragraph that jumps as you tap through it is
unreadable.

This is where §6.3's reveal accounting happens, and it is the **only** thing
tap one records.

### 7.2 Tap two — the definition card

A small card anchored under the word (a bottom sheet on a narrow phone),
holding:

```
  電車  でんしゃ  densha
  train, electric train                                   noun

  食べました — from 食べる                    ← when the surface is inflected

  [ Translate this sentence ]
  [ Word details ]  [ 電 ]  [ 車 ]          ← chips: the word, then its kanji
  [ Hide furigana for this word in future ]
```

- **Glosses** come from the vocab entry via `d` → `VOCAB_LOOKUP` → lazy-load
  that unit → `wordGlossSummary()`, the same multi-sense summary the word
  detail screen shows (`vocab-plan.md` §5.6).
- **`d: null`** — the word is not in the curriculum. The card still shows the
  surface, reading, romaji and part of speech, and says so plainly: *"not one
  of the words this app teaches"*. It still offers the sentence translation
  and the kanji chips, which are the two things that actually help. Guessing
  a gloss the app does not have would be worse than admitting it, and the
  kanji chips mean the card is never empty.
- **Inflected forms** name their dictionary form. Small, and one of the more
  useful things a beginner can be told.
- The card is dismissed by tapping anywhere else, and **at most one card is
  open at a time**.

**The word you last tapped stays marked.** A soft tint on the token itself,
which does two jobs: it says which word the card — a bottom sheet, well away
from the text — is actually about, and it survives a trip out to a kanji's
own detail screen, so coming back is a glance rather than a re-read. It
persists until a different word is tapped, because "where was I?" outlives
"what does this mean?".

**Tapping away clears both**, together: they go up on the same gesture and a
learner thinks of them as one thing, so leaving a word marked with no panel
to explain it would be the wrong half to keep. "Away" means anywhere that
isn't a word or a control — including the page margins and the empty space
below the last paragraph, which is exactly where a thumb lands for "never
mind". That is why the listener sits on `document` behind a
current-screen guard rather than on the reader section, which does not extend
into `#app`'s own side padding.

### 7.3 Translate this sentence

The user's requirement: *"an option next to the definition that pops up to tap
to translate entire sentence."* It lives on the card, one tap from any word in
that sentence.

Tapping it **closes the card** and inserts the English inline, directly beneath
the Japanese sentence, in a visually distinct block (indented, lighter, a left
rule). It stays until tapped, so a learner can read the Japanese again against
it — which is the actual use, and would be defeated by a translation that
vanished.

Two supporting affordances, both small:

- The sentence's **final punctuation** is itself a tap target for the same
  action, so translating a sentence you understood no individual word of does
  not require picking a word first.
- Reader settings (§8.4) has **Show every translation**, off by default, which
  renders every sentence's English inline throughout. It is the right tool for
  a second pass through a story already read, and the wrong default for a
  first.

### 7.4 Getting out to a detail screen

From the card: a chip for the word itself, and one per kanji in it. At stage
`hira`/`kana`, chips for the individual **kana** instead, since that is what
the learner is learning and the kana detail screen exists and is useful.

These reuse `openCharacterDetail(course, char, returnTo)` unchanged, with a
new return target `'reader'` that comes back to the reader **at the same
sentence** — the resume position (§9) is already exactly the right thing to
restore, so this costs nothing beyond adding the case.

`buildWordRow()`'s existing tray behaviour (word → kanji chips → detail,
with an inline Add) is the same interaction one level shallower, and the same
`vocabTargetForWord`/`fillWordKanjiChips` helpers do the work. The detail
screen's own per-mode study toggles then do exactly what they already do.
**That is the whole "add to study list" story: existing screens, reached from
a new place.**

### 7.5 What a tap does not do

Worth stating as a list, because each was considered:

- It does **not** enrol the word in anything.
- It does **not** grade anything. There is no `vyomi` miss for tapping in a
  story, unlike the quiz — the quiz was asking a question, and a story is not.
- It does **not** mark the word "difficult", build a personal difficult-words
  list, or feed a recommender.
- It does **not** count toward any streak, total, or reading statistic beyond
  §6's exposure counter.

The end card (§8.5) offers the tapped words for adding **once**, in a list, at
the end, as a considered choice.

**Update, `a27a9cf` (2026-09-04):** this is no longer the only place a reading
session turns into study. A one-tap "+ Add" now also sits on the gloss card
itself (`app.js`, the `reader-card` body), at the moment of lookup — it shows
"Studying" and disables once the word is already enrolled, and shows neither
control for a word with no vocab-curriculum entry. The end-card list (§8.5)
is unchanged and still offers everything tapped during the session; the
gloss-card button is an earlier, optional opportunity to do the same thing
per word, not a replacement for it. Either way the learner still does it with
their own thumb — nothing is enrolled by the tap itself.

### 7.6 The bookmark

**Added 2026-09-17**, from feedback #20 ("Bookmark my place in a story").

§9 already recorded a resume position, and §8.3's reader already scrolled
back to it on reopening. The report asked for a bookmark anyway, and the
report was right.

The reason is a property of the language rather than of the app. Coming back
to a screen of unspaced kanji, a learner cannot skim for their place the way
they can in a language they read fluently — re-finding a line can mean
re-decoding a paragraph one character at a time. On a wide screen, where a
paragraph is four long lines rather than twelve short ones, it is worse. A
cursor that scrolls you *near* where you were is not the same as being shown
*where* you were, and only the second is any use to somebody who cannot skim.

So: a visible marker the learner can see, trust, and move.

**What it marks.** The END of a sentence — a position on a line, not the line
— because the end of a sentence is the only place in Japanese prose where
stopping is natural. Mid-sentence is not somewhere anybody stops on purpose.

**Where it goes by itself.** The first sentence, in document order, whose last
line is fully on screen (`sentenceAtReadingEdge`, reader.js). Only the last
line counts: the first line of a four-line sentence being visible says nothing
about whether the sentence was read. "First fully visible" rather than "last"
keeps the marker near the top of the screen, where it stays in view while
reading down, and claims only what was certainly finished. It also means
reopening restores the screenful the learner left, which is what the
paragraph-granular resume already did — this is that behaviour at sentence
precision, not a different one.

**Forward only, from scrolling.** Scrolling back to re-check a word must never
cost the learner their place (`advanceMark`). This is deliberately the
opposite of the §9 cursor, which does move backwards — right for a cursor,
whose question is "where am I looking", wrong for a bookmark, whose question
is "how far did I get".

**Three ways to move it by hand**, all of which set it absolutely, backwards
included:

1. Tapping any word for furigana or a definition moves it to the end of that
   word's sentence. Looking a word up is a deliberate act performed exactly
   where the learner is, and it is the moment most likely to be followed by
   putting the phone down.
2. Tapping the marker arms it; the next tap in the story places it. This is
   the primary gesture, because a drag is the one thing a scrolling page
   cannot promise a thumb.
3. Dragging the marker itself. Bound to the marker alone, never to the page —
   a listener watching the whole reader would have to guess every time whether
   a thumb moving down the screen meant "move my bookmark" or "scroll", and
   would be wrong often enough to make scrolling feel broken.

**Pinning.** (2) and (3) mean "park it here", so they suspend the scroll rule
until the reading edge comes back to the bookmark; otherwise moving it back
three paragraphs would survive exactly until the next scroll frame. (1) does
not pin — the learner is still reading, and a pin there would strand the
bookmark at the last word they happened to look up.

**Storage.** `profile.stories.mark`, its own map beside `pos`, carrying the
content hash so an edited story discards a stale sentence index exactly as
§3.5 requires. Separate from `pos` because the two merge by different rules
and must not overwrite each other: folded into one record, an idle scroll on
the tablet — a later write, so the winner — would silently discard a bookmark
deliberately placed on the phone. `mark` merges last-write-wins outright, with
none of `pos`'s further-position tie-break, because moving a bookmark back is
an ordinary thing to do on purpose. Clearing it (which finishing a story does)
writes a `p: -1` tombstone rather than deleting the key, since an absent key
can never beat a present one under last-write-wins.

**Cost.** The marker is positioned in pixels, so every sentence's last line
box is measured once per reflow and cached (`measureReaderSentences`); a
`ResizeObserver` on the reader body catches the window resizing, the text-size
slider, the furigana and romaji toggles, and a lazily-loaded illustration
finally taking its height. Scrolling then reads geometry rather than
re-measuring it. The profile write trails the marker on a short debounce and
is flushed on leaving the reader or backgrounding the app.

---

## 8. Screens

Stories follow their own logic and borrow from the rest of the app only where
borrowing is genuinely right — which turns out to be the detail screens
(§7.4), the loading wrapper, and nothing else.

### 8.1 Where it hangs off the home screen

**Not a fifth script card.** The four cards are courses: they have modes, a
progress bar, a due count, and an SRS behind them. Stories have none of those,
and dressing them up as a fifth would promise a progress bar that would then
have to mean something.

Instead, below the script grid, one wide **Stories** card:

```
┌────────────────────────────────────────────┐
│ 話  Stories                 Getting going  │
│     Momotarō · episode 2 — half way        │
└────────────────────────────────────────────┘
```

**Called "Stories", not "Read"**, and marked 話 rather than 読. Reading is what
a learner does on every other card too — kanji have readings, vocabulary has
readings — and "Read" sat one word away from Yomi, the kanji course's own
reading mode. 話 ("tale, talk") names the thing on the card instead of the
activity. If other kinds of reading arrive later they get their own card.

Continue-where-you-left-off as the card's own subtitle, because that is the
single most valuable thing it can say, and *"Something new to read"* when
there is no story in progress.

### 8.2 The library — `screen-stories`

- **Level strip** across the top (§2.4): the learner's level selected,
  neighbours visible, all levels reachable, with the level's name spelled out
  beneath.
- **Continue reading**, when something is in progress: one card, the story's
  title, series and position, at the top and visually distinct.
- **Series** as ONE card naming the series and the chapter the learner is up
  to (*chapter 2 of 3*), tapping through to that chapter, with an *All N
  chapters* toggle opening the full list beneath it. This replaces the
  horizontal `① ② ③ ④` chip row this section originally proposed: chips read
  well at four chapters and become unusable at twenty, and a work long enough
  to be worth serializing is exactly the case the design has to survive.
  A **one-part** series is listed as a standalone story — two shipped stories
  tag the work they adapt (Alice, Oz) while being a single complete part of
  it, and a series card that expands to reveal one chapter is pure ceremony.
- **Standalone stories** as a two-up grid of poster tiles (redesigned 16
  September 2026 from a vertical list of rows — a 54px thumbnail read as an
  afterthought once real covers existed to show). The cover fills the tile;
  its title is overlaid at the bottom, Japanese first and larger, English
  underneath. A small "page turn" flip in the corner reveals the blurb,
  length and read state in a popup inset within the cover — never covering
  it entirely, so a tap on the exposed frame around the popup still opens the
  story — and dismisses on its own × , a second tap on the flip icon, or a
  tap anywhere else; a tap on the popup's own text does nothing, since a
  learner has no way to guess whether that should read the story or close
  the card. At most one popup is open at a time (`buildStoryTile()`,
  `openStoryPopoverFor()`/`closeStoryPopover()` in `src/app.js`).
- **Three read states, all derived, no new storage.** `unread` / `reading` /
  `read` come out of `profile.stories` alone (`src/library.js`), and the order
  of those checks matters: opening a story writes a `read` entry immediately
  (`touchStoryOpened`), so "started" is judged by a saved POSITION and
  finishing by `read.done`. Getting that backwards would mark every story ever
  tapped as in progress forever. Progress is `pos.p / paras` — paragraphs, the
  same unit the saved position uses (§3.5), so the bar and the place the
  reader resumes to cannot disagree.
- **Nothing is locked.** Episode 4 is tappable before episode 1 has been read.
  A learner who wants to skip ahead in a story they can't yet follow will find
  that out in about ten seconds, which is a better teacher than a padlock.
- Browsing a level that is not the learner's own shows the *Make this my
  level* affordance (§2.4).

Reading time is `Math.ceil(tokens / 60)` minutes at the low levels, from the
manifest — no fetch — and honest enough for its purpose.

### 8.3 The reader — `screen-reader`

Everything on this screen that is not the story is a failure of nerve. What
survives:

- A minimal top bar: back, the title, and a **⋯** for reader settings.
  It hides on scroll-down and returns on scroll-up.
- A **hairline progress line** at the very top, filled by paragraph.
- The story: generous line height (furigana needs the room whether or not it
  is showing), a comfortable measure, large type by default. Vertical
  scrolling, horizontal text. Vertical *writing* (縦書き) is not in scope; it
  is beautiful, it is what a Japanese book does, and it fights every
  interaction in §7 — noted in §11.7 rather than attempted.
- At the end: the source and licence line (§4.2), then the end card.

The reader **must not reflow on interaction**. Ruby space is reserved
whether ruby is showing or not; the definition card is an overlay, never
inserted into the flow; a sentence translation *is* inserted, but always
below the reader's current line, never above it.

**Rendering cost:** an episode is a few hundred spans, well inside what a
phone renders without thinking. Long L6 chapters render paragraph-by-paragraph
as they approach the viewport, using the same `IntersectionObserver` §6.3
already needs.

### 8.4 Reader settings

Small, and reachable from the ⋯ only:

| Setting | Default |
| --- | --- |
| Text size | 3 of 5 |
| Furigana | **Smart** (§6) / Always / Never |
| Show every translation | Off |
| Read in kana | Off — forces stage `kana` for a learner who wants a break |

*Always* and *Never* are escape hatches for the times §6's rules are wrong for
this learner today, and they are **per device**, not per profile, and not
synced: they are a "right now" preference like text size, not a fact about the
learner. *Never* does not accrue exposures, since nothing was shown.

They do **persist on that device**, in `localStorage` — a learner who needs
32-point text needs it in the next story too, and being made to set it again
every time is a bug, not a fresh start. `localStorage` rather than the profile
for the same reason they are not synced, plus one more: a shared tablet's two
learners should not fight over one text size.

The text-size ladder tops out well past a normal reading size (32px) rather
than at a polite maximum. Large print is the whole point of the setting for
anyone who needs it, and a slider whose top end is merely "a bit bigger" is
no use to them.

### 8.5 The end card

```
   You finished  ももたろう · episode 2

   You looked up 6 words
   [ もも  peach            + Add ]
   [ しばかり  gathering firewood  + Add ]
   ...
   [ Add all 6 ]

   [ Read episode 3 → ]     [ Back to stories ]
```

The words the learner tapped for a *definition* — not for pronunciation, which
is a much weaker signal — in the order met, each with a one-tap add to the
vocabulary study list, using the same `setStudying` path the detail screens
use. Words with no vocab entry (`d: null`) are shown but not addable, with
their kanji chips instead.

This is the whole of the app's attempt to turn reading into study, and it is
opt-in, at the end, and skippable by walking away. It is offered because the
alternative — a learner who tapped six words and has no way to keep them
without writing them down — wastes the best signal a reading session produces.

### 8.6 Every screen at a glance

| Screen | New / changed |
| --- | --- |
| Home | A **Stories** card below the script grid, showing what's in progress |
| `screen-stories` | **New.** Level strip, continue, series cards, story list with read state |
| `screen-reader` | **New.** The story, the reveal ladder, the definition card, sentence translations |
| Reader settings | **New**, a small sheet over the reader |
| End card | **New**, the tail of the reader screen |
| Character detail | Unchanged, plus a `'reader'` return target |
| Word detail | Unchanged, plus the same |
| Settings | One card: reading level, and a line about where the stories come from — the same shape as vocabulary's "word lists" card |

---

### 8.7 The library as the corpus grows

The pressure is arithmetic. 36 stories is six per level, which a vertical list
of cards handles fine. At 20 per level it does not: a learner scrolls past
everything they have already read to reach anything they have not, and the
level strip — the only filter that exists — cannot help, because it sorts by
difficulty and the question being asked is *"what haven't I read?"*.

**A filter row beside the level strip**, with the counts in it:

```
   All 18  ·  Unread 11  ·  Reading 2  ·  Finished 5
```

Four states, no new storage — §8.2's own `storyReadState` already answers it
per story, and a series takes the state of its `seriesStanding.current`. The
counts matter as much as the filter: they are the only place the app says how
much there is, which is the question a learner asks before they commit to a
level.

**Ordering within a level**, once filtering exists: in progress first, then
unread shortest-first, then finished. Shortest-first among the unread because
picking is the hard part and the cheapest thing to try is the right default;
finished last because it is a re-read shelf, not a to-do list.

**A list with cover thumbnails, NOT a grid of tiles.** This section originally
proposed a two-column cover grid with the blurb moving to a tap, and building
it settled the question the other way — on the grid's own stated reason. The
blurb is what makes a card pickable; a two-column tile at phone width has
nowhere to put it, and hiding it behind a tap means choosing between stories
you know nothing about. So a card is a row: a 54px cover, then the title,
blurb and status. The cover earns its place as a way to recognise a story you
have seen before, which is what a shelf is actually for, and that job does not
need the cover to be large.

**Deliberately not proposed**: genre tags, search, favourites, and a
recommendation rail. Each is defensible and each adds a second axis to a
screen whose whole job is "pick something and start reading". The level strip
plus a read filter is already two. Revisit when the corpus is past a hundred,
not before.

---

### 8.8 Pictures

Two placements. Inline art supports both flat SVG and painted WebP. The
17 September Kasa Jizō pilot prioritises cover-quality artwork over the
original SVG-only budget; existing SVG stories remain supported.

| | Cover | Inline illustration |
| --- | --- | --- |
| Where | the library tile | between paragraphs |
| Format | **WebP** file, ~480×640 | **WebP** file, normally 960×560; or embedded flat SVG |
| Budget | ≤ 60 KiB | WebP ≤ 150 KiB each, ≤ 450 KiB per story; SVG ≤ 8 KiB each, ≤ 60 KiB per story; ≤ 6 pictures total |
| Why | texture and colour | paintings for expressive scenes; SVG for simple theme-aware drawings |

Both budgets are enforced by `tools/build_story_data.mjs`, not trusted: art is
the one part of a story whose cost is measured in bytes a phone has to fetch,
and "keep it small" is not a rule unless something checks.

The first SVG trials saved bytes but simplified faces, hands and materials
too far for the desired quality. Paintings therefore stay raster rather than
being traced into complicated SVGs. The build reads actual WebP dimensions,
rejects animation, and limits each edge to 1920 pixels and total pixels to
1920×1080. Painted colours stay the same in both themes, as covers do.

**Six rules that keep it cheap.** The honest answer to "will pictures make the
app slow?" is *no, if these hold, and yes if any of them is dropped*:

1. **Nothing reflows on image load.** Every slot is an `aspect-ratio` box that
   reserves its space before the bytes arrive. §8.3 already forbids the reader
   reflowing on *interaction*; this extends the same rule to *loading*. An
   image pushing the paragraph down under someone's thumb mid-sentence is
   worse than no image at all, and it is the single most likely way this
   feature makes the app feel broken.
2. **`loading="lazy"` and `decoding="async"` on raster images.** Browsers
   fetch images as they approach the viewport; async decoding is a hint to
   avoid holding up surrounding text. No story paintings enter the app-shell
   precache. Pictures off creates no image elements or new image requests.
3. **Inline art sits between paragraphs, never inside one.** Anything else
   disturbs token tap targets, ruby layout, and the `IntersectionObserver`
   paragraph accounting §6.3 depends on for exposure.
4. **Failures degrade to nothing.** A failed image removes its figure, with
   no broken-image icon or lingering gap. Pictures off removes all figures.
   While an image is still loading, its blank space stays reserved to avoid
   moving text on successful arrival; the text never waits for the image.
5. **A per-device `Pictures: On/Off`** in reader settings, in `localStorage`
   beside text size (§8.4) — the same reasoning: a "right now" preference, not
   a fact about the learner.
6. **The pictures are decorative, and say so** — `alt=""` on a cover,
   `aria-hidden` on an inline figure. See "Alt text" below; this replaces an
   earlier draft of this rule that called for careful descriptions.

**Inline SVG is embedded; painted illustrations and covers stay files.** Art is
*authored* as files under `assets/stories/<id>/` either way — pleasant to edit,
and where a designer would expect it — but an SVG illustration's markup is
copied into `story-<id>.js` at build time. **An SVG
referenced by `<img src>` is an isolated document that page CSS cannot reach**,
so its colours could never follow the app's theme. Inlining also costs
one fewer request, and at ≤8KB inside a module that is 10–120KB already, the
bytes are noise. Because the markup lands in the DOM, the *build* refuses
anything executable (`<script>`, `on*=`, `javascript:`) and the reader builds
it with a real parser rather than `innerHTML`.

For painted art, a source entry `{ after, file: '01.webp' }` becomes
`{ after, src, width, height }`. The URL includes `?v=<16 hex SHA-256 chars>`
derived from the actual image bytes. Only these versioned story images,
inside this app's service-worker scope, use cache-first fetching. Replacing
an image changes its URL, so edits cannot get stuck behind an old cached
painting. Other files retain network-first behaviour. Images remain in the
current app cache for offline use after viewing; an app update can clear that
cache, and unviewed images are not promised offline. Artwork stays outside
the story body and requires an explicit `source.illustrations` credit.

Covers stay files: they are raster, they do not care about the theme, and the
shelf wants them fetched lazily one tile at a time. They are not precached by
`sw.js`, exactly as story bodies are not (§3.4); both are what a future *Keep
this series offline* toggle (§11.6) would fetch.

**Art lives OUTSIDE `body`**, addressed by paragraph index (`art.inline[]`
with an `after`). `hash` is computed over `body` (§3.5), so an illustration
stored inside it would change the hash of every story that gained one and
throw away the saved position of everyone part-way through. Adding a picture
must never cost a reader their place.

**A generated placeholder tile carries the library until art exists** — a
coloured ground derived from the story's id, with its first character on it.
This is the part that makes the whole thing tractable: the shelf looks
finished from the first commit, and real covers can arrive one story at a time
instead of being a 42-item blocker in front of §8.7. It costs no bytes and no
request, because it is painted from CSS rather than fetched.

Its hues come from a **fixed wheel of 16 evenly spaced spokes**, plus a
light/deep bit. The obvious approach — multiply a hash of the id by the golden
angle — is what that trick is *for* when indices are sequential, and useless
when they are arbitrary hashes: it put two L2 stories at 102° and 103°, which
on a shelf reads as a mistake in a way an exact repeat does not. Snapping to a
wheel means two tiles are either clearly different or exactly the same, and
exactly the same reads as a deliberate palette.

#### Alt text, and who it would be for

The pictures ship **decorative**: `alt=""` on a cover, `aria-hidden` on an
inline figure, so a screen reader steps over them. An earlier draft of this
section asked for careful descriptions instead. Three reasons it was wrong:

1. **They are decorative, in the technical sense.** An inline illustration
   shows what the paragraph beside it has just said, and a cover sits next to
   a card that already prints the story's title. The correct ARIA treatment of
   an image that duplicates adjacent text is empty alt — describing it makes a
   screen reader say everything twice, once as a summary of what the learner
   is about to read. That is a worse experience, not a more inclusive one.
2. **Japanese alt text would be a dead end.** `alt` is a plain-text attribute:
   it cannot be tapped, cannot carry a gloss, cannot be translated. Putting
   Japanese there would break this project's first rule — *a learner should
   never hit something the app cannot explain* — in the one place the app has
   no way to explain anything.
3. **It would be an accessibility claim we have not earned.** Kana Quest's
   core is irreducibly visual: tracing a stroke, recognising a glyph. The
   stories are the one part that could in principle work by ear, and the
   reader has never been tested with a screen reader — tokens are `<span>`s
   with click handlers rather than buttons, `<rt>` ruby is announced in ways
   nobody here has listened to, and the definition card is a `div`. Writing
   thoughtful alt text on top of that would describe pictures inside a reader
   a blind learner cannot navigate anyway. It would look like care and
   function as decoration.

So: is there a realistic blind user? For the quiz, honestly no. For the
stories, in principle yes — a blind learner reading graded Japanese with
VoiceOver is a real thing, and a token-per-span reader is a decent shape for
it. But the work that would serve them is making the reader navigable
(roles, labels, a keyboard path through tokens, an announced definition
card), not captioning the pictures. **Empty alt is the right answer whether or
not that work ever happens**, which is why it is not a bet on a speculative
use case.

**If pictures should ever teach, the answer is a caption, not alt text.** A
short Japanese sentence under an illustration, tokenised like every other
sentence in the app — tappable, glossed, translated — would make image-plus-
caption do real vocabulary work, and would be visible to everyone rather than
hidden in an attribute. It costs an authoring step per picture and is not
proposed now, but it is the shape that fits; a description no sighted learner
can see and no blind learner can reach is not.

**Sourcing.** AI-generated, per story, credited in `source` with the same
honesty the retellings already carry (§4.5, §12.1) — the text in this app is
LLM-written and says so, and art is not a place to be vaguer than the prose.
Two things that need settling before any of it is drawn, because retrofitting
either means redrawing everything:

- **A house style**, fixed in writing before the first cover. A library grid
  is seen all at once, and thirty covers in thirty styles reads as a ransom
  note however good each one is. One palette, one level of detail, one
  treatment of faces.
- **What an illustration is allowed to give away.** A picture at the head of a
  scene makes an unknown word guessable from context, which is precisely what
  graded reading wants. A picture of the ending is a spoiler that no amount of
  craft redeems. The rule: illustrate the *situation* a scene opens with,
  never its outcome.

---

### 8.9 Three chips, and badges for the rest (proposed, not built)

**Status: written up per the user's request on 16 September 2026, revised
16 September 2026 after the user corrected the first draft's chip count and
ordering, not implemented.** §8.7's three states (`unread`/`reading`/`read`,
§8.7's own filter row) and `storyReadState` in `src/library.js` are unchanged
so far. What follows replaces the first draft of this section: **the filter
row stays three chips plus *All*** — `unread`/`reading`/`read` keep their
existing meaning as filters — and everything finer-grained than that is a
**badge on the card**, never a fourth or fifth chip. The first draft proposed
splitting `reading` into its own chip for "currently reading"; the user
rejected that specifically — chips are for the three the learner would
deliberately filter *to*, badges are for what should just be visible without
narrowing the list.

**Two badges, both computed, neither stored as a state of their own:**

- **Currently reading.** The one story or series `continueReadingInfo`
  already picks for the **Continue reading** card (§8.2) — saved position,
  not finished, most recently touched — also carries this badge **inside the
  `reading`-filtered list**, and sorts first within it. It is not removed
  from the list just because the Continue card also shows it; the card is
  the fast path, the badge is what tells a learner scrolling the *Reading*
  filter which one to resume.
- **New.** A story that has never been opened (`unread`) and has changed —
  added, or edited — since the learner last opened **this level's** shelf
  (see below). Carries the badge **inside the `unread`-filtered list**, and
  sorts first within it, ahead of the rest of the unread band's existing
  shortest-first order.

**A third, related badge — "edited" — for a story already `reading` or
`read`.** The user's own addition to this section: *"a 'new-like' badge for
other categories if there have been edits to the story"* — because stories
do get revised after they ship, when a problem is found in one. This is a
**different comparison** from "new" above, not the same check reused:

- "New" compares a story's `updated` date (below) against **the level's**
  last-seen stamp — it answers "has anything on this shelf changed since I
  last looked at the shelf."
- "Edited" compares the same `updated` date against **that one story's own**
  last-touch timestamp — `stories.pos[id].at` for a `reading` story,
  `stories.read[id].last` for a `read` one, both already recorded (§9.1,
  §3.5) with no new storage — and answers "has *this specific story* changed
  since *I personally* read it," which is a per-story question a per-level
  stamp cannot answer. A story finished in June and quietly fixed in
  September should say so, even if the learner reopened that level in July
  for something else entirely and its per-level stamp moved on without them.

One consequence worth being explicit about: **a hash mismatch already means
something changed** (§3.5's whole reason for existing — a saved position
clamps when `pos[id].h !== story.hash`). "Edited" is that same fact, promoted
from a silent clamp-on-resume into something the shelf says out loud before
the learner ever taps back in.

**One manifest field carries all of this: `updated`, not a separate `added`.**
`story-manifest.js` entries have no date today (§3.4's shape is `{title,
series, level, blurb, hash, length}`). A single `updated` date, stamped by
`tools/build_story_data.mjs` whenever the hash it computes for an id differs
from that id's previous emitted hash, covers a brand-new story and a revised
old one identically — both are "this content is different from what a
learner may have already seen," which is exactly what both badges are
checking, just against two different baselines (the level's stamp, or the
one story's own). No separate "date added" needed anywhere in this design.
The 42 existing stories need a one-time backfill of `updated` to **this
feature's own ship date, not their real authoring dates**, so the existing
corpus does not read as new/edited to every learner the day this ships.

**The per-level "last seen" stamp itself.** `profile.settings.storiesSeen`,
an object keyed by level id (`{ L1: 1758030000000, L2: ..., ... }`),
following §2.4's own precedent for a reading preference living in `settings`
rather than a new top-level field — the existing per-field settings merge
covers it for free, exactly as `readingLevel`, with no new merge code.
**Open question this doc is still not settling:** stamped on *entering* a
level's shelf, or on *leaving* it? Entering clears the badge the instant the
learner lands on the level that earned it, so what is new **right now** has
to be computed from the *previous* stamp and rendered before the new one
overwrites it — the same ordering hazard §6.3 works through for exposure
counting. Leaving is probably right for the same reason §6.3 settled there:
this visit still shows what changed, and only the next visit sees it as
old news. Confirmed: this stamp is **per level**, not one global "anything
new in Stories" flag — that was the first draft's open question and the
user's answer was that per-level is what they want.

**Badges, two placements, both driven by "new" only — not "edited," which is
personal to a story a learner already touched and does not belong on a
level-wide indicator:**

- **The home screen's Stories card** (§8.6) carries a small dot when any
  level has anything unread and new. Checked across every level, not just
  the learner's own, since this card is the one place seen before choosing
  which level to open at all.
- **Each level chip in the level strip** (§2.4) carries its own dot when
  *that* level has anything unread and new.

Both clear the same way "new" clears — the `storiesSeen` stamp catching up —
not a separate dismiss action.

**Ordering within a level, extending §8.7's rule — bands unchanged, only the
order *within* two of them changes:** Continue reading card first (unchanged,
§8.2), then the shelf list in §8.7's existing band order — `reading`, then
`unread`, then `read` — with the currently-reading story sorted first within
the `reading` band, and new stories sorted first within the `unread` band
(ahead of its existing shortest-first order). Nothing moves between bands;
new does not jump ahead of in-progress stories, and currently-reading does
not leave the `reading` band just for having its own badge.

**Left open, to settle before this is built, not guessed at here:**

- Stamp `storiesSeen` on entering a level or leaving it (above) — leaving is
  the leading candidate, not yet decided.
- Should an **edited** story that the learner already finished or is
  partway through also light up its level's dot on the strip, or does the
  in-card "edited" badge do that job well enough on its own once they
  reopen the level for an unrelated reason? Current proposal is the level
  dot reflects **new** only, on the reasoning above; revisit if that turns
  out to bury edits nobody happens to scroll back to.
- `sortShelf`/`shelfReadState`/`storyReadState` in `src/library.js` are pure
  functions with their own unit tests (`test/library.js`); adding the
  within-band sort keys and the two badge checks (one needs the whole
  level's shelf in view for the "is this the Continue pick" check, the other
  just one story's own timestamps) is a `src/library.js` and `test/library.js`
  change, not an `app.js` one — keeping with this file's own separation of
  shelf logic from rendering.

---

## 9. What gets recorded

### 9.1 All of it

```js
profile.stories = {
  // Read at all, and finished. Merged by union / earliest-first / max.
  read: {
    'momotaro-1': { first: 1756300000, last: 1756480000, done: 1756310000, passes: 2 },
  },
  // Where to resume. One entry per story; only the current one matters, but
  // keeping them all is a few bytes and means going back to episode 1 lands
  // where you stopped rather than at the top.
  pos: {
    'momotaro-2': { p: 4, s: 1, h: 'f3c1a0', at: 1756480000 },
  },
};
```

Plus `profile.settings.readingLevel` (§2.4) and the additional keys in the
existing `profile.exposure` and `profile.muted` maps (§6). That is everything.

`stories: {}` is added to `createProfile()` for the same reason `study`,
`unstudy`, `exposure` and `muted` all start as `{}` rather than undefined: a
missing field is the signal for a migration, so a brand-new profile must not
look like an un-migrated one. A profile saved before this feature has no
field, reads as "has read nothing", and needs no migration — only to start
recording.

### 9.2 Sync and merge

| Field | Rule | New code? |
| --- | --- | --- |
| `stories.read[id].first` | **min** — earliest wins | one small merge function |
| `stories.read[id].last`, `.done` | **max** | same |
| `stories.read[id].passes` | **max**, not sum — summing double-counts every pass already synced once, the exact trap `vocab-plan.md` §5.3 avoided for exposure counters | same |
| `stories.pos[id]` | latest `at` wins; **tie broken by the further position** | same |
| `settings.readingLevel` | existing per-field settings merge, unchanged | none |
| `exposure`, `muted` | existing `mergeExposure` / muted merge, unchanged | **none** |

One new function in `merge.js`, `mergeStories`, about twenty lines, all of it
min/max over integers — commutative and idempotent by construction, which is
the property `sync-plan.md` §0.1 cares about and the reason none of these
fields is a counter that increments.

The one judgement call is `pos`: latest-write-wins is right (it is a cursor,
and the last device you read on is where you are), but a stale write from a
device with a skewed clock could pull a learner backwards. The tie-break on
further position costs one comparison and removes the worst case.

Backup format version stays 1. Old backups load and simply have no stories;
new backups load into an older build and the field sits inert. Asserted in a
test rather than assumed, exactly as `vocab-plan.md` §8 required for vocab.

### 9.3 What is deliberately not recorded

- **Time spent reading.** Not needed for anything here, and the moment it
  exists somebody will want to show it, and then reading has a score.
- **Which words were tapped**, beyond the end card's in-memory list for the
  current session.
- **Reading speed, streaks, words-read totals.**
- **Comprehension of any kind.** Nothing measures it because nothing asks.

Each of these is cheap to add later if a real need appears. None is cheap to
remove once a learner has seen it.

---

## 10. Testing

A new `test/stories.js`, run the way the others are, over the whole shipped
corpus — the corpus is small enough that "over a sample" is not an excuse:

**Data invariants**

- Every token's `k` is kana only; `toHiragana(k)` is defined for all of it.
- Every `ruby` aligns to its `s` exactly, or is `null` — the same assertion
  vocab already makes, over a different corpus.
- Every `d` that is non-null resolves in `VOCAB_LOOKUP`.
- Every sentence has a non-empty `en`; no story has a sentence without one.
- Every story's `level` and `gram` are known values, and its content passes
  the level gate (§4.6) recomputed in the test, not merely trusted from build
  time.
- Every `source.licence` is non-empty, and every `kind: 'public-domain'` or
  `'adapted'` story names its source.
- `hash` matches the body it is stored with.
- Every manifest entry has a story file and vice versa.

**Rendering (`src/reader.js`, pure — no DOM)**

- Stage `hira` output contains no kanji and no katakana except where §5.6's
  fallback applies.
- The particle-joining rule (§5.2) produces `おじいさんは`, not `おじいさん は`.
- The stage-`kanji` window (§5.4) is per word: a word straddling the window
  edge renders wholly in kana. Checked at every boundary — frontier `'1'`
  through `'4'`, and the transition out of the window at grade 4.
- A studied kanji outside the window still renders as kanji.
- Furigana hiding obeys the four-way OR (§6.1) for a matrix of synthetic
  profiles: studied / exposure-promoted / muted / none, crossed with the
  stages.

**Exposure**

- One episode showing a word nine times accrues exactly one exposure.
- Re-reading the episode in a new app session accrues a second.
- A word at the threshold stops accruing, and its furigana is hidden.
- A story exposure writes **both** the `word:` key and the per-kanji keys
  (§6.2), and the per-kanji keys are the ones the vocab quiz then reads —
  asserted end-to-end against a synthetic profile, since this is the whole
  claim of §6.2 and it spans two features.
- A reveal of an exposure-promoted word records a strike; two demote it; a
  reveal of a study-hidden word records nothing.

**Persistence**

- `test/store.js` gains a stories round-trip through backup and merge, and
  property tests for `mergeStories`: idempotent, commutative, `passes` never
  inflated by a three-device round trip.
- A resume position whose `h` no longer matches clamps to the paragraph start
  and does not throw.
- `test/wiring.js` opens a story, taps through all three rungs, translates a
  sentence, reaches a detail screen and comes back to the same sentence.
- `test/smoke.js` gains the story manifest.

---

## 11. Open questions

1. **Is the level ladder six rungs or four?** Six is proposed because the gap
   between "110 words" and "unabridged Sōseki" is enormous. But every rung
   needs stories in it, and an under-populated level is worse than a coarse
   one. Expect L1–L3 to be where the writing goes and L4–L5 to feel thin for a
   while. Merging L4 and L5 is the obvious first correction.
2. **Does the grammar gate earn its keep?** §4.6 step 6 checks inflections and
   auxiliaries, which is the tractable half of grammar, and uses sentence
   length as a proxy for the rest. It will pass texts that are too hard and
   fail texts that are fine. The alternative — a human deciding — is what
   actually happens anyway; the question is whether the automated half catches
   enough to be worth maintaining.
3. **Should the reading level be per profile or derived?** §2.4 makes it a
   stored setting with a derived first suggestion. The alternative — always
   derive it from vocab progress — is tempting and wrong: a learner's reading
   level and their quiz progress are genuinely different things, and someone
   who reads well above their quiz level exists and should not be dragged back.
4. **Is four the right exposure threshold *for reading*?** `vocab-plan.md`
   §11.1 already flagged this as open for quizzing, and reading is the
   second-order version: meeting a word four times over four episodes is a
   thinner experience than meeting it four times in four quiz questions, or a
   richer one, and nobody knows which. Same constant, same
   raise-it-without-losing-evidence property, expect to move it.
5. **Word-keyed exposure, or per-kanji only?** §6.2 writes both. If the map
   turns out to be too large in practice, the fallback is dropping the `word:`
   key and deciding a word's furigana as "all its readings are promoted",
   which is the same decision by a slower route and costs nothing but this
   plan's own simplicity.
6. **Offline reading of unopened episodes.** §3.4 leaves stories out of the
   precache. A *Keep this series offline* toggle that fetches a level's
   episodes is easy and obviously wanted by anyone reading on a train with no
   signal; it is not phase 1.
7. **Vertical text (縦書き).** `writing-mode: vertical-rl` is one CSS line and
   about thirty interaction problems: ruby placement, the definition card's
   anchoring, the progress line's axis, and scroll direction on a touch
   device. Worth revisiting once the horizontal reader is solid, and worth
   not attempting before.
8. **Audio.** *(Since 2026-12-24 this is out of date: VOICEVOX fits, and
   three stories are narrated. See `watch-plan.md`.)* Every sentence read aloud is the single most requested feature
   any reading app has, and there is no free, offline, redistributable
   Japanese TTS of acceptable quality. The Web Speech API's Japanese voices
   exist on iOS and Android and vary from good to unusable. Not in scope; the
   data model does not block it (a per-sentence audio id would slot in).
9. **Does the end card's Add list want the kanji too?** It offers words. A
   learner who kept tapping the same kanji across three words might reasonably
   be offered that kanji. Deferred: the word list is the clear case, and
   adding a second list to that card risks it becoming the homework page a
   reading session is supposed not to have.

---

## 12. Phases

| Phase | What | Depends on | Status |
| --- | --- | --- | --- |
| 0 | **Sourcing and licence audit.** Confirm the Aozora public-domain subset and its terms in writing; pick the first six imports and the first original series; settle the L1–L3 word ceilings against the real vocab data. Mostly not programming, and the long pole — same shape as `vocab-plan.md` phase 0. | — | **Done, on a different path than planned** — see §12.1. |
| 1 | **The build pipeline.** `tools/build_story_data.py`: fugashi/UniDic tokenisation, `align_word()` reuse, `VOCAB_LOOKUP` resolution, the Aozora ruby cross-check, the level and grammar gates, manifest + per-story files. Prove it on one imported story and one written one. | 0 | **Done, substantially differently than planned** — `tools/build_story_data.mjs` (Node, not Python) reads **hand-tokenised** source from `tools/story_src/` rather than running a tokeniser: per that file's own header comment, "no morphological tokenizer is involved; the author controls every lookup unit and reading." `align_word()` is not reused either — ruby is authored per token and the build script only validates that ruby positions cover the kanji positions, not that the reading is correct. **The level and grammar gates are weaker than §4.6 specified**: the build script checks sentence-length bounds, a lookup-token-count guide, a coarse no-katakana-at-L1/L2 rule, and that every `d` resolves in the vocab manifest — but there is no automated check that a token's vocabulary is actually within its level's allowance (§2.2), and no whitelist check of `cf`'s inflection/auxiliary against the level's grammar tier (§2.3). Both gates are, in practice, authoring discipline checked by a human, not code. `vocab-lookup.js` resolution (for `d`) is real and works as designed. See §12.1. |
| 2 | **The renderer.** `src/reader.js` pure, `src/furigana.js` extracted (`vocab-plan.md` phase 8), all four stages of §5 and the §6.1 hiding rules, unit-tested with no DOM. No screens yet. | 1 | **`src/reader.js` done** (`renderSentence`, `tokenAtLevel`, `storyOccurrenceIndex`, `isTokenFuriganaHidden`, `exposureTargetsForToken`), **but has no direct unit tests** — `test/stories.js` checks story data contracts, not these functions, and no test file imports them. **`src/furigana.js` was never extracted**: `app.js`/`vocab.js` (`renderVocabWordGlyph`) and `reader.js` (`isTokenFuriganaHidden`) still carry two independent reveal-ladder implementations. Both gaps are real and worth closing before either renderer changes again. |
| 3 | **The reader screen.** `screen-reader`, scrolling, the top bar, the progress line, tap-one pronunciation. Readable end to end. First user-visible phase. | 2 | **Done** — `#screen-reader` in `index.html`. |
| 4 | **The definition card**, tap two, sentence translation, kanji/kana/word chips through to the detail screens and back (§7). | 3 | **Done** — `#reader-card` and its chips in `app.js`. |
| 5 | **The library**, the level strip, series and episodes, the home-screen **Stories** card, the level suggestion and the *make this my level* commit. | 3 | **Done** — `#screen-stories`, `suggestedReadingLevel()`, the home **Stories** card. |
| 6 | **Exposure and progress.** §6.2's dual write, the intersection-observer accrual, `profile.stories`, resume with the hash clamp, `mergeStories`, and the property tests. Separable from the screens above and worth keeping separate — its correctness lives in merge behaviour, which is testable without any UI. Exactly the argument `vocab-plan.md` phase 3a made, and it was right there. | 4, 5 | **Done** — `profile.stories` (`store.js`), `mergeStories()` (`merge.js`). |
| 7 | **The end card**, reader settings, and the source/licence line. | 4, 6 | **Done** — `#reader-end`, `#reader-settings-sheet`. |
| 8 | **Content: the free corpus.** Import and adapt the phase-0 shortlist, translate every sentence, run the gates, review by a human. Data, not code, and the phase that decides whether any of the above was worth building. | 1, 7 | **Done, differently than scoped** — 42 stories shipped (seven per level, L1–L6): 36 retellings of traditional or public-domain motifs and six original stories added on 16 September 2026, not direct Aozora Bunko imports. See §12.1. |
| 10 | **The shelf and the pictures** (§8.7, §8.8). Read-state filter with counts, shelf ordering, cover thumbnails with a generated placeholder, embedded SVG or lazy WebP inline illustrations, per-device Pictures toggle, build-enforced budgets. | 8 | **Done.** All 48 painted covers installed. `ari-to-hato` and `neko-no-ie` each have two SVG pictures; `kasa-jizou` has three painted WebP pictures. |
| 9 | **Content: our own series.** The first serialized L2 run, then L1 and L3. Ongoing, and the point of the whole feature. | 8 | **The machinery is done; the content is not.** Chapters are wired end to end — `src/library.js` groups a series and tracks its standing, the build validates series integrity, the library renders a series as one expandable card, the reader captions itself `title · 2/3`, the end card offers the next chapter, and opening one prefetches the next during idle time. No shipped story yet has more than one part: two (`fushigi-no-kuni-no-alice`, `oz-no-mahoutsukai`) carry a `series` tag naming the work they adapt, but each is `of: 1`, a single complete part, and the library lists those as standalone. Writing an actual serialization is what remains. |

### 12.1 How sourcing actually landed, versus §4's plan

§4 planned two distinct tracks: importing/adapting Aozora Bunko texts for the
upper levels, and authoring an original serialized series for L1–L3. What
initially shipped instead, across all six levels, was a third thing neither section
anticipated: **36 standalone original retellings of traditional or
public-domain-motif stories** (grown from an initial 24 — four per level — to
30 via `29cef88`, and then to 36 by a later round that again added one story
per level), and three of them — Momotarō, Urashima Tarō and the Jizō who are
given straw hats — are actually Japanese in origin (the original 24 had only
Momotarō; Urashima Tarō came with `29cef88`, かさじぞう with the sixth-story
round). The other 33 are Aesop's fables (The Ant and the Dove, The Ant and the
Grasshopper, The North Wind and the Sun, The Lion and the Mouse, The Crow and
the Pitcher, The Town Mouse and the Country Mouse, The Boy Who Cried Wolf, The
Hare and the Tortoise), a Russian folk tale (The Giant Turnip), two from the
Arabian Nights (Aladdin, Ali Baba and the Forty Thieves), and Western fairy
tales and literature (Cinderella, Goldilocks, Hansel and Gretel, Jack and the
Beanstalk, The Three Little Pigs, Rapunzel, Little Red Riding Hood, Beauty and
the Beast, The Bremen Town Musicians, Snow White, The Little Mermaid, Around
the World in Eighty Days, Gulliver's Travels, Pinocchio, Robinson Crusoe,
Treasure Island, Dracula, Frankenstein, Alice in Wonderland, The Wonderful
Wizard of Oz, The Strange Case of Dr Jekyll and Mr Hyde, The Adventure of the
Speckled Band) — told in Japanese, but not drawn from the Japanese-language
public domain §4 was written around. Each carries `source.kind: 'adapted'`, is
credited `Retold by` an LLM (recorded per-story in `source.by`), and
`source.notes` states plainly that it is "an original graded retelling based on
familiar public-domain motifs rather than a particular literary edition." The
six added in `29cef88` (The Ant and the Grasshopper, Urashima Tarō, Jack and
the Beanstalk, The Little Mermaid, Robinson Crusoe, Dr Jekyll and Mr Hyde —
one per level) are all credited to Claude Opus 5, like `momotaro-1` and
`usagi-to-kame` before them; the six added in the sixth-story round (The Crow
and the Pitcher, かさじぞう, Rapunzel, Ali Baba, Gulliver's first voyage, The
Adventure of the Speckled Band) are credited to Claude Opus 5.

On 16 September 2026, six original standalone stories brought the total to
42: 猫の家 (L1), 二つのお弁当 (L2), 旅する傘 (L3), 最後の渡し船
(L4), 一日だけの本屋 (L5), and 宛先のない返事 (L6). These have
`source.kind: 'original'` and are credited `Written by GPT-6 Astra`. Their Japanese
prose and English translations were written for Kana Quest; no published
work was adapted. Scene maps and the final prose are in
`tools/story_src/new-stories-2026-09-16.md`.

Two of the sixth-story round also record a deliberate omission in `source.notes`
rather than leaving it silent: `ali-baba` drops the dismemberment of Kasim's
body, and `madara-no-himo` drops Doyle's travelling-people subplot, a red
herring that rests on a slur. Both are cuts, not changes to the plot that
remains.

This is a defensible middle path — the motifs are old enough to carry no
copyright, and every text and translation is original to Kana Quest, same as
an authored series would be — but it is not what §4 argued for, and it is
worth being honest about the gap in what it bought:

- **No Aozora import happened.** The ruby cross-check in §4.6 step 4, which
  exists specifically to validate a tokeniser's reading of *real* transcribed
  Japanese, has nothing to check against for a piece with no Aozora source.
- **§4.5 used to say every episode was "read by a person who knows Japanese
  before it ships". That was never the real standard**, and the line has now
  been corrected rather than left standing as an outstanding task. That
  pre-ship native-speaker review has never run as a gate — not for AI-retold
  content and not for anything else. What happens instead is an
  occasional spot check after a story is already live, plus learner reports
  through the feedback button. This is a deliberate choice about where the
  effort goes, not an omission; `story-writing-guide.md` §8 now says so
  directly. It does mean the structural gates and the author's own discipline
  are the whole of the pre-ship review.
- **The build pipeline is a bigger departure from §4.6 than the sourcing
  alone.** `tools/build_story_data.mjs` does none of fugashi/UniDic
  tokenisation, `align_word()` reuse, or an automated vocabulary/grammar
  level gate — its own header says plainly "no morphological tokenizer is
  involved: the author controls every lookup unit and reading." What it
  actually checks is structural (translation present, ruby covers every
  kanji, `d` resolves, sentence-length and token-count bounds, a coarse
  katakana rule) plus the same story-writer diligence
  `story-writing-guide.md` asks a human to bring. The stories pass
  `test/stories.js` because that test checks the same structural properties,
  not because a tokeniser verified the Japanese.

None of this is a defect that needs fixing before the feature can be used —
the reader works, the stories read fine, and the licensing is sound. It is a
plan/reality gap worth knowing about before writing the next story, and before
citing this document as a description of *where the current 42 stories came
from*.

Phases 3 and 5 can land in either order, but 3 first makes a better demo of
itself: one hard-coded story that reads beautifully is more informative about
whether this feature is any good than a library with nothing in it.

Phase 6 is the one that could be tempting to fold into 3 and 4. It should not
be — a reader that renders correctly and records nothing is a coherent, useful
thing to have shipped, and the recording half is where the subtle bugs live.

**Per this repo's convention:** every phase that changes what a learner sees
bumps `APP_VERSION` in `src/app.js` and `VERSION` in `sw.js`, and adds a
plain-language entry to `src/changelog.js` in the same commit. Phases 0, 1, 2
and 6 mostly don't; 3, 4, 5, 7, 8 and 9 all do. Phase 6 has one
learner-visible consequence that needs saying out loud in the changelog for
the same reason `vocab-plan.md` phase 3a did — *"words you've read a few times
stop showing their furigana"* reads as a bug if it arrives unannounced.
