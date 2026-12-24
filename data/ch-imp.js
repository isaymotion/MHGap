/* Chapter 11: Implementation, methods and overarching areas (IMP).
   Sources: mhGAP Intervention Guide version 2.0 (WHO, 2016), pages 151 to 157, written in the app's own words;
   mhGAP guideline, 3rd edition (WHO, 2023), chapters 1, 2, 4, 5 and 6 and section 3.9 (OVE1). */
MG.add('imp', 'guide', {
  source: 'mhGAP Intervention Guide 2.0, Implementation of mhGAP-IG (pages 151 to 157), and mhGAP guideline 2023, chapters 1, 2, 4, 5 and 6 and section 3.9 (pages 2 to 10, 86 to 87 and 112 to 114)',
  objectives: [
    'Name the six actions and three continuous activities of mhGAP-IG implementation.',
    'Say who belongs on an implementation team, and what a situation analysis asks.',
    'Explain why the guide is adapted, and who should take part.',
    'Describe cascade training, and the two kinds of supervision.',
    'Give examples of facility-level and system-level indicators.',
    'Tell advocacy from education.',
    'Summarize how the 2023 guideline was made, and how it will be updated.',
    'Apply the 2023 recommendation on support for carers (OVE1).'
  ],
  sections: [
    { id: 'gap', title: 'Why mhGAP exists: the gap', body: [
      { ul: [
        'In 2019, MNS disorders caused **10.1%** of the global burden of disease (DALYs) and **25.1%** of all years lived with disability.',
        'In many low- and lower-middle-income countries, the **treatment gap is above 75%**.',
        'Resources are **insufficient, unfairly distributed and inefficiently used**. **Stigma and discrimination** keep people from care.'
      ] },
      'mhGAP began in **2008**. Its guideline is written mainly for **non-specialist health workers** (doctors, nurses and others) in primary and secondary care, and also for planners, programme managers and policy-makers.',
      { table: { head: ['Aim of the 2023 guideline', 'In short'], rows: [
        ['**Guidance**', 'Up-to-date advice, so that non-specialists in LMICs can deliver care'],
        ['**Scale-up**', 'More care for the conditions given high priority'],
        ['**Action plans**', 'Support for four WHO plans: mental health, epilepsy and neurological disorders, dementia, and alcohol']
      ] } },
      { tip: 'By 2023, mhGAP was in use in more than **100 countries** and had been translated into more than **20 languages**.' }
    ], check: [
      { q: 'How large is the treatment gap in many low- and lower-middle-income countries?', a: 'More than 75%.' },
      { q: 'Who is the main audience of the guideline?', a: 'Non-specialist health workers in primary- and secondary-level care.' }
    ] },

    { id: 'process', title: 'The process: six actions, three activities', body: [
      'The implementation module is written for **programme planners**.',
      { table: { head: ['', 'Six actions'], rows: [
        ['**1**', 'Establish an implementation **team**'],
        ['**2**', '**Situation analysis**'],
        ['**3**', 'Implementation **plan**'],
        ['**4**', '**Adaptation**'],
        ['**5**', '**Training and supervision**'],
        ['**6**', '**Monitoring and evaluation**']
      ] } },
      '**Three activities run all the time:**',
      { ul: ['**Provision of treatment and care**', '**Advocacy and awareness raising**', '**Networking and intersectoral collaboration**'] },
      { title: 'It is a cycle', tip: 'The team is set up once. Then steps **2 to 6 form a loop**: what monitoring shows is used to update the situation analysis.' }
    ], check: [
      { q: 'Name the six actions in order.', a: 'Team, situation analysis, plan, adaptation, training and supervision, monitoring and evaluation.' },
      { q: 'Which step does monitoring and evaluation feed back into?', a: 'The situation analysis.' }
    ] },

    { id: 'team', title: 'Action 1: the implementation team', body: [
      { ul: [
        'One team or more, depending on the **geographical area**.',
        'Clear **purpose and terms of reference**, and a **work plan** for each member. A key function is to **oversee** the process.',
        '**Build on an existing group**, such as a health committee or community advisory group, rather than start a new one. If there are several, merge them or draw members from all.',
        'Form **smaller task forces**, for example one for training and one for advocacy, with clear functions and roles.'
      ] },
      '**At least one member from each category:**',
      { ul: ['Civil society and **service users**', 'Policy makers', 'Actual and potential **financial supporters**', 'Programme managers', 'Service providers', 'Communication officers'] }
    ], check: [
      { q: 'A district already has an active health committee. Do you form a new mhGAP team?', a: 'Preferably not. Build on the existing group, and make sure all the member categories are present.' }
    ] },

    { id: 'analysis', title: 'Actions 2 and 3: situation analysis and plan', body: [
      'The **situation analysis** describes needs and resources, so that planning, adaptation and implementation rest on facts.',
      { table: { head: ['Method', 'Examples'], rows: [
        ['**Desk review**', 'WHO **Mental Health Atlas** country profile, **WHO-AIMS** report, assessments already done'],
        ['**Talking to people**', 'Interviews and group discussions with many stakeholders']
      ] } },
      '**It asks about:**',
      { ul: [
        'What is already known, and which assessments must come first',
        'National mental health **policies**, **staff capacity**, and organizations that provide services',
        '**Beliefs and care-seeking** around mental health',
        '**Barriers**, such as stigma, or national health priorities that come before MNS conditions'
      ] },
      '**The plan answers five questions:**',
      { table: { head: ['Question', 'Content'], rows: [
        ['**Where**', 'Which facilities, districts or cities'],
        ['**When**', 'A timeline for adaptation, training of trainers, training, supervision and advocacy'],
        ['**What**', 'Money, people and infrastructure, needed and available, including medicine supply'],
        ['**Who**', 'Who is trained, what they already know, and who is responsible for each activity'],
        ['**How**', 'How to improve communication and **referral pathways**, and how to collect data for the health information system']
      ] } }
    ], check: [
      { q: 'What does WHO-AIMS stand for?', a: 'The WHO Assessment Instrument for Mental Health Systems.' },
      { q: 'Which question of the plan covers referral pathways?', a: 'How.' }
    ] },

    { id: 'adaptation', title: 'Action 4: adaptation', body: [
      '**Adaptation** means deciding on, and making, the changes that the guide, its training materials and its monitoring tools need in order to fit a country or district.',
      '**Why adapt**',
      { ul: [
        '**Feasible** in the local health system',
        '**Acceptable** in the local culture',
        '**Local terms**, for clearer communication with users and carers',
        'Clear **referral pathways**',
        'Consistent with **national guidelines and policies**',
        'A basis for training, and indicators that match the national health information system'
      ] },
      '**How**',
      { ul: [
        'Hold a **workshop** with different stakeholders.',
        'Include **experts** (psychiatry, addiction, neurology, paediatrics, social work, psychology), people from **every level of general health care**, **service users** and **policy makers**.',
        'Use the **situation analysis** of the region.',
        'Match national documents: mental health policy, law and plan, clinical protocols, and the national medicine list.'
      ] }
    ], check: [
      { q: 'Give three reasons to adapt the guide.', a: 'Any three: feasibility in the local health system, cultural acceptability, local terms, clear referral pathways, consistency with national guidelines, a basis for training, matching indicators.' },
      { q: 'Besides experts, who should take part in the adaptation workshop?', a: 'People from the different levels of general health care, service users and policy makers.' }
    ] },

    { id: 'training', title: 'Action 5: training and supervision', body: [
      '**Training** teaches non-specialists to assess and manage people with priority MNS conditions. It usually takes **several full days**, face to face or by **e-learning**.',
      { title: 'Cascade', tip: 'Two levels: a **master facilitator** trains **trainers**, and the trainers train **front-line, non-specialist** health workers.' },
      '**A trainer or supervisor should:**',
      { ul: [
        'Be a specialist in MNS care, **or** a doctor or nurse trained and experienced in mhGAP-IG, **or** an existing supervisor in the general health system',
        'Have clinical skills, and administrative skills such as records, follow-up and referral',
        'Be a good facilitator and problem-solver',
        'Be **available**, with **regular supervisory visits**'
      ] },
      'Trainers learn more than the clinical content: **training methods, planning a curriculum, supervision methods and quality assurance**.',
      { table: { head: ['Type of supervision', 'Purpose'], rows: [
        ['**Clinical**', 'Better mental health care by the trainee'],
        ['**Administrative and programme**', 'Support in the work environment']
      ] } },
      '**Goals of supervision**',
      { ul: [
        'Carry skills **from training into practice**.',
        'Keep interventions in line with mhGAP-IG, and find skills that need work.',
        'Help with **complicated clinical situations**.',
        '**Motivate** staff, and support those under **stress**.',
        'Set up records, referrals and follow-up.',
        'Make sure **medicines and equipment** are supplied.',
        'Show **respectful, non-judgmental** and ethical care that protects human rights.'
      ] }
    ], check: [
      { q: 'Describe the two levels of cascade training.', a: 'A master facilitator trains trainers, who then train non-specialist front-line health workers.' },
      { q: 'Must a supervisor be a psychiatrist?', a: 'No. Trained and experienced doctors or nurses, and existing supervisors of the general health system, also qualify.' }
    ] },

    { id: 'monitoring', title: 'Action 6: monitoring and evaluation', body: [
      'Monitoring and evaluation (M&E) shows **whether a programme makes a difference, and for whom**. In the guide\'s phrase, "what gets measured gets done".',
      { ul: [
        'Uses data from national, district and local levels.',
        'Appoint an **M&E coordinator or sub-committee**.',
        'Make the indicators part of the **national health information system**.',
        'The data also serve the report to the WHO Mental Health Atlas.'
      ] },
      { table: { head: ['Level', 'Example indicators'], rows: [
        ['**Facility**', 'Non-specialists trained in mhGAP-IG. Support and supervisory visits to each facility'],
        ['**System**', 'Facilities that use mhGAP-IG. Facilities where essential MNS medicines **never run out**']
      ] } }
    ], check: [
      { q: 'Is "number of supervisory visits to each facility" a facility-level or a system-level indicator?', a: 'Facility level.' },
      { q: 'Give one system-level indicator.', a: 'The number of facilities using mhGAP-IG, or the number with an uninterrupted supply of essential medicines.' }
    ] },

    { id: 'provision', title: 'Treatment and care', body: [
      '**Scalable psychological interventions** are simplified, so they need less specialist time. People **with or without** mental health training can deliver them well, **if they are trained and supervised**.',
      { table: { head: ['WHO manual named in the guide', 'For'], rows: [
        ['**Problem Management Plus (PM+)**', 'Problem solving, behavioural activation, relaxation and social support'],
        ['**Interpersonal Therapy (IPT)**', 'Depression'],
        ['**Thinking Healthy**', 'Maternal depression'],
        ['**Parental Skills Training**', 'Parents and carers']
      ] } },
      '**Four groups of medicine** cover the priority conditions: **antipsychotics**, medicines for **mood disorders**, **anticonvulsants**, and medicines for **substance withdrawal, intoxication or dependence**.',
      '**Essential medicines** treat symptoms, shorten many disorders, reduce disability and prevent relapse. Access to them is part of the **right to health**.',
      '**Access depends on:**',
      { ol: ['Rational **selection**', 'Affordable **prices**', 'Sustainable **financing**', 'Reliable health and **supply** systems'] }
    ], check: [
      { q: 'What is needed before people without mental health training deliver these interventions?', a: 'Training and supervision.' },
      { q: 'What four things decide access to essential medicines?', a: 'Rational selection, affordable prices, sustainable financing, and reliable health and supply systems.' }
    ] },

    { id: 'advocacy', title: 'Advocacy and awareness', body: [
      '**Education informs** and builds understanding. **Advocacy persuades**, with requests for specific action. Advocacy works only when the audience is **asked to do something**.',
      '**With the general population**',
      { ul: [
        'Include people with MNS conditions and their carers. **Direct, positive social contact** matters.',
        'Use the media, with **responsible reporting, above all on suicide**.',
        'Teach about mental health in public places, such as schools and health centres. Hold public events and lectures.'
      ] },
      '**With health and mental health workers**',
      { ul: ['Explain why **community care, participation and human rights** matter.', 'Give enough **training and support**.'] },
      { title: '2023: media and suicide', note: 'The evidence is **insufficient** to recommend **stand-alone** media campaigns for suicide prevention (SUI2). As part of a combination of interventions, they may reduce suicide attempts.' }
    ], check: [
      { q: 'What is the basic principle of effective advocacy?', a: 'It works only when the target audience is asked to do something.' }
    ] },

    { id: 'collaboration', title: 'Networking and collaboration', body: [
      { table: { head: ['Partner', 'Examples'], rows: [
        ['**Health services**', 'Psychologists, social workers, community health workers, inpatient, outpatient and outreach services'],
        ['**Service users**', 'People or families living with the same condition, **with the consent of all**'],
        ['**Family and friends**', 'Restart earlier social activities: gatherings, outings, sports'],
        ['**Informal supports**', 'Spiritual, savings, women\'s, youth, cultural and self-help groups, helplines'],
        ['**Schools and work**', 'Education, income-generating and vocational programmes'],
        ['**NGOs**', 'Legal aid, child protection, gender-based violence and psychosocial programmes'],
        ['**Government**', 'Justice, child welfare, pension, disability benefits, transport discounts']
      ] } },
      { title: 'Schools and suicide prevention', tip: 'The guide names school programmes that combine **mental health awareness** with **skills training** to reduce suicide attempts and deaths among adolescent students.' },
      '**To make it work:** give team members **clear roles**, and keep an **updated list of resources and benefits** that staff can use for referral.'
    ], check: [
      { q: 'What practical tool should the team prepare for non-specialist staff?', a: 'A list of resources and benefits, updated regularly.' }
    ] },

    { id: 'methods', title: 'How the 2023 guideline was made', body: [
      'The primer **How to read a recommendation** (in the menu) covers strength, certainty and the groups involved. This section adds the working steps.',
      { ol: [
        'Topic experts reviewed the **120** recommendations of 2015 and suggested for each: **remove, validate, edit or update**.',
        'The group agreed on **50 questions** in **PICO** form: 31 updated and 19 new.',
        '**Systematic reviews** were found, updated or done new. Reviews more than **2 years old** were considered out of date.',
        'A **GRADE** table was prepared for each question.',
        'The group weighed the evidence with the **Evidence to Decision** framework, at meetings from June to November 2022.',
        'External reviewers checked the draft for errors, clarity and use in practice.'
      ] },
      { table: { head: ['Type of evidence', 'What it answers', 'Tool'], rows: [
        ['**Quantitative**', 'Does it work, and how sure are we?', 'GRADE'],
        ['**Qualitative**', 'What matters to users and health workers: barriers, acceptability, feasibility, equity', 'GRADE-CERQual']
      ] } },
      { tip: 'Recommendations were agreed by **consensus**. If that failed, a vote needed **more than two thirds** in support.' }
    ], check: [
      { q: 'What do the letters in PICO stand for?', a: 'Population, intervention, comparator, outcome.' },
      { q: 'Which tool rates confidence in qualitative findings?', a: 'GRADE-CERQual.' }
    ] },

    { id: 'after', title: 'After publication', body: [
      { ul: [
        'The recommendations feed an updated **Intervention Guide**, and also the humanitarian guide, app, training manuals, operations manual, community toolkit and e-learning course.',
        'The Intervention Guide adds what the guideline **does not cover**: duration of therapy, maximum doses, when to stop, when to refer, toxicity and interactions.',
        'The medicine recommendations inform the WHO **model list of essential medicines**.',
        'WHO collects feedback from users and health workers.',
        'The guideline is to be updated **five years after publication**, or sooner if a recommendation is no longer valid.'
      ] },
      { title: 'Why this app uses two books', tip: 'The 2023 guideline says **what** to recommend. Most doses and steps still come from the **2016** Intervention Guide. This app marks the places where the 2023 text changes them.' }
    ], check: [
      { q: 'Where do you look for maximum doses and when to refer: the guideline or the Intervention Guide?', a: 'The Intervention Guide.' },
      { q: 'When is the next planned update?', a: 'Five years after publication.' }
    ] },

    { id: 'carers', title: 'Overarching area: support for carers (OVE1)', body: [
      { title: 'New 2023: OVE1', note: '**Psychosocial interventions should be considered for carers of people with psychosis or bipolar disorder.** These are **psychoeducation** using problem-solving and cognitive-behavioural approaches (individual or family-based), **self-help interventions** and **mutual support groups**. Conditional.' },
      '**Carers** here are relatives or friends who give **informal, regular** care or support to someone with severe mental illness.',
      { table: { head: ['Outcome for the carer', 'Finding'], rows: [
        ['**Burden**', '**Large** effect (moderate certainty)'],
        ['**Quality of life** (carers of people with psychosis)', '**Moderate** effect (moderate certainty)'],
        ['**Depressive symptoms**', '**Moderate** effect (low certainty)'],
        ['**Harms**', 'None reported']
      ] } },
      { ul: [
        '**Psychoeducation** has the largest evidence base.',
        '**Substance use disorder:** four studies only, and very low certainty. No conclusion can be drawn, so the recommendation does not name these carers.',
        'It is **not known** whether helping the carer also improves the outcome of the person.',
        'These interventions work in **non-specialized** settings. Primary care is a good place for them.'
      ] },
      { title: 'Carers in other chapters', tip: 'Carers of people with **dementia** have their own recommendation (DEM1). For carers of a person at risk of **suicide**, see chapter 9.' }
    ], check: [
      { q: 'Which carers does OVE1 name?', a: 'Carers of people with psychosis or bipolar disorder.' },
      { q: 'Which carer outcome had a large effect?', a: 'Burden.' }
    ] },

    { id: 'gaps', title: 'What is still unknown: research gaps', body: [
      'The guideline lists research gaps under each recommendation. **One gap runs through almost all of them:** most studies come from **high-income countries**, so more research is needed in low- and middle-income countries.',
      { table: { head: ['Area', 'Main gaps'], rows: [
        ['**Alcohol** (ALC)', 'Baclofen with severe mental disorders. Acamprosate and disulfiram within combined treatment. Which psychosocial treatment works best'],
        ['**Anxiety** (ANX)', 'Medicine compared directly with psychological treatment. Effect on functioning. Long-term benzodiazepine use. Best type and amount of exercise'],
        ['**Child and adolescent** (CAMH)', 'Methylphenidate beyond **12 weeks**. Effects on self-harm, conduct problems and stigma. Girls with autism, and autism with more severe limits. Antidepressants in adolescents **at risk of suicide**'],
        ['**Stress** (STR)', 'Few studies in low- and middle-income countries'],
        ['**Dementia** (DEM)', 'People living at **home**, and ethnic minorities. Best length of carer support. Psychological treatment for depression in dementia. Cost-effectiveness'],
        ['**Depression** (DEP)', 'How long to treat after **repeated episodes**. Adverse effects of long use. How to **taper** and manage withdrawal symptoms'],
        ['**Drug use** (DRU)', 'Stimulants studied much less than cannabis. Adolescents: benefits and harms of screening. No medicine trials in non-specialized settings. Digital interventions for opioid use'],
        ['**Epilepsy** (EPI)', 'Older adults, and seizures after trauma. Status epilepticus by cause. Seizures that go on **only on EEG** after the visible ones stop. SUDEP: **one** study'],
        ['**Psychosis and bipolar** (PSY)', 'Older antipsychotics other than haloperidol and chlorpromazine. Maintenance beyond **2 years**. Long-term side-effects in **adolescents**. Psychoeducation and family work in the **acute** phase'],
        ['**Self-harm** (SUI)', 'Digital tools: only **one** trial measured deaths, and it was too small'],
        ['**Carers** (OVE)', 'Carers of people with **substance use disorders**']
      ] } },
      '**Some results in numbers**',
      { table: { head: ['Question', 'Result', 'Certainty'], rows: [
        ['Alcohol dependence: combined treatment against psychosocial treatment alone (ALC4)', '**74 fewer per 1000** return to any drinking', 'High'],
        ['Cannabis: brief intervention, abstinence at 3 to 4 months (DRU1)', 'RR **2.08**', 'Very low'],
        ['SUDEP with supervision at night (EPI5)', 'OR **0.34**', 'Very low'],
        ['Major birth defects, valproic acid against no medicine (EPI4)', 'OR **2.93**', 'Very low'],
        ['Adverse events in focal seizures, lamotrigine against carbamazepine (EPI3)', 'HR **0.56**', 'High'],
        ['Anxiety: dropout in group therapy (ANX3)', 'RR **1.58**', 'Low']
      ] } },
      { title: 'Reading the numbers', tip: 'RR, OR and HR compare two groups: **1 means no difference**. Below 1 means the event is less common with the intervention, above 1 more common. Look at the **certainty** first: a large effect with very low certainty may change with the next study.' }
    ], check: [
      { q: 'Which research gap is shared by almost every recommendation?', a: 'Most evidence comes from high-income countries, so research in low- and middle-income countries is needed.' },
      { q: 'An odds ratio of 0.34 for SUDEP with night supervision: what does it mean, and how sure are we?', a: 'The odds of SUDEP were about two thirds lower with supervision. Certainty is very low: it rests on one case-control study.' }
    ] }
  ]
});

