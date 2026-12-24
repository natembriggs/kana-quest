// Plain-language, user-facing record of what changed and when — shown in
// Settings under "App version" (see renderChangelog() in app.js). Hand-
// maintained: whenever APP_VERSION (app.js) is bumped for something a
// learner or parent would actually notice, prepend a new entry here in the
// SAME commit. Purely internal changes (refactors, test-only fixes, data
// regenerations with no visible behavior change) don't need one.
//
// Most recent first. CHANGELOG[0] is always "what's new" in Settings;
// everything else sits behind "Show previous updates". `date` is when the
// entry's changes shipped — not tied to one specific lettered build (a
// single day's version, e.g. '2026-08-23c', often bundles several).
export const CHANGELOG = [
  {
    date: '2026-12-24',
    changes: [
      'New: watch a story. Three level 1 stories are now short animated episodes with spoken Japanese — 宇宙人と猫 (The Alien and the Cat), 赤いカップ (The Red Cup) and からすと水がめ (The Crow and the Pitcher). The subtitles are the story’s own words, and each one lights up as it is spoken. Tap any word to pause and see its reading, its meaning and its kanji, just as you can when reading. You can slow the voices down, hear a line again, pause after every line, or show the English. Find them under Watch in Stories.',
      'Fixed: opening a kanji or word page from a story counted everything on the screen as already read, so furigana could disappear too soon.',
    ],
  },
  {
    date: '2026-12-09',
    changes: [
      'Faster: tapping "Review N due" no longer leaves you waiting. The kanji data a review needs now starts loading in the background as soon as the button appears — on the results screen after a session, and on the kanji menu — so by the time you tap it, it is usually already there. Definition and Yomi reviews also skip the stroke-order data they never show, which was about a third of what they used to download.',
    ],
  },
  {
    date: '2026-11-11',
    changes: [
      'New: you can change how strict the stroke checking is without leaving writing practice. A row of buttons under the drawing box — Gentle, Easy, Normal, Neat, Strict — changes it straight away, and the next stroke you draw is checked at the new level (strokes you have already drawn stay). And if the same stroke gets rejected twice in a row, a "Too picky? Switch to Easy" button appears right under the message, so a kanji you know isn\'t marked wrong over a slightly misplaced stroke. It is the same setting as Writing strictness in Settings, so changing it in one place changes it in both.',
    ],
  },
  {
    date: '2026-10-19',
    changes: [
      'New: painted covers for all six new stories — The Alien and the Cat, Yuki the Little Dragon, Tree Number Three, The Balls in the Shed, The Seventh Friday and The Night the River Opened.',
    ],
  },
  {
    date: '2026-10-18',
    changes: [
      'New: six original stories, one at every level, each in a kind of story the library didn’t have yet. Level 1: 宇宙人と猫 (The Alien and the Cat), in which an alien asks Shun’s family who the King of the Earth is. Level 2: 小さいりゅうのユキ (Yuki the Little Dragon), who can only breathe snow until a very hot day. Level 3: 木その三 (Tree Number Three), a school play saved by a boy playing a tree. Level 4: 物置のボール (The Balls in the Shed), a mission to rescue a football from the scary neighbour’s garden. Level 5: 七回目の金曜日 (The Seventh Friday), in which Chisato lives the day of the choir contest again and again. Level 6: 川開きの夜 (The Night the River Opened), a fireworks-maker’s daughter in old Edo. Every sentence has its own English translation and tappable word explanations.',
    ],
  },
  {
    date: '2026-10-08',
    changes: [
      'Fixed: the credits at the end of a story no longer show behind-the-scenes notes about how the pictures were made, just who wrote the story and who made the art.',
      'New: a painted cover for The Seventh-Floor Pet Sitters, showing Kotone and Hayato meeting their first customer and her blue budgie. The book keeps its cover as you move through all five chapters.',
    ],
  },
  {
    date: '2026-10-05',
    changes: [
      'Fixed: ぢ/ヂ and づ/ヅ now use “dji” and “dzu” consistently in lessons, reading quizzes and writing prompts. Their detail pages explain how they are pronounced and typed. Other kana and compound sounds also explain pronunciation differences and alternative keyboard spellings.',
    ],
  },
  {
    date: '2026-10-04',
    changes: [
      'New: 七階のペットシッター (The Seventh-Floor Pet Sitters), an original level 3 story in five chapters, and the first level 3 story told in chapters. Hayato, eight, wants a puppy, but Mum says he can’t even remember to feed a goldfish. So he and his big sister Kotone spend the summer holidays looking after the neighbours’ pets in their block of flats: a budgie that learns the wrong words, an old dog who won’t be hurried and a cat who vanishes. By the end of the summer, Hayato has changed his mind about the puppy. Every sentence has its own English translation and tappable word explanations.',
    ],
  },
  {
    date: '2026-09-28',
    changes: [
      'Changed: for kanji and vocabulary, “📈 My progress” now sits at the top next to Review and Learn, instead of on the card further down the page.',
      'New: choose the order you learn kanji in, with the new buttons above the grade list. School grade is still the default. JLPT teaches N5 up to N1 (there is no official JLPT kanji list, so these are Jonathan Waller’s widely used estimates). Kanji Trail follows school grades, but teaches a kanji before any kanji built from it — so 成 (turn into) now comes before 城 (castle), whose hint is “earth beside turn into”, and 寸 comes just before 村. You can switch at any time without losing anything you have learned. Thank you for suggesting this!',
      'New: memory hints for all 1,110 secondary-school kanji, so every one of the 2,136 jōyō kanji now has one. 958 of the new hints break the kanji into its parts — 艦 (warship) is a boat beside oversee, 峠 (mountain pass) is a mountain beside above and below — and the rest describe what the character looks like. As before, you can rewrite any hint in your own words.',
    ],
  },
  {
    date: '2026-09-27',
    changes: [
      'New: four short stories, one chapter each. Level 1 — ケーキを見てください (Please Watch the Cake): Mum asks the new robot to watch the cake, and it does exactly that. Level 2 — ゆず先生 (Teacher Yuzu): eight-year-old Yuzu teaches her seventy-year-old grandpa to swim. Level 3 — 動かない地球 (The Earth That Stays Put): Chie and her mum lose their way back to their Moon base, and she finds it by knowing the lunar sky. Level 6 — 近道 (The Shortcut): a seventeen-year-old takes his little brother up a mountain and has to decide how to get them both down.',
      'Changed: stories at every level can now use katakana words such as ライオン, ケーキ and ロボット, instead of avoiding them. The Lion and the Mouse now calls its lion ライオン rather than しし. Until you start katakana, a katakana word always shows its reading in hiragana above it, however many times you have seen it.',
      'New: 影ふみ (Shadow Tag), an original level 4 story in five chapters — with real magic in it. Grandma says never to play shadow tag on the shrine steps while the sun is touching the mountain. Haru and her little brother Sora play anyway, and a boy in an old straw hat joins in, steps on Sora’s shadow and runs off with it. The next morning Sora has no shadow, and one by one people start to forget he exists. Haru has until the third sunset to get it back, and the only clue is an old photo of Grandma with one shadow too many. Every sentence has its own English translation and tappable word explanations.',
    ],
  },
  {
    date: '2026-09-26',
    changes: [
      'New: painted illustrations now appear in chapters 1–3 of The Three Bells and chapters 4–5 of The Lanterns of the Hidden Valley.',
      'Fixed: the Next button stays within reach while you learn, even when a character’s detail card is taller than the screen.',
    ],
  },
  {
    date: '2026-09-25',
    changes: [
      'New: “📈 My progress”, next to “View set overview” on every course. It charts how many kana, kanji or words you have at each level — added, started, learning, doing well and well known — over the past week, month, year or all time, for one mode at a time. Kanji and vocabulary can show everything or one grade or level. Tap a level above the chart to show or hide its line, and tap or drag across the chart to see the numbers on any day.',
      'New: goals. Set a number for any level on My progress and it appears on the chart as a dashed line, with no deadline. When you reach it you get a celebration — at the end of the session that got you there, or when you next open My progress — and it is listed under Milestones with the date. Hiragana and katakana come with goals already set: half of the script and all of it, at every level.',
    ],
  },
  {
    date: '2026-09-24',
    changes: [
      'Changed: on a device with only one profile, the app now opens straight into it instead of stopping at the profile picker first. “Switch profile” still takes you to the picker.',
      'Faster start-up: the app downloads less before it opens, and no longer downloads itself again every time you open it.',
      'Fixed: when an update arrives, the app no longer restarts in the middle of a lesson, a quiz or a story. It waits until you are back on the home screen.',
      'Fixed: the app now keeps everything it needs to start offline after an update, not just most of it.',
      'Fixed: 36 common words were missing from Vocabulary, including 旅行, 海外, 予約, 観光, 給料 and 留学. They were in topics too small to show, and dropped along with them. They are now in the Kanji words and Common words lists, and 印 and 往復 in stories open their vocabulary pages. 旅, 机, 王, 漢字 and 大事 move from “From stories” to the lists they belong in; your progress on them is kept.',
      'Fixed: なる now means “to become”. The word list had it as a rarely used なる meaning “to bear fruit”, so tapping なった or なって in a story opened the wrong meaning. そう is fixed the same way: it now means “so; like that” instead of the 〜そう ending (“looks like”). Your progress on both words is kept, and their example sentences now use the right meaning.',
      'Fixed: two more wrong readings in stories. In Goldilocks and the Three Bears, 三つ is now read みっつ (it said さんつ), and in Dracula, 帰国 is now read きこく (it said かえこく). Tapping either word opens its vocabulary page as before, and you keep your place in both stories.',
      'Changed: we checked every story for words that are rare, old-fashioned or unnatural, so you spend your effort on Japanese you will meet again. In The Lanterns of the Hidden Valley the old word 帳面 (a ledger) is now ノート. Snow White now has a 魔法の鏡 and 七人の小人 instead of マジックミラー and ドワーフ, Frankenstein makes a 怪物 rather than a モンスター, and the Bremen animals join a 音楽隊. About 100 sentences in 18 stories changed, including six wrong readings (宝石 is ほうせき, 一週間 is いっしゅうかん). You keep your place in every story.',
      'New: a “From stories” group in Vocabulary, with 954 words you meet in the stories that were missing from the word list — everyday words like ここ and みんな, and story words like 提灯 and 魔女. Tapping one of these words in a story now opens its full vocabulary page.',
      'New: from chapter 2 onward, a “← Chapter 1” (and so on) button at the top of the story takes you back to the chapter before.',
      'Changed: at the end of a chapter, you now go straight to “Read chapter 2 →” (or whichever comes next) and “Back to stories”, with a note that the story continues — no more “Finished reading!” button that made it look like the story was over.',
      'New: painted covers for The Red Notebook and The Last Lesson. Each book keeps its cover as you move through all five chapters.',
      'New: “The Last Lesson” (最後のお手本), a five-chapter mystery at Level 5. Mio’s late grandfather taught calligraphy, and he has left her a trail of clues across town, each one a kanji to take apart into smaller pieces. You can solve them along with her. Someone else is following the same trail.',
      'New: 赤いノート (The Red Notebook), a five-chapter Level 4 suspense story. A notebook in the library predicts that a school bus will stop at a bridge. When Mika prevents that danger, the writing changes—and her younger brother is still on the bus. Each chapter has sentence translations and word explanations.',
    ],
  },
  {
    date: '2026-09-23',
    changes: [
      'New: Kana Quest has moved to its new home, Kanji Trail at kanjitrail.com. If you still use the old address, a box on the home screen now walks you through bringing your progress across, step by step — either with a sync code for one learner (shown right there in the box), or with a progress file that brings every learner on the device at once. The old site keeps working until you have finished.',
    ],
  },
  {
    date: '2026-09-23',
    changes: [
      'New: a “Written by” row on the Stories shelf. Tap a writer to show only their stories at that level, with how many each one wrote — handy if you find you prefer one model’s style or find it easier to read. Your choice stays as you move between levels until you tap Anyone.',
      'Changed: story credits now name the exact AI model that wrote each story. Stories that said “GPT-6” now say “GPT-6 Astra”, “Sol 5.6” is now “GPT-5.6 Sol”, and “Claude Opus 5.0” is now “Claude Opus 5”. Different models write in noticeably different styles, so if you find you like one model’s stories best, the credit tells you which ones to look for.',
      'Fixed: chapter books on the Stories shelf now sit in the grid like every other cover, at the same size, instead of taking a whole row and leaving a gap beside the story before them. Their covers also show the Japanese title over the English one, with which chapter you are on.',
      'New: the “⇄ Compare with a similar kanji” button on a kanji’s page now has a search box under its suggestions. If you misread one kanji as another in a story or quiz, open the one you misread, tap Compare, and search for what you thought it was — by the kanji itself, its meaning, or a reading — then tap it to see the two side by side. It searches every kanji, not just the ones you are studying.',
    ],
  },
  {
    date: '2026-09-22',
    changes: [
      'Changed: the panel that opens when you tap a word in a story is now dragged rather than tapped. It opens showing the word and its reading, with the word “Definition” half cut off along the bottom edge — drag the panel up and the meaning comes into view, with “Translate this sentence” half showing underneath to say there is more. Drag further for the rest, or down to put it away. Wanting only the meaning no longer means opening the whole thing, and tapping a word to check its reading still never gives the meaning away first.',
    ],
  },
  {
    date: '2026-09-22',
    changes: [
      'Changed: review scheduling now spreads review dates out a little instead of always picking the exact same day. Previously, items reviewed together in one session (like a big study session) could all come due again on the exact same future day, leading to a pile-up of reviews after a quiet stretch. Review dates now land within a small window around that day instead, so the daily review count stays steadier.',
      'Fixed: tapping a word in a story to reveal its furigana sometimes did not respond, especially on iPhone, and needed several taps before it worked. The tap is now recognized right away.',
    ],
  },
  {
    date: '2026-09-21',
    changes: [
      'Fixed: the Stories shelf could go completely blank instead of showing your stories. This happened only for a story you had bookmarked but never actually opened a reading session on since — a rare, specific combination — and it blanked the whole shelf, not just that one story’s tile. The shelf now always shows, with that story’s progress bar reflecting your bookmark.',
    ],
  },
  {
    date: '2026-09-21',
    changes: [
      'New: painted covers for The Lanterns of the Hidden Valley and Three Bells — a lantern-lit path into the mountains and a sand road to an island bell tower. Each cover stays with its story across all five chapters.',
    ],
  },
  {
    date: '2026-09-21',
    changes: [
      'Fixed: kanjitrail.com now always opens over a secure connection. It was possible to reach the site over an insecure one, where the browser shows a warning beside the address, refuses to save your progress reliably, and switches off syncing altogether — and anything done there was kept separately from your real progress, where the app could not see it. Any address for the site now moves you to the secure version before the app starts.',
    ],
  },
  {
    date: '2026-09-21',
    changes: [
      'New: Kanji Trail has a new app icon — an open book with ひ, カ and 字 beside a winding trail. It represents hiragana, katakana and kanji together. The same picture now appears inside the app as well, on the opening screens, in place of the plain 字 badge that stood in for it. An existing home-screen icon may keep its old picture; the app and your progress still work as before.',
    ],
  },
  {
    date: '2026-09-21',
    changes: [
      'New: Kana Quest is now called Kanji Trail, and has a new home at kanjitrail.com. It is the same app, made by the same person, with everything you have already done still here — only the name on the front and the address you type have changed. The old name covered the first fortnight of an app that now goes all the way through the 2,136 jōyō kanji, vocabulary, handwriting and the story shelf, and it also belonged to somebody else: a puzzle game of the same name has been on sale for years.',
      'Important: your progress does not move to the new address by itself. A browser keeps each website\u2019s saved data separately, and there is no way for one site to read another\u2019s — so opening kanjitrail.com for the first time will show you an empty app until you bring your progress across. When the new site is ready for everyone, this app will show you how to bring your progress over \u2014 in two steps, using either this learner\u2019s sync code or a progress file covering everyone on this device. Nothing is moving yet, and this address keeps working exactly as it does now in the meantime.',
    ],
  },
  {
    date: '2026-09-21',
    changes: [
      'Improved: sending someone a link to the app now shows a proper preview. Pasting the link into a message, or finding the app in a search engine, used to show nothing but the bare address and the words “Kana Quest”, which told a parent who had never heard of it absolutely nothing. It now says what the app is — hiragana and katakana from scratch, all 2,136 jōyō kanji, handwriting and illustrated stories with furigana — along with the app’s icon. Nothing inside the app has changed.',
    ],
  },
  {
    date: '2026-09-21',
    changes: [
      'New: 三つの鐘 (Three Bells), an original level 4 adventure in five chapters — the first level 4 story that runs as a series. Riku spends the summer with his aunt in a fishing town where a road of sand reaches a small island at low tide, and the tide table on her shop wall has been changed in pencil. A stranger is given the wrong time, walks out anyway, and does not come back. What Riku and Chika find on the island is a bell nobody has rung in forty years, a rope broken short, and a name scratched into the floor. Every sentence has its own English translation and tappable word explanations, and every chapter ends somewhere you will want to know what happens next.',
    ],
  },
  {
    date: '2026-09-20',
    changes: [
      'Improved: 隠れ谷の灯り (The Lanterns of the Hidden Valley) has been edited end to end so each sentence follows the one before it. Chapter one no longer mentions a station Aoi was never at, she now actually arrives at her grandmother’s house before the veranda scene, and the boy in the fox mask asks the cousins to come with him instead of the story simply cutting to them setting off. Later chapters explain where the water is rising from, who the woman waiting at the gate is, and why Ren is the one sent back for help. Thirty-six sentences were added or rewritten across the five chapters; the story is the same, with the gaps filled in.',
    ],
  },
  {
    date: '2026-09-20',
    changes: [
      'New: 隠れ谷の灯り (The Lanterns of the Hidden Valley), an original level 5 adventure in five full-length chapters. During Obon in a mountain village in Nagano, Aoi and Ren follow a fox-masked guide into a forgotten valley. A mysterious lantern, an unfinished song and a sixty-year-old promise lead them through a festival of memories and across a river of fading light. Every chapter includes sentence translations and tappable word explanations.',
    ],
  },
  {
    date: '2026-09-20',
    changes: [
      'New: Kana Quest now remembers what you answer instead. Getting 上 wrong used to record only that you got it wrong; it now also records that you picked 入 — so “kanji I mix up” is something the app knows rather than guesses. At the end of a session, any pair you mixed up gets its own button under “Practise N missed”, opening the two side by side. On a kanji’s own page, the ⇄ Compare list now puts the ones you have actually answered instead right at the top, ringed and labelled “mixed up”, ahead of the ones that merely look similar. This works in every quiz — kanji meanings and readings, vocabulary, kana and writing — and everything stays on your own device and syncs with the rest of your progress.',
    ],
  },
  {
    date: '2026-09-20',
    changes: [
      'New: you can now put two kanji side by side. Get a kanji’s meaning question right and the other three answers stay tappable — tap one and the kanji behind that meaning comes up next to the one you were just asked about, with both meanings, both readings, what each is built from and both hints. The parts they have in common are ringed on both sides, and a line underneath says what the difference actually is (“Both are built from 田 (rice field). The difference: 町 has 丁 (nail), while 男 has 力 (strength).”). Asked for by a learner who wanted to see the kanji behind a wrong answer.',
      'New: any kanji’s own page now has a “⇄ Compare with a similar kanji” button, which offers the kanji you are most likely to mix that one up with — ones sharing a part, ones that sit inside it, ones meaning or sounding much the same — picked from what you are actually studying plus the rest of its grade. Tap one for the same side-by-side view.',
    ],
  },
  {
    date: '2026-09-18',
    changes: [
      'Painted covers for all six newest stories: The Wind and the Hat, The Egg Errand, The Clock That Was Five Minutes Fast, Waiting for the Morning Glories, Bread at Half Past Four, and The Tide Road. All 48 stories now have cover art.',
    ],
  },
  {
    date: '2026-09-18',
    changes: [
      'New: five more original stories, one at every other level. 風と帽子 (The Wind and the Hat, level 1): the wind blows Taro’s hat into a tree. たまごのおつかい (The Egg Errand, level 2): Mio’s first errand on her own, and a lost note. 五分早い時計 (The Clock That Was Five Minutes Fast, level 3): why Satoshi has never missed a train. 四時半のパン (Bread at Half Past Four, level 5): a night-shift nurse and a bakery that is never open when she passes. 潮の道 (The Tide Road, level 6): a father, an island, and a road that appears twice a day. The library now has 48 stories, eight per level.',
    ],
  },
  {
    date: '2026-09-18',
    changes: [
      'New: a new original story at level 4, 朝顔を待つ朝 (Waiting for the Morning Glories). Kenta’s summer homework is a morning glory diary, but his plant never seems to flower while everyone else’s does. The library now has 43 stories.',
    ],
  },
  {
    date: '2026-09-18',
    changes: [
      'New: painted covers for Rapunzel, The Little Mermaid and Pinocchio complete the story library. All 42 stories now have cover art.',
    ],
  },
  {
    date: '2026-09-17',
    changes: [
      'New: stories now have a bookmark. A small marker follows you down the page as you read, and when you come back it takes you right back to the sentence you stopped at. Tap a word and the bookmark jumps there too. To put it somewhere yourself, tap the marker and then tap where you want it — or just drag it.',
    ],
  },
  {
    date: '2026-09-16',
    changes: [
      'New: the story library is now a two-up grid of covers instead of a list of small thumbnails, so covers finally have room to be seen. Tap a corner icon to flip it open and read the description without leaving the shelf.',
    ],
  },
  {
    date: '2026-09-16',
    changes: [
      'New: painted covers for 39 stories in the library. Rapunzel, The Little Mermaid and Pinocchio still have coloured tiles for now. Covers load as you browse, and the Pictures setting lets you turn them off.',
    ],
  },
  {
    date: '2026-09-16',
    changes: [
      'New: every story now has a cover, so the library is something you can recognise things in rather than a wall of text. Most are coloured tiles for now, generated from the story itself; real drawings will replace them one at a time.',
      'New: a filter above the story list — All, Unread, Reading, Finished, each with a count — and the list now puts what you are part-way through at the top, then what you have not started (shortest first, so there is always something quick to try), then what you have already read.',
      'New: stories can have pictures in them. ありとはと (The Ant and the Dove) has the first two. They sit between paragraphs, never push the text around as they load, and they follow light and dark mode. If you would rather just read, turn them off under ⋯.',
      'New: six original stories, one at every reading level: A House for the Cat, The Two Lunch Boxes, The Travelling Umbrella, The Last Ferry, A Bookshop for One Day, and A Reply with No Address. The library now has 42 stories, seven per level, with word meanings, readings, and an English translation for every sentence.',
      'Fixed: on a phone, a story could slide off the side of the screen as you read it \u2014 lines of Japanese ran past the right edge, so you had to drag the page sideways to reach the end of a line and drag it back for the next one. It only happened before you had started learning kanji, when stories still put spaces between the words: those spaces were being tucked inside the little groups the app holds together so that \u3002 and \u300d never begin a line, and a space in there cannot be a place to wrap, so row after row of words welded into one line far too long for the screen. Lines now wrap where they should, and the page stays put.',
      'Fixed: \u30c9\u30e9\u30ad\u30e5\u30e9 (Dracula) still had that sideways-scrolling problem after the fix above, for a different reason \u2014 a handful of its words were really whole clauses bundled together as one unbreakable \u201cword,\u201d up to 29 characters long and wider than a phone screen has room for on a single line. Those are now ordinary words, each with its own meaning a tap away, like the rest of the story already had.',
      'Changed: the "Read" card on the home screen is now "Stories", marked 話 instead of 読. Reading is what you do on every other card too — kanji have readings, words have readings — and "Read" sat one word away from Yomi, the kanji course\u2019s own reading mode. Nothing about it works differently.',
      'New: stories can now come in chapters. A book with more than one chapter shows up as a single card saying which chapter you are up to, with an "All N chapters" button to see the whole list and jump anywhere in it — nothing is locked. Finishing a chapter offers the next one straight away, and the app quietly fetches it while you read so it opens instantly, even with no signal.',
      'New: every story card now says whether you have read it, how far through it you are, or nothing at all if you have not started — so the library finally answers the first question anyone asks a shelf.',
      'New: katakana in a story now shows its hiragana above it, the same way kanji already did — コーヒー with こーひー over it, 白ウサギ with しろ and うさぎ. Until now the app had no way to help with katakana at all: if you had learned some kanji but hadn’t got to katakana yet, every kanji came with its reading and every katakana word came with nothing. The hiragana fades away word by word as you learn the characters in it, and a tap always brings it back.',
      'Changed: stories can now use katakana from level 2 up, where before it was banned below level 3 — and stories at level 3 and above no longer have to include katakana to be allowed in. That rule was the reason every story above level 2 was a Western tale with Western names in it; Japanese folk tales can now sit anywhere on the ladder.',
      'Fixed: leaving a story — with the reader’s own back button — used to snap the library back to your own reading level, even if you had been browsing a different one. Browse to Level 3, read something there, and going back dumped you at Level 1 instead of leaving you on Level 3. The library now stays wherever you left it for the rest of that visit to Stories.',
    ],
  },
  {
    date: '2026-09-14',
    changes: [
      'Fixed: tapping "Learn 5 next" added those 5 to your study list before showing you any of them, so if you opened a grade by mistake and backed straight out, all 5 stayed on the list as "added, waiting to learn" — invisibly, and forever. Worse, the app teaches whatever is waiting before it moves on through the grades, so those strays jumped the queue ahead of the grade you were actually working through, every single time you sat down to learn something new. Backing out of a lesson now hands back whatever it hadn\u2019t taught you yet. Anything you answered, you keep.',
      'Fixed: if 2 things were waiting and your settings said learn 5 at a time, the app quietly enrolled 3 more to fill the gap — under a button that said "Learn 2 waiting". Waiting now means waiting: it teaches the 2 you asked for and stops. Only when nothing at all is waiting does "Learn 5 next" reach into the grades for a fresh batch, always starting from the earliest grade you haven\u2019t finished.',
      'New: a "See the N waiting to learn…" button on the home screen, whenever anything is waiting. It opens one list of everything you have added but not yet started, across every grade at once — the first time that list has been visible anywhere — with "Select all N waiting" and Remove to clear the lot in three taps.',
      'New: "Choose what to study" on a set overview now works both ways. Tapping something already on your study list used to be refused; it now ticks it for removal, so you can add and take away from the same screen. Taking something off keeps everything you had already learned about it — add it back later and it carries on exactly where it left off, rather than starting again.',
      'Fixed: on a phone with the text size turned down in Settings, tapping into a text box (like the sync code field) could suddenly zoom the whole app in, with no way to pinch back out. Text boxes now stay large enough to never trigger that.',
      'New: in "Test unlearned", a right answer no longer decides on its own that you know something. Getting one right now asks you first — "I know this!" puts it away as already known, exactly as before, and "I just guessed" beside it counts the question as missed instead, so the app keeps teaching and testing it. One in four guesses comes out right by luck, and until now the only way to stop a lucky one being filed away as learned was to deliberately tap an answer you knew was wrong.',
    ],
  },
  {
    date: '2026-09-13',
    changes: [
      'New: six more stories, one at every reading level, taking the library from 30 to 36 — six on each level strip instead of five. Level 1 gets からすと水がめ (The Crow and the Pitcher), level 2 かさじぞう (The Straw Hats for Jizō, a Japanese folk tale), level 3 ラプンツェル (Rapunzel), level 4 アリババと四十人の盗賊 (Ali Baba and the Forty Thieves), level 5 ガリバー旅行記 (Gulliver’s first voyage, to Lilliput), and level 6 まだらの紐 (the Sherlock Holmes case “The Adventure of the Speckled Band”). Every one works the same way the others do: tap any word for its meaning here, tap twice for the whole sentence in English.',
      'Changed: a kanji meaning quiz’s wrong answers used to be picked at random from the same grade, which meant a kanji built around a common radical — the water radical 氵 in 海 (“sea”), say — could be answered by spotting the radical alone, since every wrong option looked unrelated to “wet” while an easy guess like 池 (“pond”) never showed up as a decoy. Wrong answers now prefer other kanji that share a component with the answer, so recognizing the radical no longer gives the meaning away.',
      'New: pinching with two fingers used to zoom the whole page, which was easy to trigger by accident and easy not to notice you’d triggered — the app would just look slightly, confusingly bigger. A pinch now opens a "Text size" panel instead, with a slider that scales the app’s biggest text (characters, definitions, quiz questions) up to 1.5× — tap the ✕ or anywhere outside the panel to close it, and the size you pick is remembered next time you open the app.',
      'Changed: a kanji or word’s own page used to put "My study history" and the Learn definition/recognition/writing buttons right at the top, pushing the actual definition down far enough that it took a long scroll to reach on a phone. That block now sits lower down the page, past the definition, collapsed behind a "Study & history" button — tap it to open the same buttons as before. Kana pages aren’t affected; they never had this problem.',
    ],
  },
  {
    date: '2026-09-10',
    changes: [
      'Fixed: in Writing mode’s Free mode, the stroke-count text above the drawing board only appeared after your first stroke, and the board jumped down to make room for it right as you started your second stroke. The space is now reserved from the start, so nothing moves underneath you mid-character.',
      'Fixed: in Writing mode’s Free mode, the “Did you get it right?” Yes/No buttons could land below the bottom of a short phone screen, needing a scroll to answer. They’re now pinned to the bottom of the screen, the same way the Next button already was.',
    ],
  },
  {
    date: '2026-09-09',
    changes: [
      'Fixed: tapping キ for 木 (“tree”) was marked wrong, because 木’s き is a kun’yomi and the app prints those in hiragana while on’yomi like キ get katakana. Same sound, same answer — you knew the reading, and the grid was testing which of the two alphabets it had chosen to print it in. A wrong answer will no longer be one of the kanji’s own readings written in the other script, and two wrong answers can no longer be the same sound as each other, which used to put what looked like the same option on the grid twice and mark both wrong. About a third of all kanji could run into this.',
      'Fixed: the readings you get tested on and the words shown to illustrate them were judged “common” by two different rules that could disagree, so a reading could be tested on the strength of a word you never saw, while the example you did see carried no 🖊️/🗣️ “common” mark at all. Three things changed. Example words on a reading now show those marks, like the words further down the page always have — they were simply never filled in, so 独立 showed both marks in 立’s word list and neither as リツ’s example, on the same screen. Where a reading had a better-known word available, that is now the one shown (65 readings). And a kanji no longer tests a reading with no common word behind it when its other readings do have one — 玉 dropped ギョク (not one of 玉砕, 玉露, 珠玉, 玉音 is a word you would meet) and keeps たま; 257 readings across 232 kanji went the same way, including 立’s リュウ, whose only word was 建立 (“erecting a temple”).',
      'New: the readings dropped from testing above aren’t hidden — a kanji’s own page now shows them too, in a greyed-out “Other readings (uncommon)” section below its regular ones, still tappable for an example word. Tap the + beside one to add it to your own testing (it turns the same colour as the regular readings); tap the − that replaces it to take it back out. Get a kanji’s quiz question fully right and, if it has any uncommon readings, a quiet “Advanced” button appears offering the same view — every reading, common and uncommon, with the same add/remove — right there in the quiz. The button that used to be called “Advanced” in the middle of a question (it fills in the rest of that kanji’s regular readings) is now called “Test all”, so the two don’t get confused for each other.',
      'Changed: the home screen’s “Read” card matches the four course cards above it now — 読 instead of 📖, and the same plain white title instead of the browser’s default button-blue it had been showing by accident.',
      'Changed: the Read card’s subtitle now says what it actually offers — “Practice and learn naturally through stories” — instead of the vaguer “Something new to read”, and its title is the same size as Hiragana/Katakana/Kanji/Vocabulary’s above it rather than a size smaller.',
      'Fixed: in Writing mode, getting an answer wrong showed the Next button off to one side instead of centered, unlike the centered OK button you get after a right answer. Next now stays centered regardless of which of Try again / Switch mode are showing beside it.',
      'Fixed: a kanji reading review could get permanently stuck saying one was still left, even after you kept answering it correctly. If one of its readings had fallen out of the readings you’re actually tested on — most often because this week’s common/uncommon cleanup (above) moved it to "uncommon" — the kanji could never fully clear, since that reading could no longer come up to be re-answered. It no longer counts against you.',
    ],
  },
  {
    date: '2026-09-08',
    changes: [
      'Changed: the "Show next stroke" and "Show full character" buttons in Writing mode are a bit bigger on tablets (and phones turned sideways), where there’s room to spare.',
      'Fixed: on iPhone and iPad, the very first time you tapped \u{1F3A4} on the feedback form, granting the microphone could leave the app stuck with nothing to do but force it closed. The app now asks for microphone permission before it starts listening, rather than during, so the permission box can no longer wedge it — and the \u{1F3A4} button can always be tapped again to switch it off, which is what really left it looking frozen.',
      'Fixed: dictating into the feedback box ran words together at every pause — stop for a moment, carry on speaking, and “hello world” arrived as “helloworld”. Each phrase now gets its own space. (Full stops and commas are still not something a browser’s own dictation offers; your keyboard’s \u{1F3A4} key does add them, if you have Dictation switched on in Settings.)',
      'Fixed: the progress bar at the top of a kanji or writing session could fail to draw at all on some phones, leaving the ✕ and the counter but nothing showing how much of the session was left.',
      'Changed: deleting a learner now also removes their progress from the sync server, if they were syncing — previously it stayed there, unreachable from the app but not actually gone.',
      'Fixed: if a learner who is paired across two devices got deleted on one of them, the other could end up silently recreating them from its own old copy the next time it synced. Sync now stops and explains what happened instead — with a clear way to make a fresh copy here if that’s genuinely what you want.',
      'Changed: a brand-new hiragana or katakana character in Writing mode now starts with two traced passes before switching to Guided, the same fixed drill kanji already gets — previously kana skipped straight to whatever practice mode was already chosen.',
      'Fixed: 出 could still be tested on its スイ reading with no real common word behind it (出納, "receipts and expenditure") — last week’s fix for obscure kanji readings caught readings backed only by an untagged word, but not one like this backed by a single word that’s technically tagged common in the dictionary without actually being a word you’d recognize. 納’s matching トウ reading, backed by the same word, is fixed the same way.',
    ],
  },
  {
    date: '2026-09-07',
    changes: [
      'New: the set overview now has two buttons instead of one. \u201c\u2713 Mark as known\u201d is the one that was already there; beside it, \u201c\uFF0B Choose what to study\u201d lets you tick several characters and add them all to your study list at once, so lining up the next batch no longer means opening each one\u2019s own page. Both use the same tapping; what they write is the opposite \u2014 one says \u201cI have this already\u201d, the other says \u201cteach me this next\u201d. The confirm button now spells out which mode it means, too: \u201cI know the definitions of these 12 kanji\u201d rather than \u201cMark 12 as known\u201d.',
      'Changed: a kanji or word\u2019s own page used to show \u201cNot started \u2014 tap to start studying\u201d above a row of Definition / Yomi / Writing buttons, which said much the same thing twice in two different ways \u2014 and neither made clear what tapping actually did. It is now three plain buttons: \u201cLearn this kanji\u2019s definition\u201d, \u201cLearn this kanji\u2019s readings\u201d, \u201cLearn to write this kanji\u201d, each turning into \u201c\u2713 Studying its definition\u201d once it is on, with how well you know it shown right there on the mode it is true of.',
      'New: opening a character from the set overview now lets you move straight to the next one \u2014 swipe left or right, tap Previous / Next, or use the arrow keys on a computer, with \u201c7 of 202\u201d telling you where you are. Comparing two similar kanji no longer means going back to the grid in between.',
      'Changed: telling the app you already know \u201csome\u201d of a script no longer puts a checklist between you and the app. Answering the setup questions now takes you straight to the home screen; instead, the first time you open that script \u2014 and only that script \u2014 a line at the top offers to sort out what you already know. Say you know some kanji but nothing of katakana, and katakana never mentions it.',
      'New: that offer opens a much better way of ticking off what you know. Instead of one unit at a time, you get every kanji (or kana, or word) the app teaches in one continuous list, in the order it teaches them, and you simply tap the first one you DON\u2019T know \u2014 everything above it turns green in one go. Then you tap any stragglers further down that you do know. If you learnt kanji in school order somewhere else, that is two taps instead of eight hundred. The list loads more as you scroll, so it costs nothing if you stop after the first screen.',
      'New: each mode gets its own pass. Sort out Definition, and the next time you switch to Yomi or Writing the offer comes back for that one \u2014 because knowing what a kanji means is not the same as knowing its readings or being able to draw it. For Yomi, Writing and vocabulary Recall it marks things as \u201cI think I know this\u201d rather than finished, so each still comes back once for a quick double-check.',
      'Changed: while a script still has an offer outstanding, \u201cLearn 5 next\u201d no longer takes the highlight \u2014 starting from scratch is the wrong first move for someone who has just said they already know some. Once you\u2019ve been through the list, it hands the highlight straight back and tells you to tap it.',
      'Fixed: setting up a second learner in one sitting showed the first learner\u2019s answers already selected on the \u201cwhat do you know\u201d questions \u2014 so tapping \u201cStart learning!\u201d could mark a whole script known for somebody who had never said they knew it.',
      'Changed: the feedback form is now a single box — tap \u{1F4AC}, say what’s wrong or what you’d like to see, and send. It no longer asks you to pick a category or write a separate title first; we work that out from what you write.',
      'Fixed: on some iPhones and iPads, granting microphone access for voice input on the feedback form could leave the app stuck. It now gives up on starting voice input after a few seconds and lets you type instead, rather than hanging.',
      'Changed: tidied up the feedback form — it no longer says the same "what’s wrong or what would make this better" prompt twice, once above the box and once inside it.',
      'Fixed: the kanji reading quiz (Yomi) sometimes tested a reading that’s technically real but almost never actually used, just because it had some example word behind it — even when a much more common reading of the same kanji was sitting right there. It now sticks to a kanji’s genuinely common on’yomi and kun’yomi, and only reaches for a rarer one when there truly isn’t a common option to ask about instead.',
    ],
  },
  {
    date: '2026-09-06',
    changes: [
      'New: saying you already know \u201csome\u201d hiragana, katakana, kanji or vocabulary when you set up a learner now opens a \u201cWhat do you know?\u201d checklist, instead of quietly waiting for you to find your way to the right set overview on your own. It lists every unit and every mode you said you know some of \u2014 Hiragana Reading, Hiragana Writing, Kanji Grade 1 Definition, and so on \u2014 with how many are left to check on each. Tap one, tick what you know, and it hands you straight back to the list with the next one ready. Kanji and vocabulary start at the first unit and you add the next one whenever you want, so knowing twenty kanji doesn\u2019t mean being walked through eighteen grades. Nothing is compulsory: \u201cStart learning\u201d leaves at any point, the unfinished list waits on the home screen, and \u201cI\u2019ve ticked everything I know\u201d ends it for good.',
      'Changed: the course screen no longer points a learner who has just said they already know some of a script straight at \u201cLearn new\u201d. While there is still something on your \u201cWhat do you know?\u201d list for that script, the screen says so at the top, \u201c\u2713 Mark as known\u2026\u201d is the highlighted action, and both Learn buttons give up the highlight until you\u2019re done \u2014 starting from scratch on something you already know is exactly the wrong first step.',
      'Fixed: setting up a second learner in one sitting showed the first learner\u2019s answers already selected on the \u201cWhat do you know?\u201d questions \u2014 so tapping \u201cStart learning!\u201d could mark a whole script known for somebody who had never said they knew it.',
      'Changed: Writing mode now defaults to Guided practice instead of Dynamic (which picked Trace, Guided or Free per character based on how well you knew it) — Dynamic could feel confusing about which mode you were about to get. You can still choose Dynamic, Trace, Guided or Free yourself on the course screen. Separately, every brand-new kanji now gets Traced twice in a row the first time you meet it in Writing mode, then Guided once, before moving on to the next new kanji — this happens regardless of which mode you have chosen, since a first look at a kanji’s strokes is worth walking through carefully.',
      'New: the feedback form now has a \u{1F3A4} button on both the title and the "Tell us more" box, so you can dictate a report instead of typing it — tap it, talk, and tap again to stop. Uses your browser’s own speech-to-text, so it only shows up where that’s available (Chrome and Safari, on phone or computer); nothing is sent anywhere until you press Send.',
      'Changed: the "Feedback and ideas" card in Settings is now "My contributions", moved up next to Writing strictness. If you’ve sent a report, it now shows as two tappable badges — how many reports you’ve sent, and (once you have one) how many of your ideas have shipped — that open a scrollable list of everything you’ve told us. Reports that are settled read in green and sort to the top; tap a title to see what happened to it, and closed ones get a \u{1F389} you can tap for the thank-you message.',
      'Fixed: in Writing mode, the Next button (or the Easy/OK/Hard choice that replaces it) used to end up below the bottom of the screen on shorter phones, so you had to scroll down to tap it after finishing every kanji. It now stays pinned in reach at the bottom, the same way the quiz screens already work.',
      'Fixed: a kanji Definition question could offer two answers that mean the same thing in English — like 内 ("inside, within") next to 中 ("in, inside") — making it a coin flip instead of a real question. Found and fixed everywhere it happened: 5,616 pairs like it, across every kanji the app teaches.',
      'Changed: a kanji hint can now be edited by tapping the hint itself, on every screen that shows one \u2014 the detail screen, the lesson card, and the quizzes, including while a question is still open. The moment you decide a hint isn\u2019t working for you is the moment you are reading it, so that is where the tap now lands. The "Add your own hint" button is still there underneath.',
      'New: there\u2019s a \u{1F4AC} button at the top of every screen now \u2014 including in the middle of a quiz, a lesson or a writing session, which is usually exactly when you notice something. Tap it to say what\u2019s broken, suggest something the app should do, point out a reading or meaning that looks wrong, or anything else. Reports go to a private list that only the people who make the app can see \u2014 they are never public. Nothing about you is attached: no name, no badge, no progress, no sync code. The app details it offers to send along (version, which screen you were on, roughly what size your screen is) are listed in full before you send, and can be turned off. Settings has a new \u201cWhat I have sent\u201d screen showing everything you\u2019ve reported and what has happened to it since, and when something you asked for actually arrives in the app, it says thank you and names the update it landed in. All of it lives in this learner\u2019s profile, so sync and backup carry it between your devices \u2014 there is no account and no password anywhere in it.',
      'New: getting a question right now offers a choice, not just "Next" \u2014 Easy (wait longer before showing it again), OK (the usual pace), or Hard (show it again sooner). Pressing OK behaves exactly like the old Next button always did, so nothing changes if you just keep tapping through; Easy and Hard are there for when you genuinely want to say a character felt trivial or shaky. Applies everywhere a single answer is graded \u2014 kana, kanji definitions, vocabulary, and writing practice. The one exception is the kanji reading quiz, where several readings are graded independently within one round, so there is no single moment to rate.',
      'New: memory hints now cover kanji grades 4, 5 and 6 as well as 1 to 3 \u2014 586 more characters, every one of them with a hint. Most show their parts and where each part sits (\u7d79 is thread beside a small worm, \u707d is a stream over a fire); the ones that don\u2019t come apart cleanly get a hint about what the character looks like instead. As always, you can replace any of them with your own wording.',
      'New: every kanji hint can now be rewritten in your own words. Tap "Add your own hint" on a kanji\u2019s detail screen \u2014 or, when you get one wrong in a quiz, right there on the question without leaving it \u2014 and whatever you write replaces the built-in wording everywhere that kanji appears, marked with a line down the side so you can tell your words from the app\u2019s. "Use the built-in hint instead" puts the original back. Your hints are saved with your learner profile and travel to your other devices along with the rest of your progress.',
      'New: every kanji in grades 1 to 3 now has a memory hint, not just the ones built out of nameable parts. A kanji like \u72ac or \u6bcd, which doesn\u2019t come apart into pieces, gets a hint about what the character actually looks like instead \u2014 and 50 more kanji, \u5b66 and \u96fb and \u9ad8 among them, now show their parts properly where before they showed none.',
    ],
  },
  {
    date: '2026-09-05',
    changes: [
      'New: kanji made of smaller parts now show what those parts are, where each one sits, and a short sentence tying them together — 休 is a person beside a tree, 雪 is rain over a hand. Covers grades 1 to 3 for now. The breakdown appears on a kanji\u2019s detail screen and on its lesson card when you first meet it, and there\u2019s a new "\u{1F4A1} Hint" button in the Yomi, Definition and Writing quizzes if you want a nudge mid-question without being shown the answer. Any part that the app also teaches as a kanji in its own right is tappable, so you can jump straight to it and come back. Kanji that aren\u2019t built from separate parts simply don\u2019t show the panel.',
      'New: six more stories to read, one at every level from First steps through Unabridged — The Ant and the Grasshopper, Urashima Tarō, Jack and the Beanstalk, The Little Mermaid, Robinson Crusoe, and The Strange Case of Dr Jekyll and Mr Hyde.',
    ],
  },
  {
    date: '2026-09-03',
    changes: [
      'Changed: review timing now adapts to how well you actually know each individual character or word, not just a fixed doubling schedule. Something you\'ve consistently gotten right — especially with no history of mistakes — earns a longer gap before it comes back than something you\'ve struggled with, even if both happen to be at the same stage; something you keep getting wrong comes back sooner and climbs more cautiously afterward, without needing a set number of "prove it" answers first — it simply reflects how shaky that specific item still is. Under the hood, this replaces the old fixed-step schedule (and the two-miss "come back sooner" rule from earlier today, now folded into the same underlying model) with a well-established spaced-repetition algorithm; existing progress carries over based on each item\'s own history rather than starting over.',
      'New: finishing all of hiragana, all of katakana, a whole kanji grade, or every jōyō (common-use) kanji now gets its own short screen saying so, the moment the session that finishes it ends — instead of disappearing into the ordinary "Session done" summary like any other review. Shown once per set; going back over something you already finished, or re-earning something that lapsed, doesn\'t bring it back a second time.',
      'New: the kanji and vocabulary cards on the home screen now show progress against your current chunk — "Grade 1: 12/80", say, or "Everyday essentials: 34/120" — instead of the full multi-thousand-character total, which used to read as something demoralizing like "0/2825" for a brand-new learner and told an advanced one nothing useful either. Finish a chunk and the figure switches to your progress toward the full jōyō (common-use) kanji set, 2,136 characters, for kanji, or the whole vocabulary list for vocabulary.',
      'Fixed: in Writing mode, "Show next stroke" and "Show full character" used to sit right where the Next button shows up once you finish a character — so a quick tap meant for Next could land on a hint button instead, and drawing correctly would look like it hadn\'t worked. Both hint buttons now live on the left side of the screen, out of Next\'s way.',
      'New: looking up a word in a story now offers "+ Add" for spaced review right there on its definition card, at the moment you look it up — not only at the very end of the story, where "+ Add" already lived. A word already being studied shows "Studying" instead of a redundant add button, and a word this app doesn\'t teach as vocabulary shows neither.',
      'New: setting up a new learner now starts by asking where you\'re beginning from, instead of putting an adult who already reads Japanese and a child who has never seen a kana on the exact same first lesson. Three answers. Say you already use Kana Quest on another phone or tablet, and it takes you straight to the box for the code from that device (it also tells you where to find it — Settings → Sync across devices, on the device that already has the progress). Say you\'re a complete beginner, and you get a short guide: which alphabet to start with — katakana is a perfectly good first choice if you\'re heading to Japan, since borrowed words like コーヒー and ホテル become readable almost immediately — what Review, Test unlearned and Learn new actually do, why it\'s worth clearing what\'s due before learning anything new, and where the pace and strictness sliders live if the defaults feel wrong. Say you\'ve learnt some Japanese already, and it asks four quick questions instead: how much hiragana, katakana, kanji and vocabulary you already know. Answer "I can read it all" for a script and the whole thing is marked known on the spot, so you aren\'t walked through あ again ("I can read and write it all" marks the writing side too). Answer "some of it" and nothing is marked — a rough "some" can\'t say which ones — but the first time you open that set, "Mark as known" is highlighted with a line explaining why, so you can tick off exactly what you know. That prompt can be waved away for good ("Actually, I\'d like to start fresh") or put off for a few sessions ("Maybe later"). There\'s a "skip straight to the app" link on the first screen if you\'d rather not answer any of it, and it only ever appears for a brand-new learner — nobody already using the app will see it.',
      'Fixed: the vocabulary Recall quiz\'s follow-up step — picking the right kanji spelling for a word out of several similar-looking options — used to say "spell it" and "choose how it\'s spelled", which read like typing rather than picking from choices. It now says "pick the kanji" / "choose the correct kanji".',
      'New: "Mark as known" — already read hiragana, or know a kanji grade from outside the app? Open View set overview (or tap the new row under Test unlearned, or just hold down on a character), and tick what you already know — or use "Select all not started" to grab a whole unit in one go. The overview now has its own mode switcher pinned at the top, so it\'s always clear which mode you\'re ticking for and switching doesn\'t mean leaving. For Reading, Definition and Meaning — where a glance at the character is enough to judge — it marks them mastered straight away. For Yomi, Writing and Recall, where a glance can\'t tell you everything (you might know some of a kanji\'s readings without noticing you don\'t know all of them, or recognise a character without really being able to write it), the default is a softer "I think I know this": each one comes back for a quick double-check spread over the following few weeks, not all on the same day, so a big batch never turns into one huge review pile-up. An "I\'m sure" option sits right beside it if you really are certain. Either way, nothing is permanently skipped — everything still comes back for review.',
      'New: six more familiar retellings bring the reading library to four stories at every level (24 total): The Lion and the Mouse, The Town Mouse and the Country Mouse, Hansel and Gretel, Beauty and the Beast, Around the World in Eighty Days, and Dracula. As before, every sentence can be translated separately, every word is explained in context, and the upper levels include sustained katakana practice.',
      'New: one more familiar retelling at every reading level — The Ant and the Dove, The Boy Who Cried Wolf, Goldilocks and the Three Bears, Snow White, Treasure Island, and Frankenstein — brings the library to three stories at each level (18 in all). The early stories stay within their kana limits; the later ones deliberately repeat katakana names and loanwords for reading practice. Story cards now show the reteller too, before you open one.',
      'Changed: it used to be easy to accidentally re-learn things you already half-knew — tapping "Learn new" always walked a character through the slow step-by-step climb, even one you could already get right every time from learning outside the app, and "Test unlearned" (which skips that climb the moment you answer correctly) was easy to miss. Review, Test unlearned, and Learn new are now three clear rows in that order, each with a line saying what it does, with the one worth trying first highlighted — so testing what you already know comes before starting it from scratch.',
      'New: the home screen now adds up reviews due across every mode for a script, not just whichever one you last had open — a kanji card can no longer show "nothing due" while Yomi or Writing quietly has reviews waiting behind it. When more than one mode has something due, it shows the split (e.g. "Yomi 5 · Writing 2").',
      'New: switching modes (Reading ↔ Writing, or Definition ↔ Yomi ↔ Writing) now shows how many reviews are due in each one, right on the tab.',
    ],
  },
  {
    date: '2026-09-02',
    changes: [
      'Fixed: finishing a writing session on a phone showed the "Session done" screen for an instant and then started a whole new session on its own, with nobody touching the screen. The tap on Next was being counted twice — once by the button, and once again a moment later by whatever button had appeared underneath your finger by then, which on that screen is the one that starts the next review.',
    ],
  },
  {
    date: '2026-09-01',
    changes: [
      'New: 10 new stories, two each for reading levels L1, L3, L4, L5 and L6 — the library now has two stories at every level instead of just L2. All ten are original Japanese retellings of well-known tales (The Giant Turnip, The North Wind and the Sun, Cinderella, The Three Little Pigs, Little Red Riding Hood, The Bremen Town Musicians, Aladdin, Pinocchio, Alice in Wonderland, and The Wizard of Oz), each fully glossed and furigana-linked the same way the original two stories are, with real katakana practice built into the higher levels.',
      'New: every story now says who wrote it, and how, right where you can see it — "Retold by ..." at the end of the story, not just in the library. The two original stories are now credited to Claude Opus 5; the ten new ones to GPT-5.6 Sol.',
      'New: the vocabulary list has grown from 3,867 words to 6,239, and now really does cover the common words. Words like 紹介 ("introduction") — about as everyday as Japanese gets — previously had no entry to study at all, because the list was built by filling per-topic quotas that ran out long before the common vocabulary did. Every word that is genuinely common in speech or in writing now has a proper entry, with meanings, readings, example sentences and the rest.',
      'New: vocabulary can now be worked through in either of two orders, chosen with the "By commonness" / "By topic" switch on the vocabulary screen. "By commonness" is the new default: every word ranked by how often it actually turns up — in conversation and in writing together — commonest first, in tiers from "Everyday essentials" through to "Rare words". "By topic" is the old GCSE and A-level grouping, unchanged. Both cover exactly the same words, and a word remembers what you know about it regardless of which order you met it in, so switching costs you nothing.',
      'Changed: a kanji\'s "Common words" were ranked almost entirely by how often they appear in newspapers, which isn\'t the same thing as how often they\'re actually used — 具体 ("concreteness") used to lead 具\'s list even though it\'s rarely used as a standalone word, ahead of everyday words like 具合 ("condition") and 道具 ("tool"). Words are now ranked by a blend of newspaper frequency and how often they show up in real conversation (spoken dialogue and translated example sentences), and each word shows a 🗣️ and/or 🖊️ badge for whether it\'s common in speech, in writing, or both — tap either for a quick explanation in a popup, tap anywhere else to dismiss it. A written-only word like 具体 still shows up, just no longer first.',
      'New: a vocabulary word\'s own page now ends with up to three real Japanese sentences using it — furigana over every kanji in the whole sentence, not just over the word, and an English translation of all of it. Knowing that 招待 means "invitation" is not the same as having seen it in a sentence, and one sentence is often the least representative thing about a word: ご招待をありがとうございます is perfectly correct and tells you nothing about 招待する, so the three are picked to differ from each other. Idioms and proverbs are kept out — 一寸の虫にも五分の魂 ("the worm turns") teaches nothing about any word in it — except for the handful of words barely used outside one saying, where the sentence is labelled as an idiom. About one word in six has none: those are mostly rare newspaper compounds (春闘, 特殊法人) that appear in no sentence in the collection these come from, and their pages simply show nothing rather than an empty heading.',
      'New: every word inside those example sentences is tappable, not just the word being studied — tap any one of them for its reading, what it means, the dictionary word it comes from when the sentence has bent it (聞いて → 聞く), its kanji, and its own page where this app teaches it. Particles included: tap と and it says "if · and · with · used for quoting" rather than picking one of the six for you.',
      'New: once you\'ve answered a kanji, vocabulary or kana question — right before Next — the word or character on screen is tappable again, opening its own page (stroke order, every reading, common words) without losing your place in the session. A kanji or vocab word\'s example word is tappable too, with its own kanji as chips and a one-tap Add if you don\'t study it yet. Writing mode gets the same treatment: the character and its example word, both hidden while you\'re still drawing so the answer can\'t leak, appear and become tappable the moment you finish. Never offered where it would hand over an answer you haven\'t been asked for yet — a vocabulary word with its reading or spelling still to come stays untappable until that\'s answered too.',
      'Fixed: tapping a noun-plus-する word in a story, like 約束しました ("promised"), opened its kanji but not its "Word details" page. 30 such words across the stories (説明する, 心配する, 練習する and the rest) now link to their noun\'s vocabulary entry the same way any other story word does.',
    ],
  },
  {
    date: '2026-08-31',
    changes: [
      'New: reading settings has a "Show romaji" toggle, off by default — most learners reading kanji stories have outgrown it, and a story\'s reveal ladder no longer offers a romaji step at all unless it\'s turned on.',
      'New: in a story, tapping a word whose furigana is already showing hides it — and remembers that, for the rest of this story and every one after, the same permanent "I know this one" the vocab quiz already offers. Previously a tap on such a word only offered romaji on top of a reading already on the page, with no way to turn the furigana itself off.',
      'Changed: tapping the English translation of a sentence now hides it again, the same way tapping the sentence itself shows it. Previously the only way to hide it again was finding your way back to the sentence\'s own closing punctuation.',
      'New: 4 more theme colours (Green, Indigo, Crimson, Sky) and 8 more badge emoji (🐱 🐶 🐼 🦄 🌈 🍉 🎨 🌟) in Settings — 10 colours and 20 badges to choose from now, up from 6 and 12.',
      'Fixed: coming back from a kanji\'s page dropped you at the top of the story instead of where you were reading. It now returns you to the exact spot.',
      'New: tap any empty space — the margins, the gap between paragraphs, below the last line — to clear the highlighted word and close the definition panel together.',
      'New: the word you last tapped stays gently highlighted, so you can see which word the definition panel is about, and find your place again at a glance after looking something up.',
      'New: your reading text size (and the furigana and translation settings next to it) are remembered — across stories, and next time you open the app. They stay on this device only, so two learners sharing a tablet don\'t change each other\'s.',
      'New: tapping a conjugated word in a story now explains the form. 行きました shows "went" — the meaning in the tense actually on the page — and then "polite past of 行く (to go)", so you get the word in front of you and the dictionary word it comes from, rather than being handed one and left to work out the other.',
      'New: every word in a story now has a definition, including the ones the app doesn\'t teach as vocabulary. Both stories were re-tokenised so that each tap lands on a whole word rather than a fragment — 住んでいました is one word now, not four pieces, and 本当に is no longer split into 本 / 当 / に — and every one of them, particles included, carries its meaning in that sentence.',
      'Fixed: in a story, a line could begin with 。 or 、. Japanese line-breaking rules (禁則処理) are now enforced: sentence punctuation, closing brackets, small kana and the long-vowel mark can never start a line, and an opening bracket can never end one.',
      'New: within a single story, a word stops showing its furigana from its fourth appearance onward. Momotarō prints 鬼 eight times; after three helpings of おに in the paragraphs just above, a fourth is not teaching anything — and it is still one tap away if you want it. This is about repetition on the page you are reading, so it does not count toward the separate "seen it on four separate occasions" rule that hides a word\'s furigana permanently, and "Always show furigana" in the reading settings still overrides it.',
      'Changed: stories are much stricter about what counts as "you\'ve seen this word" for the purpose of quietly hiding its furigana. Before, a word counted after sitting on screen for a couple of seconds — so text you scrolled straight past, or left open while you put the phone down, could silently cost you the furigana on words you never actually read. Now a word only counts once you\'ve scrolled past it, or when you tap the new "Finished reading!" button at the end of a story (which is also what brings up the end-of-story card). Jumping to the end and tapping it only credits the parts you actually had on screen.',
      'Fixed: several words in the two starter stories — including 洗濯 (laundry) — were words the app genuinely teaches but showed "not one of the words this app teaches" when tapped, because the story text simply hadn\'t been linked to them yet. About 20 words across both stories are now linked to their real entries.',
      'Fixed: in a story, once a word\'s furigana or romaji was showing, there was no way to tap it away again — tapping it just sat there or opened its definition. A tap now always shows or hides, cycling back to fully hidden once it\'s shown everything there is to show.',
      'Changed: tapping a word in a story now opens a panel at the bottom of the screen showing just that word, large, so there\'s no small button to find and aim for. The meaning stays hidden until you tap "Show definition" underneath it — so a tap just to check a word, or place-mark it, never gives the meaning away before you\'ve asked for it. "Translate this sentence" and the way through to that word\'s or kanji\'s own page appear once you\'ve asked.',
      'Fixed: the reading settings sheet\'s "Done" button did nothing.',
      'Changed: the reading settings\' text size slider now goes noticeably larger at its top setting.',
    ],
  },
  {
    date: '2026-08-30',
    changes: [
      'New: a "Read" card on the home screen opens graded stories — pick a reading level and just read, tapping any word once for its pronunciation and again for what it means, with a "translate this sentence" option and a way through to that word\'s or kanji\'s own page. Nothing here is tested or scored. Starts with two short stories at the "Getting going" level, rendered in whichever script you\'ve actually reached — all hiragana with spaces if you haven\'t started katakana, mixed kana once you have, and kanji (with furigana) once you start learning it. Furigana you\'ve seen enough times, in stories or in vocabulary quizzes, starts hiding itself here too — the same "seen it enough, no more free furigana" rule now applies across both.',
      'Fixed: an urgent bug introduced by yesterday\'s "My study history" update — in a vocabulary Meaning review, once you got the definition right and moved on to the reading, tapping the CORRECT reading did nothing at all, while tapping a wrong one worked normally. The same fault could freeze a kanji Yomi review. It only affected characters and words you had already reviewed before the study-history update shipped, which is why it looked like almost everything was broken. Nothing you did was lost — no progress was saved incorrectly, the answer simply never registered. Fixed, and covered by a test so it cannot come back.',
      'Fixed: a quiz answer button could break a word across two lines mid-syllable — a vocabulary reading like すいようじつ was splitting as "すいよ" / "うじつ". Answer buttons now size themselves to fit their own text on one line; when a row can\'t fit everything at that size, it holds fewer, wider buttons instead of squeezing text onto a second line. Short answers (a single kana, a short reading) are unaffected and still line up evenly across the row.',
      'New: a character or word\'s own page now has a "My study history" button — every time it was reviewed, and whether you passed or failed, as a scrollable list plus a small timeline graphic (a dot per review, green for a pass and red for a fail, placed on a real date axis). A same-day pass and fail both stay visible rather than landing on top of each other. Kanji Yomi (reading) reviews only start appearing here from this update onward — that mode didn\'t keep a dated record of individual attempts before now, so older Yomi history can\'t be shown retroactively.',
      'Vocabulary is clearer about what you\'re actually studying. A unit\'s course card now shows its GCSE-style topic group and, for a themed unit, whether it\'s "Common words 1" (the everyday layer) or "Common words 2" (a topic\'s rarer words, previously invisible unless you already knew to look in the "Common words 2" group) — before this, a unit and its Common words 2 sibling looked completely identical. The Vocabulary screen also now says up front that its topics follow the UK GCSE Japanese specification but its actual word lists don\'t come from an exam board (that\'s copyrighted) — full reasoning in Settings\' new "Vocabulary word lists" card.',
      'Fixed: a vocabulary word longer than one character could wrap mid-word in its set overview tile — お母さん was splitting across three lines as "お母" / "さ" / "ん". Vocabulary tiles now set the word top-to-bottom instead, the traditional direction for a short label in Japanese, so a word is always one unbroken column regardless of length. Kanji and kana tiles are unchanged.',
      'New: Vocabulary now has an "A level" group — 12 topics of its own (society, the economy, politics, media, the arts, the environment, and more) rather than harder versions of the GCSE topics, since that\'s genuinely how A-level Japanese differs from GCSE. "Writing and arguing" leads the group with essay connectives and abstract nouns (したがって, 客観的, 結論...) the way Core leads everything else.',
      'New: a quiz question now offers "Exit and save progress" right under the header, above the character itself — clear of the answer buttons and Next so it\'s never an accidental tap, but visible from the very first question. Tapping it shows the same tappable end-of-session summary a finished session would, instead of silently dropping back to the course screen. Nothing about how progress is saved has actually changed (every answer was already saved the moment it was graded); this just makes that visible.',
      'New: "Test unlearned" now offers a "‹ Look at the previous one" button once you\'re past the first question — answered a character too quickly and want another look before moving on? This opens its detail screen (stroke order, readings) and comes straight back to where you were, without touching your answer or re-testing it.',
      'Changed: getting a multiple-choice question wrong twice (or more) no longer highlights the correct option for you — you now have to find and tap it yourself before the question moves on, however many wrong options you\'ve already ruled out. Missing it still counts as a miss the same way it always did; this only changes what happens after.',
      'New: Vocabulary has a "From kanji pages" group — every primary-school kanji\'s own "Common words" list showed a couple of everyday words next to it, but most had no "Add" button because they didn\'t exist anywhere in the vocab curriculum to add TO. Now they do: about 2,700 words, in the order you\'d meet their kanji, split into units of 40. Purely bonus — nothing here is required, it just means tapping "Add" on a kanji page\'s word now actually works.',
      'Fixed: a word added from a kanji page\'s "Common words" list (or from its own detail page) wasn\'t obviously findable afterward — it doesn\'t show under "due" until it\'s actually been taught once, and it could belong to any of thirty-odd vocab units. The "Learn" button at the top of the Vocabulary and Kanji screens, on a unit\'s own card, and at the end of a session all now say "Learn N waiting" instead of "Learn N next"/"N new" whenever something you specifically added is sitting there ready — tap it and that\'s exactly what gets taught first. N is the real count of what\'s waiting (not the usual session size), so "Learn 2 waiting" really does mean 2, not a padded-out 5.',
    ],
  },
  {
    date: '2026-08-29',
    changes: [
      'Fixed: Vocabulary\'s "Test unlearned" quizzed words in the same order they\'re listed, which let numbers give themselves away — after answering 三 correctly you could guess 四 was next without knowing either reading. Vocabulary placement tests are now shuffled (kanji and kana were already immune to this, for their own reasons — see the code comments if curious).',
      'Fixed: Vocabulary was marking right answers wrong. Words with more than one meaning only ever carried their first dictionary sense, and どうして is the worst case — it was listed only as "how", when the meaning you actually want is "why". Every word now carries all of its meanings, and a question shows them together on one button: どうして reads "why, for what reason / how, in what way". Whichever translation your mind reaches for first, it\'s there — with the others beside it, so you learn what else the word covers. どちら now shows "which way / which one / who" instead of just the first of those.',
      'Fixed: two answer options could mean the same thing, which made the question unanswerable rather than hard — どう and どうして were both offered as "how" in the same set of four. No two options ever share a meaning now, in either direction.',
      'Meaning questions with longer English now lay their options out one per line instead of squeezing four into two columns.',
      'Fixed: in Vocabulary\'s Meaning mode, getting the definition right used to jump straight into the reading question on the very same tap — easy to miss what had just happened. It now pauses on the green "correct" card with a "Next: the reading →" button, and the reading question announces itself ("Now choose how it\'s read") once you tap through. Recall mode\'s word-to-spelling follow-up works the same way now too.',
      'New: a vocabulary word\'s own page now shows how it\'s actually pronounced, not just its letter-by-letter romaji spelling — こんにちは now clearly shows "konnichiwa", not just "konnichiha", the same hint already offered mid-quiz and on the lesson card.',
      'Words and kanji are now tappable almost everywhere you see them outside an actual question. Tap a word — in a kanji\'s "Common words" list, or the example word under a reading — and it opens up to show its own kanji as buttons, plus a link to its full page. Tap one of those kanji and you go straight to its page: stroke order, readings, the lot. The "Add" button on a word still adds it to your vocabulary list in one tap without opening anything.',
      'Back now steps back one screen at a time however deep you have wandered — kanji to a word to one of its kanji and onwards — instead of getting stuck bouncing between the last two.',
      'The example word on a lesson card is tappable the same way, and a vocabulary lesson now shows the word\'s kanji as buttons underneath it. Looking one up never disturbs the lesson: Back returns you to exactly where you were.',
      'Vocabulary words in an end-of-session summary now open their own page when tapped, the way kanji and kana already did.',
      'New: Vocabulary now has a Higher-tier tile for many of its themes too — rarer words on the same topic, e.g. a second "Me, my family and pets" alongside the everyday one. They\'re grouped together under their own "Common words 2" tab rather than mixed into the tile you already know, so a familiar unit never quietly grows bigger overnight.',
      'The Kanji and Vocabulary screens no longer bury their buttons under a wall of units. Units are now grouped — primary school, secondary school and names & places for kanji; Core plus the five themes for vocabulary — with the groups on one line and that group\'s own units on the line underneath, both swiping sideways. Review, Learn, Test unlearned and View set overview all fit on screen again without scrolling, and a dot on a group means reviews are waiting somewhere inside it.',
      'New: Vocabulary now has the same two buttons at the top of its screen that Kanji already had — review everything that\'s due, and learn the next few words — both spanning every unit at once rather than only whichever one you happen to be browsing.',
      'New: tapping a word in Vocabulary\'s set overview now opens its own detail screen — full reading, every English meaning, and its own kanji shown as chips you can tap through to that kanji\'s full page (stroke order, readings, common words) and back again. Each word also gets its own Meaning/Recall study toggle there, the same way kanji already had Definition/Yomi/Writing.',
      'New: Vocabulary\'s Recall mode. See the English, pick the Japanese word out of six — always written in kana, so recognising the kanji doesn\'t let you skip actually recalling the sound. Get it right and, if the word is spelled with a kanji you\'re already studying, a second question asks you to pick its kanji spelling out of six real-looking alternatives.',
      'Vocabulary: getting a word\'s reading right, without needing to peek at the furigana, now also counts toward that kanji\'s own Yomi progress — reading 空港 correctly as くうこう credits 空 with くう the same way answering it directly in Kanji would. Only the part you were actually being asked about counts; a kanji whose reading was already showing on screen isn\'t.',
      'Fixed: a single-kanji Vocabulary word (船, 水, and the like) could have its furigana hidden just from adding that WORD to a Vocabulary study list, even though the kanji itself had never been studied — the two were being tracked as if they were the same thing.',
      'Fixed: finishing a session with nothing missed always highlighted "Learn new", even when review was also overdue — "Review due" is now the highlighted choice whenever it applies, same as it already was on the home screen and course list.',
      'New: a kanji\'s "Common words" now offers an Add button on any word that\'s also part of Vocabulary\'s curriculum — one tap adds it to your vocab study list without leaving the kanji page.',
    ],
  },
  {
    date: '2026-08-28',
    changes: [
      'Vocabulary: words you\'ve seen a few times start hiding their own furigana, even before you\'ve added them to a kanji study list. Meet a reading four times across the words you\'re actually reading and the app takes the hint — nothing to turn on, nothing to answer. If it guessed wrong, revealing that word\'s furigana a couple of times puts it back the way it was.',
      'Fixed: Vocabulary\'s "pick the reading" question was giving itself away. When a word contains a kanji you already know, that kanji\'s reading is hidden and the rest is left showing — so 質問 appears as 質(しつ)問, asking only whether you know 問 reads もん. The six options ignored this and included readings like じつもん and ちもん, which the しつ on screen already rules out, leaving barely a choice at all. Every option now agrees with the part of the reading you can see, so the only way to pick the right one is to know the hidden kanji.',
      'Vocabulary: a word whose known kanji has too few believable alternative readings to build a real question from now hides all of its furigana rather than some — you can still tap to reveal it, exactly as before, and you get a full set of six options to choose between instead of two.',
      'New: Vocabulary. A fourth thing to practise alongside hiragana, katakana and kanji — whole words, grouped into a "Core" set of the basics plus themed units (family, school, travel, food and more). Meaning mode shows a word and four English options; tap the word itself to see its reading, tap again for romaji if you need it. If you get the meaning right without needing to peek at the reading, you\'ll then be asked to pick that reading out of six — this only tests you on words made of kanji you\'re already studying.',
      'The words themselves are drawn from real dictionary frequency data rather than any exam board\'s official list — see vocab-plan.md for why, and what "Common words 1/2" means as a result.',
      'Vocabulary: tapping a word for its romaji now also shows how it\'s actually said, in italics underneath, whenever that\'s different from the letter-by-letter spelling — long vowels get the line over the letter they\'re used to (とう is written "tou" but said "tō"), and a couple of greetings spelled with は are shown said with a "w" (こんばんは is "konbanha" to spell but "konbanwa" to say).',
      'The "Install this app" reminder no longer covers the Next button during a lesson, a test or review question, or the end-of-session screen — it now only shows where nothing at the bottom of the screen needs the room.',
      'The end-of-session screen now has a back button in the top corner too, and once there\'s truly nothing left to review or learn, "Back to menu" is the highlighted button instead of "Practise again".',
      'Fixed: on a small phone the details panel pushed the answer choices down behind the Next button, so you could no longer see which answer you had picked. Everything now fits on one screen without scrolling.',
      '"Full details" moved up alongside the readings instead of sitting on a line of its own, and the character\'s card is no longer taller than the character in it — the card turning green or red is the tick, so there is no longer a ✓ underneath taking up room.',
      'Fixed: coming back from "Full details" could leave the Next button needing three or four presses before it would move on.',
    ],
  },
  {
    date: '2026-08-27',
    changes: [
      'Fixed: in a test or review, tapping anywhere on the screen used to count as pressing Next, so a stray tap skipped straight past the answer. Only the Next button moves on now.',
      'The meaning/reading panel that appears once a kanji question is answered now has a "Full details" button — it opens the whole character page (stroke order, every reading, common words) without ending the session, and its back button says "Back to test".',
      'The answer choices now sit just above the Next button instead of leaving a long gap between them, and the panel with the kanji\'s details appears directly under the character it describes.',
      'On a computer, the Enter key now presses Next — in lessons, tests and reviews — so a session can be worked through with the mouse in one hand and the keyboard in the other.',
      'Fixed: starting a Yomi test after a Definition test squeezed the readings into two columns instead of using the full width of the screen.',
      'A learner who has never turned on sync now sees a reminder on their home screen that their progress lives on this device only, with a one-tap way to turn sync on.',
      'Turning on sync now tells you right away to save the code somewhere safe, since it\'s the only way to get progress back if this device is ever lost.',
      'Added a Share code button next to the sync code in Settings, on devices that support it — sends the code straight to Messages, Notes, email, or wherever you\'d like, instead of needing to retype it.',
      'A synced backup that\'s never touched again now lasts 5 years before it\'s deleted, up from 1 — long enough for a real break from practising. Settings now says so plainly, next to the code.',
      'Tapping "Turn on sync" from the home screen reminder now turns sync on right away and jumps straight to it in Settings, instead of just opening Settings and leaving you to find the button again.',
      'Fixed: that jump could land with the code and Copy code hidden behind the Settings header, and the confirmation message wrongly said Share code was "below" it.',
      'Turning sync off and back on now reuses the same code instead of generating a new one — so an accidental toggle, or a device paired with another one, doesn\'t end up cut loose from its backup.',
    ],
  },
  {
    date: '2026-08-26',
    changes: [
      'Fixed: in Writing mode, ぢ and づ now show as "dji" and "dzu" instead of "ji" and "zu" — those matched じ and ず exactly before, so there was no way to tell which character to draw.',
      'Writing mode now catches a stroke that starts and ends in the right place but is drawn straight through a curve, or curved the wrong way — it used to slip through as correct.',
    ],
  },
  {
    date: '2026-08-24',
    changes: [
      'Added Sync across devices, under Settings — pair another phone or tablet with a code and keep a learner\'s progress the same on both. No account needed; turn it on, or enter a code from another device, to get started.',
      'Once sync is on it now runs by itself — when you open a learner, when you finish a session, and when you leave or come back to the app. "Sync now" is still there, but you shouldn\'t need it.',
      'Fixed: quitting a session early (the ✕ button) now sends what was already answered to sync, instead of only sending it once a session is finished.',
      'Fixed: opening Settings could silently fail to show sync status for a learner who had never synced.',
      'Fixed: the app no longer occasionally reloads itself right after being installed for the very first time.',
      'Your badge now travels between synced devices, and you can change it any time under Settings — Badge.',
      'Added this changelog — see what changed and when, right here in Settings.',
      'Added a theme colour picker in Settings — pick your favourite accent colour for buttons, progress bars and highlights.',
    ],
  },
  {
    date: '2026-08-23',
    changes: [
      'Right and wrong answers now wait for you to tap Next instead of jumping to the next question automatically.',
      'A missed question no longer repeats right away in the same session — instead, you can choose to practise everything you missed once you finish.',
      'Practising what you missed now shows your improved overall result afterward, not just the practice round on its own.',
      'Kana placement tests mix up the order within each group, so you can\'t just guess from having memorized the alphabet order.',
      'Screens now transition smoothly instead of jumping; the back button and title stay visible while scrolling; buttons stay reachable at the bottom of the screen.',
      'The progress bar is bigger and easier to see; the exit button next to it is quieter.',
      '"Add N more" is now called "Learn N new".',
    ],
  },
  {
    date: '2026-08-22',
    changes: [
      'Fixed accidental text-highlighting, and a palm resting on the screen no longer interrupts drawing on an iPad.',
      'Kanji placement tests now go in the order you\'d learn them, instead of shuffled, so you can see exactly where your knowledge runs out.',
      'Fixed: opening a kanji\'s details from certain review sessions sometimes did nothing.',
      'Fixed: the progress counter could count a missed question as done before it was actually resolved.',
      '"Learn next" and "Review due" now always pick up where you left off, no matter which grade is selected below.',
    ],
  },
  {
    date: '2026-08-21',
    changes: [
      'Added "Review all due" and "Learn next" buttons at the top of the kanji screen.',
      'Added about 900 more kanji used in names and places, beyond the school curriculum — organized into new picker rows (Primary school, Secondary school, Names & places).',
      'Placement tests no longer repeat what you got wrong right away — you can go back and study those afterward instead.',
      'Fixed: combined kana like きゃ couldn\'t be practiced in Writing mode — they\'re now skipped there (still quizzed normally in Reading mode).',
      'The kanji detail screen now shows which grade a kanji belongs to, even when opened from a mixed review session.',
      'Reading labels now show which part is okurigana, e.g. まじ(わる).',
    ],
  },
  {
    date: '2026-08-20',
    changes: [
      'Added "Test unlearned" — a placement test that quickly finds out what you already know, for both kana and kanji.',
      'Added a reminder banner, on phones not using the installed app, to add it to the home screen so progress saves reliably.',
      'Writing practice: added Undo in Free mode; disabled accidental double-tap zooming throughout the app.',
      'Fixed: quitting a placement test partway through no longer marks the whole set as "in progress."',
      'Fixed two kanji whose reading data was slightly wrong.',
      'Added a way to clear the kanji search box; fixed a back-button glitch.',
    ],
  },
];
