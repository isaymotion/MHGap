/* Chapter 4: Psychoses and bipolar disorder (PSY).
   Sources: mhGAP Intervention Guide version 2.0 (WHO, 2016), pages 33 to 49, written in the app's own words;
   mhGAP guideline, 3rd edition (WHO, 2023), section 3.10 (PSY1 to PSY12) and OVE1. Beyond mhGAP panels name their own source. */
MG.add('psy', 'guide', {
  source: 'mhGAP Intervention Guide 2.0, Psychoses (pages 33 to 49), and mhGAP guideline 2023, sections 3.9 and 3.10 (pages 86 to 106)',
  objectives: [
    'Rule out delirium, medication effects, dementia, depression and substance use before diagnosing psychosis or mania.',
    'Recognize a manic episode and psychosis from the guide\'s criteria, and choose Protocol 1 or Protocol 2.',
    'Manage acute agitation safely, with haloperidol or diazepam doses and their limits.',
    'State the doses, side-effects and cautions of the antipsychotics, anticholinergics and mood stabilizers.',
    'Apply the 2023 rules on valproic acid, medicine choice, long-acting injections and duration.',
    'Plan follow-up, handle poor response, and decide when stopping can be discussed.'
  ],
  sections: [
    { id: 'overview', title: 'Overview', body: [
      'This module covers two severe conditions, **psychosis** and **bipolar disorder**. People with either one face a high risk of stigma, discrimination and violation of their right to live with dignity.',
      { table: { head: ['Psychosis', 'Bipolar disorder'], rows: [
        ['Distorted **thoughts and perceptions**, with disturbed emotions and behaviour', 'Episodes in which **mood and activity** are clearly disturbed'],
        ['Hallucinations, delusions, incoherent speech; disorganized, agitated or inactive behaviour', '**Mania**: elevated mood with more energy and activity. **Depression**: low mood with less energy and activity'],
        ['Marked apathy, or a mismatch between the emotion reported and the emotion seen', 'Recovery between episodes is characteristically **complete**']
      ] } },
      'A person who has **only manic episodes** is still classified as having bipolar disorder.',
      'In clinic, look for:',
      { ul: [
        'Marked change in behaviour, with neglect of work, school, home or social responsibilities',
        'Agitation, aggression, or activity that has gone up or down',
        'Fixed false beliefs that others in the person\'s culture do not share',
        'Hearing voices or seeing things that are not there',
        '**No awareness** of having a mental health problem'
      ] }
    ], check: [
      { q: 'Can bipolar disorder be diagnosed without any depressive episode?', a: 'Yes. People with manic episodes only are also classified as having bipolar disorder.' },
      { q: 'What makes a false belief a delusion in this module?', a: 'It is fixed, and it is not shared by others in the person\'s culture.' }
    ] },

    { id: 'explain', title: 'Assessment step 1: other explanations', body: [
      '**A. Medical conditions.** Use the history, examination and any laboratory findings to look for two things.',
      { ul: [
        '**Delirium** from an acute physical condition: infection, cerebral malaria, dehydration, or a metabolic problem such as **hypoglycaemia** or **hyponatraemia**',
        '**Medication side-effects**, for example from some **antimalarials** or **steroids**'
      ] },
      'If either is likely, assess and manage the acute condition and **refer to emergency services or a specialist** as needed. If symptoms persist after the cause is treated, go to step 2.',
      '**B. Other MNS conditions.** Check for **dementia, depression, and drug or alcohol intoxication or withdrawal**. If one is present, manage it with its own module, consider consulting a specialist, and still continue to step 2.',
      { title: 'Agitated or aggressive now?', tip: 'Go to **Acute agitation or aggression** below before continuing the assessment.' }
    ], check: [
      { q: 'Which two groups of medicines does the guide name as causes of psychotic symptoms?', a: 'Some antimalarial medicines, and steroids.' },
      { q: 'You find alcohol withdrawal in a person with hallucinations. Do you stop the PSY assessment?', a: 'No. Manage the concurrent condition with the substance use module, consider a specialist, and continue to step 2.' }
    ] },

    { id: 'mania', title: 'Assessment step 2: is it a manic episode?', body: [
      'Ask whether **several** of these occurred **at the same time**, for **at least 1 week**, and were severe enough to interfere significantly with work and social life or to need **confinement or hospitalization**.',
      { ul: [
        'Elevated or **irritable** mood',
        '**Less need for sleep**',
        'More activity or energy, more talkative, rapid speech',
        'Loss of normal social inhibitions, such as sexual indiscretion',
        'Impulsive or reckless behaviour, such as overspending or big decisions without planning',
        'Easily distracted',
        'Unrealistically inflated self-esteem'
      ] },
      'Yes: suspect a **manic episode in bipolar disorder** and go to **Protocol 1**. No: go to step 3.',
      { tip: 'A **depressive** episode in bipolar disorder is assessed and managed in the Depression module, Protocol 2 (chapter 3).' }
    ], check: [
      { q: 'What are the three tests for a manic episode besides the symptoms themselves?', a: 'Several symptoms at the same time; at least 1 week; severe enough to interfere significantly with work and social activities or to need confinement or hospitalization.' },
      { q: 'Mood is irritable, not elevated. Can it still be mania?', a: 'Yes. The guide lists elevated or irritable mood.' }
    ] },

    { id: 'psychosis', title: 'Assessment step 3: is it psychosis?', body: [
      'The person needs **at least two of three**:',
      { ol: [
        '**Delusions**: fixed false beliefs that people of the same culture do not hold',
        '**Hallucinations**: hearing voices or seeing things that are not there',
        '**Disorganized speech or behaviour**: incoherent or irrelevant speech, such as mumbling or laughing to self; strange appearance; self-neglect or looking unkempt'
      ] },
      'Yes: suspect **psychosis** and go to **Protocol 2**. No: **consider consulting a specialist** to review other possible causes.',
      { title: 'Safety first', tip: 'If there is an **imminent risk of suicide**, assess and manage it before starting either protocol (Self-harm and suicide module, SUI).' }
    ], check: [
      { q: 'A person hears voices but has no delusions and no disorganization. What does the guide say?', a: 'Only one of the three features is present, so it does not meet the guide\'s threshold. Consider consulting a specialist to review other possible causes.' }
    ] },

    { id: 'agitation', title: 'Acute agitation or aggression', body: [
      '**Assess while you talk.** Attempt to communicate, and look for the cause.',
      { ol: [
        '**Blood glucose**. If low, give glucose.',
        '**Vital signs**, with temperature and **oxygen saturation**. Give oxygen if needed.',
        'Rule out **delirium and medical causes**, including poisoning.',
        'Rule out **drugs and alcohol**, especially **stimulant intoxication** and **alcohol or sedative withdrawal**.',
        'Rule out agitation from **psychosis or mania**.'
      ] },
      { dodont: { 'do': ['Put safety first and stay calm.', 'Use a calm voice, listen, and give the person time.', 'Look for the source of the problem and for solutions.', 'Involve carers and other staff.', 'Remove anyone who may be a trigger.'], dont: ['Do not laugh at the person.', 'Do not be aggressive back.', 'Do not reach for medicine before the other options have been tried.'] } },
      { table: { head: ['Situation', 'Medicine in the guide', 'Limit'], rows: [
        ['**Psychosis or mania**', 'Haloperidol **2 mg** p.o. or i.m. **every hour**', 'Up to 5 doses (**10 mg**)'],
        ['**Alcohol or sedative withdrawal**', 'Diazepam **10 to 20 mg** p.o., repeated as needed', 'See the substance use module (SUB)'],
        ['**Stimulant intoxication**', 'Diazepam, two doses in print: **10 to 20 mg** p.o., repeated as needed (this module), or **5 to 10 mg** p.o., i.v. or rectally, titrated (SUB)', 'Stop when calm and **lightly sedated**. Follow your hospital\'s protocol'],
        ['**Extreme violence**', 'Get help from staff or police. Haloperidol **5 mg i.m.**, repeated in **15 to 30 minutes** if needed. Consult a specialist', '**15 mg**']
      ] } },
      { ul: [
        'High doses of haloperidol can cause **dystonic reactions**. Treat an acute reaction with **biperiden**.',
        '**Still agitated?** Recheck oxygen saturation, vital signs and glucose, consider **pain**, and refer to hospital.',
        '**Settled?** Return to the Master Chart and choose the modules to assess.',
        'Pregnant or breastfeeding women, children, adolescents and older adults: **consult a specialist** for treatment.'
      ] }
    ], check: [
      { q: 'What are the first two bedside checks in an agitated person?', a: 'Blood glucose, and vital signs including temperature and oxygen saturation.' },
      { q: 'What is the maximum haloperidol for agitation in psychosis or mania, and in extreme violence?', a: '10 mg (2 mg hourly, up to 5 doses), and 15 mg (5 mg i.m., repeated after 15 to 30 minutes if needed).' },
      { q: 'Which medicine does the guide use when agitation comes from alcohol withdrawal or stimulants?', a: 'Diazepam. Withdrawal: 10 to 20 mg by mouth, repeated as needed. Stimulants: 10 to 20 mg by mouth in this module, or 5 to 10 mg, titrated, in the substance use module.' }
    ] },

    { id: 'protocols', title: 'Management protocols', body: [
      { table: { head: ['Protocol 1: Manic episode', 'Protocol 2: Psychosis'], rows: [
        ['Psychoeducation for the person and carers', 'Psychoeducation for the person and carers'],
        ['**Stop any antidepressant**', '**Begin an antipsychotic**: low dose, increased slowly to the lowest effective dose'],
        ['Begin **lithium, valproate, carbamazepine or an antipsychotic**', ''],
        ['Consider a **short-term benzodiazepine** (2 to 4 weeks at most) for agitation or behavioural disturbance', '']
      ] } },
      '**Both protocols share the rest:** promote daily functioning, keep the person and others safe, reduce stress and strengthen social supports, support rehabilitation in the community, and follow up regularly.',
      { title: 'Updated 2023: valproic acid', note: '**Valproic acid (sodium valproate) should not be used in women and girls of childbearing potential** (PSY7.2 and PSY8.2, both strong). The reason is a high risk of birth defects and neurodevelopmental disorders in the baby. The 2016 guide only avoided it in pregnancy and breastfeeding, so read every "valproate" below with this limit in mind.' }
    ], check: [
      { q: 'What must be stopped before treating a manic episode?', a: 'Any antidepressant, to prevent further risk of mania.' },
      { q: 'How long can a benzodiazepine be used in mania?', a: 'Short term, 2 to 4 weeks at most, and withdrawn gradually as soon as symptoms improve.' }
    ] },

    { id: 'psychosocial', title: 'Psychosocial interventions', body: [
      '**Key messages for the person and carers**',
      { ul: [
        'The symptoms come from a mental health condition. It **can be treated** and people **can recover**.',
        'Nobody is to blame, not the person and not the family.',
        'Take the medicine as prescribed and come back for follow-up.',
        'Relapse is common. **Learn the early signs** and come to the clinic quickly.',
        'Keep a regular work or school schedule that avoids **sleep deprivation** and stress.',
        'Ask someone for advice before **major decisions**, especially about money or commitments.',
        'Avoid **alcohol, cannabis** and other non-prescription drugs.',
        'Balanced diet, physical activity, regular sleep and good hygiene, kept up for as long as needed.'
      ] },
      '**Social support and functioning**',
      { ul: [
        'Restart earlier social activities, and link the family with health and social services.',
        'Continue school, work and social life as far as possible. **A job or other meaningful occupation** is best.',
        'Offer **life skills or social skills training**, supported employment, and supported housing where available.'
      ] },
      '**Advice for carers**',
      { dodont: { 'do': ['Stay neutral and supportive, even when behaviour is unusual.', 'Give the person freedom of movement while keeping everyone safe.', 'Support living with family or in the community.'], dont: ['Do not try to convince the person that the beliefs or experiences are false.', 'Do not express constant or severe criticism or hostility.', 'Avoid restraint and long-term hospitalization.'] } },
      { title: '2023: psychological treatment', note: '**Psychosis, maintenance phase:** family interventions, family psychoeducation, psychoeducation and CBT **should be offered**, alone or combined (PSY11, strong). Family psychoeducation is simple and should be offered in **all settings**. **Psychosis, acute phase:** CBT should be considered where there is enough specialist support (PSY10). **Bipolar disorder in remission:** **individual** psychological interventions, namely CBT, psychoeducation (also family or online) and medicine adherence therapy, as an addition to medicine (PSY12). Individual formats prevented relapse; **group** formats showed no significant effect.' },
      { title: '2023: who may give it', note: 'A **non-specialist** can give psychological treatment in psychosis only with **supervision by a mental health specialist**. Arrange it **before you start** (PSY10, PSY11). CBT needs specific training.' },
      { title: '2023: carers', note: 'Carers of people with psychosis or bipolar disorder should be considered for psychoeducation using problem-solving and cognitive-behavioural approaches, self-help interventions and **mutual support groups** (OVE1, conditional).' }
    ], check: [
      { q: 'A mother asks how to argue her son out of his delusion. What do you say?', a: 'Do not try to convince him that the belief is false. Stay neutral and supportive, and avoid criticism or hostility.' },
      { q: 'Which psychosocial recommendation for psychosis is strong?', a: 'PSY11: family interventions, family psychoeducation, psychoeducation and CBT in the maintenance phase.' }
    ] },

    { id: 'starting', title: 'Starting an antipsychotic', body: [
      { ol: [
        'Offer an antipsychotic routinely in psychosis, and **start it immediately**.',
        '**One antipsychotic at a time.**',
        '**Lowest dose first**, increased slowly.',
        'Give it **4 to 6 weeks at a typically effective dose** before calling it ineffective.',
        'Monitor as often as possible during those weeks.',
        'If possible, check **weight, blood pressure, fasting sugar, cholesterol and ECG**.'
      ] },
      { title: 'Side-effects to look for', tip: '**Extrapyramidal (EPS):** akathisia, acute dystonia, tremor, cogwheeling, rigidity, tardive dyskinesia. **Metabolic:** weight, blood pressure, sugar, cholesterol. **ECG:** prolonged QT. **Neuroleptic malignant syndrome (NMS):** rare and potentially life-threatening, with **muscle rigidity, high temperature and high blood pressure**.' },
      { title: 'Updated 2023: which medicines', note: 'PSY1.1 (strong) names seven oral antipsychotics for adults: **aripiprazole, chlorpromazine, haloperidol, olanzapine, paliperidone, quetiapine, risperidone**. Differences in efficacy between them are small or uncertain, so side-effects and the person\'s preference guide the choice, in a **supported decision** without coercion. The 2016 table lists only haloperidol, risperidone, chlorpromazine and fluphenazine depot.' },
      { note: '**Clozapine** should be considered for **treatment-resistant** psychosis: no improvement after **two different antipsychotics** at adequate dose and duration (PSY1.2). It needs a mental health specialist and laboratory monitoring of the **white blood cell count**.' }
    ], check: [
      { q: 'How long is an adequate trial of an antipsychotic?', a: 'At least 4 to 6 weeks at a typically effective dose.' },
      { q: 'What three signs does the guide give for NMS?', a: 'Muscular rigidity, elevated temperature and high blood pressure.' },
      { q: 'How does the 2023 guideline define treatment-resistant psychosis?', a: 'No improvement after treatment with two alternative antipsychotics at adequate dose and time.' }
    ] },

    { id: 'medicines', title: 'Antipsychotics and anticholinergics', body: [
      { table: { head: ['Medicine and dose', 'Side-effects', 'Cautions and interactions'], rows: [
        ['**Haloperidol** p.o. or i.m. Start **1.5 to 3 mg** daily, maximum **20 mg**', 'Sedation, dizziness, blurred vision, dry mouth, urinary retention, constipation. Serious: orthostatic hypotension, **EPS, prolonged QT**, weight gain, galactorrhoea, amenorrhoea, NMS', 'Caution: kidney, liver or cardiac disease, **long QT** or QT-prolonging medicines. ECG if possible'],
        ['**Risperidone** p.o. Start **1 mg** daily, to **2 to 6 mg**, maximum **10 mg**', 'Sedation, dizziness, tachycardia. Serious: orthostatic hypotension, **metabolic effects**, EPS, **raised prolactin**, sexual dysfunction, NMS', 'Caution: cardiac disease. **Carbamazepine lowers** its level; **fluoxetine raises** it'],
        ['**Chlorpromazine** p.o. Start **25 to 50 mg** daily, to **75 to 300 mg** (up to 1000 mg in severe cases)', 'As haloperidol, plus tachycardia. Serious: orthostatic hypotension, syncope, EPS, **photosensitivity**, weight gain, galactorrhoea, amenorrhoea, sexual dysfunction, priapism, NMS, **agranulocytosis, jaundice**', '**Do not use:** impaired consciousness, bone marrow depression, phaeochromocytoma. Caution: respiratory, kidney, liver or cardiac disease, glaucoma, urinary retention, long QT. Adds to blood pressure medicines; lowers blood pressure with **epinephrine**; **quinine** and other antimalarials may raise its level'],
        ['**Fluphenazine depot** i.m., gluteal. Start **12.5 mg**, then **12.5 to 50 mg every 2 to 4 weeks**', 'Similar to chlorpromazine', '**Do not use:** impaired consciousness, **parkinsonism**, children and adolescents. Avoid in pregnancy and breastfeeding. Caution: cardiac, kidney or liver disease, older adults. Same blood pressure and epinephrine interactions']
      ] } },
      '**Anticholinergics for EPS** are for **short-term** use, when lowering the dose or switching has failed or symptoms are severe.',
      { table: { head: ['Medicine and dose', 'Side-effects', 'Cautions'], rows: [
        ['**Biperiden** p.o. or i.v. Start **1 mg twice daily**, to **3 to 12 mg** daily', 'Sedation, **confusion and memory disturbance** (more so in older adults), tachycardia, dry mouth, urinary retention, constipation. Rarely angle-closure glaucoma, myasthenia gravis, gastrointestinal obstruction', 'Caution: cardiac, liver or kidney disease, and other anticholinergics. Avoid in pregnancy and breastfeeding if possible'],
        ['**Trihexyphenidyl** (benzhexol) p.o. Start **1 mg** daily, to **4 to 12 mg** in 3 to 4 divided doses, maximum **20 mg**', 'Same as biperiden', 'Same as biperiden']
      ] } },
      { title: 'Updated 2023: long-acting injections', note: 'PSY4 (conditional) names **fluphenazine, haloperidol, paliperidone, risperidone and zuclopenthixol** injections as an **alternative to oral** treatment for adults who need long-term treatment. The 2016 guide offered depot mainly as an option when adherence was poor.' }
    ], check: [
      { q: 'What is the starting dose of risperidone, and what range follows?', a: 'Start 1 mg daily, then 2 to 6 mg daily. Maximum 10 mg.' },
      { q: 'Why does epinephrine matter with chlorpromazine and fluphenazine?', a: 'The combination can lower blood pressure.' },
      { q: 'Name three contraindications to chlorpromazine.', a: 'Impaired consciousness, bone marrow depression and phaeochromocytoma.' }
    ] },

    { id: 'mania-med', title: 'Choosing a medicine for mania', body: [
      'First **stop any antidepressant**. Then choose with the person.',
      { table: { head: ['Option', 'When it fits'], rows: [
        ['**Lithium**', 'First line **only if** clinical and laboratory monitoring are available and a **specialist supervises**. Not where supply is often interrupted: erratic use or sudden stopping may raise the risk of relapse'],
        ['**Valproate or carbamazepine**', 'When lithium monitoring or specialist supervision is not available. **No valproate in women and girls of childbearing potential**'],
        ['**Haloperidol or risperidone**', '2016: only when monitoring to start lithium or valproate is not available. See the 2023 note'],
        ['**Diazepam** or another benzodiazepine', 'Added for agitation, **2 to 4 weeks at most**. Tolerance can develop, so taper as soon as symptoms improve']
      ] } },
      '**Before lithium, if possible:** kidney function, thyroid function, complete blood count, ECG and **pregnancy test**.',
      { title: 'Updated 2023: antipsychotics for mania', note: 'PSY7.1 (strong) puts oral antipsychotics (**aripiprazole, haloperidol, olanzapine, paliperidone, quetiapine**) **side by side** with the mood stabilizers (carbamazepine, lithium, valproic acid). They are no longer a fallback. Risperidone is not in the PSY7.1 list for adults, although the evidence review found it better than placebo.' },
      { title: 'Bipolar depression', note: 'PSY9 names fluoxetine, olanzapine, quetiapine, valproic acid or venlafaxine. **Fluoxetine or venlafaxine must be given with a mood stabilizer** (for this purpose quetiapine, olanzapine, carbamazepine, valproic acid or lithium). Start low, watch for early manic symptoms, and stop the antidepressant **soon after remission** while the mood stabilizer continues.' }
    ], check: [
      { q: 'What three conditions must be met before choosing lithium?', a: 'Clinical and laboratory monitoring are available, a specialist supervises, and the supply is reliable.' },
      { q: 'Which five tests are done before lithium, if possible?', a: 'Kidney function, thyroid function, complete blood count, ECG and a pregnancy test.' },
      { q: 'In bipolar depression, how long does the antidepressant continue after remission?', a: 'It is stopped soon after remission of depressive symptoms. The mood stabilizer continues. This differs from DEP2, which is for depression that is not bipolar.' }
    ] },

    { id: 'stabilizers', title: 'Mood stabilizers', body: [
      { table: { head: ['Medicine and dose', 'Side-effects', 'Cautions and interactions'], rows: [
        ['**Lithium** p.o. Start **300 mg** daily, increase every **7 days** to the target level (maximum 600 to 1200 mg daily). Check levels every **2 to 3 months**', 'Sedation, cognitive problems, **tremor**, poor coordination, hypotension, leukocytosis, **polyuria, polydipsia**, nausea, diarrhoea, weight gain, hair loss, rash. Serious: **diabetes insipidus, hypothyroidism, ECG changes**', '**Do not use:** severe cardiac or kidney disease. Raised by **dehydration, NSAIDs, ACE inhibitors, thiazides**, metronidazole and tetracycline'],
        ['**Sodium valproate** p.o. Start **500 mg** daily, to **1000 to 2000 mg** (maximum 60 mg/kg/day)', 'Sedation, headache, tremor, ataxia, nausea, vomiting, diarrhoea, weight gain, transient hair loss. Serious: **liver failure**, thrombocytopenia, leucopenia, confusion, **haemorrhagic pancreatitis**', '**Not in women and girls of childbearing potential** (2023). Caution: liver disease. Liver tests and platelets if possible. Level lowered by carbamazepine, raised by **aspirin**. Preferred in people living with **HIV** (fewer interactions)'],
        ['**Carbamazepine** p.o. Start **200 mg** daily, up by 200 mg a week to **400 to 600 mg** in 2 doses (maximum **1200 mg**)', 'Sedation, confusion, dizziness, ataxia, **double vision**, nausea, diarrhoea, benign leucopenia. Serious: liver toxicity, cardiac conduction delay, **low sodium, severe rash**', '**Do not use:** history of blood disorders; kidney, liver or cardiac disease. Weakens **hormonal birth control**, antipsychotics, antiepileptics, methadone, immunosuppressants and some antiretrovirals. Raised by some antifungals and antibiotics']
      ] } },
      { table: { head: ['Lithium target', 'Blood level (mEq/litre)'], rows: [
        ['Acute mania', '**0.8 to 1.0**'],
        ['Maintenance', '**0.6 to 0.8**']
      ] } },
      { title: 'Pregnant or breastfeeding', tip: '**Avoid valproate, lithium and carbamazepine** in mania, because of the risk of birth defects. Ask about pregnancy before the first dose, and see Special populations.' },
      { title: 'Lithium toxicity', tip: 'It can cause **seizures, delirium, coma and death**. Think of it when a person on lithium becomes dehydrated or starts an NSAID, ACE inhibitor or thiazide.' },
      { ul: [
        'Lithium needs about **6 months** before its full maintenance effect can be judged.',
        'Carbamazepine induces **its own metabolism**, so the dose may need adjusting after **2 weeks**.'
      ] },
      { title: '2023: blood monitoring', note: '**Lithium, valproic acid and carbamazepine** all need **regular blood monitoring** (PSY8). Plan for the cost. Where this cannot be done, avoid lithium and consider another option.' },
      { title: '2023 safety notes', note: 'Carbamazepine carries a rare risk of **Stevens-Johnson syndrome** and toxic epidermal necrolysis. Valproic acid raises the risk of **neural tube defects** and cleft palate. Lithium has a very **narrow therapeutic window**.' }
    ], check: [
      { q: 'What are the lithium targets for acute mania and for maintenance?', a: '0.8 to 1.0 mEq/litre for acute mania, and 0.6 to 0.8 mEq/litre for maintenance.' },
      { q: 'Which common blood pressure medicines can raise lithium levels?', a: 'ACE inhibitors and thiazide diuretics.' },
      { q: 'A woman takes carbamazepine and a contraceptive pill. What do you warn her about?', a: 'Carbamazepine may reduce the effect of hormonal birth control.' }
    ] },

    { id: 'special', title: 'Special populations', body: [
      { table: { head: ['Group', 'What changes'], rows: [
        ['**Planning pregnancy, pregnant or breastfeeding: all**', 'Work with **maternal health specialists**, and consult a mental health specialist if available. Explain the risks to mother and baby, including obstetric complications and **relapse if medicine is stopped**.'],
        ['**Pregnant or breastfeeding: psychosis**', 'Consider **low-dose oral haloperidol or chlorpromazine**. No anticholinergics in pregnancy, except short term for an acute reaction. No routine depot antipsychotics.'],
        ['**Pregnant or breastfeeding: mania**', '**Avoid valproate, lithium and carbamazepine.** Consider **low-dose haloperidol**, with caution and a specialist if available. If mania develops while on a mood stabilizer, consider switching to low-dose haloperidol.'],
        ['**Adolescents**', '**Specialist supervision** for any medicine. 2016: risperidone, or haloperidol or chlorpromazine if risperidone is not feasible. See the 2023 note.'],
        ['**Older adults**', '**Lower doses**, and expect more interactions. Antipsychotics raise the risk of **cerebrovascular events and death** in dementia-related psychosis.']
      ] } },
      { title: 'Updated 2023: adolescents', note: '**Psychosis (PSY5.1):** aripiprazole, olanzapine, paliperidone, quetiapine or risperidone. Haloperidol was not better than placebo in this age group. **Treatment-resistant (PSY5.2):** clozapine. **Mania (PSY6):** aripiprazole, olanzapine, quetiapine, risperidone, or lithium. All are conditional and **under specialist supervision**. Adolescents are **more susceptible to side-effects**, and only a few antipsychotics are **licensed** at this age, so check the local approval. The adolescent should know the benefits and side-effects and share the choice, with the carer\'s view. There is not enough evidence to recommend medicine for **bipolar depression** in adolescents.' }
    ], check: [
      { q: 'A pregnant woman develops mania while taking lithium. What does the guide suggest?', a: 'Consider a switch to low-dose haloperidol, with caution and with a specialist if there is one.' },
      { q: 'Which 2016 option for adolescents with psychosis is not in the 2023 list, apart from chlorpromazine?', a: 'Haloperidol. It was not better than placebo in adolescents.' }
    ] },

    { id: 'problems', title: 'When treatment is not working', body: [
      { table: { head: ['Problem', 'What to do, in order'], rows: [
        ['**Side-effects** (EPS or other serious effects)', '1. **Reduce** the dose. 2. If they persist, consider **switching**. 3. If these fail or symptoms are severe, consider a short-term **anticholinergic** for EPS.'],
        ['**Poor adherence**', '1. **Discuss the reasons** with the person and carers. 2. Explain why the medicine matters. 3. Consider a **long-acting injection**, after discussing oral versus depot side-effects.'],
        ['**Poor response despite adherence**', '1. Check that the **dose is effective**. 2. Ask about **alcohol and drugs**. 3. Ask about a recent **stressful event**. 4. Recheck for **physical and other MNS** causes. 5. Consider **risperidone** instead of haloperidol or chlorpromazine.']
      ] } },
      'If more than one antipsychotic has failed, each used alone at adequate dose and duration, the guide gives two specialist options:',
      { ul: [
        '**Clozapine**, only with a specialist and routine laboratory monitoring, because of life-threatening **agranulocytosis**',
        '**Combining antipsychotics**, preferably with a specialist and close clinical monitoring'
      ] }
    ], check: [
      { q: 'A person on haloperidol has a mild tremor and stiffness. What is the first step?', a: 'Reduce the dose. Switching comes next, and an anticholinergic only if these fail or symptoms are severe.' },
      { q: 'What four things do you check before changing medicine for poor response?', a: 'Effective dose, alcohol or substance use, a recent stressful event, and physical or other MNS conditions.' }
    ] },

    { id: 'followup', title: 'Follow-up', body: [
      '**How often:** as often as possible, **even daily**, until acute symptoms respond. Then **monthly to quarterly**. In bipolar disorder without current mania or depression, **at least every 3 months**, watching closely for relapse.',
      '**1. Is the person improving?**',
      { table: { head: ['', 'Psychosis', 'Bipolar disorder, manic episode'], rows: [
        ['**Improving**', 'Continue the plan and space out visits as symptoms settle.', 'Follow up until symptoms settle. **Continue maintenance medicine.**'],
        ['**Not improving, on medicine**', 'Make sure it has been a typical effective dose for **4 to 6 weeks**. Keep contact frequent.', 'Check dose and side-effects. No improvement after **4 to 6 weeks** at an effective dose: consider **switching**. Still poor: consult a specialist.'],
        ['**Not improving, no medicine**', '**Start an antipsychotic.**', 'Start medicine if appropriate, review psychosocial interventions and look for medical problems.']
      ] } },
      { title: 'Switching in bipolar disorder', tip: 'Start the new medicine first, give **both for 2 weeks**, then taper off the old one.' },
      '**2. Monitor at every contact**',
      { ul: [
        'Psychosocial interventions, **adherence, side-effects and dose**.',
        'On an antipsychotic: **weight, blood pressure and blood glucose**.',
        'New medicines: check for interactions and review the dose.',
        'In psychosis, ask again about onset, earlier episodes and past treatment.'
      ] },
      '**3. Can medicine be stopped?**',
      { table: { head: ['Situation', 'When to consider it (2016)'], rows: [
        ['Psychosis: first episode, relapse or worsening', '**12 months** after symptoms have resolved'],
        ['Psychosis: symptoms lasting **more than 3 months**', 'Only after full remission for **several years**'],
        ['Bipolar disorder', 'Full remission with no episodes for **at least 2 years**, with a specialist']
      ] } },
      'Always weigh relapse against long-term side-effects with the person and family, consult a specialist, **reduce slowly**, teach the early signs of relapse, and monitor closely.',
      { title: 'Updated 2023: duration', note: '**First episode of psychosis in remission:** offer maintenance for a minimum of **7 to 12 months** (PSY2, strong). **Bipolar disorder in remission:** consider maintenance for **at least 6 months** (PSY3, conditional). These are minimums, not stopping dates: most of the bipolar evidence runs only to 6 months. Use **one medicine** when starting maintenance.' }
    ], check: [
      { q: 'How often do you see a person with acute psychosis at first?', a: 'As frequently as possible, even daily, until acute symptoms respond.' },
      { q: 'How do you switch medicine in bipolar disorder?', a: 'Start the new one, give both for 2 weeks, then taper the first.' },
      { q: 'Give the 2016 and 2023 maintenance periods for bipolar disorder.', a: '2016: at least 2 years after the last episode. 2023: at least 6 months in remission.' }
    ] },

    { id: 'updates', title: 'What changed in 2023', body: [
      { table: { head: ['Topic', '2016 guide', '2023 guideline'], rows: [
        ['Valproic acid', 'Avoid in pregnancy and breastfeeding', '**Not in women and girls of childbearing potential** (PSY7.2, PSY8.2: strong, low)'],
        ['Oral antipsychotics', 'Haloperidol, risperidone, chlorpromazine', 'Seven named (PSY1.1: strong, moderate)'],
        ['Clozapine', 'Specialist option when others fail', 'After **two** adequate trials, adults and adolescents (PSY1.2, PSY5.2: conditional)'],
        ['Antipsychotics in mania', 'When lithium or valproate cannot be monitored', 'Equal option with mood stabilizers (PSY7.1: strong, low)'],
        ['Bipolar maintenance medicine', 'Lithium or valproate first', 'Mood stabilizers, or aripiprazole, olanzapine or quetiapine (PSY8.1: conditional, low). Chlorpromazine or haloperidol if these are not feasible'],
        ['First-episode psychosis', '12 months after symptoms resolve', 'Minimum **7 to 12 months** in remission (PSY2: strong, moderate)'],
        ['Bipolar maintenance', 'At least 2 years', 'At least **6 months** (PSY3: conditional, low)'],
        ['Long-acting injections', 'Fluphenazine, for poor adherence', 'Five named, an alternative to oral (PSY4: conditional, moderate)'],
        ['Adolescents', 'Risperidone, then haloperidol or chlorpromazine', 'Five named for psychosis; four plus lithium for mania (PSY5.1, PSY6)'],
        ['Psychological treatment', 'Psychoeducation and skills training', 'Family interventions and CBT **should be offered** in maintenance (PSY11: strong, moderate)']
      ] } },
      { title: '2023: choosing an antipsychotic', note: 'Most people respond well in a first episode, so choose mainly by **side-effects**, together with the person. A **reliable supply** should guide the choice, because interruptions break treatment (PSY2).' },
      { tip: 'Maintenance treatment for bipolar disorder in primary care should only be offered where a **mental health specialist can supervise**.' }
    ], check: [
      { q: 'Which PSY recommendations are strong?', a: 'PSY1.1 (oral antipsychotics), PSY2 (maintenance after a first episode), PSY7.1 (medicines for mania), PSY7.2 and PSY8.2 (no valproic acid in childbearing potential) and PSY11 (psychosocial interventions in maintenance).' }
    ] },
    { id: 'beyond', title: 'Beyond mhGAP', body: [
      'These panels add detail from other books for comparison. They are **not part of the WHO guidance**. Where they differ from mhGAP, know which source you are quoting.',
      { beyond: { src: 'DSM-5-TR', title: 'Which psychotic disorder? Count the time', from: 'From the DSM-5-TR Study Companion, chapter 2 (book pages 104 to 122)', items: [
        '**Schizophrenia, criterion A**: two or more of **five** (delusions, hallucinations, disorganized speech, grossly disorganized or catatonic behaviour, negative symptoms) for 1 month, at least one being one of the first three. mhGAP counts two of **three** and sets no duration.',
        '**Brief psychotic disorder**: at least 1 day, under 1 month. **Schizophreniform**: at least 1 month, under 6 months. **Schizophrenia**: continuous signs for **at least 6 months**.',
        '**Schizoaffective**: delusions or hallucinations for **2 or more weeks without** a major mood episode at some point.',
        '**Delusional disorder**: delusions for at least 1 month, with criterion A never met.'
      ] } },
      { beyond: { src: 'DSM-5-TR', title: 'Mania, hypomania and antidepressants', from: 'From the DSM-5-TR Study Companion, chapter 3 (book pages 139 to 152)', items: [
        '**Manic episode**: at least **1 week**, or any duration if hospitalized, with **three** B symptoms, or **four** if the mood is only irritable. mhGAP asks for "several".',
        '**Hypomanic episode**: at least **4 consecutive days**, no marked impairment, no hospitalization, no psychosis. mhGAP does not separate it.',
        '**Bipolar I** needs one manic episode. **Bipolar II** needs one hypomanic and one major depressive episode, and never mania.',
        'Full mania that starts on an antidepressant and **persists beyond its physiological effect** counts as bipolar I.'
      ] } },
      { beyond: { src: 'Kaplan', title: 'NMS and clozapine monitoring', from: 'From Kaplan Study, chapters 5 and 21', items: [
        'NMS evolves over **24 to 72 hours**. Look for **high CPK**, raised white cells and myoglobin. Mortality **10 to 20%**.',
        '**Stop the antipsychotic**, cool, hydrate and monitor. Dantrolene, bromocriptine or amantadine may be added.',
        'Clozapine ANC: **weekly for 6 months**, every 2 weeks to 12 months, then monthly (US schedule).',
        'After a first episode Kaplan continues for **at least 1 year**, and considers indefinite treatment after two or more episodes.'
      ] } },
      { beyond: { src: 'Kaplan', title: 'Mood stabilizers: numbers that differ', from: 'From Kaplan Study, chapters 6 and 21', items: [
        'Lithium: mania **1.0 to 1.2**, maintenance **0.4 to 0.8** mEq/L. mhGAP uses 0.8 to 1.0 and 0.6 to 0.8.',
        'Lithium in the first trimester: **Ebstein anomaly**, about 1 in 1,000 exposed fetuses.',
        'Valproate: neural tube defects in **1 to 4%** of exposed pregnancies.',
        'Carbamazepine: test **HLA-B*15:02** in people of **Asian ancestry** because of severe skin reactions.'
      ] } },
      { beyond: { src: 'Stahl', title: 'Dopamine pathways behind the side-effects', from: 'From the Stahl Study Companion, chapters 4 and 5', items: [
        '**Mesolimbic**: overactive in psychosis, the target of D2 blockade. **Mesocortical**: blockade can worsen negative and cognitive symptoms.',
        '**Nigrostriatal** blockade: motor side-effects. **Tuberoinfundibular** blockade: raised **prolactin**.',
        'D2 blockade releases **acetylcholine** in the striatum. Anticholinergics restore the balance, at the cost of constipation, **paralytic ileus** and cognitive slowing.',
        'Clozapine is the only antipsychotic documented to reduce **suicide risk** in schizophrenia.'
      ] } }
    ], check: [
      { q: 'How do mhGAP and DSM-5-TR differ on the symptom count for psychosis?', a: 'mhGAP asks for two of three features. DSM-5-TR criterion A for schizophrenia asks for two of five, for 1 month, with at least 6 months of continuous signs overall.' },
      { q: 'Which lithium range do you quote for mhGAP maintenance?', a: '0.6 to 0.8 mEq/litre. Kaplan gives 0.4 to 0.8.' }
    ] }
  ]
});

