# MH Gap Study: handoff

Updated 24 December 2026, after version 1.8.1 (rectal diazepam in children, three sources side by side). PDF coverage audit added the same day (section 7c); the app itself is unchanged. Open questions: status epilepticus infusion times (7c), i.v. diazepam in children (section 8).

## 1. Project and audience

- **What:** a chapter-by-chapter study web app on the WHO mhGAP programme, modelled on the Kaplan Study app, for psychiatry residents (and later nurses) at Mariveles Mental Wellness and General Hospital.
- **Owner:** Isabella Navarro, MD.
- **Repo:** `isaymotion/MHGap`, branch `main` (the published site), branch `dev-tools` (this file and the tools; never published).
- **Live URL:** https://isaymotion.github.io/MHGap/. GitHub Pages is on. Version 1.8.1 pushed to `main` on 24 Dec 2026. sw.js can come back from a cache for about 15 minutes, so check `data/app-meta.js` when confirming a release.
- **Sources:** (a) mhGAP guideline, 3rd edition, WHO 2023, 184 pages, CC BY-NC-SA 3.0 IGO; (b) mhGAP Intervention Guide 2.0, WHO 2016, 174 pages, **all rights reserved**.

## 2. Fixed rules

- Load skills `isaymotion-study-app` and `isaymotion-app-design` before any work. They own the shell, the QA scripts and the delivery rules.
- Attribution, exact: `App created by Isabella Navarro, MD. Latest version <Month YYYY>. isaymotion@gmail.com`. Only the month changes.
- Storage prefix `mgs:v1:`, cache prefix `mhgap-`. Never change them.
- **Card ids never change once published** (progress is keyed `modId/deck/cardId`).
- **Licence:** 2023 guideline text may be quoted with citation (recs, glossary). Intervention Guide content is written **in the app's own words**; no copied pages, figures or flowchart images. App stays non-commercial (no Ko-fi link), cites WHO, says WHO does not endorse it.
- Where the 2016 guide and the 2023 guideline differ, show the 2023 recommendation with an "Updated 2023" note (`{ note: '...' }` block).
- "Beyond mhGAP" panels (DSM-5-TR, Kaplan, Stahl) are labelled by source and kept apart from WHO text. Their content comes from her own apps (`isaymotion/DSMVapp`, `KaplanStudy`, `Stahl`), cloned for reference; the books are not attached.
- Tagalog links to Usap Tayo: **not approved yet**. Nurse handouts: approved, built in 1.7.0.
- User preferences: subagents for simpler tasks (Claude keeps design, clinical content and final review); a copy-pastable handoff every 2 messages; replies short (she reads on a phone).
- Push to `main` after each pass. She approved this.

## 3. Architecture and data formats

Plain HTML/CSS/JS, no build step. `js/app.js` is the shared shell; `js/study.js` holds the chapter screens and registers through `window.MG_APP(api)`, which app.js calls just before the first route. `js/tools.js` holds the cross-chapter screens (exam, mistakes, bookmarks, medicines, library, refer, first line, changes, handouts); study.js calls `window.MG_TOOLS(api, helpers)`.

```
index.html  css/app.css  sw.js  manifest.webmanifest  offline-files.json
js/app.js  js/study.js  js/tools.js  js/skins.js  js/offline.js
data/modules.js   MG.mods (11 chapters, ready flag, recs: guideline module codes), MG.add, MG_DECKS
data/recs.js      MG_RECS (74 entries), MG_REC_MODULES
data/glossary.js  MG_GLOSSARY (75), MG_ABBR (47)
data/grade.js     MG.add('grade','guide',...) primer
data/ch-ecp.js  data/ch-mc.js (also window.MG_MASTER for the lookup)
data/ch-dep.js  data/ch-psy.js  data/ch-epi.js  data/ch-cmh.js  data/ch-dem.js  data/ch-sub.js  data/ch-oth.js (OTH + 2023 ANX and STR)
data/ch-sui.js  data/ch-imp.js  data/emergency.js (window.MG_EMERGENCY: pointers for the emergency cards)
data/tools.js  (MG_MEDS, MG_PSYCHOSOCIAL, MG_REFER, MG_FIRSTLINE, MG_HANDOUTS)
data/hotlines.js  (window.MG_HOTLINES: Philippine crisis numbers, not WHO text)
```

