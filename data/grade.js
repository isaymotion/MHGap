/* How to read a recommendation: a short primer on the 2023 guideline's methods.
   Source: mhGAP guideline (WHO, 2023), Executive summary and chapter 2 (Methods), Tables 2.1 and 2.2. Licence CC BY-NC-SA 3.0 IGO. */
MG.add('grade', 'guide', {
  source: 'mhGAP guideline (WHO, 2023), Executive summary and Methods',
  objectives: [
    'Tell a strong recommendation from a conditional one, and say what each means for a clinician.',
    'Name the four levels of certainty of evidence.',
    'Explain why a strong recommendation can rest on low-certainty evidence.',
    'Describe how the guideline and the Intervention Guide relate.'
  ],
  sections: [
    { id: 'two-documents', title: 'Two documents, one programme', body: [
      'WHO launched the **Mental Health Gap Action Programme (mhGAP)** in **2008** to scale up care for mental, neurological and substance use (MNS) disorders, above all in low- and middle-income countries (LMICs), where the treatment gap is more than **75%** in many countries.',
      { table: { head: ['Document', 'Year', 'What it is'], rows: [
        ['mhGAP Intervention Guide 1.0', '2010', 'The first recommendations, published as clinical protocols.'],
        ['mhGAP guideline, second edition', '2015', 'Updated evidence-based recommendations.'],
        ['**mhGAP Intervention Guide 2.0**', '**2016**', 'The clinical tool: Master Chart and assess, manage, follow-up algorithms for each module. Based on the 2015 recommendations.'],
        ['**mhGAP guideline, third edition**', '**2023**', '**48** updated and new recommendations, alongside **90** earlier recommendations that were validated and remain endorsed.']
      ] } },
      'The **guideline** says what is recommended and how strong the evidence is. The **Intervention Guide** turns recommendations into bedside steps. This app teaches the 2016 guide and marks where the 2023 guideline has updated it.',
      { note: 'Both are written for non-specialist health workers at primary- or secondary-level facilities, including district-level inpatient and outpatient services. Specialists train, support and supervise.' }
    ], check: [
      { q: 'When was mhGAP launched, and when were the three guideline editions published?', a: 'Launched in 2008. Recommendations in 2010 (in the first Intervention Guide), 2015 and 2023.' },
      { q: 'How many recommendations are updated or new in 2023, and how many earlier ones remain endorsed?', a: '48 updated and new, alongside 90 pre-existing recommendations.' }
    ] },

    { id: 'numbers', title: 'The 2023 guideline in numbers', body: [
      { ul: [
        '**11 modules**: alcohol use disorders (ALC), anxiety (ANX), child and adolescent mental disorders (CAMH), conditions related to stress (STR), dementia (DEM), depression (DEP), drug use disorders (DRU), epilepsy and seizures (EPI), overarching areas (OVE), psychosis and bipolar disorder (PSY), self-harm and suicide (SUI).',
        '**50 research questions** in PICO format (population, intervention, comparator, outcome): **31 updated** from 2015 and **19 new**, including seven on anxiety.',
        '**48 recommendations** came out of them: 30 from updated questions and 18 from new ones.',
        'For **two** questions the evidence was insufficient: the existing recommendation on psychological interventions for depression in dementia (**DEM2**) stays as it was, and no recommendation was made on stand-alone media campaigns for suicide prevention (**SUI2**).',
        '**Anxiety (ANX)** is a new module. **Overarching areas (OVE)** is a new question on carers.'
      ] },
      { tip: 'Several recommendations have numbered parts, such as CAMH3.1 to CAMH3.11. The Recommendations screen lists each part separately, so it shows more than 48 entries.' }
    ], check: [
      { q: 'Which module is entirely new in 2023?', a: 'Anxiety (ANX). An overarching question on carers (OVE) was also added.' },
      { q: 'Which two questions did not lead to an updated or new recommendation?', a: 'DEM2 (existing recommendation retained) and SUI2 (no recommendation; insufficient evidence on stand-alone media campaigns).' }
    ] },

    { id: 'strength', title: 'Strong and conditional', body: [
      'Each recommendation has a **strength**. A **strong** recommendation means the Guideline Development Group (GDG) was confident that the desirable effects outweigh the undesirable ones. A **conditional** recommendation means the group was uncertain about that balance.',
      { table: { head: ['For', 'Strong', 'Conditional'], rows: [
        ['**People and the public**', 'Most people in this situation would want the recommended course of action; only a small proportion would not.', 'The majority would want it, but **many would not**.'],
        ['**Health workers**', 'Most people should receive it. Adherence could be used as a quality criterion or performance indicator. Formal decision aids are unlikely to be needed.', 'Different choices suit different people. Help each person reach a decision that fits their **values and preferences**. Decision aids may help, and the discussion takes more time.'],
        ['**Policy-makers**', 'Can be adapted as policy in most situations.', 'Needs substantial debate and many stakeholders; policies are more likely to vary between regions.']
      ] } },
      { tip: 'Watch the wording. Strong recommendations usually say an intervention **"should be offered"** or is **"not recommended"**. Conditional ones usually say it **"should be considered"**.' }
    ], check: [
      { q: 'What does a conditional recommendation ask of the clinician?', a: 'To help each person reach a decision consistent with their values and preferences, since different choices will be appropriate for different people.' },
      { q: 'Which wording usually signals a strong recommendation?', a: '"Should be offered" or "not recommended". "Should be considered" usually signals a conditional one.' }
    ] },

    { id: 'certainty', title: 'Certainty of evidence', body: [
      'Certainty is rated with **GRADE** (Grading of Recommendations Assessment, Development and Evaluations).',
      { table: { head: ['Level', 'Meaning'], rows: [
        ['**High**', 'Very confident that the true effect lies close to the estimate.'],
        ['**Moderate**', 'Moderately confident: the true effect is likely close to the estimate, but could be substantially different.'],
        ['**Low**', 'Limited confidence: the true effect may be substantially different.'],
        ['**Very low**', 'Very little confidence: the true effect is likely to be substantially different.']
      ] } },
      { ul: [
        'Randomized controlled trials **start as high**; non-randomized and observational studies **start as low**.',
        'Evidence is **downgraded** for risk of bias, inconsistency, imprecision, indirectness and publication bias.',
        'Observational evidence can be **upgraded**, for example for a large effect, if nothing calls for downgrading.'
      ] }
    ], check: [
      { q: 'Name the four GRADE levels of certainty.', a: 'High, moderate, low and very low.' },
      { q: 'Give the five reasons for downgrading evidence.', a: 'Risk of bias, inconsistency, imprecision, indirectness and publication bias.' }
    ] },

    { id: 'decision', title: 'From evidence to decision', body: [
      'Strength and certainty are separate judgements. The group used the GRADE **Evidence to Decision (EtD)** framework, which weighs more than effect sizes:',
      { ul: [
        'certainty of the evidence;',
        'balance between desirable and undesirable effects;',
        'values and preferences of the people affected;',
        'resource requirements and cost-effectiveness;',
        'health equity, equality and non-discrimination;',
        'feasibility;',
        'human rights and sociocultural acceptability.'
      ] },
      'This is why a recommendation can be **strong with low or very low certainty**. Examples: benzodiazepines are not recommended for generalized anxiety disorder or panic disorder (ANX6: strong, low), and valproic acid is not recommended in women and girls of childbearing potential (EPI4.1: strong, very low).',
      'Decisions were made by **consensus**, meaning full agreement where possible. If that failed, a vote needed more than **two thirds** in support. For this guideline, agreement on all recommendations and ratings was unanimous.'
    ], check: [
      { q: 'Why can a strong recommendation rest on low-certainty evidence?', a: 'Strength reflects the whole Evidence to Decision judgement, including harms, values, resources, equity, feasibility and human rights, not certainty alone.' },
      { q: 'How were recommendations decided when consensus was not reached?', a: 'By a vote, with more than two thirds of participants needed in support.' }
    ] },

    { id: 'who', title: 'Who made the guideline', body: [
      { table: { head: ['Group', 'Role'], rows: [
        ['**WHO Steering Group**', 'Oversaw the process and identified priority questions and outcomes.'],
        ['**Guideline Development Group (GDG)**', '33 people with expertise in research, practice, policy and methods, and people with lived experience. Interpreted the evidence and formulated the recommendations.'],
        ['**Topic Expert Groups (TEGs)**', 'Ten groups with 51 external experts. Reviewed each 2015 recommendation and proposed one of four actions: **remove, validate, edit or update**.'],
        ['**Evidence review and synthesis teams**', 'Found or conducted the systematic reviews and graded the evidence.'],
        ['**External Review Group (ERG)**', 'Reviewed the draft for factual errors, clarity and implementation issues.']
      ] } },
      'All contributors declared their interests, and these were assessed and managed under WHO procedures.'
    ], check: [
      { q: 'What four actions could a Topic Expert Group suggest for an existing recommendation?', a: 'Remove, validate, edit or update.' },
      { q: 'Which group formulated the recommendations?', a: 'The Guideline Development Group (GDG).' }
    ] }
  ]
});