MG.add('psy', 'highyield', [
  { h: 'Before you say psychosis', items: [
    'Rule out **delirium**: infection, cerebral malaria, dehydration, **hypoglycaemia, hyponatraemia**.',
    'Rule out medicine effects: some **antimalarials** and **steroids**.',
    'Check for **dementia, depression**, and drug or alcohol **intoxication or withdrawal**.',
    'Imminent suicide risk is managed **before either protocol**.'
  ] },
  { h: 'Criteria', items: [
    'Mania: **several** symptoms together for at least **1 week**, with major disruption or **hospitalization**.',
    'Psychosis: at least **two of three**: delusions, hallucinations, **disorganized speech or behaviour**.',
    'Manic episodes only still count as **bipolar disorder**.'
  ] },
  { h: 'Agitation', items: [
    'First checks: **blood glucose**, vital signs and **oxygen saturation**.',
    'Psychosis or mania: haloperidol **2 mg hourly**, maximum **10 mg**.',
    'Extreme violence: haloperidol **5 mg i.m.**, repeat in 15 to 30 minutes, maximum **15 mg**.',
    'Alcohol or sedative withdrawal: **diazepam 10 to 20 mg p.o.** Stimulants: **10 to 20 mg p.o.** (PSY) or **5 to 10 mg**, titrated (SUB).',
    'Acute dystonia from haloperidol: **biperiden**.'
  ] },
  { h: 'Antipsychotics', items: [
    'One at a time, low dose first, **4 to 6 weeks** at an effective dose before calling it a failure.',
    'Haloperidol: start **1.5 to 3 mg**, maximum **20 mg**.',
    'Risperidone: start **1 mg**, usual **2 to 6 mg**, maximum **10 mg**.',
    'Chlorpromazine: start **25 to 50 mg**, usual **75 to 300 mg**, up to **1000 mg** if severe.',
    'Fluphenazine depot: **12.5 to 50 mg every 2 to 4 weeks**.',
    'NMS: **rigidity, high temperature, high blood pressure**.',
    'EPS: **reduce the dose**, then switch, then short-term **anticholinergic**.',
    'Clozapine: after **two** failed antipsychotics, with a specialist and **white cell monitoring**.'
  ] },
  { h: 'Mood stabilizers', items: [
    'Mania: **stop the antidepressant** first.',
    'Lithium level: acute **0.8 to 1.0**, maintenance **0.6 to 0.8** mEq/litre.',
    'Lithium needs **monitoring, specialist supervision and a reliable supply**.',
    'Lithium rises with **dehydration, NSAIDs, ACE inhibitors and thiazides**.',
    'Valproic acid: not for **women and girls of childbearing potential** (2023, strong).',
    'Carbamazepine: weakens **hormonal birth control**; watch for **severe rash** and low sodium.',
    'Pregnant with mania: avoid all three; consider **low-dose haloperidol**.'
  ] },
  { h: 'Follow-up and duration', items: [
    'Acute phase: **even daily**. After response: **monthly to quarterly**.',
    'First-episode psychosis: at least **7 to 12 months** in remission (2023; the 2016 guide said **12 months**).',
    'Bipolar maintenance: at least **6 months** (2023); the 2016 guide said **2 years**.',
    'Switching in bipolar disorder: overlap both medicines for **2 weeks**.',
    'Bipolar depression: fluoxetine or venlafaxine only **with a mood stabilizer**.'
  ] }
]);