Routes: `#/modules`, `#/m/<id>/<guide|helper|hy|cards|quiz|recs>/<arg>` (helper arg: a stage key: assess, manage or follow; `epi`, `sub` and `sui` also have emergency, which opens first), `#/recs/<ID or MODULE>`, `#/chart/<common|emergency>`, `#/emergency/<card id>`, `#/grade`, `#/glossary`, `#/review`, `#/sources`, `#/exam/<run|result>`, `#/mistakes/practice`, `#/saved`, `#/card/<mod>/<deck>/<id>`, `#/medicines/<id>`, `#/psychosocial/<slug>`, `#/refer/<mod>`, `#/first/<condition>/<position>`, `#/changes/<mod>`, `#/handouts/<id>`.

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

Emergency cards (`data/emergency.js`, screen `#/emergency`): 13 cards in 4 groups. Steps and doses are **not** typed there; each part points at a chapter's helper node (`['epi','eIv','Own title']`) or guide block (`{ sec, has }`, `{ sec, list, item }`). Edit the chapter and the card follows. Only `first` (the "Check first" box) and `see: { text }` are written in the file; no `first` line repeats a dose since 1.6.1. The card shows only a node's `items` and `note`, never its `next`, `hint` or `list`, so nothing vital may live only there. Renaming a helper node or section id breaks a card; `check_content.js` catches it.

Cross-chapter screens (`data/tools.js`; the field guide is in its comments):

- **Medicines hold no doses.** Each entry points at rows, columns, tables or callouts of the chapters. Edit the chapter and the medicine follows. `MG_MEDCHECK()` in the browser lists broken pointers; `qa_tools.py` runs it. Renaming a section, a callout title or the first cell of a medicine row can break one.
- **First-line helper:** bookmarks point at the position in the list, so add new situations at the end.
- **Handouts:** no doses. A line ending in † is general nursing practice, not WHO text; the printed footer explains the sign. Each must print on one page, A4 and Letter (`qa_tools.py` checks).
- In the library, Offer = strong and Consider = conditional; `check_content.js` compares the word with the recommendation.