MG.add('imp', 'highyield', [
  { h: 'The process', items: [
    'Six actions: **team**, situation analysis, plan, **adaptation**, training and supervision, **monitoring and evaluation**.',
    'Three continuous activities: **treatment and care**, advocacy, **intersectoral collaboration**.',
    'Monitoring updates the **situation analysis**.',
    '**Build on an existing group** before you form a new team.'
  ] },
  { h: 'Planning and adapting', items: [
    'The plan answers **where, when, what, who and how**.',
    'Adapt so that the guide is **feasible** and culturally **acceptable**.',
    'The adaptation workshop includes **service users** and policy makers.'
  ] },
  { h: 'Training and supervision', items: [
    'Cascade: **master facilitator**, trainers, then **front-line** non-specialists.',
    'Supervision is **clinical** and **administrative**.',
    'Non-specialists can deliver simplified psychological interventions if **trained and supervised**.'
  ] },
  { h: 'Measuring and persuading', items: [
    'Facility level: staff trained, **supervisory visits**.',
    'System level: facilities using the guide, **uninterrupted medicine supply**.',
    'Education **informs**. Advocacy **persuades** and asks for action.'
  ] },
  { h: 'The 2023 guideline', items: [
    'Treatment gap: above **75%** in many low- and lower-middle-income countries.',
    '**50** PICO questions: **31** updated and **19** new.',
    'Quantitative evidence: **GRADE**. Qualitative: **GRADE-CERQual**.',
    'Update planned **5 years** after publication.'
  ] },
  { h: 'Carers (OVE1)', items: [
    'For carers of people with **psychosis or bipolar disorder**: conditional.',
    '**Psychoeducation**, self-help and **mutual support groups**.',
    'Largest effect: less carer **burden**.',
    'Substance use disorder: evidence **too weak** to conclude.'
  ] }
]);

