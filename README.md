# MH Gap Study

Version 1.9.0 (December 2026). A chapter-by-chapter study app for psychiatry residents, built from two WHO documents:

- **mhGAP guideline, third edition (2023)**: the recommendations, with their strength and certainty of evidence.
- **mhGAP Intervention Guide, version 2.0 (2016)**: the clinical modules (Master Chart, assessment, management, follow-up).

Chapters follow the Intervention Guide modules. Each chapter carries the 2023 recommendations for its conditions, and the app marks where the 2023 guideline has updated the 2016 guide.

**Live site:** https://isaymotion.github.io/MHGap/ (after GitHub Pages is switched on; see below)

## What is in this release (pass 8 of 8: all planned content is in)

| Chapter | Status |
|---|---|
| 1. Essential Care and Practice (ECP) | Study guide, high yield, flashcards, clinical cases |
| 2. Master Chart (MC) | Study guide, high yield, flashcards, clinical cases |
| 3. Depression (DEP) | Study guide, step helper, high yield, five flashcard decks, clinical cases |
| 4. Psychoses and bipolar disorder (PSY) | Study guide, step helper, high yield, five flashcard decks, clinical cases |
| 5. Epilepsy (EPI) | Study guide, step helper with an emergency stage, high yield, five flashcard decks, clinical cases |
| 6. Child and adolescent mental and behavioural disorders (CMH) | Study guide, step helper, high yield, five flashcard decks, clinical cases |
| 7. Dementia (DEM) | Study guide, step helper, high yield, five flashcard decks, clinical cases |
| 8. Disorders due to substance use (SUB) | Study guide, step helper with an emergency stage, high yield, five flashcard decks, clinical cases |
| 9. Self-harm and suicide (SUI) | Study guide, step helper with an emergency stage, high yield, five flashcard decks, clinical cases |
| 10. Other significant complaints, anxiety and stress (OTH) | Study guide, step helper, high yield, five flashcard decks, clinical cases |
| 11. Implementation, methods and overarching areas (IMP) | Study guide, high yield, three flashcard decks, clinical cases |

Each finished chapter has:

- **Study guide** with objectives, tables, clinical tips, "Updated 2023" notes and Check yourself questions after every section. A section list sits beside the text on wide screens and becomes a Jump to a section bar on phones (choose in Aa).
- **High yield** with *Hide key facts*, which turns every bold fact into a blank to tap.
- **Step helper** (clinical chapters): the assess, manage and follow-up steps as tap-through questions. Answers are never saved.
- **Beyond mhGAP** panels (clinical chapters): DSM-5-TR, Kaplan and Stahl points, labelled by source and kept apart from WHO text.
- **Flashcards** in decks (Key points and Clinical cases; clinical chapters add Recommendations, Assessment and Medicines), rated Again, Hard, Good or Easy on a spaced-repetition schedule.
- **Quiz** with a pre-test, a post-test and unscored practice.

Across the app:

- **Recommendations** (`#/recs`): every 2023 recommendation, quoted from the guideline's summary table, with filters for module, strength, certainty, status and type. Deep link: `#/recs/EPI4.1`.
- **Master Chart lookup** (`#/chart`): type a presentation, find the module. Emergency presentations at `#/chart/emergency`.
- **Emergency cards** (`#/emergency`): the emergencies from the epilepsy, psychoses, substance use and self-harm chapters on one screen. The text is read from the chapter files, so a dose is only ever edited in one place. Deep link: `#/emergency/status`.
- **How to read a recommendation** (`#/grade`): strong and conditional, GRADE certainty, how the guideline was made.
- **Daily review** (`#/review`): due cards from all chapters, then new cards up to a daily limit.
- **Glossary** (`#/glossary`): the guideline's glossary and abbreviations; dotted terms in study guides open their definition.
- **How to Use** (menu > How to Use): short guides to each part of the app, with a guided tour on the real screens. The words and steps are in `data/howto.js`; `js/tour.js` is the shared engine and is the same file in every app.
- Search, back and forward, text size, light and dark theme, colour themes, backup with undo, offline copy, What's new.

New in 1.9.0: both status epilepticus infusion times (2016 and 2023), i.v. diazepam in children from three guides, the 2023 safety advice that was missing, a page on research gaps, and 24 more glossary terms.

New in 1.8.1: rectal diazepam in children, with the mhGAP, WHO Pocket Book and MSF doses side by side.

