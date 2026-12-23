/* Module registry and chapter loader.
   Chapters follow the modules of the mhGAP Intervention Guide version 2.0 (WHO, 2016); `recs` lists the
   modules of the 2023 mhGAP guideline whose recommendations are layered into that chapter.
   ready: true once the chapter's study guide, high yield and cards are in data/ch-<id>.js. */
window.MG = {
  mods: [
    { id: 'ecp', code: 'ECP', n: 1, title: 'Essential Care and Practice', blurb: 'Communication, respect and dignity, and the steps of assessment and management that apply to every module.', recs: [], ready: true },
    { id: 'mc', code: 'MC', n: 2, title: 'Master Chart', blurb: 'Common and emergency presentations, and which module each one points to.', recs: [], ready: true },
    { id: 'dep', code: 'DEP', n: 3, title: 'Depression', blurb: 'Assessment, psychosocial and pharmacological management, and follow-up of depression.', recs: ['DEP'], ready: false },
    { id: 'psy', code: 'PSY', n: 4, title: 'Psychoses and bipolar disorder', blurb: 'Psychosis and manic episodes: assessment, antipsychotics and mood stabilizers, follow-up.', recs: ['PSY'], ready: false },
    { id: 'epi', code: 'EPI', n: 5, title: 'Epilepsy', blurb: 'Acute convulsions, status epilepticus, antiseizure medicines and special populations.', recs: ['EPI'], ready: false },
    { id: 'cmh', code: 'CMH', n: 6, title: 'Child and adolescent mental and behavioural disorders', blurb: 'Developmental, behavioural and emotional disorders in children and adolescents.', recs: ['CAMH'], ready: false },
    { id: 'dem', code: 'DEM', n: 7, title: 'Dementia', blurb: 'Assessment, psychosocial care, behavioural symptoms and support for carers.', recs: ['DEM'], ready: false },
    { id: 'sub', code: 'SUB', n: 8, title: 'Disorders due to substance use', blurb: 'Alcohol and drug use: emergencies, withdrawal, harmful use and dependence.', recs: ['ALC', 'DRU'], ready: false },
    { id: 'sui', code: 'SUI', n: 9, title: 'Self-harm and suicide', blurb: 'Assessing risk, managing a medically serious act of self-harm, and follow-up.', recs: ['SUI'], ready: false },
    { id: 'oth', code: 'OTH', n: 10, title: 'Other significant complaints, anxiety and stress', blurb: 'Other significant mental health complaints, with the 2023 anxiety and stress recommendations.', recs: ['ANX', 'STR'], ready: false },
    { id: 'imp', code: 'IMP', n: 11, title: 'Implementation, methods and overarching areas', blurb: 'Implementing mhGAP, how the guideline was developed, and support for carers.', recs: ['OVE'], ready: false }
  ],
  data: {},
  add: function (id, part, value) { (this.data[id] = this.data[id] || {})[part] = value; },
  mod: function (id) { for (var i = 0; i < this.mods.length; i++) if (this.mods[i].id === id) return this.mods[i]; return null; }
};

/* Deck labels, in display order. A chapter only shows the decks it has. */
window.MG_DECKS = [
  ['core', 'Key points'],
  ['recs', 'Recommendations'],
  ['dx', 'Assessment'],
  ['pharm', 'Medicines'],
  ['cases', 'Clinical cases']
];
