# MH Gap Study: handoff

Updated 24 December 2026, after pass 1 (version 1.0.0).

## 1. Project and audience

- **What:** a chapter-by-chapter study web app on the WHO mhGAP programme, modelled on the Kaplan Study app, for psychiatry residents (and later nurses) at Mariveles Mental Wellness and General Hospital.
- **Owner:** Isabella Navarro, MD.
- **Repo:** `isaymotion/MHGap`, branch `main` (the published site), branch `dev-tools` (this file and the tools; never published).
- **Live URL:** https://isaymotion.github.io/MHGap/ once Pages is switched on (Settings > Pages > Deploy from a branch > `main` / root). It was off on 24 Dec 2026.
- **Sources:** (a) mhGAP guideline, 3rd edition, WHO 2023, 184 pages, CC BY-NC-SA 3.0 IGO; (b) mhGAP Intervention Guide 2.0, WHO 2016, 174 pages, **all rights reserved**.

## 2. Fixed rules

- Load skills `isaymotion-study-app` and `isaymotion-app-design` before any work. They own the shell, the QA scripts and the delivery rules.
- Attribution, exact: `App created by Isabella Navarro, MD. Latest version <Month YYYY>. isaymotion@gmail.com`. Only the month changes.
- Storage prefix `mgs:v1:`, cache prefix `mhgap-`. Never change them.
- **Card ids never change once published** (progress is keyed `modId/deck/cardId`).
- **Licence:** 2023 guideline text may be quoted with citation (recs, glossary). Intervention Guide content is written **in the app's own words**; no copied pages, figures or flowchart images. App stays non-commercial (no Ko-fi link), cites WHO, says WHO does not endorse it.
- Where the 2016 guide and the 2023 guideline differ, show the 2023 recommendation with an "Updated 2023" note (`{ note: '...' }` block).
- "Beyond mhGAP" panels (DSM-5-TR, Kaplan, Stahl) are labelled by source and kept apart from WHO text. Their content comes from her own apps (`isaymotion/DSMVapp`, `KaplanStudy`, `Stahl`), cloned for reference; the books are not attached.
- Tagalog links to Usap Tayo: **not approved yet**. Nurse handouts: approved, in pass 8.
- User preferences: subagents for simpler tasks (Claude keeps design, clinical content and final review); a copy-pastable handoff every 2 messages; replies short (she reads on a phone).
- Push to `main` after each pass. She approved this.

## 3. Architecture and data formats

Plain HTML/CSS/JS, no build step. `js/app.js` is the shared shell; `js/study.js` holds every study screen and registers through `window.MG_APP(api)`, which app.js calls just before the first route.

```
index.html  css/app.css  sw.js  manifest.webmanifest  offline-files.json
js/app.js  js/study.js  js/skins.js  js/offline.js
data/modules.js   MG.mods (11 chapters, ready flag, recs: guideline module codes), MG.add, MG_DECKS
data/recs.js      MG_RECS (74 entries), MG_REC_MODULES
data/glossary.js  MG_GLOSSARY (75), MG_ABBR (47)
data/grade.js     MG.add('grade','guide',...) primer
data/ch-ecp.js  data/ch-mc.js (also window.MG_MASTER for the lookup)
```

Routes: `#/modules`, `#/m/<id>/<guide|hy|cards|quiz|recs>/<arg>`, `#/recs/<ID or MODULE>`, `#/chart/<common|emergency>`, `#/grade`, `#/glossary`, `#/review`, `#/sources`.

Chapter file (`data/ch-<id>.js`):

```js
MG.add('dep', 'guide', { source: 'mhGAP Intervention Guide 2.0, Depression (pages 19 to 31)',
  objectives: ['...'],
  sections: [{ id: 'assess', title: 'Assessment', body: [
      'Paragraph with **bold key fact**.',
      { ul: ['...'] }, { ol: ['...'] },
      { table: { head: ['A', 'B'], rows: [['a', 'b']] } },
      { tip: 'Clinical tip text' }, { note: 'Updated 2023 text' },
      { dodont: { 'do': ['...'], dont: ['...'] } } ],
    check: [{ q: '...', a: '...' }] }] });
MG.add('dep', 'highyield', [{ h: 'Heading', items: ['Fact with **blank**.'] }]);
MG.add('dep', 'cards', {
  core:  [{ id: 'k01', tag: 'Topic', q: '...', a: '...' }],
  recs:  [], dx: [], pharm: [],            // same shape as core
  cases: [{ id: 'c01', tag: 'Topic', q: '...', choices: ['a','b','c','d'], answer: 1, why: '...' }] });
```

Decks shown: core (Key points), recs (Recommendations), dx (Assessment), pharm (Medicines), cases (Clinical cases). Choices are shuffled at display, so answer position does not matter. Pre-test and post-test use the first 8 cases.

Rec entry: `{ id:'EPI4.1', mod:'EPI', status:'new|update|retained|none', text, strength, certainty, grade, type:['med'|'psych'|'exercise'|'service'] }`.

## 4. Per-chapter recipe

