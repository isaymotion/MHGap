/* What's new. Newest entry FIRST. version = semver string (also the key for the unseen badge),
   date = ISO YYYY-MM-DD. Item type: feature | update | correction | content.
   Optional per item: href (an in-app '#/...' link) shown as "Open". Add an entry for every release,
   then bump APP_META.version, VERSION in sw.js, and "Latest version" in the footer / README. */
window.APP_CHANGELOG = [
  {
    version: '1.6.2',
    date: '2026-12-24',
    title: 'Phenobarbital maximum in children',
    items: [
      { type: 'correction', text: 'Epilepsy: the child maximum for phenobarbital by mouth is now 6 mg/kg a day. The 2016 guide prints "6 mg daily"; WHO\'s 2010 edition gives the per-kilogram figure.', href: '#/m/epi/guide/medicines' }
    ]
  },
  {
    version: '1.6.1',
    date: '2026-12-24',
    title: 'Crisis hotlines, and both diazepam doses',
    items: [
      { type: 'content', text: 'Crisis hotlines in the Philippines, in chapter 9 and on the emergency cards. Tap a number to call it.', href: '#/m/sui/guide/hotlines' },
      { type: 'update', text: 'Stimulant intoxication: both diazepam doses that WHO prints, 5 to 10 mg and 10 to 20 mg, are now listed together, with where each comes from.', href: '#/m/sub/guide/medicines' }
    ]
  },
  {
    version: '1.6.0',
    date: '2026-12-24',
    title: 'Self-harm and suicide, emergency cards, implementation',
    items: [
      { type: 'content', text: 'Chapter 9, Self-harm and suicide: five assessment steps, three protocols, pesticide poisoning, safe prescribing, psychosocial support, two years of follow-up, and what the 2023 guideline says on safety planning and digital tools.', href: '#/m/sui' },
      { type: 'feature', text: 'Emergency cards: the emergencies from chapters 4, 5, 8 and 9 on one screen, with the steps and doses for each.', href: '#/emergency' },
      { type: 'content', text: 'Chapter 11, Implementation, methods and overarching areas: six actions, three continuous activities, how the 2023 guideline was made, and support for carers.', href: '#/m/imp' },
      { type: 'update', text: 'In the step helpers, "Manage the suicide risk first" now opens the chapter 9 step helper. All 11 chapters are ready.', href: '#/m/sui/helper' }
    ]
  },
  {
    version: '1.5.0',
    date: '2026-12-24',
    title: 'Disorders due to substance use',
    items: [
      { type: 'content', text: 'Chapter 8, Disorders due to substance use: overdose, intoxication and withdrawal, six protocols, motivational interviewing, reducing harm, special populations and follow-up.', href: '#/m/sub' },
      { type: 'feature', text: 'The chapter 8 step helper starts with an Emergency stage: sedated, agitated or confused, with the doses for each.', href: '#/m/sub/helper' },
      { type: 'content', text: 'Medicine tables for overdose, withdrawal and preventing relapse to alcohol, with the 2023 recommendations on baclofen, combined treatment and stimulants.', href: '#/m/sub/guide/medicines' },
      { type: 'content', text: 'Beyond mhGAP panels from the DSM-5-TR, Kaplan and Stahl apps, including the alcohol withdrawal timeline and doses that differ from mhGAP.', href: '#/m/sub/guide/beyond' }
    ]
  },
  {
    version: '1.4.0',
    date: '2026-12-24',
    title: 'Child and adolescent disorders',
    items: [
      { type: 'content', text: 'Chapter 6, Child and adolescent mental and behavioural disorders: seven assessment steps, ordinary behaviour and fears by age, red flags for maltreatment, six protocols, medicines, follow-up, and what the 2023 guideline changed.', href: '#/m/cmh' },
      { type: 'feature', text: 'Step helper for chapter 6: assess, manage and follow up, one question at a time.', href: '#/m/cmh/helper' },
      { type: 'content', text: 'A table of the new 2023 psychosocial interventions for autism, ADHD and other neurodevelopmental conditions, showing which are strong and which are conditional.', href: '#/m/cmh/guide/interventions23' },
      { type: 'content', text: 'Beyond mhGAP panels from the DSM-5-TR, Kaplan and Stahl apps, including where Kaplan and WHO disagree on medicine for childhood anxiety.', href: '#/m/cmh/guide/beyond' }
    ]
  },
  {
    version: '1.3.0',
    date: '2026-12-24',
    title: 'Epilepsy and dementia',
    items: [
      { type: 'content', text: 'Chapter 5, Epilepsy: the convulsing person, eclampsia, status epilepticus, assessment, the medicine table, special populations, follow-up, and what the 2023 guideline changed.', href: '#/m/epi' },
      { type: 'feature', text: 'The epilepsy step helper starts with an Emergency stage, with doses for adults and children.', href: '#/m/epi/helper' },
      { type: 'content', text: 'Chapter 7, Dementia: telling it from delirium and depression, behavioural symptoms, medicines and their limits, support for carers, and the 2023 recommendations.', href: '#/m/dem' },
      { type: 'content', text: 'Beyond mhGAP panels for both chapters, from the DSM-5-TR, Kaplan and Stahl apps.', href: '#/m/dem/guide/beyond' },
      { type: 'update', text: 'Medicine tables on phones: the side-effects column is wider, so long lists take fewer lines.', href: '#/m/psy/guide/medicines' }
    ]
  },
  {
    version: '1.2.0',
    date: '2026-12-24',
    title: 'Psychoses and bipolar disorder',
    items: [
      { type: 'content', text: 'Chapter 4, Psychoses and bipolar disorder: assessment, both protocols, acute agitation, medicine tables, follow-up, and what the 2023 guideline changed.', href: '#/m/psy' },
      { type: 'content', text: 'Step helper for psychosis and mania, with the 2023 rule on valproic acid built into the medicine steps.', href: '#/m/psy/helper' },
      { type: 'content', text: 'Beyond mhGAP panels for chapter 4: DSM-5-TR durations, Kaplan on NMS and lithium levels, and Stahl on the dopamine pathways.', href: '#/m/psy/guide/beyond' },
      { type: 'update', text: 'Chapters 1 and 2: answer choices in the clinical cases rewritten so the right answer no longer stands out by its length. Your progress is kept.' }
    ]
  },
  {
    version: '1.1.0',
    date: '2026-12-24',
    title: 'Depression, anxiety and stress',
    items: [
      { type: 'content', text: 'Chapter 3, Depression: assessment, both protocols, the amitriptyline and fluoxetine table, follow-up, and what the 2023 guideline changed.', href: '#/m/dep' },
      { type: 'content', text: 'Chapter 10, Other significant complaints: unexplained symptoms, grief, reactions to trauma and the breathing exercise, with the 2023 recommendations for anxiety and PTSD.', href: '#/m/oth' },
      { type: 'feature', text: 'Step helper: tap through the assess, manage and follow-up steps one question at a time. Answers are not saved.', href: '#/m/dep/helper' },
      { type: 'feature', text: 'Beyond mhGAP panels: DSM-5-TR, Kaplan and Stahl points at the end of a chapter, labelled by source and kept apart from the WHO text.', href: '#/m/dep/guide/beyond' },
      { type: 'feature', text: 'New flashcard decks for the clinical chapters: Recommendations, Assessment and Medicines.' }
    ]
  },
  {
    version: '1.0.0',
    date: '2026-12-23',
    title: 'First release: chapters 1 and 2',
    items: [
      { type: 'content', text: 'Chapter 1, Essential Care and Practice, and chapter 2, Master Chart: study guide, high yield, flashcards and clinical cases.', href: '#/modules' },
      { type: 'feature', text: 'Recommendations: all 2023 mhGAP guideline recommendations, with filters for module, strength, certainty, status and type.', href: '#/recs' },
      { type: 'feature', text: 'Master Chart lookup: type a presentation and find the module, with a separate list of emergency presentations.', href: '#/chart' },
      { type: 'feature', text: 'How to read a recommendation: strong and conditional, the GRADE levels of certainty, and how the guideline was made.', href: '#/grade' },
      { type: 'feature', text: 'Daily review with spaced repetition, a pre-test and post-test for each chapter, and Hide key facts in High yield.' },
      { type: 'feature', text: 'Glossary and abbreviations from the guideline. Tap a dotted term in a study guide to see its definition.', href: '#/glossary' },
      { type: 'feature', text: 'Search, text size, light and dark theme, backup and offline copy, as in the other study apps.' }
    ]
  }
];