MG.add('psy', 'helper', {
  source: 'mhGAP Intervention Guide 2.0, Psychoses (pages 35 to 49), in the app\'s own words, with 2023 guideline notes',
  stages: [['assess', 'Assess', 'a0'], ['manage', 'Manage', 'm1'], ['follow', 'Follow-up', 'f1']],
  nodes: {
    a0: { short: 'Agitated or aggressive now', q: 'Is the person acutely agitated or aggressive?', opts: [['Yes', 'rAgit'], ['No', 'a1']] },
    rAgit: { title: 'Manage the agitation first', tone: 'warn', items: ['Safety first. Stay calm, listen, and remove possible triggers.', 'Check **blood glucose**, vital signs and **oxygen saturation**. Look for delirium, poisoning, drugs and alcohol.', 'Psychosis or mania: **haloperidol 2 mg** p.o. or i.m. hourly, maximum **10 mg**.', 'Alcohol or sedative withdrawal: **diazepam 10 to 20 mg** p.o., repeated as needed.', 'Stimulant intoxication, two doses in print: **diazepam 10 to 20 mg** p.o., repeated as needed (this module), or **5 to 10 mg** p.o., i.v. or rectally, titrated until lightly sedated (SUB).', 'Extreme violence: get help, **haloperidol 5 mg i.m.**, repeat in 15 to 30 minutes if needed, maximum **15 mg**, and consult a specialist.', 'Pregnant or breastfeeding, young or older person: **consult a specialist**.', 'Still agitated: recheck, consider pain, and **refer to hospital**.'], links: [['Agitation section', '#/m/psy/guide/agitation']], next: [['Settled: continue the assessment', 'a1']] },
    a1: { short: 'Medical cause', q: 'Are there signs of delirium or of a medication side-effect?', list: ['Infection, cerebral malaria or dehydration', 'Hypoglycaemia, hyponatraemia or another metabolic problem', 'Medicines such as some antimalarials or steroids'], opts: [['Yes', 'a1b'], ['No', 'a2']] },
    a1b: { short: 'Symptoms persist after treatment', q: 'Manage the acute condition and refer to emergency services or a specialist as needed. Do the symptoms persist once the cause is treated?', opts: [['Yes, they persist', 'a2'], ['No', 'rMed']] },
    rMed: { title: 'The acute cause explains the symptoms', tone: 'stop', items: ['Complete the treatment of the physical condition.', 'Return to this assessment if symptoms come back.'] },
    a2: { short: 'Dementia, depression or substances', q: 'Is there dementia, depression, or drug or alcohol intoxication or withdrawal?', opts: [['Yes', 'rConc'], ['No', 'a3']] },
    rConc: { title: 'Manage the concurrent condition', tone: 'warn', items: ['Use the relevant module.', 'Consider consulting a mental health specialist.', 'Then continue this assessment.'], links: [['Master Chart lookup', '#/chart'], ['Depression', '#/m/dep']], next: [['Continue to step 2', 'a3']] },
    a3: { short: 'Manic episode', q: 'Have several of these occurred together, for at least 1 week, severe enough to disrupt work and social life or to need confinement or hospitalization?', list: ['Elevated or irritable mood', 'Less need for sleep', 'More activity, energy or talking, or rapid speech', 'Loss of social inhibitions', 'Impulsive or reckless behaviour', 'Easily distracted', 'Unrealistically inflated self-esteem'], opts: [['Yes', 'rMania'], ['No', 'a4']] },
    a4: { short: 'Two of three psychotic features', q: 'Are at least two of these present?', list: ['Delusions', 'Hallucinations', 'Disorganized speech or behaviour'], opts: [['Yes', 'rPsy'], ['No', 'rSpec']] },
    rSpec: { title: 'Threshold for psychosis not met', tone: 'stop', items: ['**Consider consulting a specialist** to review other possible causes.'], links: [['Master Chart lookup', '#/chart']] },
    rMania: { title: 'Suspect a manic episode in bipolar disorder', items: ['Check for suicide risk, then use **Protocol 1**.'], next: [['Check suicide risk', 'a5m']] },
    rPsy: { title: 'Suspect psychosis', items: ['Check for suicide risk, then use **Protocol 2**.'], next: [['Check suicide risk', 'a5p']] },
    a5m: { short: 'Imminent suicide risk', q: 'Is there an imminent risk of suicide?', opts: [['Yes', 'rSuiM'], ['No', 'mP1']] },
    a5p: { short: 'Imminent suicide risk', q: 'Is there an imminent risk of suicide?', opts: [['Yes', 'rSuiP'], ['No', 'mP2']] },
    rSuiM: { title: 'Manage the suicide risk first', tone: 'warn', items: ['Assess and manage imminent risk with the **Self-harm and suicide module (SUI)** before continuing.'], links: [['Self-harm and suicide', '#/m/sui/helper']], next: [['Risk managed: go to Protocol 1', 'mP1']] },
    rSuiP: { title: 'Manage the suicide risk first', tone: 'warn', items: ['Assess and manage imminent risk with the **Self-harm and suicide module (SUI)** before continuing.'], links: [['Self-harm and suicide', '#/m/sui/helper']], next: [['Risk managed: go to Protocol 2', 'mP2']] },

    m1: { short: 'Situation', q: 'Which situation applies?', hint: 'If the person is pregnant, breastfeeding, an adolescent or an older adult, choose that first.', opts: [['Adult with a manic episode', 'mP1'], ['Adult with psychosis', 'mP2'], ['Depressive episode in bipolar disorder', 'mBdep'], ['Pregnant or breastfeeding', 'mPreg'], ['Adolescent', 'mTeen'], ['Older adult', 'mOld']] },
    mP1: { title: 'Protocol 1: Manic episode', items: ['**Psychoeducation** for the person and carers', '**Stop any antidepressant**', 'Begin a **mood stabilizer or an antipsychotic**', 'Consider a **benzodiazepine** for agitation, 2 to 4 weeks at most', 'Promote functioning; keep the person and others safe', 'Reduce stress, strengthen social support, support rehabilitation', 'Regular **follow-up**'], next: [['Choose a medicine', 'm2'], ['Go to follow-up', 'b1']] },
    m2: { short: 'Pregnancy and childbearing', q: 'Which of these applies?', hint: 'Do a pregnancy test before treatment where possible.', opts: [['Pregnant or breastfeeding', 'mPreg'], ['Woman or girl who could become pregnant', 'm3w'], ['Neither', 'm3']] },
    m3: { short: 'Lithium conditions met', q: 'Are all of these in place for lithium?', list: ['Clinical and laboratory monitoring', 'Specialist supervision', 'A supply that is not often interrupted', 'No severe cardiac or kidney disease'], opts: [['Yes', 'xLi'], ['No', 'xNoLi']] },
    m3w: { short: 'Lithium conditions met', q: 'Are all of these in place for lithium?', list: ['Clinical and laboratory monitoring', 'Specialist supervision', 'A supply that is not often interrupted', 'No severe cardiac or kidney disease'], hint: 'Valproic acid is not an option for her (PSY7.2).', opts: [['Yes', 'xLi'], ['No', 'xNoLiW']] },
    xLi: { title: 'Lithium can be considered first line', items: ['First, if possible: kidney and thyroid function, complete blood count, ECG, **pregnancy test**.', 'Start **300 mg** daily, up every 7 days to a level of **0.8 to 1.0 mEq/litre**.', 'Warn about dehydration, **NSAIDs, ACE inhibitors and thiazides**.', 'Avoid in pregnancy and breastfeeding.'], note: 'An antipsychotic is an equal option in 2023: aripiprazole, haloperidol, olanzapine, paliperidone or quetiapine (PSY7.1).', links: [['Mood stabilizer table', '#/m/psy/guide/stabilizers']], next: [['Go to follow-up', 'b1']] },
    xNoLi: { title: 'Valproate, carbamazepine or an antipsychotic', items: ['**Valproate**: 500 mg daily, to 1000 to 2000 mg. Caution in liver disease.', '**Carbamazepine**: 200 mg daily, up by 200 mg a week to 400 to 600 mg. Not with blood disorders or kidney, liver or cardiac disease.', 'Or an **antipsychotic**.'], note: 'PSY7.1 names aripiprazole, haloperidol, olanzapine, paliperidone and quetiapine. Choose by side-effects and preference.', links: [['Mood stabilizer table', '#/m/psy/guide/stabilizers'], ['Antipsychotic table', '#/m/psy/guide/medicines']], next: [['Go to follow-up', 'b1']] },
    xNoLiW: { title: 'An antipsychotic or carbamazepine', tone: 'warn', items: ['**No valproic acid**: high risk of birth defects and neurodevelopmental disorders.', 'An **antipsychotic**, or **carbamazepine**.', 'Carbamazepine may weaken **hormonal birth control** and is avoided in pregnancy.'], note: 'PSY7.1 names aripiprazole, haloperidol, olanzapine, paliperidone and quetiapine. PSY7.2 rules out valproic acid.', links: [['PSY7.2', '#/recs/PSY7.2'], ['Antipsychotic table', '#/m/psy/guide/medicines']], next: [['Go to follow-up', 'b1']] },
    mP2: { title: 'Protocol 2: Psychosis', items: ['**Psychoeducation** for the person and carers', '**Begin an antipsychotic** now', 'Promote functioning; keep the person and others safe', 'Reduce stress, strengthen social support, support rehabilitation', 'Regular **follow-up**'], note: 'Family interventions, psychoeducation and CBT should be offered in the maintenance phase (PSY11).', next: [['Start the antipsychotic', 'm4'], ['Go to follow-up', 'p1']] },
    m4: { title: 'Start one antipsychotic, low and slow', items: ['**Haloperidol**: 1.5 to 3 mg daily, maximum 20 mg.', '**Risperidone**: 1 mg daily, to 2 to 6 mg, maximum 10 mg.', '**Chlorpromazine**: 25 to 50 mg daily, to 75 to 300 mg.', 'Baseline if possible: weight, blood pressure, fasting sugar, cholesterol, ECG.', 'Judge it after **4 to 6 weeks** at an effective dose.'], note: 'Aripiprazole, olanzapine, paliperidone and quetiapine are also recommended (PSY1.1).', links: [['Antipsychotic table', '#/m/psy/guide/medicines']], next: [['Go to follow-up', 'p1']] },
    mBdep: { title: 'Depressive episode in bipolar disorder', tone: 'warn', items: ['**Consult a specialist.** Use Protocol 2 of the Depression module.', '**Never give an antidepressant without a mood stabilizer.**', 'Watch for early manic symptoms.'], note: 'PSY9 names fluoxetine, olanzapine, quetiapine, valproic acid or venlafaxine; fluoxetine and venlafaxine only with a mood stabilizer. Valproic acid should not be used in women and girls of childbearing potential.', links: [['Depression helper', '#/m/dep/helper'], ['PSY9', '#/recs/PSY9']] },
    mPreg: { title: 'Pregnant or breastfeeding', tone: 'warn', items: ['Work with **maternal health specialists**; consult a mental health specialist if available.', 'Explain the risk of **relapse** if medicine is stopped.', 'Psychosis: **low-dose oral haloperidol or chlorpromazine** may be considered.', 'Mania: **avoid valproate, lithium and carbamazepine**; consider low-dose haloperidol with caution.', 'No anticholinergics in pregnancy, except short term for an acute reaction. No routine depot injections.'], next: [['Follow-up: psychosis', 'p1'], ['Follow-up: mania', 'b1']] },
    mTeen: { title: 'Adolescent', tone: 'warn', items: ['Medicine only under **specialist supervision**.', 'Fluphenazine depot is not used.', 'Watch side-effects closely: adolescents are more susceptible.'], note: 'Psychosis: aripiprazole, olanzapine, paliperidone, quetiapine or risperidone (PSY5.1). Mania: aripiprazole, olanzapine, quetiapine, risperidone or lithium (PSY6). The 2016 guide also allowed haloperidol or chlorpromazine.', links: [['PSY5.1', '#/recs/PSY5.1'], ['PSY6', '#/recs/PSY6']] },
    mOld: { title: 'Older adult', tone: 'warn', items: ['Use **lower doses**.', 'Expect more drug interactions.', 'Dementia-related psychosis: antipsychotics raise the risk of **cerebrovascular events and death**.', 'Anticholinergics can cause confusion and memory problems.'], next: [['Protocol 1: mania', 'mP1'], ['Protocol 2: psychosis', 'mP2']] },

    f1: { short: 'Condition', q: 'Which condition are you following up?', hint: 'In the acute phase see the person as often as possible, even daily. Once symptoms respond, monthly to quarterly.', opts: [['Psychosis', 'p1'], ['Manic episode in bipolar disorder', 'b1']] },
    p1: { short: 'Improving', q: 'Is the person with psychosis improving?', opts: [['Yes', 'pYes'], ['No', 'p2']] },
    pYes: { title: 'Continue the plan', items: ['Reduce the frequency of visits as symptoms settle, to **monthly to quarterly**.'], next: [['Monitor treatment', 'pMon']] },
    p2: { short: 'Taking medicine', q: 'Is the person taking an antipsychotic?', opts: [['Yes', 'p3'], ['No', 'pStart']] },
    pStart: { title: 'Start an antipsychotic', items: ['Keep contact frequent until symptoms begin to respond.', 'Involve the person and carers in the decision.'], links: [['Antipsychotic table', '#/m/psy/guide/medicines']], next: [['Monitor treatment', 'pMon']] },
    p3: { short: 'Reason', q: 'What best explains the lack of improvement?', opts: [['Less than 4 to 6 weeks at an effective dose', 'pWait'], ['Not taken regularly', 'pAdh'], ['EPS or other serious side-effects', 'pSe'], ['Taken as prescribed, right dose, long enough', 'pPoor']] },
    pWait: { title: 'Give it an adequate trial', items: ['Increase gradually to the lowest effective dose if the dose is low.', 'Complete **4 to 6 weeks** at an effective dose.', 'Keep contact frequent.'], next: [['Monitor treatment', 'pMon']] },
    pAdh: { title: 'Work on adherence', items: ['Discuss the reasons with the person and carers.', 'Explain why the medicine matters.', 'Consider a **long-acting injection**, after comparing its side-effects with oral treatment.'], links: [['PSY4', '#/recs/PSY4']], next: [['Monitor treatment', 'pMon']] },
    pSe: { title: 'Reduce, switch, then add', items: ['**Reduce** the dose.', 'If side-effects persist, consider **switching**.', 'If these fail or EPS is severe, consider a **short-term anticholinergic**.', 'Rigidity with high temperature and high blood pressure suggests **NMS**, which is life-threatening: treat it as an emergency.'], next: [['Monitor treatment', 'pMon']] },
    pPoor: { title: 'Look for causes, then change', items: ['Ask about **alcohol or drugs** and a recent **stressful event**.', 'Recheck for physical and other MNS conditions.', 'Consider **risperidone** instead of haloperidol or chlorpromazine.', 'After two failed antipsychotics: **specialist, for clozapine** with laboratory monitoring.'], links: [['PSY1.2', '#/recs/PSY1.2']], next: [['Monitor treatment', 'pMon']] },
    pMon: { title: 'Monitor at every contact', items: ['Psychosocial interventions.', '**Adherence, side-effects and dose.**', '**Weight, blood pressure and blood glucose.**', 'Interactions with any new medicine.'], next: [['Next: time to stop medicine?', 'p5']] },
    p5: { short: 'Time to stop', q: 'Does either of these apply?', list: ['First episode, relapse or worsening: symptoms resolved for **12 months** (2016). The 2023 minimum after a first episode is **7 to 12 months**', 'Symptoms had lasted more than 3 months: full remission for **several years**'], opts: [['Yes', 'pStop'], ['Not yet', 'pCont']] },
    pStop: { title: 'Discuss stopping', items: ['Weigh relapse against long-term side-effects with the person and family.', 'Consult a specialist if possible.', '**Reduce slowly**, teach early signs of relapse, and monitor closely.'] },
    pCont: { title: 'Continue the antipsychotic', items: ['Keep to the lowest effective dose.', 'Review side-effects and preference at each visit.'] },
    b1: { short: 'Improving', q: 'Is the person with mania improving?', opts: [['Yes', 'bYes'], ['No', 'b2']] },
    bYes: { title: 'Continue maintenance medicine', items: ['Follow up until symptoms settle, then at least every **3 months**.', '2016: maintenance for at least **2 years**.'], note: 'PSY3 (2023): consider maintenance for at least 6 months in remission.', next: [['Monitor treatment', 'bMon']] },
    b2: { short: 'Taking medicine', q: 'Is the person taking medicine for mania?', opts: [['Yes', 'b3'], ['No', 'bStart']] },
    bStart: { title: 'Start medicine if appropriate', items: ['Review psychosocial interventions.', 'Look for medical problems.'], next: [['Choose a medicine', 'm2'], ['Monitor treatment', 'bMon']] },
    b3: { short: '4 to 6 weeks at an effective dose', q: 'Has the person had 4 to 6 weeks at a typically effective dose?', hint: 'Check dose, side-effects and adherence first.', opts: [['Yes', 'bSwitch'], ['No', 'bWait']] },
    bSwitch: { title: 'Consider switching', items: ['Start the new medicine, give **both for 2 weeks**, then taper the first.', 'Look for medical problems.', 'Still a poor response: **consult a specialist**.'], next: [['Monitor treatment', 'bMon']] },
    bWait: { title: 'Complete an adequate trial', items: ['Adjust the dose, and the blood level if on lithium.', 'Complete **4 to 6 weeks** before calling it ineffective.', 'Review psychosocial interventions.'], next: [['Monitor treatment', 'bMon']] },
    bMon: { title: 'Monitor at every contact', items: ['Psychosocial interventions.', '**Adherence, side-effects and dose.**', 'Lithium: level every **2 to 3 months**.', 'Interactions with any new medicine.'], next: [['Next: time to stop medicine?', 'b5']] },
    b5: { short: 'Two years in remission', q: 'Has the person been in full remission, with no episodes, for at least 2 years?', opts: [['Yes', 'bStop'], ['No', 'bCont']] },
    bStop: { title: 'Discuss stopping', items: ['Talk through the risk of stopping with the person and carer.', '**Consult a specialist** about the decision.', 'Reduce gradually over **weeks or months**.'] },
    bCont: { title: 'Continue and follow up', items: ['Keep monitoring treatment.', 'See the person at least every 3 months.'], note: 'The 2023 minimum is 6 months in remission (PSY3). If stopping is raised before 2 years, involve the supervising specialist.' }
  }
});