Storage keys added in 1.7.0 (all under `mgs:v1:`, all in the backup): `marks` (bookmarks by route), `mistakes` (by card key), `exams` (last 20 scores), `examLast`, `examRun` (exam in progress).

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
QA_DIR=../qa python3 ../devtools/tools/qa_tools.py   # 1.7.0 screens, printing, backup round trip, offline; expect "ERRS []"
QA_DIR=../qa python3 ../devtools/tools/qa.py      # expect "ERRS []", jump "6 of 11", "emergency cards 14 broken 0" (13 plus the hotlines card), recs "3 of 74 entries"
```

Passing: both check scripts print PASS; qa.py ends with `ERRS []`. qa.py clicks through `ecp`, `mc`, `dep`, `psy`, `epi`, `cmh`, `dem`, `sub`, `sui` and `oth` (helper opened at `/assess`); for a new clinical chapter add its id and an answer path to the `(cid,path)` loop, give it a guide section with id `medicines` (or add it to the small map near the end of the loop). It also opens `imp` (no helper, no Beyond panel) and the emergency cards.

`tools/extract_recs_raw.py`, `build_recs.py`, `build_glossary.py` rebuilt recs and glossary from the guideline text. They are only needed if those files must be regenerated; the published `data/recs.js` is the master (its `type` tags were set by hand).

## 6. Status

| Pass | Content | Status |
|---|---|---|
| 1 | Shell, icon, ch 1 ECP, ch 2 MC, recs finder, Master Chart lookup, GRADE primer, glossary, daily review, quiz | **Done, v1.0.0** |
| 2 | ch 3 Depression (DEP); ch 10 Other complaints + 2023 anxiety (ANX) and stress (STR) | **Done, v1.1.0** |
| 3 | ch 4 Psychoses and bipolar (PSY); ch 1 and 2 answer choices rebalanced | **Done, v1.2.0** |
| 4 | ch 5 Epilepsy (EPI); ch 7 Dementia (DEM); wider side-effects column on phones | **Done, v1.3.0** |
| 5 | ch 6 Child and adolescent (CMH / CAMH) | **Done, v1.4.0** |
| 6 | ch 8 Substance use (SUB / ALC, DRU) | **Done, v1.5.0** |
| 7 | ch 9 Self-harm and suicide (SUI); emergency cards; ch 11 Implementation, methods, OVE | **Done, v1.6.0** |
| 7b | 1.6.1: hotlines, both diazepam doses for stimulants | **Done, v1.6.1** |
| 7c | 1.6.2: phenobarbital child maximum corrected | **Done, v1.6.2** |
| 8 | Board-style exam, mistakes, bookmarks, medicines, psychosocial library, here or refer, first-line helper, what changed, nurse handouts, hotline recheck, whole-app review | **Done, v1.7.0** |
| 8b | 1.7.1: adult i.v. glucose, adult phenobarbital steps, child phenytoin steps; dose references on Sources | **Done, v1.7.1** |
| 8c | 1.7.2: adult phenytoin, 2016 and 2010 steps together | **Done, v1.7.2** |
| 9 | 24 new cases, three in each of chapters 3 to 10 | **Done, v1.8.0** |
| 9b | 1.8.1: rectal diazepam in children, mhGAP beside WHO Pocket Book and MSF | **Done, v1.8.1** |

Step helper and Beyond mhGAP panels are built (pass 2) and expected in every clinical chapter. All 11 chapters and all planned screens are ready.

## 7. Next steps

0. Build the audit gaps in 7c (she picks: A only, or A and B; C optional). No How to Use guide or tour exists yet (`app-howto-tour` skill).
1. She reviews the ten nurse handouts before giving them out, above all the lines marked †.
2. By hand, on a real iPhone: top bar, Print from the installed app, backup export and import, Offline copy.
3. Optional: Tagalog links to Usap Tayo (still not approved), rollout pack (`app-rollout` skill).
4. At every release: recheck `data/hotlines.js` and its `checked` date.

### 7c. PDF coverage audit, 24 Dec 2026 (nothing changed in the app yet)

Both PDFs compared with 1.8.1. All 74 recommendations match on text, strength and certainty. No wrong dose or age found. Master Chart (16 to 18), child and adolescent module (69 to 92) and implementation (151 to 157) of the 2016 guide have now been compared too: only small gaps. Section 3 of the 2023 guideline was read in full; the app was searched by keyword, not read end to end.

**A. 2023 safety points to add (proposed 1.9.0). Page numbers are printed ones.**
1. **Status epilepticus infusion times (pp. 77, 79). Ask Dr. Navarro first.** 2023: fosphenytoin, levetiracetam, valproate within 10 minutes; phenytoin, phenobarbital over 20 minutes. The app shows only 2016: valproate 30 minutes, phenytoin 60 minutes. Also: secondary or tertiary care is needed, and delay and underdosing are common.
2. DRU, Box 3.1 (p. 66): informed consent, right to stop treatment at any time, strict confidentiality of records. DRU1: a positive screen may have to be passed to police or other authorities in some places, so know the local rule before screening.
3. PSY10 and PSY11 (pp. 102, 105): non-specialists giving psychological treatment in psychosis need supervision by a mental health specialist, planned before starting.
4. DRU2 (p. 68): watch for cardiovascular events and psychosis while treating methamphetamine dependence.
5. PSY8 (p. 99): regular blood monitoring for carbamazepine as well as lithium and valproate.
6. PSY12 (p. 105): the guide note and the quiz answer leave out the word "individual".
7. ANX6 (p. 25): benzodiazepines only where other treatments failed or are unavailable.

Reported by the reviewer, not yet confirmed against the page: ALC4 carer education on disulfiram (p. 17), CAMH4.3 trials often left out suicidal adolescents (pp. 44 to 45), DEP2 adverse effects of long use (pp. 59 to 60), DEM3 regular review (p. 57), PSY5 licensing in adolescents (p. 94), ANX1 differences between SSRIs in panic (p. 18), CAMH3 who delivers and school supports (pp. 32 to 42).

**B. 2016 small gaps:** play and practical support for adolescents (p. 87); discuss risks and benefits before tapering fluoxetine (p. 92); trouble getting along with others in the conduct examples (p. 76); what trainers are taught (p. 155); why essential medicines matter (p. 156). About 20 terms of the 2016 glossary are not in the app glossary, which follows 2023 (agranulocytosis, aplastic anaemia, autism spectrum disorders, fetal alcohol syndrome, maculopapular rash, meningeal irritation, myasthenia gravis, neonatal abstinence syndrome, orthostatic hypotension, phaeochromocytoma, porphyria, spider naevus, thrombocytopenia, TIA and others).

**C. Left out so far:** research gaps, for every recommendation; most effect sizes. Reference lists, contributors and conflict-of-interest tables need not go in.

### 7b. Odd 2016 doses checked against WHO mhGAP-IG 1.0 (2010), 24 Dec 2026

Source: https://www.cfpc.ca/CFPC/media/Resources/Mental-Health/WHO-mhGAP-intervention-guide.pdf (a copy of the 2010 guide; read as text, not as page images).

| 2016 prints | 2010 prints | Status |
|---|---|---|
| I.v. glucose, adult: 5 ml of 50% (p. 54; the app said 57 until 1.8.1) | The same (p. 32) | **Decided 24 Dec 2026: show all, with sources.** WHO 5 ml; MSF Essential drugs 1 ml/kg over 3 to 5 min; American Epilepsy Society 2016 50 ml after thiamine 100 mg i.v., if glucose is below 60 mg/dl. Done in 1.7.1 |
| Phenobarbital i.v. "over 100 mg/min" (p. 56) | "rate of 100 mg / minute" (p. 33) | Settled: a rate, as shown |
| Phenobarbital adult: up 2.5 to 5 mg a week (p. 66) | 60 mg for 2 weeks, 120 mg for 2 months, then 180 mg (p. 38) | **Decided 24 Dec 2026: use the 2010 steps**, with a note on what 2016 prints. Done in 1.7.1 |
| Phenytoin child: up 5 mg/kg every 3 to 4 weeks (p. 66) | Steps of 25 to 30 mg; maintenance 3 to 8 mg/kg, maximum 300 mg (p. 38) | **Decided 24 Dec 2026: show both**, with a worked example. The 2010 line names no age group. Done in 1.7.1 |
| Phenytoin adult: up 50 mg every 3 to 4 weeks (p. 66) | The same general line, steps of 25 to 30 mg; adult maintenance 200 to 400 mg (p. 38) | **Decided 24 Dec 2026: show both**, with a worked example. Done in 1.7.2. Not shown in the app: 2010 gives adults one daily dose, 2016 two |
| Lofexidine 0.1 to 0.15 mg three times a day (p. 121) or 0.4 to 0.6 mg twice a day (p. 127) | 0.1 to 0.15 mg three times a day, for both drugs (p. 72) | App keeps the table. WHO's opioid guideline (2009) gives 0.4 to 0.6 mg twice a day, maximum 2.4 mg |
| Diazepam for stimulants: two doses | "Titrated", no figure (p. 66) | Decided: both listed |
| Withdrawal delirium: when to add an antipsychotic | Diazepam first; antipsychotic if psychosis persists (pp. 58, 64) | Supports the app |
| Thiamine 100 mg: 5 days or no end date | 5 days or longer in withdrawal; daily in dependence (pp. 61, 64) | Both fit |
| Maintenance only after detoxification? | An alternative to withdrawal (p. 72) | Supports the app |
| Naloxone with normal pupils (p. 109) | Pinpoint pupils only (p. 66) | App follows 2016, with its note |

## 8. Pitfalls learned

- A `hashchange` listener added in study.js runs **after** app.js has routed, so cleanup placed there removes listeners the new view just added. Clean up at the start of the next wire function instead.
- `html` already has `scroll-padding-top: calc(var(--top) + 16px)`; do not add `--top` again in `scroll-margin-top`.
- In-page section jumps use buttons with `data-jump` and `scrollIntoView`, never `#anchor` links (the router owns the hash). Deep link: `#/m/<id>/guide/<sectionId>`.
- The phone top bar shows "MH Gap" (short name) so it is not cut off at 390px.
- A new session may have read access only: call add_repo with push access before the first push. `gh api repos/isaymotion/MHGap` works after that; the git remote is lower-case `mhgap` but the Pages path is `MHGap`.
- Guideline Table 1 numbering: several recommendations have parts (CAMH3.1 to 3.11), so 48 recommendations become 74 entries.
- Not yet checked by a person: top bar on a real iPhone; backup export/import and Offline copy by hand.

