# MH Gap Study: handoff

Updated 24 December 2026, after pass 3 (version 1.2.0).

## 1. Project and audience

- **What:** a chapter-by-chapter study web app on the WHO mhGAP programme, modelled on the Kaplan Study app, for psychiatry residents (and later nurses) at Mariveles Mental Wellness and General Hospital.
- **Owner:** Isabella Navarro, MD.
- **Repo:** `isaymotion/MHGap`, branch `main` (the published site), branch `dev-tools` (this file and the tools; never published).
- **Live URL:** https://isaymotion.github.io/MHGap/. GitHub Pages is on. Version 1.2.0 confirmed being served there on 24 Dec 2026 (cache mhgap-1.2.0 with ch-psy.js).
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
data/ch-dep.js  data/ch-psy.js  data/ch-oth.js (OTH + 2023 ANX and STR)
```

Routes: `#/modules`, `#/m/<id>/<guide|helper|hy|cards|quiz|recs>/<arg>` (helper arg: assess, manage or follow), `#/recs/<ID or MODULE>`, `#/chart/<common|emergency>`, `#/grade`, `#/glossary`, `#/review`, `#/sources`.

Chapter file (`data/ch-<id>.js`):

```js
MG.add('dep', 'guide', { source: 'mhGAP Intervention Guide 2.0, Depression (pages 19 to 31)',
  objectives: ['...'],
  sections: [{ id: 'assess', title: 'Assessment', body: [
      'Paragraph with **bold key fact**.',
      { ul: ['...'] }, { ol: ['...'] },
      { table: { head: ['A', 'B'], rows: [['a', 'b']] } },
      { tip: 'Clinical tip text' }, { note: 'Updated 2023 text' },
      { dodont: { 'do': ['...'], dont: ['...'] } },
      { beyond: { src: 'DSM-5-TR', title: '...', items: ['...'], from: 'From the DSM-5-TR Study Companion, chapter 4' } } ],
    check: [{ q: '...', a: '...' }] }] });
MG.add('dep', 'highyield', [{ h: 'Heading', items: ['Fact with **blank**.'] }]);
MG.add('dep', 'cards', {
  core:  [{ id: 'k01', tag: 'Topic', q: '...', a: '...' }],
  recs:  [], dx: [], pharm: [],            // same shape as core
  cases: [{ id: 'c01', tag: 'Topic', q: '...', choices: ['a','b','c','d'], answer: 1, why: '...' }] });
```

Step helper (tab `Step helper`, only in chapters that have it; answers stay in memory, never stored):

```js
MG.add('dep', 'helper', { source: '...',
  stages: [['assess','Assess','a1'], ['manage','Manage','m1'], ['follow','Follow-up','f1']],   // key, label, first node
  nodes: {
    a1: { short: 'Trail label', q: 'Question?', list: ['...'], hint: '...', opts: [['Yes','a2'], ['No','rOth']] },
    rOth: { title: 'Result', tone: 'go|warn|stop', items: ['...'], note: '2023 text', links: [['Label','#/...']], next: [['Button','a9']] } } });
```

`beyond` panels go in one last guide section, id `beyond`, titled "Beyond mhGAP", never mixed into WHO sections.

Decks shown: core (Key points), recs (Recommendations), dx (Assessment), pharm (Medicines), cases (Clinical cases). Choices are shuffled at display, so answer position does not matter. Pre-test and post-test use the first 8 cases.

Rec entry: `{ id:'EPI4.1', mod:'EPI', status:'new|update|retained|none', text, strength, certainty, grade, type:['med'|'psych'|'exercise'|'service'] }`.

## 4. Per-chapter recipe