New in 1.8.0: 24 clinical cases, three in each of chapters 3 to 10.

New in 1.7.2: both WHO sets of phenytoin steps for adults, 50 mg (2016) and 25 to 30 mg (2010).

New in 1.7.1: adult i.v. glucose with WHO, MSF and American Epilepsy Society volumes; adult phenobarbital steps from WHO's 2010 edition; both WHO sets of phenytoin steps for children; references on the Sources screen.

New in 1.7.0:

- **Board-style exam** (`#/exam`): mixed clinical cases, 10, 20, 50 or all, timed (1.5 minutes each) or untimed, chapters of your choice. Answers only at the end, with a score by chapter and a full review. An exam in progress is kept.
- **Mistakes** (`#/mistakes`): wrong answers from quizzes, exams and flashcards, until you get them right.
- **Bookmarks** (`#/saved`): sections, recommendations, flashcards, medicines, emergency cards, handouts. Part of the backup.
- **Medicines** (`#/medicines`): 43 entries, searchable. Doses are read from the chapter tables, never typed twice. Deep link: `#/medicines/lithium`.
- **First-line helper** (`#/first`), **Psychosocial library** (`#/psychosocial`), **Here or refer** (`#/refer`), **What changed since 2015** (`#/changes`).
- **Nurse handouts** (`#/handouts`): ten one-page sheets to print on A4 or Letter. Lines marked † are general nursing practice, not WHO text.

## Files to upload

Everything in this folder goes to the root of the repository, keeping the folders:

```
.nojekyll
README.md
index.html
manifest.webmanifest
sw.js
offline-files.json
css/app.css
js/app.js  js/study.js  js/tools.js  js/skins.js  js/offline.js
data/app-meta.js  data/changelog.js  data/hospital.js  data/strings.js
data/modules.js      module list and chapter loader
data/recs.js         2023 recommendations
data/glossary.js     glossary and abbreviations
data/grade.js        primer on reading a recommendation
data/ch-ecp.js       chapter 1
data/ch-mc.js        chapter 2 and the Master Chart lookup data
data/ch-dep.js       chapter 3
data/ch-psy.js       chapter 4
data/ch-epi.js       chapter 5
data/ch-cmh.js       chapter 6
data/ch-dem.js       chapter 7
data/ch-sub.js       chapter 8
data/ch-sui.js       chapter 9
data/ch-oth.js       chapter 10
data/ch-imp.js       chapter 11
data/hotlines.js     Philippine crisis hotlines (edit numbers and the checked date here)
data/emergency.js    which chapter steps each emergency card shows
data/tools.js        medicines index, psychosocial library, here or refer, first-line helper, nurse handouts
icons/               app icons
```

## Adding a chapter

1. Create `data/ch-<id>.js` with `MG.add('<id>', 'guide', {...})`, `MG.add('<id>', 'highyield', [...])` and `MG.add('<id>', 'cards', {...})`, following `data/ch-ecp.js`. Card ids must never change once published, because progress is stored against them.
2. Set `ready: true` for the module in `data/modules.js`.
3. Add the file to `index.html` (script tag) and to `CORE` in `sw.js`.

## Publishing

1. Bump the version in `data/app-meta.js`, `data/changelog.js` (new entry first) and `VERSION` in `sw.js`. All three must match.
2. Run `make_offline_list.py` so `offline-files.json` matches the new cache.
3. Replace `index.html` whenever script, icon or manifest links change.
4. First time only: repository Settings > Pages > Deploy from a branch > `main` / root.

## Sources and licence

- Mental Health Gap Action Programme (mhGAP) guideline for mental, neurological and substance use disorders. Geneva: World Health Organization; 2023. Licence: CC BY-NC-SA 3.0 IGO.
- mhGAP intervention guide for mental, neurological and substance use disorders in non-specialized health settings, version 2.0. Geneva: World Health Organization; 2016.

This app is an adaptation made for study. It was not created by the World Health Organization, and WHO does not endorse it. It is free and non-commercial. Content adapted from the 2023 guideline (`data/recs.js`, `data/glossary.js`, `data/grade.js`) is shared under CC BY-NC-SA 3.0 IGO. Chapter notes on the 2016 guide are written in the app's own words; no pages or figures are reproduced.

It is a study aid, not a clinical protocol. Confirm doses against current labelling and national guidance.

App created by Isabella Navarro, MD. Latest version December 2026. isaymotion@gmail.com