- The section heading text starts with its number; strip it by length, not with a digit regex ("2023 anxiety" lost its year).
- Correct answers tend to come out as the longest choice. `check_content.js` prints the count per chapter; keep it under half. After pass 3 it is ECP 2 of 8, MC 1 of 8, DEP 3 of 11, PSY 4 of 12, OTH 4 of 10; pass 4 added EPI 2 of 12, DEM 1 of 11; pass 5 added CMH 3 of 13; pass 6 added SUB 4 of 12; pass 7 added SUI 4 of 13, IMP 2 of 9. Aim for about a quarter to a third, not zero, since "never the longest" is also a clue.
- Differences found in pass 2 and marked "Updated 2023": duration 9 to 12 months (2016) versus at least 6 months after remission (DEP2); fluoxetine from age 12 (2016) versus none at 12 and below (CAMH4.2); no anti-anxiety or antidepressant medicines in OTH (2016) versus SSRIs considered for GAD and panic disorder (ANX1).
- Differences found in pass 3 and marked "Updated 2023": valproic acid barred for all women and girls of childbearing potential (2016: only pregnancy and breastfeeding); first-episode psychosis 12 months (2016) versus minimum 7 to 12 months (PSY2); bipolar maintenance 2 years (2016) versus at least 6 months (PSY3); antipsychotics are an equal option in mania (PSY7.1); adolescents: haloperidol and chlorpromazine no longer listed (PSY5.1).
- Differences found in pass 4 and marked "Updated 2023": lamotrigine and levetiracetam first line (2016 had only carbamazepine, phenobarbital, phenytoin, valproate); levetiracetam and fosphenytoin added for status epilepticus; standard breastfeeding advice for all eight ASMs (2016 preferred carbamazepine); SUDEP nocturnal supervision (EPI5) is new; carers, exercise dose and cognitive interventions in dementia. The 2023 guideline has no ASM doses and no new dementia medicines.
- Valproic acid in EPI1 and EPI2 (status epilepticus): the guideline says the childbearing-potential rule was not applied there, because use is short term. The app says so.
- **Doses in the 2016 EPI pages that look like misprints. Settled in 1.7.1:** i.v. glucose for an adult "5 ml of 50%" ; phenobarbital i.v. "over 100 mg/min" (shown as a rate); adult phenobarbital steps of 2.5 to 5 mg a week; phenytoin child steps of 5 mg/kg. All decided 24 Dec 2026, see section 7b.
- **Phenobarbital child maximum, settled 24 Dec 2026 (1.6.2): 6 mg/kg a day.** The 2016 guide prints "6 mg daily" (page 66). WHO mhGAP-IG 1.0 (2010), page 38, says a maximum of 6 mg/kg/day (maintenance 2 to 6). Dr. Navarro's OpenEvidence check agrees, and notes that AES 2024 allows 8 mg/kg/day at 1 to 5 years. MSF gives 2 to 6 mg/kg, and 180 mg a day from age 12. The app adds a caution not to pass the adult 180 mg without a specialist and serum levels; that caution is not WHO text. Version 1.0 is a useful check for the other odd 2016 doses.
- **Where the 1.7.1 and 1.7.2 doses stand** (keep them together if you edit one): `ch-epi.js` section `emergency` (glucose table and callout), section `medicines` (table and callouts), helper node `eIv` (feeds the emergency card), high yield, cards p10, p11, p20, p21. `data/tools.js` points at the callouts by the start of their titles ("Phenobarbital in adults", "Phenytoin in adults", "Phenytoin in children"). Full references: `VIEWS.sources` in `js/study.js`. The AES glucose step was read from a Stony Brook copy of the AES chart, not from the article itself.
- Emergency page 57 says hypernatraemia, page 59 says hyponatraemia. The app says "sodium disturbance" on the first.
- The IG dementia module has no dose table. Donepezil doses appear only in Beyond mhGAP (Kaplan).
- Differences found in pass 5 and marked "Updated 2023": antidepressants barred under 12 (2016) versus at 12 and below (CAMH4.2); fluoxetine at 13 to 17 combined with psychological treatment (CAMH4.3); no medicine for anxiety disorders (CAMH4.1); four conditions and yearly specialist review for methylphenidate (CAMH1); eleven new neurodevelopmental recommendations (CAMH3).
- **CAMH3.3 has two strengths**: organizational skills training strong, social skills and cognitive interventions conditional. `data/recs.js` files it under Conditional (one value per entry); the card prints the full grade line, and the guide explains the split.
- IG page 83: the arrows for "adequate opportunities for play" are printed so that **Yes** leads to advice. This looks like a printing error. The app gives the advice when play is **not** adequate. **Confirmed by Dr. Navarro, 24 Dec 2026.**
- IG page 79: after a physical condition is managed, the chart goes on to the depression check, not to Protocol 6. The app says treat, then reassess the emotional symptoms.
- IG page 80 has no "No" arrow for the additional depression symptoms. The app sends that answer to Protocol 5 (an inference).
- mhGAP gives no methylphenidate dose. A dose appears only in Beyond mhGAP (Kaplan). Fluoxetine for adolescents (10 mg, 20 mg, maximum 40 mg) is in the DEP table, page 29.
- Kaplan (SSRIs first choice) and WHO (no medicine) disagree on childhood anxiety; shown side by side in Beyond mhGAP. The app teaches the WHO position. **Approved by Dr. Navarro, 24 Dec 2026.**
- Medicine tables: when a 3-column table has `Side-effects` as its second heading, study.js adds `table-wrap--med` and phones get 29/39/32% columns. Keep that exact heading. Put long adult and child doses in their own table (see EPI). `shy()` in study.js adds soft hyphens to long medicine names; extend its list for new ones (methylphenidate added in pass 5; headings now use it too).
- Multi-word glossary terms (parent skills training, interpersonal therapy) never break inside a narrow table cell; reword, or put them last in the cell.
- Do not follow a glossary term with a comma or full stop at the start of a table cell (the term is a button and the punctuation can wrap alone).
- An independent reviewer (subagent, Sonnet) checked both pass 4 chapters against the page images: no dose or answer errors, five flow or attribution points, all fixed. In pass 5 the same check found no wrong dose, age, strength or answer, three errors (a lost referral in the helper, a 2016 rule under a 2023 heading, one depression branch) and some omissions; all acted on. Repeat each pass.
- Pass 6 (SUB): the same independent check found no wrong dose, route, strength or answer, and 17 points of placement, helper flow or wording; all fixed.
- Differences found in pass 6 and marked "Updated 2023": baclofen after detoxification (ALC1; 2016 kept it for specialist settings); combined medicine and psychosocial treatment (ALC4, new, strong); screening and brief intervention for adults who use cannabis or stimulants, not only harmful use (DRU1); dexamphetamine, methylphenidate and modafinil not recommended (DRU2). The 2023 guideline has nothing on opioid or benzodiazepine dependence or withdrawal; 90 earlier recommendations stand. It gives no baclofen dose.
- **Points in the 2016 SUB pages that look odd or conflict. For Dr. Navarro to confirm** (each is noted in the app):
  - Lofexidine: Protocol 4 (page 121) prints 0.1 to 0.15 mg three times a day for clonidine **or** lofexidine; the table (page 127) gives lofexidine 0.4 to 0.6 mg twice a day. The app uses the table.
  - Diazepam in stimulant intoxication: 5 to 10 mg titrated (pages 111, 113) versus 10 to 20 mg every 2 hours (table, page 126). **Decided by Dr. Navarro, 24 Dec 2026: list both.** Done in 1.6.1.
  - Withdrawal delirium: page 110 gives diazepam first and an antipsychotic only if severe and unresponsive; page 112 lists the antipsychotic without that condition. The app teaches diazepam first.
  - Protocol 2 (page 119) says maintenance treatment "after detoxification"; Protocol 4 offers it as an alternative to withdrawal. The app does not require detoxification first.
  - Thiamine 100 mg daily: 5 days (pages 110, 126) versus no end date (pages 119, 120).
  - Page 109: normal pupils also lead to naloxone. The app follows the arrow and says to look for other causes at the same time.