MG.add('imp', 'cards', {
  core: [
    { id: 'k01', tag: 'Process', q: 'Name the six actions of mhGAP-IG implementation.', a: 'Establish a team, situation analysis, implementation plan, adaptation, training and supervision, monitoring and evaluation.' },
    { id: 'k02', tag: 'Process', q: 'Name the three continuous activities.', a: 'Provision of treatment and care, advocacy and awareness raising, and networking and intersectoral collaboration.' },
    { id: 'k03', tag: 'Team', q: 'Which categories must be on the implementation team?', a: 'Civil society and service users, policy makers, financial supporters, programme managers, service providers and communication officers.' },
    { id: 'k04', tag: 'Analysis', q: 'Which WHO sources help a desk review in the situation analysis?', a: 'The Mental Health Atlas country profile and the WHO-AIMS report.' },
    { id: 'k05', tag: 'Plan', q: 'Which five questions does the implementation plan answer?', a: 'Where, when, what, who and how.' },
    { id: 'k06', tag: 'Adaptation', q: 'What is adaptation?', a: 'Deciding on and making the changes that the guide, its training materials and its monitoring tools need to fit a country or district.' },
    { id: 'k07', tag: 'Training', q: 'What is cascade training?', a: 'A master facilitator trains trainers, who then train non-specialist front-line health workers.' },
    { id: 'k08', tag: 'Supervision', q: 'What two kinds of supervision does the guide describe?', a: 'Clinical supervision, and administrative and programme supervision.' },
    { id: 'k09', tag: 'M&E', q: 'Give two facility-level indicators.', a: 'Number of non-specialists trained in mhGAP-IG, and number of support and supervisory visits to each facility.' },
    { id: 'k10', tag: 'M&E', q: 'Give two system-level indicators.', a: 'Number of facilities using mhGAP-IG, and number where essential MNS medicines never run out.' },
    { id: 'k11', tag: 'Care', q: 'What makes a psychological intervention "scalable"?', a: 'It is simplified and needs less specialist time, so trained and supervised people can deliver it, with or without a mental health background.' },
    { id: 'k12', tag: 'Medicines', q: 'What four factors determine access to essential medicines?', a: 'Rational selection, affordable prices, sustainable financing, and reliable health and supply systems.' },
    { id: 'k13', tag: 'Advocacy', q: 'How does advocacy differ from education?', a: 'Education informs and builds understanding. Advocacy persuades, with requests for specific action.' },
    { id: 'k14', tag: 'Burden', q: 'What share of years lived with disability came from MNS disorders in 2019?', a: '25.1%. They also caused 10.1% of all DALYs.' }
  ],
  recs: [
    { id: 'r01', tag: 'OVE1', q: 'What does OVE1 recommend, and for whom?', a: 'Psychosocial interventions should be considered for carers of people with psychosis or bipolar disorder.', why: 'New. Conditional, moderate certainty.' },
    { id: 'r02', tag: 'OVE1', q: 'Which interventions does OVE1 name?', a: 'Psychoeducation using problem-solving and cognitive-behavioural approaches (individual or family-based), self-help interventions and mutual support groups.' },
    { id: 'r03', tag: 'OVE1', q: 'Why does OVE1 not name carers of people with substance use disorder?', a: 'Only four studies were found, half of them of low quality. The certainty was very low, and no conclusion could be drawn.' },
    { id: 'r04', tag: 'OVE1', q: 'Which carer outcomes improved?', a: 'Burden (large effect), depressive symptoms (moderate effect), and quality of life in carers of people with psychosis (moderate effect). No harms were reported.' },
    { id: 'r05', tag: 'Methods', q: 'How many questions did the 2023 guideline ask, and in what form?', a: '50 questions in PICO form: 31 updated and 19 new.' },
    { id: 'r06', tag: 'Methods', q: 'What did the qualitative evidence cover, and how was it rated?', a: 'What matters to users and health workers: barriers, acceptability, feasibility and equity. It was rated with GRADE-CERQual.' },
    { id: 'r07', tag: 'Methods', q: 'What does the Intervention Guide contain that the guideline does not?', a: 'Practical details, such as duration of therapy, maximum doses, when to stop, when to refer, toxicity and drug interactions.' },
    { id: 'r08', tag: 'Methods', q: 'When will the guideline be updated?', a: 'Five years after publication, or sooner if the validity of a recommendation comes into question.' },
    { id: 'r09', tag: 'Research gaps', q: 'Which research gap appears under almost every 2023 recommendation?', a: 'Most studies come from high-income countries. More research is needed in low- and middle-income countries.' }
  ],
  cases: [
    { id: 'c01', tag: 'Team', q: 'A province wants to start mhGAP. It has an active community health advisory group. What is the best first step?', choices: ['Build on the existing group, and add missing member categories', 'Form a new team made up only of psychiatrists', 'Start training nurses this month, and set up a team once the first results are in', 'Order the medicines first, then look for partners'], answer: 0, why: 'The first action is a team, and the guide prefers to build on an existing body.' },
    { id: 'c02', tag: 'Analysis', q: 'The team wants to know which barriers and beliefs affect care-seeking in the district. Which action covers this?', choices: ['Monitoring and evaluation', 'Adaptation', 'Situation analysis', 'Advocacy'], answer: 2, why: 'The situation analysis looks at needs, resources, beliefs, care-seeking and barriers.' },
    { id: 'c03', tag: 'Adaptation', q: 'Health workers say that patients do not understand the terms in the guide. Which reason for adaptation does this show?', choices: ['Matching indicators to the national information system', 'Using local terms to improve communication', 'Clarifying the referral pathways between levels', 'Following the national medicine list'], answer: 1, why: 'Local terms improve communication with users and carers.' },
    { id: 'c04', tag: 'Training', q: 'Nurses finish a five-day mhGAP course. After three months, few use it. What was most likely missing?', choices: ['A longer course that covers more of the theory', 'A written examination at the end', 'A psychiatrist posted in every clinic', 'Ongoing support and supervision'], answer: 3, why: 'Supervision helps trainees carry skills from training into practice. Training alone is not enough.' },
    { id: 'c05', tag: 'Training', q: 'Who can supervise mhGAP-IG trainees?', choices: ['Only a psychiatrist or a neurologist from a referral hospital', 'A trained and experienced nurse with good facilitation skills', 'Any health worker who has read the guide', 'Only staff from the national ministry of health'], answer: 1, why: 'Specialists, trained and experienced doctors or nurses, and existing general health supervisors can all supervise.' },
    { id: 'c06', tag: 'M&E', q: 'Which of these is a system-level indicator?', choices: ['Supervisory visits received by one clinic', 'Non-specialists trained at one clinic', 'Facilities with an uninterrupted supply of essential medicines', 'Non-specialists at one clinic who say that they liked the training'], answer: 2, why: 'System-level indicators look across facilities.' },
    { id: 'c07', tag: 'Advocacy', q: 'A group wants to change local policy on mental health funding. Which plan is advocacy?', choices: ['A lecture on the symptoms of depression', 'A leaflet that explains what psychosis is', 'A poster with facts about epilepsy', 'A meeting that asks the mayor to fund a clinic'], answer: 3, why: 'Advocacy persuades, and asks the audience for a specific action. The others inform.' },
    { id: 'c08', tag: 'OVE1', q: 'The sister who cares for a man with schizophrenia is exhausted. What does the 2023 guideline support?', choices: ['Offer her psychoeducation, self-help or a mutual support group', 'Refer her for treatment only if she meets the criteria for depression', 'Advise her to stop caring for him', 'Nothing, because the evidence covers dementia only'], answer: 0, why: 'OVE1: psychosocial interventions should be considered for carers of people with psychosis or bipolar disorder. The largest effect is on burden.' },
    { id: 'c09', tag: 'Methods', q: 'A colleague looks in the 2023 guideline for the maximum dose of haloperidol and cannot find it. Why?', choices: ['Haloperidol is no longer recommended', 'Doses are left to the Intervention Guide', 'The doses are printed only in the annexes', 'The guideline covers only psychosocial interventions'], answer: 1, why: 'Duration, maximum dose, when to stop and when to refer are beyond the scope of the guideline.' }
  ]
});