MG.add('psy', 'cards', {
  core: [
    { id: 'k01', tag: 'Definition', q: 'How does this module describe psychosis?', a: 'Distorted thoughts and perceptions with disturbed emotions and behaviour: hallucinations, delusions, incoherent speech, and severe abnormalities of behaviour.' },
    { id: 'k02', tag: 'Definition', q: 'How does this module describe bipolar disorder?', a: 'Episodes of clearly disturbed mood and activity, manic or depressive, with characteristically complete recovery between them. Manic episodes alone are enough.' },
    { id: 'k03', tag: 'Protocol 1', q: 'What are the medicine steps in Protocol 1, manic episode?', a: 'Stop any antidepressant. Begin lithium, valproate, carbamazepine or an antipsychotic. Consider a benzodiazepine for agitation, 2 to 4 weeks at most.' },
    { id: 'k04', tag: 'Protocol 2', q: 'What is the medicine step in Protocol 2, psychosis?', a: 'Begin an antipsychotic at a low dose and increase slowly to the lowest effective dose.' },
    { id: 'k05', tag: 'Agitation', q: 'What do you check first in an agitated person?', a: 'Blood glucose, and vital signs with temperature and oxygen saturation. Then delirium, poisoning, drugs and alcohol, psychosis and mania.' },
    { id: 'k06', tag: 'Agitation', q: 'The person is still agitated after sedation. What next?', a: 'Recheck oxygen saturation, vital signs and glucose, consider pain, and refer to hospital.' },
    { id: 'k07', tag: 'Carers', q: 'Name four pieces of advice for carers in psychosis.', a: 'Do not argue about beliefs; avoid criticism and hostility; allow freedom of movement and avoid restraint; favour living with family or in the community over long hospital stays.' },
    { id: 'k08', tag: 'Psychoeducation', q: 'Which daily habits protect against relapse in bipolar disorder?', a: 'A regular schedule that avoids sleep deprivation and stress, no alcohol, cannabis or other non-prescription drugs, and advice from others before major decisions.' },
    { id: 'k09', tag: 'Follow-up', q: 'How often is follow-up in the acute phase and after response?', a: 'As often as possible, even daily, until symptoms respond. Then monthly to quarterly. In stable bipolar disorder, at least every 3 months.' },
    { id: 'k10', tag: 'Poor response', q: 'Psychosis persists despite adherence. What do you check before changing the medicine?', a: 'Effective dose; alcohol or substance use; a recent stressful event; physical or other MNS conditions.' },
    { id: 'k11', tag: 'Follow-up', q: 'How do you switch medicines in bipolar disorder?', a: 'Begin the new medicine, give both for 2 weeks, then taper off the first.' },
    { id: 'k12', tag: 'Stopping', q: 'When does the 2016 guide consider stopping medicine for psychosis?', a: 'First episode, relapse or worsening: 12 months after symptoms resolve. Symptoms lasting more than 3 months: after full remission for several years.' }
  ],
  recs: [
    { id: 'r01', tag: 'PSY1.1', q: 'Which seven oral antipsychotics does PSY1.1 name for adults with psychosis?', a: 'Aripiprazole, chlorpromazine, haloperidol, olanzapine, paliperidone, quetiapine and risperidone.', why: 'Strong recommendation, moderate certainty. Balance effectiveness, side-effects and preference.' },
    { id: 'r02', tag: 'PSY1.2', q: 'When should clozapine be considered?', a: 'In treatment-resistant psychosis: no improvement after two different antipsychotics at adequate dose and duration, under a mental health specialist and with white blood cell monitoring.', why: 'Conditional recommendation, moderate certainty.' },
    { id: 'r03', tag: 'PSY2', q: 'How long should an antipsychotic continue after a first episode of psychosis in remission?', a: 'A minimum of 7 to 12 months.', why: 'Strong, moderate certainty. The 2016 guide said 12 months after symptoms resolve.' },
    { id: 'r04', tag: 'PSY3', q: 'How long should maintenance medicine continue in bipolar disorder in remission?', a: 'At least 6 months should be considered.', why: 'Conditional, low certainty. The 2016 guide said at least 2 years.' },
    { id: 'r05', tag: 'PSY4', q: 'Which long-acting injections does PSY4 name?', a: 'Fluphenazine, haloperidol, paliperidone, risperidone and zuclopenthixol, as an alternative to oral medicine in adults who need long-term treatment.', why: 'Conditional, moderate certainty.' },
    { id: 'r06', tag: 'PSY5', q: 'Which antipsychotics should be considered for adolescents with psychosis?', a: 'Aripiprazole, olanzapine, paliperidone, quetiapine or risperidone; clozapine if treatment-resistant. All under specialist supervision.', why: 'Conditional, low certainty.' },
    { id: 'r07', tag: 'PSY6', q: 'Which medicines should be considered for adolescents with mania?', a: 'Aripiprazole, olanzapine, quetiapine, risperidone or lithium, under specialist supervision.', why: 'Conditional, very low certainty.' },
    { id: 'r08', tag: 'PSY7.1', q: 'Which medicines does PSY7.1 name for adults with mania?', a: 'Antipsychotics: aripiprazole, haloperidol, olanzapine, paliperidone, quetiapine. Mood stabilizers: carbamazepine, lithium, valproic acid.', why: 'Strong, despite low certainty, because untreated mania carries serious risk.' },
    { id: 'r09', tag: 'PSY7.2 and PSY8.2', q: 'Who should not be given valproic acid, and why?', a: 'Women and girls of childbearing potential, because of a high risk of birth defects and neurodevelopmental disorders in the baby.', why: 'Strong recommendations, low certainty, in mania and in remission.' },
    { id: 'r10', tag: 'PSY8.1', q: 'Which medicines should be considered for bipolar maintenance?', a: 'Carbamazepine, lithium, valproic acid, aripiprazole, olanzapine or quetiapine. Chlorpromazine or haloperidol may be considered if the newer antipsychotics are not feasible.', why: 'Conditional, low certainty.' },
    { id: 'r11', tag: 'PSY9', q: 'Which medicines does PSY9 name for bipolar depression, and what is the condition?', a: 'Fluoxetine, olanzapine, quetiapine, valproic acid or venlafaxine. Fluoxetine and venlafaxine only together with a mood stabilizer.', why: 'Conditional, very low certainty.' },
    { id: 'r12', tag: 'PSY10 and PSY11', q: 'How do psychological recommendations differ between acute and maintenance psychosis?', a: 'Acute: CBT should be considered where specialist support is sufficient (conditional). Maintenance: family interventions, family psychoeducation, psychoeducation and CBT should be offered (strong).' },
    { id: 'r13', tag: 'PSY12', q: 'Which psychological interventions does PSY12 name for bipolar disorder in remission?', a: 'Individual interventions: CBT, family psychoeducation, medicine adherence therapy, online psychoeducation and psychoeducation, alongside medicine.', why: 'Conditional, low certainty. Group formats showed no significant effect.' },
    { id: 'r14', tag: 'PSY10 and PSY11', q: 'What must be in place before a non-specialist gives psychological treatment to a person with psychosis?', a: 'Supervision by a mental health specialist, planned before starting.' }
  ],
  dx: [
    { id: 'd01', tag: 'Medical causes', q: 'Which acute physical conditions can look like psychosis?', a: 'Those that cause delirium: infection, cerebral malaria, dehydration, and metabolic problems such as hypoglycaemia or hyponatraemia.' },
    { id: 'd02', tag: 'Medication', q: 'Which medicines can cause psychotic symptoms in this module?', a: 'Some antimalarial medicines, and steroids.' },
    { id: 'd03', tag: 'Other MNS', q: 'Which other MNS conditions do you check for in step 1?', a: 'Dementia, depression, and drug or alcohol intoxication or withdrawal.' },
    { id: 'd04', tag: 'Mania', q: 'How long, and how severe, must manic symptoms be?', a: 'At least 1 week, several at the same time, and severe enough to interfere significantly with work and social activities or to need confinement or hospitalization.' },
    { id: 'd05', tag: 'Mania', q: 'List the seven manic symptoms in the guide.', a: 'Elevated or irritable mood; less need for sleep; more activity, energy or talking; loss of social inhibitions; impulsive or reckless behaviour; distractibility; inflated self-esteem.' },
    { id: 'd06', tag: 'Psychosis', q: 'What is the threshold for suspecting psychosis?', a: 'At least two of: delusions, hallucinations, disorganized speech or behaviour.' },
    { id: 'd07', tag: 'Psychosis', q: 'Give examples of disorganized speech or behaviour.', a: 'Incoherent or irrelevant speech, mumbling or laughing to self, strange appearance, self-neglect or looking unkempt.' },
    { id: 'd08', tag: 'Order', q: 'In what order does the guide ask about mania and psychosis?', a: 'Other explanations first, then a manic episode, then psychosis.' },
    { id: 'd09', tag: 'Suicide risk', q: 'You suspect psychosis or mania. What do you check before starting the protocol?', a: 'Imminent risk of suicide. If present, assess and manage it first.' }
  ],
  pharm: [
    { id: 'p01', tag: 'Haloperidol', q: 'Haloperidol: dose for psychosis?', a: 'Start 1.5 to 3 mg daily, increase as needed, maximum 20 mg daily. By mouth or i.m.' },
    { id: 'p02', tag: 'Haloperidol', q: 'Haloperidol: dose for agitation in psychosis or mania?', a: '2 mg by mouth or i.m. every hour, up to 5 doses (10 mg).' },
    { id: 'p03', tag: 'Haloperidol', q: 'Haloperidol: dose in extreme violence?', a: '5 mg i.m., repeated in 15 to 30 minutes if needed, maximum 15 mg. Get help and consult a specialist.' },
    { id: 'p04', tag: 'Risperidone', q: 'Risperidone: dose and interactions?', a: 'Start 1 mg daily, to 2 to 6 mg, maximum 10 mg. Carbamazepine lowers its level; fluoxetine raises it.' },
    { id: 'p05', tag: 'Chlorpromazine', q: 'Chlorpromazine: dose?', a: 'Start 25 to 50 mg daily, to 75 to 300 mg. Up to 1000 mg may be needed in severe cases.' },
    { id: 'p06', tag: 'Chlorpromazine', q: 'Chlorpromazine: contraindications?', a: 'Impaired consciousness, bone marrow depression and phaeochromocytoma.' },
    { id: 'p07', tag: 'Fluphenazine', q: 'Fluphenazine depot: dose, and who should not have it?', a: 'Start 12.5 mg i.m., then 12.5 to 50 mg every 2 to 4 weeks. Not in children or adolescents, impaired consciousness or parkinsonism. Avoid in pregnancy and breastfeeding.' },
    { id: 'p08', tag: 'Side-effects', q: 'What is NMS and how does the guide describe it?', a: 'Neuroleptic malignant syndrome: rare and potentially life-threatening, with muscular rigidity, elevated temperature and high blood pressure.' },
    { id: 'p09', tag: 'Side-effects', q: 'EPS on an antipsychotic: what are the three steps?', a: 'Reduce the dose; consider switching; consider a short-term anticholinergic if these fail or symptoms are severe.' },
    { id: 'p10', tag: 'Anticholinergics', q: 'Biperiden and trihexyphenidyl: doses?', a: 'Biperiden: start 1 mg twice daily, to 3 to 12 mg daily. Trihexyphenidyl: start 1 mg daily, to 4 to 12 mg in 3 to 4 doses, maximum 20 mg.' },
    { id: 'p11', tag: 'Lithium', q: 'Lithium: dose and target levels?', a: 'Start 300 mg daily, increase every 7 days to the target. Acute mania 0.8 to 1.0, maintenance 0.6 to 0.8 mEq/litre. Check every 2 to 3 months.' },
    { id: 'p12', tag: 'Lithium', q: 'What raises lithium levels?', a: 'Dehydration, NSAIDs, ACE inhibitors, thiazide diuretics, metronidazole and tetracycline.' },
    { id: 'p13', tag: 'Lithium', q: 'Which tests come before lithium, if possible?', a: 'Kidney function, thyroid function, complete blood count, ECG and pregnancy test.' },
    { id: 'p14', tag: 'Valproate', q: 'Sodium valproate: dose and monitoring?', a: 'Start 500 mg daily, to 1000 to 2000 mg, maximum 60 mg/kg/day. Liver function tests and platelets if possible.', why: 'Not in women and girls of childbearing potential (PSY7.2, PSY8.2).' },
    { id: 'p15', tag: 'Carbamazepine', q: 'Carbamazepine: dose, and why is it adjusted after 2 weeks?', a: 'Start 200 mg daily, up by 200 mg a week to 400 to 600 mg in 2 doses, maximum 1200 mg. It induces its own metabolism.' },
    { id: 'p16', tag: 'Carbamazepine', q: 'Which medicines may lose effect with carbamazepine?', a: 'Hormonal birth control, antipsychotics, antiepileptics, methadone, immunosuppressants and some antiretrovirals.' },
    { id: 'p17', tag: 'Pregnancy', q: 'Medicines for psychosis and mania in pregnancy or breastfeeding?', a: 'Psychosis: low-dose oral haloperidol or chlorpromazine may be considered. Mania: avoid valproate, lithium and carbamazepine; consider low-dose haloperidol. Involve specialists.' },
    { id: 'p18', tag: 'Older adults', q: 'What is the antipsychotic warning in older adults with dementia-related psychosis?', a: 'A higher risk of cerebrovascular events and death.' }
  ],
  cases: [
    { id: 'c01', tag: 'Assessment', q: 'A 26-year-old man has been confused and seeing animals in the room since yesterday. He has a high fever and drifts in and out of alertness. His family says he was well last week. What comes first?', choices: ['Start haloperidol 2 mg daily and review him within a week', 'Assess and manage the acute illness, and refer to emergency services', 'Go to Protocol 2, because hallucinations are present', 'Refer him to a psychiatrist for a first episode of psychosis with visual hallucinations'], answer: 1, why: 'Fever with sudden confusion and changing alertness suggests delirium. The acute physical condition is managed first. Psychosis is assessed only if symptoms persist.' },
    { id: 'c02', tag: 'Mania', q: 'For 2 weeks a 31-year-old man has slept 2 hours a night, talked without pause, spent his savings and told his employer he owns the company. He was sent home from work. There is no fever or substance use. He started sertraline 2 months ago for depression. What is the first medicine step?', choices: ['Stop the sertraline', 'Add diazepam and continue the sertraline for at least 6 months', 'Lower the sertraline and see him again in 4 to 6 weeks', 'Switch the sertraline to fluoxetine'], answer: 0, why: 'This is a manic episode. The antidepressant is discontinued to prevent further risk of mania, then a mood stabilizer or antipsychotic is started.' },
    { id: 'c03', tag: 'Valproic acid', q: 'A 24-year-old woman has a manic episode. She is not pregnant and uses condoms. Your clinic cannot measure lithium levels. Which plan fits the 2023 guideline?', choices: ['Valproic acid with folic acid and monthly pregnancy tests', 'Valproic acid, since it is only avoided once she is pregnant', 'Lithium at a low dose without levels, because it is the first-line treatment', 'An antipsychotic such as olanzapine or haloperidol'], answer: 3, why: 'PSY7.2 rules out valproic acid in women and girls of childbearing potential. Lithium is avoided where laboratory monitoring is not available. PSY7.1 recommends antipsychotics for mania.' },
    { id: 'c04', tag: 'Psychosis', q: 'A 20-year-old student has believed for 2 months that neighbours broadcast his thoughts. He laughs to himself and has stopped bathing. Medical and substance causes are excluded, and he does not meet criteria for mania. What does the guide suggest?', choices: ['Wait 6 months to confirm the diagnosis before offering any medicine', 'Two antipsychotics from the start, for a faster response', 'One antipsychotic at a low dose, with psychoeducation', 'Family counselling alone until he agrees that the beliefs are false'], answer: 2, why: 'Delusions plus disorganized behaviour meet the two-of-three threshold. Protocol 2 starts one antipsychotic straight away, low and slow, with psychosocial care.' },
    { id: 'c05', tag: 'Agitation', q: 'A 45-year-old man is shouting and pacing in the emergency room. Staff know he has schizophrenia. Talking calmly has begun. What do you check before giving haloperidol?', choices: ['Fasting cholesterol and weight', 'Blood glucose, vital signs and oxygen saturation', 'Kidney and thyroid function', 'Nothing, the diagnosis is known'], answer: 1, why: 'Even with a known psychosis, low glucose, low oxygen, delirium, poisoning, drugs and alcohol must be looked for first.' },
    { id: 'c06', tag: 'Side-effects', q: 'After 3 weeks on haloperidol 10 mg daily, a woman\'s voices are quieter, but she is stiff and has a mild tremor. What is the first step?', choices: ['Add biperiden long term', 'Reduce the haloperidol dose', 'Stop all medicine for good, since EPS means that she cannot take antipsychotics', 'Raise haloperidol to complete the 6 weeks'], answer: 1, why: 'For EPS: reduce the dose, then consider switching. A short-term anticholinergic comes in if these fail or if symptoms are severe.' },
    { id: 'c07', tag: 'Emergency', q: 'A man who started chlorpromazine a week ago is brought in with severe muscle rigidity, a temperature of 40 °C and high blood pressure. What is most likely, and how urgent is it?', choices: ['Acute dystonia; give biperiden and send him home', 'Cerebral malaria alone, so chlorpromazine can safely be continued', 'Neuroleptic malignant syndrome; an emergency', 'Relapse of psychosis; increase the chlorpromazine and see him next week'], answer: 2, why: 'Rigidity, high temperature and high blood pressure after an antipsychotic suggest NMS, which is rare and potentially life-threatening. He needs emergency care, and infection must also be looked for.' },
    { id: 'c08', tag: 'Lithium', q: 'A 50-year-old woman, stable on lithium, was given ibuprofen for back pain and has had diarrhoea for 3 days. She now has a coarse tremor, unsteadiness and confusion. What do you suspect?', choices: ['Lithium toxicity', 'Hypothyroidism from long-term lithium', 'A new manic episode after a missed dose of lithium', 'Early dementia'], answer: 0, why: 'NSAIDs and dehydration both raise lithium levels. Toxicity can lead to seizures, delirium, coma and death, so this is urgent.' },
    { id: 'c09', tag: 'Treatment resistance', q: 'A 33-year-old man still has daily voices after haloperidol and then risperidone, each taken as prescribed at an effective dose for 6 weeks or more. He does not use substances and has no medical cause. What should be considered next?', choices: ['Haloperidol again, above the maximum dose', 'Clozapine, with a specialist and white cell monitoring', 'Adding biperiden to improve the response', 'Stopping antipsychotics altogether'], answer: 1, why: 'Two adequate trials without improvement is treatment resistance (PSY1.2). Clozapine needs a specialist and laboratory monitoring because of agranulocytosis.' },
    { id: 'c10', tag: 'Pregnancy', q: 'A woman who is 10 weeks pregnant becomes manic while taking carbamazepine. Which option matches the guide?', choices: ['Consider a switch to low-dose haloperidol, with specialist advice', 'Continue carbamazepine and add lithium', 'Change to valproate, which is safer in the first trimester', 'Start a monthly fluphenazine depot injection'], answer: 0, why: 'Valproate, lithium and carbamazepine are avoided in pregnancy. Low-dose haloperidol is considered with caution. Depot antipsychotics are not routine in pregnancy.' },
    { id: 'c11', tag: 'Duration', q: 'A 22-year-old recovered from a first episode of psychosis. He has been well for 3 months on risperidone and wants to stop. What do you advise under the 2023 guideline?', choices: ['Stop now, as a first episode rarely returns', 'Take risperidone only on days when he feels stressed or sleeps badly', 'Continue for life, as every first episode becomes schizophrenia', 'Continue to at least 7 to 12 months in remission'], answer: 3, why: 'PSY2 (strong) sets a minimum of 7 to 12 months in remission. Any later stop is gradual, with teaching about early signs of relapse.' },
    { id: 'c12', tag: 'Bipolar depression', q: 'A 38-year-old man with bipolar disorder has a severe depressive episode. The specialist chooses venlafaxine. What must go with it?', choices: ['A second antidepressant', 'A mood stabilizer, such as lithium', 'Long-term diazepam', 'Nothing, as it is not a tricyclic'], answer: 1, why: 'PSY9: fluoxetine or venlafaxine must be given with a mood stabilizer. An antidepressant is never given alone in bipolar disorder.' },
    { id: 'c13', tag: 'Side-effects', q: 'A 24-year-old man was given haloperidol 5 mg i.m. for extreme violence. Hours later his neck is pulled to one side and his eyes are rolled upwards. He is fully alert, with no fever. What do you give?', choices: ['Another 5 mg of haloperidol', 'Diazepam rectally, as for a convulsion', 'Biperiden', 'Magnesium sulphate'], answer: 2, why: 'This is an acute dystonic reaction, which high doses of haloperidol can cause. The guide treats it with biperiden. Normal alertness and temperature speak against a seizure and neuroleptic malignant syndrome.' },
    { id: 'c14', tag: 'Adolescents', q: 'A 15-year-old girl has a first episode of psychosis. Medical and substance causes are excluded. Which medicine plan fits the 2023 guideline?', choices: ['Haloperidol, started by the health centre without referral', 'Risperidone, under specialist supervision', 'Fluphenazine depot, because young people forget tablets', 'No antipsychotic before the age of 18'], answer: 1, why: 'PSY5.1 (conditional) names aripiprazole, olanzapine, paliperidone, quetiapine and risperidone, all under specialist supervision. Haloperidol was no better than placebo at this age. Fluphenazine depot is not for children or adolescents.' },
    { id: 'c15', tag: 'Adherence', q: 'A 36-year-old man with schizophrenia is well on oral risperidone, but has relapsed twice after stopping it. You have talked through the reasons and explained why it matters. He says that he simply cannot keep up daily tablets. What next?', choices: ['Discuss a long-acting injection with him', 'Add a second oral antipsychotic, in case he misses the first', 'Start clozapine, as two relapses mean treatment resistance', 'Mix the tablets into his food without telling him'], answer: 0, why: 'PSY4 (conditional) supports long-acting injections as an alternative to oral treatment. Compare the side-effects of both with him, and let him decide. Relapse after stopping is not treatment resistance.' }
  ]
});