1. Read the module in the Intervention Guide text (and view the PDF pages for tables and flowcharts; text extraction scrambles columns) and its 2023 guideline section (justification, remarks, implementation).
2. Write `data/ch-<id>.js` in own words: guide (overview, assessment, management protocols, medicines, psychosocial, special populations, follow-up, 2023 updates), high yield, decks core/recs/dx/pharm/cases (aim 8+ cases).
3. `data/modules.js`: set `ready: true`.
4. `index.html`: add the script tag after `data/ch-mc.js`. `sw.js`: add the file to `CORE`.
5. Bump version in `data/app-meta.js`, new first entry in `data/changelog.js`, `VERSION` in `sw.js`, README version and status table.
6. Run `make_offline_list.py`, `check_sw.py`, `check_design.py --browser`, then `tools/qa.py`. Delete `_qa/`.
7. Commit and push `main`. Update this file and the project copy.

## 5. Commands

```bash
git clone https://github.com/isaymotion/MHGap app && cd app
git worktree add ../devtools dev-tools            # tools + HANDOFF.md
S=<isaymotion-app-design skill dir>/scripts
# source text (after she re-attaches the PDFs):
mkdir -p ../src && pdftotext -layout <guideline.pdf> ../src/mhgap.txt && pdftotext -layout <IG.pdf> ../src/ig.txt
# checks
python3 $S/make_offline_list.py . && python3 $S/check_sw.py . && python3 $S/check_design.py . --browser && rm -rf _qa
python3 -m http.server 8765 &                     # from the app folder
QA_DIR=../qa python3 ../devtools/tools/qa.py      # expect "ERRS []", jump "6 of 11", recs "3 of 74 entries"
```

Passing: both check scripts print PASS; qa.py ends with `ERRS []`. qa.py clicks through chapters `ecp` and `mc`; extend it for new chapters.

`tools/extract_recs_raw.py`, `build_recs.py`, `build_glossary.py` rebuilt recs and glossary from the guideline text. They are only needed if those files must be regenerated; the published `data/recs.js` is the master (its `type` tags were set by hand).

## 6. Status

| Pass | Content | Status |
|---|---|---|
| 1 | Shell, icon, ch 1 ECP, ch 2 MC, recs finder, Master Chart lookup, GRADE primer, glossary, daily review, quiz | **Done, v1.0.0** |
| 2 | ch 3 Depression (DEP); ch 10 Other complaints + 2023 anxiety (ANX) and stress (STR) | Next |
| 3 | ch 4 Psychoses and bipolar (PSY) | |
| 4 | ch 5 Epilepsy (EPI); ch 7 Dementia (DEM) | |
| 5 | ch 6 Child and adolescent (CMH / CAMH) | |
| 6 | ch 8 Substance use (SUB / ALC, DRU) | |
| 7 | ch 9 Self-harm and suicide (SUI); emergency cards; ch 11 Implementation, methods, OVE | |
| 8 | Board-style exam, mistakes, medicines table, psychosocial library, primary care vs specialist, first-line helper, what changed since 2015, bookmarks, nurse handouts, final QA | |

Features promised but not built yet: assess-manage-follow-up helper per module (tap-through flowchart), Beyond mhGAP panels, and everything in pass 8.

## 7. Next steps (pass 2)

1. New block types in `js/study.js`: a `beyond` panel (`{ beyond: { src: 'DSM-5-TR'|'Kaplan'|'Stahl', title, items } }`) and the assess-manage helper (new chapter part `helper`: nodes with question, options, result; new tab `helper`).
2. `data/ch-dep.js` from IG 2.0 pages 19 to 31 (PDF pages 27 to 39) and guideline section 3.6 (DEP1 to DEP4).
3. `data/ch-oth.js` from the IG OTH module (pages 141 to 149) and guideline sections 3.2 (ANX1 to ANX7) and 3.4 (STR1, STR2).
4. Release as **1.1.0**, cache `mhgap-1.1.0`.

## 8. Pitfalls learned

- A `hashchange` listener added in study.js runs **after** app.js has routed, so cleanup placed there removes listeners the new view just added. Clean up at the start of the next wire function instead.
- `html` already has `scroll-padding-top: calc(var(--top) + 16px)`; do not add `--top` again in `scroll-margin-top`.
- In-page section jumps use buttons with `data-jump` and `scrollIntoView`, never `#anchor` links (the router owns the hash). Deep link: `#/m/<id>/guide/<sectionId>`.
- The phone top bar shows "MH Gap" (short name) so it is not cut off at 390px.
- `gh api repos/isaymotion/MHGap` works; the git remote is lower-case `mhgap` but the Pages path is `MHGap`.
- Guideline Table 1 numbering: several recommendations have parts (CAMH3.1 to 3.11), so 48 recommendations become 74 entries.
- Not yet checked by a person: top bar on a real iPhone; backup export/import and Offline copy by hand.

## 9. Files to re-attach

Needed for every content pass (2 to 7), not for code-only work:

- `MH_Gap.pdf` (mhGAP guideline 2023)
- `MH_Gap_IG.pdf` (mhGAP Intervention Guide 2.0)

The extracted text is not stored in the repo.