- Pass 7 (SUI, IMP, emergency cards): the independent check found no wrong dose, time window, flowchart branch, strength or answer. It found cautions missing from emergency cards read alone (assess risk once stable, bedside steps in eclampsia, no diazepam or morphine when sedated, biperiden for dystonia), one invented table row in IMP, and several runs of 10 or more words too close to the 2016 text; all fixed.
- SUI has **no medicine doses** (atropine and diazepam are named without a dose; the app points to the WHO pesticide document or the hospital's protocol). Its `medicines` section is about safe prescribing and quotes cautions from DEP, CMH, EPI and SUB.
- Marked "Updated 2023" in pass 7: safety planning-**type** interventions with follow-up or support (SUI1), stand-alone digital interventions (SUI3), no recommendation on stand-alone media campaigns (SUI2, shown also beside the 2016 advocacy advice in IMP), support for carers in psychosis and bipolar disorder (OVE1). The 2016 SUI protocols are not replaced.
- **Diazepam for stimulant intoxication, decided by Dr. Navarro 24 Dec 2026: list both doses.** 5 to 10 mg p.o., i.v. or rectally, titrated (IG pages 111, 113); 10 to 20 mg p.o., repeated as needed (page 45), and every 2 hours (table, page 126). Both now stand together in ch-psy.js (agitation table, check, high yield, `rAgit`) and ch-sub.js (agitated, confused, medicines, high yield, `eStim`, `eStim2`, case c09). Keep them together if you edit one.
- The helpers' "Manage the suicide risk first" links now open `#/m/sui/helper` (Emergency stage), not the study guide.
- Pass 8 hotline recheck, 24 Dec 2026: all numbers confirmed (NCMH: Quezon City government, SunStar Sept 2026, Inquirer Dec 2026; In Touch: its own crisis line page; Hopeline and Tawag Paglaum: listings). In Touch numbers now show Smart or Globe.
- Pass 8 reviews (two independent subagents, Sonnet). **Clinical:** no wrong dose. Fixed: focal seizures jumped to lacosamide after one failure; eclampsia missing from "Convulsing now"; pregnancy, age, stroke-risk and "no more than 2 doses" cautions missing from cards read alone; missing † marks; about 30 passages of 13 or more words too close to the 2016 text (chapters 1 to 5 and 7). Two side-effect lists in ch-epi.js still match, and shorter runs of 10 to 12 words remain, mostly symptom lists. Not compared line by line: Master Chart, implementation chapter, CMH assessment pages, 2023 evidence narrative. **Function:** fixed lost place on Back, exam deleted without a question, Back after finishing, damaged stored values, focus, search by screen name.
- `window.MG_BACK` (set in app.js `route()`) is true when a page is redrawn or reached with back or forward. Screens with cards use `openSet(screen, id)` and `data-open="screen/id"` to keep them open.
- Pocket LCD and OLED colour themes: status colours are too faint for small text, so callout titles and the Strong chip use the ink colour there. `js/skins.js` is shared, so the other apps may have the same problem.
- Mood stabilizers: the 2016 pregnancy and breastfeeding warning (IG pages 39, 43) now stands in `ch-psy.js`, section `stabilizers`.
- **Crisis hotlines approved by Dr. Navarro, 24 Dec 2026.** One list in `data/hotlines.js`, shown by the `{ hotlines: true }` block (chapter 9, section `hotlines`) and by `hotlines: true` on an emergency group; labelled "Not WHO text", with tap-to-call links. Sources checked 24 Dec 2026: NCMH (ncmh.gov.ph contact page, as shown in search; PIA; GMA), In Touch (in-touch.org), 911 (DILG), Hopeline (several listings and news, not its own site), Tawag Paglaum (listings only). Left out because sources disagree or are old: Hopeline 2919, Tawag Paglaum Globe number, NCMH 0908-639-2672 and (02) 7989-8727. No one has test-called them.
- Pass 9 (1.8.0): new cases are appended after the old ones, because the pre-test and post-test use the first 8 of each chapter. Never insert a case before the ninth. New ids: dep c12 to c14, psy c13 to c15, epi c13 to c15, cmh c14 to c16, dem c12 to c14, sub c13 to c15, sui c14 to c16, oth c11 to c13. Correct answer is the longest: DEP 4 of 14, PSY 4 of 15, EPI 3 of 15, CMH 4 of 16, DEM 2 of 14, SUB 5 of 15, SUI 4 of 16, OTH 5 of 13. An independent subagent (Sonnet) checked all 24 against the PDFs: no wrong key, dose, age or strength; four wording points, all fixed.
- **Rectal diazepam in children, decided by Dr. Navarro 24 Dec 2026: show all, with sources.** Done in 1.8.1. mhGAP 2016 (page 54) 1 mg per year of age; WHO Pocket Book of hospital care for children, 2nd ed. 2013, chart 9, 0.1 ml/kg of 10 mg/2 ml (0.5 mg/kg; 1.5 ml at 3 to under 5 years; chart stops at 5 years, no maximum printed); MSF Essential drugs 0.5 mg/kg, maximum 10 mg, 1 month to 11 years. Keep together if you edit one: `ch-epi.js` section `emergency` (dose table, source table, callout), high yield, helper node `eNoIv` (feeds the emergency card), cards p01 and p22, case c13; `data/tools.js` points at the callout by the start of its title. References: `VIEWS.sources` in `js/study.js`.
- **I.v. diazepam in children also differs, not in the app:** mhGAP 1 mg per year of age; Pocket Book 0.25 mg/kg; MSF 0.2 to 0.3 mg/kg, maximum 10 mg. The gap matters mainly in infants and toddlers. Ask Dr. Navarro before adding.
- mhGAP has no medicine for tobacco dependence; varenicline, nicotine replacement and bupropion appear only in Beyond mhGAP.
- `shy()` in study.js now also covers benzodiazepine, buprenorphine, acamprosate and hallucinogens. When you add a pair, raise the loop limit (now 21).
- Risperidone is not in the PSY7.1 list for adult mania although the evidence review found it better than placebo. The app says so; it is not an omission.
- The IG follow-up charts say "SKIP to STEP 10" in the extracted text; that is a font artefact for step 2. View the page images for flowcharts.
- Lithium levels differ by source: mhGAP 0.8 to 1.0 (acute) and 0.6 to 0.8 (maintenance); Kaplan app 1.0 to 1.2 and 0.4 to 0.8. Kept apart in Beyond mhGAP.
- Reference clones for Beyond mhGAP are public: `git clone --depth 1` of `isaymotion/dsmvapp`, `kaplanstudy`, `stahl`. Their lines are very long and full of `**`, so search with a small Python script that strips `**`, not grep.
- DEP2 in the guideline: its justification gives 85.5% but the parts (63.9% and 22.6%) add to 86.5%. Left out of the app.
- Beyond mhGAP text comes from her app data, not the books themselves; page numbers appear only where the app gave one.
- The local test server can stop during a long wait; if qa.py says connection refused, start `http.server` again.
- Do not chain `rm` with `cd` in one command; use the full path of `_qa`.

## 9. Files to re-attach

Attach these only to check a doubtful point or to add content:

- `MH_Gap.pdf` (mhGAP guideline 2023)
- `MH_Gap_IG.pdf` (mhGAP Intervention Guide 2.0)

The extracted text is not stored in the repo.