1. Read the module in the Intervention Guide text (and view the PDF pages for tables and flowcharts; text extraction scrambles columns) and its 2023 guideline section (justification, remarks, implementation).
2. Write `data/ch-<id>.js` in own words: guide (overview, assessment, management protocols, medicines, psychosocial, special populations, follow-up, 2023 updates, Beyond mhGAP last), step helper, high yield, decks core/recs/dx/pharm/cases (aim 8+ cases).
3. `data/modules.js`: set `ready: true`.
4. `index.html`: add the script tag after the last chapter file. `sw.js`: add the file to `CORE`.
5. Bump version in `data/app-meta.js`, new first entry in `data/changelog.js`, `VERSION` in `sw.js`, README version and status table.
6. Run `make_offline_list.py`, `check_sw.py`, `check_design.py --browser`, `node tools/check_content.js <app>`, then `tools/qa.py`. Delete `_qa/`.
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
node ../devtools/tools/check_content.js .          # ids, answers, helper graph, links; expect PASS
QA_DIR=../qa python3 ../devtools/tools/qa.py      # expect "ERRS []", jump "6 of 11", recs "3 of 74 entries"
```

Passing: both check scripts print PASS; qa.py ends with `ERRS []`. qa.py clicks through `ecp`, `mc`, `dep`, `psy` and `oth`; for a new clinical chapter add its id and an answer path to the `(cid,path)` loop, give it a guide section with id `medicines` (or add it to the small map near the end of the loop), and point the `soon` screenshot at a chapter that is still not ready (now `epi`).

`tools/extract_recs_raw.py`, `build_recs.py`, `build_glossary.py` rebuilt recs and glossary from the guideline text. They are only needed if those files must be regenerated; the published `data/recs.js` is the master (its `type` tags were set by hand).

## 6. Status

| Pass | Content | Status |
|---|---|---|
| 1 | Shell, icon, ch 1 ECP, ch 2 MC, recs finder, Master Chart lookup, GRADE primer, glossary, daily review, quiz | **Done, v1.0.0** |
| 2 | ch 3 Depression (DEP); ch 10 Other complaints + 2023 anxiety (ANX) and stress (STR) | **Done, v1.1.0** |
| 3 | ch 4 Psychoses and bipolar (PSY); ch 1 and 2 answer choices rebalanced | **Done, v1.2.0** |
| 4 | ch 5 Epilepsy (EPI); ch 7 Dementia (DEM) | Next |
| 5 | ch 6 Child and adolescent (CMH / CAMH) | |
| 6 | ch 8 Substance use (SUB / ALC, DRU) | |
| 7 | ch 9 Self-harm and suicide (SUI); emergency cards; ch 11 Implementation, methods, OVE | |
| 8 | Board-style exam, mistakes, medicines table, psychosocial library, primary care vs specialist, first-line helper, what changed since 2015, bookmarks, nurse handouts, final QA | |

Step helper and Beyond mhGAP panels are built (pass 2) and expected in every clinical chapter. Not built yet: everything in pass 8.

## 7. Next steps (pass 4)

1. `data/ch-epi.js`: chapter 5, Epilepsy, from the IG 2.0 EPI module (starts right after Psychoses, whose last content page is 49; PDF page = printed page + 8) and the guideline EPI recommendations.
2. `data/ch-dem.js`: chapter 7, Dementia, from the IG 2.0 DEM module and the guideline DEM recommendations (carers: DEM1; also see OVE1 for the wording used in chapter 4).
3. Each with: guide, step helper, high yield, five decks, 8+ cases, Beyond mhGAP section.
4. Watch valproic acid in women and girls of childbearing potential in EPI too, and keep the wording the same as chapter 4 ("should not be used in women and girls of childbearing potential"). Chapter 4 already states the warning on antipsychotics in dementia-related psychosis; link to it from DEM.
5. Release as **1.3.0**, cache `mhgap-1.3.0`.

## 8. Pitfalls learned

- A `hashchange` listener added in study.js runs **after** app.js has routed, so cleanup placed there removes listeners the new view just added. Clean up at the start of the next wire function instead.
- `html` already has `scroll-padding-top: calc(var(--top) + 16px)`; do not add `--top` again in `scroll-margin-top`.
- In-page section jumps use buttons with `data-jump` and `scrollIntoView`, never `#anchor` links (the router owns the hash). Deep link: `#/m/<id>/guide/<sectionId>`.
- The phone top bar shows "MH Gap" (short name) so it is not cut off at 390px.
- A new session may have read access only: call add_repo with push access before the first push. `gh api repos/isaymotion/MHGap` works after that; the git remote is lower-case `mhgap` but the Pages path is `MHGap`.
- Guideline Table 1 numbering: several recommendations have parts (CAMH3.1 to 3.11), so 48 recommendations become 74 entries.
- Not yet checked by a person: top bar on a real iPhone; backup export/import and Offline copy by hand.

- The section heading text starts with its number; strip it by length, not with a digit regex ("2023 anxiety" lost its year).
- Correct answers tend to come out as the longest choice. `check_content.js` prints the count per chapter; keep it under half. After pass 3 it is ECP 2 of 8, MC 1 of 8, DEP 3 of 11, PSY 4 of 12, OTH 4 of 10. Aim for about a quarter to a third, not zero, since "never the longest" is also a clue.
- Differences found in pass 2 and marked "Updated 2023": duration 9 to 12 months (2016) versus at least 6 months after remission (DEP2); fluoxetine from age 12 (2016) versus none at 12 and below (CAMH4.2); no anti-anxiety or antidepressant medicines in OTH (2016) versus SSRIs considered for GAD and panic disorder (ANX1).
- Differences found in pass 3 and marked "Updated 2023": valproic acid barred for all women and girls of childbearing potential (2016: only pregnancy and breastfeeding); first-episode psychosis 12 months (2016) versus minimum 7 to 12 months (PSY2); bipolar maintenance 2 years (2016) versus at least 6 months (PSY3); antipsychotics are an equal option in mania (PSY7.1); adolescents: haloperidol and chlorpromazine no longer listed (PSY5.1).
- Risperidone is not in the PSY7.1 list for adult mania although the evidence review found it better than placebo. The app says so; it is not an omission.
- The IG follow-up charts say "SKIP to STEP 10" in the extracted text; that is a font artefact for step 2. View the page images for flowcharts.
- Lithium levels differ by source: mhGAP 0.8 to 1.0 (acute) and 0.6 to 0.8 (maintenance); Kaplan app 1.0 to 1.2 and 0.4 to 0.8. Kept apart in Beyond mhGAP.
- Reference clones for Beyond mhGAP are public: `git clone --depth 1` of `isaymotion/dsmvapp`, `kaplanstudy`, `stahl`. Their lines are very long and full of `**`, so search with a small Python script that strips `**`, not grep.
- DEP2 in the guideline: its justification gives 85.5% but the parts (63.9% and 22.6%) add to 86.5%. Left out of the app.
- Beyond mhGAP text comes from her app data, not the books themselves; page numbers appear only where the app gave one.
- Do not chain `rm` with `cd` in one command; use the full path of `_qa`.

## 9. Files to re-attach

Needed for every content pass (2 to 7), not for code-only work:

- `MH_Gap.pdf` (mhGAP guideline 2023)
- `MH_Gap_IG.pdf` (mhGAP Intervention Guide 2.0)

The extracted text is not stored in the repo.
