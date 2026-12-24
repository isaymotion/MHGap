/* Chapter 8: Disorders due to substance use (SUB).
   Sources: mhGAP Intervention Guide version 2.0 (WHO, 2016), pages 105 to 130, written in the app's own words;
   mhGAP guideline, 3rd edition (WHO, 2023), sections 3.1 (ALC1 to ALC4) and 3.7 (DRU1 to DRU5). Beyond mhGAP panels name their own source. */
MG.add('sub', 'guide', {
  source: 'mhGAP Intervention Guide 2.0, Disorders due to substance use (pages 105 to 130), and mhGAP guideline 2023, sections 3.1 (pages 12 to 17) and 3.7 (pages 64 to 75)',
  objectives: [
    'Work through the three emergency questions: sedated, overstimulated, confused.',
    'Treat opioid overdose, and know what to do when naloxone does not work.',
    'Recognize alcohol, benzodiazepine and opioid withdrawal, withdrawal delirium and Wernicke\'s encephalopathy, with the doses for each.',
    'Tell harmful use from dependence, and pick the right protocol out of six.',
    'Run a brief intervention with motivational interviewing.',
    'State the doses and the main dangers of the medicines in the 2016 table.',
    'Apply the 2023 recommendations on alcohol (ALC) and drugs (DRU).'
  ],
  sections: [
    { id: 'overview', title: 'Overview: six terms', body: [
      'The module covers **alcohol and drug use disorders**, and also **intoxication, overdose and withdrawal**.',
      { table: { head: ['Term', 'Meaning'], rows: [
        ['**Acute intoxication**', 'A **temporary** state after taking a substance, with disturbed consciousness, cognition, perception, affect or behaviour'],
        ['**Overdose**', 'An amount that causes **acute** physical or mental harm'],
        ['**Withdrawal**', 'Unpleasant symptoms after **stopping or cutting down** abruptly, in someone who took enough for long enough. They are roughly the **opposite** of the effects of the substance'],
        ['**Harmful use**', 'A pattern that **damages health**, physical (liver disease) or mental (depressive episodes)'],
        ['**Dependence**', 'The substance takes priority over things that once mattered more. **Strong craving and loss of control**, often with high use and withdrawal'],
        ['**Hazardous use** (2023, from ICD-11)', 'A pattern that clearly **raises the risk** of harm, but has **not yet caused it**']
      ] } },
      { title: 'Harmful use in ICD-11', note: 'The 2023 guideline adds two points. The harm can be to the person **or to the health of others**. The pattern lasts at least **12 months if use is episodic**, or **1 month if it is continuous** (daily or almost daily).' }
    ], check: [
      { q: 'What separates hazardous use from harmful use?', a: 'Hazardous use raises the risk of harm. Harmful use has already damaged health.' },
      { q: 'Opioids constrict the pupils. What happens to the pupils in opioid withdrawal, and why?', a: 'They dilate. Withdrawal symptoms are roughly the opposite of the effects of the substance.' }
    ] },

    { id: 'emergency', title: 'Emergency: three questions', body: [
      'Ask these in order. If no emergency is present, go straight to the assessment.',
      { ol: ['Does the person appear **sedated**?', 'Does the person appear **overstimulated, anxious or agitated**?', 'Does the person appear **confused**?'] },
      { table: { head: ['Emergency', 'Picture'], rows: [
        ['**Alcohol intoxication**', 'Smell of alcohol, slurred speech, uninhibited behaviour, disturbed consciousness'],
        ['**Opioid overdose**', 'Unresponsive or nearly so, **slow breathing, pinpoint pupils**'],
        ['**Alcohol or other sedative withdrawal**', '**Tremor of the hands**, sweating, vomiting, raised pulse and blood pressure, agitation, headache, nausea, anxiety. **Severe: seizure and confusion**'],
        ['**Stimulant intoxication**', '**Dilated pupils**, excited, racing thoughts, strange behaviour, raised pulse and blood pressure, aggressive or erratic'],
        ['**Delirium** linked to substance use', 'Confusion, hallucination, racing thoughts, anxiety, agitation, disorientation']
      ] } },
      { tip: 'After the emergency is managed, always go on to the **assessment** and to the protocol that fits. For emergency cases a **urine drug screen** helps, above all when the person cannot say what was taken.' }
    ], check: [
      { q: 'Name the three emergency questions in order.', a: 'Sedated? Overstimulated, anxious or agitated? Confused?' },
      { q: 'Which two emergencies does pupil size help to separate?', a: 'Opioid overdose (pinpoint) and stimulant intoxication (dilated).' }
    ] },

    { id: 'sedated', title: 'Emergency step 1: the sedated person', body: [
      'Suspect sedative intoxication or overdose (**alcohol, opioids, other sedatives**) in anyone with **unexplained drowsiness and slow breathing**.',
      { ol: [
        '**Airway, breathing, circulation.** Start respiratory support and give **oxygen**.',
        '**Minimally responsive, unresponsive or in respiratory failure?** Supportive care, vital signs, **on the side** to prevent aspiration. Consider i.v. fluids. **Nothing to drink while sedated.** Observe until fully recovered or taken to hospital.',
        '**Check the pupils.** Pinpoint: suspect **opioid overdose**. Normal: opioid overdose is less likely, so think of alcohol, other sedatives, **head injury, infection or hypoglycaemia**.',
        '**Naloxone 0.4 to 2 mg**, i.v., i.m., intranasal or subcutaneous. Keep up the respiratory support.'
      ] },
      { table: { head: ['Response within 2 minutes?', 'What to do'], rows: [
        ['**Yes**', 'Observe for **1 to 2 hours** and repeat naloxone as needed. Keep watching until fully recovered or in hospital'],
        ['**No**', '**Give a second dose.** Observe until fully recovered or in hospital']
      ] } },
      { title: 'Naloxone with normal pupils', tip: 'In the 2016 flowchart **both** pupil findings lead to the naloxone box. So normal pupils do not rule out a trial of naloxone, but the other causes must be looked for at the same time.' },
      { title: 'Do not give', tip: 'Diazepam and morphine are **not** given to a person who is **sedated**.' }
    ], check: [
      { q: 'What is the naloxone dose, and by which routes?', a: '0.4 to 2 mg, i.v., i.m., intranasal or subcutaneous.' },
      { q: 'How long do you wait before deciding on a second dose?', a: '2 minutes.' },
      { q: 'The pupils are normal. What else could explain the sedation?', a: 'Alcohol, other sedatives, head injury, infection or hypoglycaemia.' }
    ] },

    { id: 'agitated', title: 'Emergency step 2: overstimulated, anxious or agitated', body: [
      'What did the person take, and did they **use it** or **stop it**?',
      '**A. Stopped alcohol or sedatives: suspect withdrawal**',
      { ul: [
        'Tremors, sweating, vomiting, raised blood pressure and heart rate, agitation.',
        'If there are tremors, sweating or vital sign changes: **diazepam 10 to 20 mg by mouth**, and transfer to a hospital or detoxification facility if possible.',
        'Observe, and **repeat** as needed while signs continue.',
        '**Alcohol only: thiamine 100 mg daily for 5 days.**'
      ] },
      { title: 'Transfer to hospital at once if there is', tip: '**A serious medical problem**, such as hepatic encephalopathy, gastrointestinal bleeding or head injury. **Seizures**: diazepam 10 to 20 mg p.o., i.v. or rectally first. **Delirium**: the same diazepam dose first; if it is severe and does not respond, an antipsychotic such as **haloperidol 1 to 2.5 mg** p.o. or i.m., while diazepam continues for the other withdrawal signs.' },
      '**B. Used stimulants: suspect acute stimulant intoxication**',
      { ul: [
        'Dilated pupils, anxiety, agitation, racing thoughts, raised pulse and blood pressure after cocaine or an amphetamine-type stimulant.',
        '**Diazepam 5 to 10 mg** p.o., i.v. or rectally, in titrated doses until **calm and lightly sedated**. The agitation page (PSY) and the medicine table print **10 to 20 mg** instead: see the medicines section.',
        'Psychotic symptoms that do not respond: consider **haloperidol 1 to 2.5 mg** p.o. or i.m. If they persist, go to the psychoses module (PSY).',
        '**Chest pain, tachyarrhythmia or neurological signs: transfer to hospital.**',
        'Afterwards, watch for **suicidal thoughts** (SUI).'
      ] },
      '**C. Stopped opioids: suspect acute opioid withdrawal**',
      { ul: [
        '**Dilated pupils**, muscle aches, abdominal cramps, headache, nausea, vomiting, diarrhoea, **runny eyes and nose**, anxiety, restlessness.',
        '**Methadone 20 mg**, plus 5 to 10 mg **4 hours** later if needed.',
        'Or **buprenorphine 4 to 8 mg**, with another dose **12 hours** later if needed.',
        'Neither available: another opioid, such as **morphine sulphate 10 to 20 mg** plus 10 mg if needed. Also consider **clonidine or lofexidine**.'
      ] },
      '**D. Rule out other medical causes and other priority MNS conditions.**',
      { tip: 'For aggressive or agitated behaviour, use the agitation steps in chapter 4 (PSY).' }
    ], check: [
      { q: 'Which diazepam dose goes with alcohol withdrawal, and which with stimulant intoxication?', a: 'Withdrawal: 10 to 20 mg. Stimulant intoxication: two are printed, 5 to 10 mg, titrated (emergency pages) and 10 to 20 mg (agitation page and medicine table).' },
      { q: 'A person with stimulant intoxication has chest pain. What next?', a: 'Transfer to hospital.' },
      { q: 'What is the danger after stimulant intoxication wears off?', a: 'Suicidal thoughts or actions.' }
    ] },

    { id: 'confused', title: 'Emergency step 3: the confused person', body: [
      '**First exclude a medical cause:** head trauma, hypoglycaemia, pneumonia or another infection, hepatic encephalopathy, stroke. If there is one, manage it and **refer to hospital**.',
      { table: { head: ['Suspect', 'Clues', 'Action'], rows: [
        ['**Alcohol or benzodiazepine withdrawal delirium**', 'Stopped drinking **in the last week**. Confusion, hallucination, agitation, disorientation', 'Other withdrawal signs: **diazepam 10 to 20 mg p.o.** and **transfer to hospital**. Delirium: antipsychotic such as **haloperidol 1 to 2.5 mg** p.o. or i.m.'],
        ['**Wernicke\'s encephalopathy**', '**Heavy drinking in the last few days** and any of: **nystagmus, ophthalmoplegia, ataxia**', '**Thiamine 100 to 500 mg i.v. or i.m., 2 to 3 times a day, for 3 to 5 days. Transfer to hospital**'],
        ['**Stimulant intoxication**', 'Stimulants **in the last few days**, dilated pupils, excited, erratic or violent', '**Diazepam 5 to 10 mg** until lightly sedated (10 to 20 mg in the medicine table). Haloperidol 1 to 2.5 mg if psychosis does not respond. Persists: PSY']
      ] } },
      { title: 'Delirium: the two pages differ', tip: 'On the agitation page (110), diazepam comes **first**, and an antipsychotic is added only if delirium is **severe and does not respond**. The confusion page (112) lists the antipsychotic without that condition. In alcohol or sedative withdrawal, start with diazepam.' },
      { title: 'One sign is enough', tip: 'The guide does not wait for the full triad. A confused heavy drinker with **any one** of nystagmus, ophthalmoplegia or ataxia is treated for Wernicke\'s encephalopathy.' }
    ], check: [
      { q: 'What is the treatment dose of thiamine in Wernicke\'s encephalopathy?', a: '100 to 500 mg i.v. or i.m., 2 to 3 times a day, for 3 to 5 days, with transfer to hospital.' },
      { q: 'Within what time after the last drink does the guide place withdrawal delirium?', a: 'The last week.' }
    ] },

    { id: 'presentations', title: 'Common presentations', body: [
      '**Ask everyone** about tobacco and alcohol. Avoid stereotyping.',
      { ul: [
        'Looks affected: smell of alcohol, slurred speech, sedated or erratic.',
        'Recent **injection marks** or skin infection.',
        '**Social decline** at work or home, unkempt appearance.',
        '**Liver disease:** jaundice, tender liver edge, ascites, spider naevi, altered mental state.',
        'Problems with balance, walking and coordination, and nystagmus.',
        'Incidental tests: **macrocytic anaemia, low platelets, raised MCV**.'
      ] },
      { title: 'When nobody mentions it', tip: 'People may not report a problem. Look for **repeated requests for psychoactive medicines, including analgesics**, for **injuries**, and for infections linked to injecting (**HIV, hepatitis C**).' }
    ], check: [
      { q: 'Who should be asked about tobacco and alcohol use?', a: 'Everyone who comes to a health facility.' }
    ] },

    { id: 'substances', title: 'Substances: effects, withdrawal, long use', body: [
      { table: { head: ['Substance', 'Acute effects', 'Withdrawal'], rows: [
        ['**Alcohol**', 'Smell of alcohol, slurred speech, disinhibition, agitation, vomiting, unsteady gait', 'Tremors, nausea, raised pulse and BP, **seizures, confusion, hallucinations**. **Can be life-threatening**'],
        ['**Benzodiazepines**', 'Slurred speech, disinhibition, unsteady gait', 'Anxiety, insomnia, tremors, raised pulse and BP, **seizures, confusion, hallucinations**. **Can be life-threatening**'],
        ['**Opioids**', '**Pinpoint pupils**, drowsiness, less awareness, slow speech', '**Dilated pupils**, cramps, diarrhoea, aches, runny eyes and nose, **yawning, hair standing up**'],
        ['**Tobacco**', 'Arousal, better attention, less anxiety and appetite', 'Irritability, hostility, anxiety, low mood, more appetite'],
        ['**Cocaine and amphetamine-type**', '**Dilated pupils**, raised BP and pulse, euphoria, rapid speech, paranoia, aggression', 'Fatigue, more appetite, low or irritable mood. **Watch for suicidal thoughts**'],
        ['**Khat**', 'Alert, euphoric, mildly excited', 'Lethargy, low mood, irritability'],
        ['**Cannabis**', '**Normal pupils, red eyes**, slowed responses, euphoria, relaxation', 'Low or labile mood, anxiety, irritability, poor sleep. May show nothing clear'],
        ['**Tramadol**', 'Opioid effects, then **stimulant effects**. High doses: **seizures**', 'Mostly opioid withdrawal, with some **SNRI withdrawal** (low mood, lethargy)'],
        ['**Volatile solvents**', 'Dizziness, disorientation, euphoria, hallucinations, incoordination', 'More prone to **seizures**'],
        ['**Hallucinogens**', 'Raised pulse, BP and temperature, dilated pupils, hallucinations', '**No evidence** of withdrawal'],
        ['**MDMA**', 'Confidence, empathy, intimacy, euphoria, energy', 'Nausea, stiff muscles, headache, insomnia, low mood, fatigue']
      ] } },
      '**After prolonged use**',
      { table: { head: ['Substance', 'Effects'], rows: [
        ['**Alcohol**', 'Loss of brain volume, poorer cognition and balance, liver fibrosis, gastritis, anaemia, some **cancers**'],
        ['**Benzodiazepines**', 'Memory impairment, **falls** in older people, risk of fatal overdose'],
        ['**Opioids**', 'Constipation, **hypogonadism**, risk of fatal overdose'],
        ['**Tobacco**', 'Lung and cardiovascular disease, cancers'],
        ['**Stimulants**', 'Hypertension, **stroke**, arrhythmias, heart disease, anxiety, depression'],
        ['**Khat**', 'Constipation, much of the day spent chewing, risk of psychosis'],
        ['**Cannabis**', 'More anxiety, paranoia and **psychosis**, low motivation, poor concentration, and vasospasm leading to **myocardial infarction and stroke**'],
        ['**Tramadol**', 'Opioid dependence, seizures, disturbed sleep'],
        ['**Volatile solvents**', 'Dementia, **peripheral neuropathy**, arrhythmias causing **sudden death**'],
        ['**Hallucinogens**', 'Psychotic episodes, **flashbacks** long after use ends'],
        ['**MDMA**', 'Neurotoxic, depression']
      ] } }
    ], check: [
      { q: 'Which two withdrawal states does the guide call life-threatening?', a: 'Alcohol and benzodiazepine withdrawal.' },
      { q: 'Red eyes with normal pupils: which substance?', a: 'Cannabis.' },
      { q: 'Which opioid adds stimulant effects and seizures?', a: 'Tramadol.' }
    ] },

    { id: 'assess', title: 'Assessment: use, harm, dependence', body: [
      '**Step 1. Does the person use substances?** Ask about **tobacco, alcohol and psychoactive prescription medicines**. Consider asking about cannabis and others. If not, stress the health benefits of not using, and leave the module.',
      { tip: 'Ask how and when it started, what was happening then, whether family or friends use, and whether they have tried to cut down and what happened.' },
      '**Step 2. Is the use harmful?** For **each substance**: how many days a week, how much a day, and does it cause problems?',
      { ul: [
        'Injuries, accidents, **driving while intoxicated**',
        '**Injecting**, sharing or reusing needles',
        'Relationship problems, violence towards others',
        'Risky or regretted sex while intoxicated',
        'Legal or financial problems',
        'Unable to care for children responsibly; poor performance in school, work or social roles'
      ] },
      '**Step 3. Is dependence likely?** Ask about this **whatever the answer in step 2**.',
      { ul: ['High levels of **frequent use**', 'Strong **craving** or compulsion', 'Difficulty **controlling use** despite the harm', 'Growing **tolerance**, and **withdrawal** on stopping'] },
      { table: { head: ['Substance', 'Pattern that suggests dependence'], rows: [
        ['**Tobacco**', 'Several times a day, often **from the morning**'],
        ['**Alcohol**', 'More than **6 standard drinks** at a time, **and daily** use'],
        ['**Prescription pills**', 'Taking **more than prescribed**, and lying to get prescriptions'],
        ['**Cannabis**', 'At least **1 g daily**']
      ] } },
      { table: { head: ['Finding', 'Go to'], rows: [
        ['**Dependence**', '**Protocol 2**'],
        ['Not dependent, **harmful**', '**Protocol 1**'],
        ['Neither', 'Psychoeducation on the risks of different levels of use. Leave the module']
      ] } },
      { title: 'Safety first', tip: 'If there is an **imminent risk of suicide**, assess and manage it before starting either protocol (Self-harm and suicide module, SUI).' }
    ], check: [
      { q: 'A man uses alcohol but reports no harm. Do you still ask about dependence?', a: 'Yes. Both answers in step 2 lead to step 3.' },
      { q: 'What alcohol pattern suggests dependence in the guide?', a: 'More than 6 standard drinks at a time, and daily use.' }
    ] },

    { id: 'protocols', title: 'Protocols 1 and 2: harmful use and dependence', body: [
      { table: { head: ['Protocol', 'For'], rows: [
        ['**1**', 'Harmful use'], ['**2**', 'Dependence'], ['**3**', 'Alcohol withdrawal'], ['**4**', 'Opioid withdrawal'], ['**5**', 'Opioid agonist maintenance treatment'], ['**6**', 'Benzodiazepine withdrawal']
      ] } },
      '**Protocol 1. Harmful use**',
      { ul: [
        '**Psychoeducation**: this level or pattern of use is harming health.',
        '**Motivational interviewing** on the reasons for use.',
        'Advise **stopping, or a non-harmful level if one exists**. Say you will support the person. Ask if they are ready.',
        'Strategies to reduce or stop, and to reduce harm.',
        'Food, housing and employment needs. **Follow up.**'
      ] },
      '**Protocol 2. Dependence, by substance**',
      { table: { head: ['Substance', 'Plan'], rows: [
        ['**Opioids**', '**Maintenance is generally more effective than detoxification.** Judge the severity and, if suitable, provide or refer for maintenance (Protocol 5). Otherwise plan detoxification if needed (Protocol 4)'],
        ['**Benzodiazepines**', '**Sudden stopping can cause seizures and delirium.** Reduce gradually with supervised dispensing, or faster as an inpatient (Protocol 6)'],
        ['**Alcohol**', '**Sudden stopping can cause seizures and delirium**, but support a person who wants to stop. Choose the setting (Protocol 3). **Thiamine 100 mg a day** by mouth. Consider medicine to prevent relapse'],
        ['**All others**', 'Advise **stopping completely**. Strategies to reduce use and harm. Peer groups or rehabilitation. Food, housing and work. Treat other conditions, ideally after **2 to 3 weeks of abstinence**, since some clear up by then']
      ] } },
      '**In every case of dependence:** psychoeducation, detoxification or inpatient care if needed, and a brief intervention to bring the person into treatment. If brief work fails, consider **longer psychosocial treatment**, 6 to 12 weeks or more: CBT, motivational enhancement therapy, contingency management, community reinforcement, family therapy, and help with work and housing.',
      { title: 'As printed', tip: 'Protocol 2 mentions maintenance treatment "after detoxification". Protocol 4 offers maintenance as an **alternative** to withdrawal and does not ask for detoxification first. Follow your national programme rules.' }
    ], check: [
      { q: 'For which dependence is maintenance preferred over detoxification?', a: 'Opioid dependence.' },
      { q: 'Why wait 2 to 3 weeks before treating a co-morbid mental disorder?', a: 'Some problems resolve with abstinence. Suicide risk is never left to wait.' }
    ] },

    { id: 'alcohol', title: 'Protocol 3: alcohol withdrawal', body: [
      '**Before a planned stop, judge the risk of severe withdrawal.** Any of these raises it:',
      { ul: [
        'Past severe withdrawal, with **seizures or delirium**',
        'Other significant medical or psychiatric problems',
        'Withdrawal features **within 6 hours** of the last drink',
        'Outpatient attempts that **failed**',
        '**Homeless** or without social support'
      ] },
      'High risk: **inpatient** detoxification is preferred.',
      '**Care**',
      { ul: [
        'Quiet, calm place. Well lit by day, and enough light at night to prevent falls.',
        'Fluids and electrolytes, including **potassium and magnesium**. I.v. fluids if needed.',
        '**Thiamine before glucose**, so as not to bring on Wernicke\'s encephalopathy.'
      ] },
      '**Diazepam by mouth**',
      { table: { head: ['Setting', 'Dose'], rows: [
        ['**Standard**', 'Start with up to **40 mg a day** (10 mg four times or 20 mg twice) for **3 to 7 days**. Reduce as soon as symptoms improve'],
        ['**Hospital**', 'More often (even hourly) and up to **120 mg a day for the first 3 days**, guided by frequent assessment'],
        ['**Liver disease or older people**', 'Single low dose first, **5 to 10 mg**. Or a shorter-acting one such as **oxazepam**']
      ] } },
      { title: 'Respiratory depression', tip: 'Take care when starting or raising a benzodiazepine, above all in **respiratory disease** or **hepatic encephalopathy**.' },
      { title: 'Thiamine', tip: 'Everyone with chronic alcohol use gets **thiamine 100 mg a day by mouth** to prevent Wernicke\'s encephalopathy. The medicine table and the emergency page print this for **5 days**; Protocols 2 and 3 give no end date.' },
      '**Any withdrawal, whatever the substance**',
      { ul: [
        'Hydration. Anti-emetics for nausea, simple analgesics for pain, light sedatives for insomnia.',
        'Let the person **leave the facility** if they wish.',
        'Watch for **depression and suicide risk** during and after withdrawal.',
        '**Offer continued treatment and support** after detoxification.'
      ] }
    ], check: [
      { q: 'Which comes first, thiamine or glucose?', a: 'Thiamine.' },
      { q: 'What is the usual starting dose of diazepam for planned alcohol withdrawal?', a: 'Up to 40 mg a day, as 10 mg four times or 20 mg twice, for 3 to 7 days, then reduced.' },
      { q: 'An older man with jaundice needs treatment for withdrawal. What changes?', a: 'A single low dose first, 5 to 10 mg of diazepam, or a shorter-acting benzodiazepine such as oxazepam.' }
    ] },

    { id: 'opioid', title: 'Protocols 4 and 5: opioid withdrawal and maintenance', body: [
      { title: 'Warn before you start', tip: 'Withdrawal **lowers tolerance**. A person who goes back to the usual dose afterwards has a **higher risk of overdose**. It is best done with a plan for rehabilitation or psychosocial support, or consider maintenance instead.' },
      '**Protocol 4. Withdrawal: choose one**',
      { table: { head: ['Medicine', 'Dose', 'Key point'], rows: [
        ['**Buprenorphine**, sublingual', '**4 to 16 mg a day** for **3 to 14 days**', '**Wait for withdrawal signs**: at least **8 hours** after heroin, **24 to 48 hours** after methadone. Too early **precipitates withdrawal**'],
        ['**Methadone**, by mouth', 'Start **15 to 20 mg**, up to **30 mg a day**, then taper over **3 to 10 days**', 'Care with other sedatives'],
        ['**Clonidine or lofexidine**', 'See the medicine table', 'If the opioids are not available. Eases **hyperarousal**. **Watch blood pressure**'],
        ['**Morphine sulphate**', '**10 to 20 mg**, plus 10 mg if needed', 'Can depress breathing. Prolonged use leads to dependence']
      ] } },
      '**Protocol 5. Opioid agonist maintenance treatment**',
      { ul: [
        'Needs an **established, regulated national framework**.',
        'Long-acting **methadone or buprenorphine**, usually **daily and supervised**.',
        'Reduces illicit drug use, **HIV spread, deaths** and crime. Improves physical and mental health and social functioning.',
        'Open to misuse and **diversion**: supervise consumption.'
      ] },
      { title: 'Not updated in 2023', note: 'The 2023 guideline has **no new recommendation** on opioid dependence, opioid withdrawal or benzodiazepine withdrawal. It says that **90 earlier recommendations** were validated and continue. The 2016 protocols are what this chapter uses for these topics.' }
    ], check: [
      { q: 'How long after the last heroin do you wait before buprenorphine?', a: 'Until withdrawal signs are evident, at least 8 hours. After methadone, 24 to 48 hours.' },
      { q: 'Why is the period after opioid withdrawal dangerous?', a: 'Tolerance has fallen, so the usual dose can cause an overdose.' }
    ] },

    { id: 'benzo', title: 'Protocol 6: benzodiazepine withdrawal', body: [
      { ol: [
        'Switch to a **long-acting** benzodiazepine.',
        'Taper over **8 to 12 weeks**, with psychosocial support.',
        'Go faster **only as an inpatient**, in a hospital or detoxification facility.'
      ] },
      { title: 'Severe, uncontrolled withdrawal', tip: 'It can develop during a taper or after a sudden, unplanned stop. **Consult a specialist immediately** to start high-dose benzodiazepine sedation, and **hospitalize**.' },
      'Be careful with **unsupervised dispensing** of benzodiazepines to patients you do not know.'
    ], check: [
      { q: 'Over how long is a benzodiazepine tapered?', a: '8 to 12 weeks, after switching to a long-acting one.' }
    ] },

    { id: 'psychosocial', title: 'Psychosocial interventions', body: [
      '**Psychoeducation**',
      { ul: [
        'These disorders can often be treated. **People can and do get better.**',
        'Shame is common. Be **non-judgemental**, and do not show surprise.',
        'Say with confidence that it is possible to stop or cut down.',
        'Success is more likely when the decision is the **person\'s own**.'
      ] },
      '**Motivational interviewing: eight techniques**',
      { ol: [
        'Personal **feedback** on risks and harms',
        '**Responsibility**: the choice is theirs. How concerned are **they**?',
        '**Reasons** for use, and the benefits they see',
        '**Consequences**, good and bad. Challenge overstated benefits and understated harms',
        '**Personal goals**: does the use help or get in the way?',
        '**Discuss** the gap between the use and the goals',
        '**Options** and a realistic, agreed plan',
        '**Support** the change: confidence, next steps, take-home material'
      ] },
      { dodont: { 'do': ['Show empathy and build trust.', 'Point out contradictions gently.', 'If the person is not ready, discuss why.'], dont: ['Do not argue or criticize.', 'Do not force the person to say what you want to hear.'] } },
      { title: 'Questions to use', tip: 'What makes you use it? What does it do for you? Has it harmed you, or could it? What matters most to you in life?' },
      '**Reducing or stopping**',
      { ul: [
        'Find **triggers** (places, people) and ways to avoid them.',
        'Find **emotional cues** (relationships, work) and ways to cope.',
        '**Keep no substances at home.**',
        '**Mutual help groups**: Alcoholics Anonymous, Narcotics Anonymous, SMART Recovery. Know which ones exist locally.'
      ] },
      '**Families and carers:** discuss the impact on them, **including the children**. Give information, assess their own needs, and link them to support groups.',
      { title: 'Updated 2023: brief intervention', note: '**DRU1.1 and DRU1.2 (strong):** adults using **cannabis** or **psychostimulants** should be offered screening and a brief intervention: **at least one session** of individual feedback and advice, with an offer of follow-up. **DRU1.3 (conditional):** no response? Consider **specialist referral**. Screening means **asking**, not testing body fluids. There is not enough evidence to judge screening for drug use in **adolescents**.' },
      { title: '2023: before you screen for drug use', note: 'In some countries health workers can be **pressed to pass a positive result to the police** or other authorities. Know the rules where you work, and what they could mean for the person. Offer screening and treatment only with **informed consent and confidentiality** (DRU1). Screen where assessment, treatment or referral can follow, and offer extra support to those who screen positive.' },
      { title: '2023: ethics of drug treatment', note: 'The guideline repeats the WHO and UNODC standards (Box 3.1, page 66). **Informed consent** before treatment starts, and the right to **withdraw at any time**. Records are **strictly confidential**: nobody may get round this to register people who enter treatment. **Never** use humiliating or degrading interventions. Staff are respectful, and do not stigmatize or discriminate.' },
      { title: 'Updated 2023: structured treatment', note: '**Stimulants (DRU3, strong):** **CBT and contingency management** should be offered. **Alcohol (ALC2, conditional):** structured psychosocial interventions should be considered; no single type is proven better. **Digital interventions (ALC3, DRU4, conditional)** may be considered as an **addition**, never a replacement, with consent and privacy.' },
      { title: 'Updated 2023: recovery', note: '**DRU5 (new, conditional):** for drug dependence, consider **voluntary** recovery-oriented services: case management, long-term residential and continuing community care, occupation-based therapies, and peer support groups.' }
    ], check: [
      { q: 'What is the minimum content of a brief intervention in DRU1?', a: 'At least one session with individualized feedback, advice on reducing or stopping, and an offer of follow-up care.' },
      { q: 'Which two psychosocial treatments does DRU3 name for stimulant dependence?', a: 'CBT and contingency management.' },
      { q: 'A person is not ready to stop. What do you do?', a: 'Discuss why, without arguing or forcing a promise.' }
    ] },

    { id: 'harm', title: 'Reducing harm and related illness', body: [
      { ul: [
        '**No driving** while intoxicated.',
        '**Opioid users: naloxone (i.m. or intranasal) for the family** to keep, and to use while waiting for help or on the way to hospital.'
      ] },
      '**If the person injects**',
      { ul: [
        'Explain the risks: **HIV, hepatitis B and C**, and skin infections that can lead to septicaemia, endocarditis, spinal abscess, meningitis and death.',
        'They may not stop right away, so teach **less risky injecting**: sterile equipment **every time**, and never share.',
        'Needle and syringe programmes, where they exist.',
        'Offer testing for blood-borne viruses **at least once a year**. Encourage **hepatitis B vaccination**. Condoms. Treatment for HIV and hepatitis.'
      ] },
      '**Related illness**',
      { ul: [
        '**Tuberculosis**: screen readily. Think of it with cough, fever, night sweats or weight loss.',
        'Consider tests and treatment for sexually transmitted infections.',
        '**HIV or TB with opioid dependence**: give daily observed methadone or buprenorphine **at the same place and time** as the other treatment.',
        '**Hepatitis B or C**: avoid alcohol completely.'
      ] },
      '**Signs of long-term use and tests to consider**',
      { table: { head: ['', 'Alcohol', 'Drugs'], rows: [
        ['**Signs**', 'Liver disease. Cerebellar signs: balance, gait, coordination, nystagmus', 'Poor self-care, bad teeth, lice or scabies, malnutrition. **Injection sites**, new and old'],
        ['**Tests**', '**Liver enzymes**, ammonia. **Blood count**: macrocytic anaemia, low platelets', '**Urine drug screen** in emergencies. HIV and hepatitis B and C if injecting. STI tests after unprotected sex. TB test, sputum and chest X-ray if suspected']
      ] } }
    ], check: [
      { q: 'What should the family of a person who uses opioids have at home?', a: 'Intramuscular or intranasal naloxone.' },
      { q: 'How often should people who inject drugs be offered testing for blood-borne viruses?', a: 'At least once a year.' }
    ] },

    { id: 'medicines', title: 'Medicines', body: [
      '**Emergency and withdrawal: doses**',
      { table: { head: ['Medicine', 'Dose (2016 table)'], rows: [
        ['**Diazepam**', '**10 to 20 mg every 2 hours** until signs of alcohol withdrawal or stimulant intoxication are gone, or the person is lightly sedated. **Outpatient alcohol withdrawal: up to 10 mg four times a day**'],
        ['**Naloxone**', '**0.4 to 2 mg** i.v., i.m., subcutaneous or intranasal. Repeat as needed'],
        ['**Thiamine**', 'Prevent: **100 mg p.o. daily for 5 days**. Treat Wernicke\'s: **100 to 500 mg i.v. or i.m. 2 to 3 times a day for 3 to 5 days**'],
        ['**Methadone**', 'Withdrawal: **20 mg**, plus 5 to 10 mg after 4 hours if needed. Maintenance: start **10 to 20 mg**, plus 10 mg if needed, then up by **5 to 10 mg every few days** until there is no withdrawal and no illicit use'],
        ['**Buprenorphine**', 'Start **4 to 8 mg**, up by **4 to 8 mg a day** until there is no withdrawal and no illicit use'],
        ['**Morphine sulphate**', '**10 to 20 mg**, plus 10 mg if needed'],
        ['**Clonidine**', 'Start **0.1 mg 2 to 3 times a day**. Maximum **1 mg a day**, divided'],
        ['**Lofexidine**', 'Start **0.4 to 0.6 mg twice a day**, up by 0.4 to 0.8 mg a day. Maximum **0.8 mg a dose and 2.4 mg a day**']
      ] } },
      { title: 'Check this dose', tip: 'Protocol 4 prints **0.1 to 0.15 mg three times a day** for clonidine **or** lofexidine. The medicine table gives lofexidine **0.4 to 0.6 mg twice a day**. The smaller figure fits clonidine, not lofexidine. Confirm lofexidine doses in your formulary.' },
      { title: 'Two diazepam doses for stimulants', tip: '**5 to 10 mg** p.o., i.v. or rectally, titrated: emergency pages 111 and 113. **10 to 20 mg**: by mouth, repeated as needed, on the agitation page of the psychoses module (45), and every 2 hours in the medicine table (126). WHO prints both and does not explain the difference. Give either only until the person is calm and **lightly sedated**, and follow your hospital\'s protocol.' },
      '**Emergency and withdrawal: safety**',
      { table: { head: ['Medicine', 'Side-effects', 'Cautions'], rows: [
        ['**Diazepam**', 'Sedation, dependence, **respiratory depression**', '**Not if sedated.** No other sedatives, no driving. Lasts longer in severe liver disease. Supervise dosing (diversion)'],
        ['**Naloxone**', 'Discomfort, withdrawal symptoms', 'None listed'],
        ['**Methadone**', 'Sedation, confusion, nausea, constipation, lower sex drive, hormonal changes, **long QT**, bradycardia, hypotension, **respiratory depression**', 'Cardiac or respiratory disease'],
        ['**Buprenorphine**', 'Sedation, dizziness, ataxia, nausea, constipation, **respiratory depression**', 'Heart failure, respiratory or liver disease. Abuse potential. Withdrawal if stopped abruptly'],
        ['**Morphine**', 'Sedation, dependence, **respiratory depression**', '**Not if sedated.** No other sedatives, no driving. Supervise dosing'],
        ['**Clonidine**', 'Sedation, dizziness, dry mouth, constipation, depression, **low BP**, tachycardia, bradycardia, **AV block**', '**Never stop abruptly** (rebound hypertension). Avoid in pregnancy and breastfeeding. Cardiac, cerebrovascular, liver disease; lower dose in kidney disease'],
        ['**Lofexidine**', 'Sedation, **low BP, long QT**, bradycardia', '**Never stop abruptly.** Avoid with long QT, metabolic disarray or other QT-prolonging medicines. Cardiac, cerebrovascular, kidney disease']
      ] } },
      '**Preventing relapse in alcohol dependence: doses**',
      { table: { head: ['Medicine', 'Dose'], rows: [
        ['**Acamprosate**', '**2 tablets of 333 mg, 3 times a day**, for 12 months. **Under 60 kg: 2 tablets twice a day.** Moderate kidney disease: 333 mg 3 times a day'],
        ['**Naltrexone**', '**50 mg a day** for **6 to 12 months**. In opioid dependence, no opioid for the last **7 days**'],
        ['**Disulfiram**', '**200 to 400 mg a day**']
      ] } },
      { table: { head: ['Medicine', 'Side-effects', 'Do not use'], rows: [
        ['**Acamprosate**', 'Diarrhoea, wind, nausea, abdominal pain, depression, anxiety, **suicidality**, itching, rash; rarely bullous reactions', '**Severe kidney disease. Liver disease**'],
        ['**Naltrexone**', 'Sedation, dizziness, nausea, abdominal pain, insomnia, anxiety, joint and muscle pain. **Liver toxicity: monitor**', '**Liver failure, acute hepatitis.** Danger: **fatal overdose** with opioids taken more than 24 hours after the last dose'],
        ['**Disulfiram**', 'Drowsiness, flushing, tremor and nausea, foul body odour, sexual dysfunction. Rare: **psychosis**, dermatitis, neuritis, liver damage. Severe: **cardiovascular collapse, death**', '**With alcohol.** Pregnancy, breastfeeding. Hypertension; **heart, liver or kidney disease**; past stroke; **psychosis, impulsivity, suicide risk**']
      ] } },
      { title: 'Disulfiram: two traps', tip: 'Sensitivity to alcohol lasts **6 to 14 days** after the last tablet. The reaction is worse with tricyclics, MAOIs, antipsychotics, vasodilators and alpha or beta blockers.' },
      { title: 'Updated 2023: combine', note: '**ALC4 (new, strong):** offer **psychosocial and pharmacological treatment together** in alcohol dependence. The medicines reviewed were acamprosate, disulfiram and naltrexone; most trials against psychosocial treatment alone used **naltrexone**. If you cannot give both, give **one**. **Monitor side-effects** with all three. With disulfiram, also **teach the carer** about possible adverse events. The balance of benefit and harm in non-specialized settings is **unclear**.' },
      { title: 'Updated 2023: baclofen', note: '**ALC1 (conditional, moderate):** consider baclofen **after detoxification**, meaning withdrawal was completed **at least 3 days** before. The 2016 guide kept it mainly for **specialist settings**, for sedation and abuse risk. It is not registered for this use, so **explain risks and benefits**. **Taper it**: stopping can cause a mild, benzodiazepine-like withdrawal. The guideline gives **no dose**.' },
      { title: 'Updated 2023: stimulants', note: '**DRU2 (conditional): dexamphetamine, methylphenidate and modafinil are not recommended** for cocaine or stimulant use disorders, for safety reasons. Evidence was also too weak to support naltrexone, topiramate, mirtazapine or bupropion in non-specialized settings. During treatment for **methamphetamine** dependence, monitor carefully for **cardiovascular events and psychosis**. Prescribed stimulants raise the risk of psychosis in anyone who has had it before. Ask about **stressors** such as domestic abuse or unemployment.' }
    ], check: [
      { q: 'What is the acamprosate dose under 60 kg?', a: '2 tablets of 333 mg twice a day, for 12 months.' },
      { q: 'Which relapse-prevention medicine is dangerous in a person who uses opioids, and why?', a: 'Naltrexone. Its block wears off quickly, so opioids taken more than 24 hours after the last dose can cause fatal overdose.' },
      { q: 'A man on disulfiram stopped yesterday and wants to drink tomorrow. What do you tell him?', a: 'It is not safe. Sensitivity to alcohol continues for 6 to 14 days.' }
    ] },

    { id: 'special', title: 'Special populations', body: [
      '**Adolescents**',
      { ul: [
        'Explain **confidentiality**, and when parents would be told.',
        'Look for the **underlying issues**. They may not be able to put them into words.',
        'Open questions on **home, education and employment, eating, activities, drugs and alcohol, sexuality, safety, suicide and depression**.',
        'Check for other conditions (CMH).',
        'Change the **environment and activities**, not only the "problem" behaviour. Parents should know **where they are, with whom, doing what, and when they will be home**.'
      ] },
      '**Women: alcohol**',
      { ul: [
        '**Pregnant or planning pregnancy: no alcohol at all.** Even small amounts early in pregnancy can harm the fetus. Larger amounts can cause **fetal alcohol syndrome**.',
        '**Breastfeeding: no alcohol at all.** If she still drinks, limit it, and feed **before** drinking. Then wait about **2 hours per drink**, or use expressed milk.'
      ] },
      '**Women: drugs**',
      { ul: [
        'Drug use can disturb periods and make pregnancy **seem impossible**. Ensure **effective contraception**.',
        'Pregnant: support her to stop all illicit drugs. **Opioid dependent and pregnant: generally advise an opioid agonist such as methadone.**',
        '**Screen the baby for neonatal abstinence syndrome.** If due to opioids: low-dose opioids (such as **morphine**) or barbiturates.',
        'Breastfeeding: no illicit drugs. Support **exclusive breastfeeding for at least 6 months**, unless a specialist advises against it.'
      ] },
      { title: 'All mothers with harmful use and young children', tip: 'Offer whatever social support exists: extra postnatal visits, parenting training, and child care during medical visits.' }
    ], check: [
      { q: 'A breastfeeding mother had three drinks. About how long should she wait before the next feed?', a: 'About 6 hours, at 2 hours per drink, or use expressed milk. The advice is still not to drink at all.' },
      { q: 'What is the general advice for a pregnant woman dependent on opioids?', a: 'An opioid agonist such as methadone.' }
    ] },

    { id: 'followup', title: 'Follow-up', body: [
      { table: { head: ['Condition', 'How often'], rows: [
        ['**Harmful use**', 'In **1 month**, then as needed'],
        ['**Dependence**', '**Several times a week for 2 weeks**, then **weekly** in the first month. Improving: **monthly**, then as needed']
      ] } },
      '**At every visit:** quantity and frequency of use, mental and physical health, risk and protective factors (relationships, housing, work), and what leads to use and what follows from it.',
      { table: { head: ['Situation', 'What to do'], rows: [
        ['**Still using**', 'Strategies to reduce **harm** and use. Treat health problems. Detoxification or maintenance **if the person agrees**. **Frequent review and outreach**'],
        ['**Recently stopped, or now at a non-harmful level**', 'Consider **urine testing**. Positive feedback. **Relapse prevention medicine** for alcohol and opioid dependence. Psychosocial therapy and mutual help groups. Housing and work'],
        ['**Stopped long ago**', '**Occasional** urine testing. Positive feedback. Housing and work. Mutual help groups. **Less frequent review**']
      ] } },
      'Treat other medical problems at every stage.',
      { tip: 'With relapse prevention medicines, **drinking less and less often** can already count as a response, even without full abstinence.' }
    ], check: [
      { q: 'How often do you see a person with dependence in the first two weeks?', a: 'Several times a week.' },
      { q: 'The person is still using. Do you discharge them?', a: 'No. Review more often, reach out, and work on reducing harm.' }
    ] },

    { id: 'updates', title: 'What changed in 2023', body: [
      { table: { head: ['Topic', '2016 guide', '2023 guideline'], rows: [
        ['Baclofen', 'Can be used; best kept for specialist settings', '**Consider after detoxification** (ALC1: conditional, moderate)'],
        ['Medicine plus psychosocial treatment', 'Both listed, not tied together', '**Offer both together** (ALC4: new, strong, moderate)'],
        ['Structured psychosocial care for alcohol', 'If brief work fails', 'Should be considered (ALC2: conditional, low)'],
        ['Cannabis and stimulants', 'Brief intervention for harmful use', '**Screening and brief intervention** for adults who **use** (DRU1.1, DRU1.2: strong, very low). Referral if no response (DRU1.3: conditional, very low)'],
        ['Stimulant dependence: therapy', 'CBT and contingency management on a longer list', '**CBT and contingency management** should be offered (DRU3: strong, low)'],
        ['Stimulant dependence: medicine', 'None in the table', '**Dexamphetamine, methylphenidate, modafinil not recommended** (DRU2: conditional, low)'],
        ['Digital interventions', 'Not covered', 'Consider for alcohol (ALC3: new, conditional, low) and drugs (DRU4: new, conditional, very low)'],
        ['Recovery services', 'Peer groups, rehabilitation, housing and work support', 'A named set, **voluntary** (DRU5: new, conditional, low)']
      ] } },
      { tip: 'DRU1.1 and DRU1.2 are **strong with very low certainty**. The reason given is the public health benefit of finding more people who could gain from simple advice and referral.' }
    ], check: [
      { q: 'Which ALC recommendation is strong?', a: 'ALC4, combined psychosocial and pharmacological treatment.' },
      { q: 'Which three medicines does DRU2 advise against?', a: 'Dexamphetamine, methylphenidate and modafinil.' }
    ] },

    { id: 'beyond', title: 'Beyond mhGAP', body: [
      'These panels add detail from other books for comparison. They are **not part of the WHO guidance**. Where they differ from mhGAP, know which source you are quoting.',
      { beyond: { src: 'DSM-5-TR', title: 'One disorder, counted', from: 'From the DSM-5-TR Study Companion, chapter 16', items: [
        'DSM-5-TR has no "harmful use" or "dependence". It has **substance use disorder**: at least **2 of 11 criteria within 12 months**.',
        '**Mild 2 to 3, moderate 4 to 5, severe 6 or more.**',
        '**Early remission:** no criteria for at least 3 but less than 12 months. **Sustained:** 12 months or more. **Craving** is the one criterion that may remain.',
        'Tolerance and withdrawal from a medicine **taken as prescribed** do not count.',
        'Symptoms that last more than about **1 month** after stopping suggest an independent mental disorder.'
      ] } },
      { beyond: { src: 'Kaplan', title: 'Alcohol withdrawal by the clock', from: 'From Kaplan Study, chapter 4', items: [
        'Tremor **6 to 8 hours**, perceptual symptoms **8 to 12 hours**, seizures **12 to 24 hours**, delirium tremens **within 72 hours**.',
        'Untreated delirium tremens: about **20% mortality**.',
        '**Alcoholic hallucinosis**: threatening voices with a **clear sensorium**. In delirium the sensorium is clouded.',
        'Antipsychotics can **lower the seizure threshold** in withdrawal. mhGAP also gives diazepam first.',
        '**Korsakoff syndrome**: anterograde amnesia in an alert person, with or without confabulation. Only about 20% recover.',
        'No response to thiamine: think of **pellagra** (niacin).'
      ] } },
      { beyond: { src: 'Kaplan', title: 'Doses that differ from mhGAP', from: 'From Kaplan Study, chapter 4', items: [
        '**Disulfiram:** 250 mg a day (mhGAP 200 to 400 mg).',
        '**Methadone, withdrawal:** start 20 to 30 mg, no more than 40 mg in the first 24 hours (mhGAP 20 mg, or 15 to 20 mg in Protocol 4).', '**Methadone, maintenance:** 80 to 120 mg a day (mhGAP starts at 10 to 20 mg and gives no target).',
        '**Buprenorphine:** start about 12 hours after a short-acting opioid (mhGAP: at least 8 hours after heroin).',
        '**Naloxone:** no response after 4 to 5 mg in total suggests a cause other than opioids. It is **short-acting**, so redose.',
        '**Benzodiazepine overdose** can be reversed with **flumazenil**. mhGAP does not mention it.'
      ] } },
      { beyond: { src: 'Stahl', title: 'How the medicines work', from: 'From the Stahl Study Companion, chapter 13', items: [
        '**Naltrexone** blocks the **mu-opioid receptor**, which carries part of the reward from alcohol.',
        '**Acamprosate** dampens **glutamate**: "artificial alcohol" for the brain in withdrawal.',
        '**Disulfiram** irreversibly blocks **aldehyde dehydrogenase**, so acetaldehyde builds up.',
        '**Methadone** is a full mu agonist. **Buprenorphine** is a **partial** agonist, which is why it can precipitate withdrawal.',
        'After drug-free rehabilitation, **60 to 80%** relapse to opioids within a month.'
      ] } },
      { beyond: { src: 'Stahl', title: 'Tobacco: what mhGAP leaves out', from: 'From the Stahl Study Companion, chapter 13, and Kaplan Study, chapter 4', items: [
        'mhGAP asks everyone about tobacco but its table has **no medicine** for it.',
        '**Varenicline**: partial agonist at the **alpha-4 beta-2** nicotinic receptor, with 3 to 4 times the quit rate of placebo.',
        '**Nicotine replacement** roughly doubles quit rates. **Bupropion** is another option; avoid it with seizures or eating disorders.'
      ] } }
    ], check: [
      { q: 'How many DSM-5-TR criteria make a severe substance use disorder?', a: '6 or more of 11, within 12 months.' },
      { q: 'How do you tell alcoholic hallucinosis from delirium tremens?', a: 'In alcoholic hallucinosis the sensorium is clear. In delirium tremens it is clouded.' }
    ] }
  ]
});

MG.add('sub', 'highyield', [
  { h: 'Definitions', items: [
    'Harmful use has **damaged health**. Hazardous use has **raised the risk** only.',
    'Dependence: **craving and loss of control**, often with tolerance and withdrawal.',
    'Withdrawal symptoms are the **opposite** of the effects of the substance.'
  ] },
  { h: 'Sedated', items: [
    'Unexplained **drowsiness and slow breathing**: suspect sedative overdose.',
    'ABC, oxygen, on the side. **No fluids by mouth.**',
    'Pinpoint pupils: **opioid overdose**. **Naloxone 0.4 to 2 mg** i.v., i.m., s.c. or intranasal.',
    'No response in **2 minutes**: second dose. Response: observe **1 to 2 hours**.'
  ] },
  { h: 'Agitated', items: [
    'Alcohol or sedative withdrawal: **diazepam 10 to 20 mg**. Alcohol: add **thiamine 100 mg daily for 5 days**.',
    'Withdrawal with **seizures or delirium**: diazepam first, then hospital. **Other serious illness**: hospital at once.',
    'Stimulants: **diazepam 5 to 10 mg**, titrated (emergency pages), or **10 to 20 mg** (agitation page, medicine table). **Chest pain** or arrhythmia: hospital.',
    'Stimulant **psychosis**, or severe withdrawal **delirium**, not responding to diazepam: **haloperidol 1 to 2.5 mg** p.o. or i.m.',
    'Opioid withdrawal: **methadone 20 mg** or **buprenorphine 4 to 8 mg**.'
  ] },
  { h: 'Confused', items: [
    'First exclude **head trauma, hypoglycaemia, infection, hepatic encephalopathy, stroke**.',
    'Wernicke\'s: heavy drinking plus **nystagmus, ophthalmoplegia or ataxia**.',
    'Treat with **thiamine 100 to 500 mg i.v. or i.m., 2 to 3 times a day, 3 to 5 days**.',
    'Always give **thiamine before glucose**.'
  ] },
  { h: 'Dependence patterns', items: [
    'Alcohol: more than **6 standard drinks** at a time, and **daily**.',
    'Cannabis: at least **1 g daily**. Tobacco: **several times a day**, from the morning.'
  ] },
  { h: 'Withdrawal protocols', items: [
    'Alcohol: diazepam up to **40 mg a day for 3 to 7 days**. Hospital: up to **120 mg a day for the first 3 days**.',
    'Liver disease or older age: **5 to 10 mg** once, or **oxazepam**.',
    'Opioids: **maintenance** generally beats detoxification.',
    'Buprenorphine: wait **8 hours** after heroin, **24 to 48 hours** after methadone.',
    'Benzodiazepines: long-acting, taper over **8 to 12 weeks**.'
  ] },
  { h: 'Preventing alcohol relapse', items: [
    'Acamprosate **666 mg 3 times a day**; under 60 kg, **twice a day**. Not in **severe kidney** or liver disease.',
    'Naltrexone **50 mg a day**. **7 days** free of opioids. Not in **liver failure or acute hepatitis**.',
    'Disulfiram **200 to 400 mg a day**. Alcohol still dangerous **6 to 14 days** after stopping.',
    'Baclofen (2023): consider **after detoxification**; **taper** it.'
  ] },
  { h: '2023 in one glance', items: [
    'Strong: **combined treatment** (ALC4), **brief intervention** for cannabis and stimulants (DRU1.1, 1.2), **CBT and contingency management** (DRU3).',
    'Not recommended for stimulants: **dexamphetamine, methylphenidate, modafinil** (DRU2).',
    'Digital tools: an **addition**, never a replacement.'
  ] },
  { h: 'Special groups and follow-up', items: [
    'Pregnant and opioid dependent: **opioid agonist such as methadone**.',
    'Breastfeeding: **no alcohol**. If she still drinks, feed first, then wait **2 hours per drink**.',
    'Harmful use: see in **1 month**. Dependence: **several times a week** for 2 weeks.'
  ] }
]);

MG.add('sub', 'helper', {
  source: 'mhGAP Intervention Guide 2.0, Disorders due to substance use (pages 107 to 129), in the app\'s own words, with 2023 guideline notes',
  stages: [['emergency', 'Emergency', 'e1'], ['assess', 'Assess', 'a1'], ['manage', 'Manage', 'm1'], ['follow', 'Follow-up', 'f1']],
  nodes: {
    e1: { short: 'Sedated', q: 'Does the person appear sedated?', hint: 'Suspect overdose with unexplained drowsiness and slow breathing.', opts: [['Yes', 'eAbc'], ['No', 'e4']] },
    eAbc: { title: 'Suspect sedative intoxication', tone: 'warn', items: ['**Airway, breathing, circulation.**', 'Start **respiratory support**. Give **oxygen**.', 'Think of alcohol, opioids and other sedatives.'], next: [['Next: how responsive?', 'e2']] },
    e2: { short: 'Barely responsive or in respiratory failure', q: 'Is the person minimally responsive, unresponsive, or in respiratory failure?', opts: [['Yes', 'eSup'], ['No', 'e3']] },
    eSup: { title: 'Supportive care', tone: 'warn', items: ['Monitor **vital signs**. Oxygen if available.', 'Lay the person **on the side** to prevent aspiration.', 'Consider i.v. rehydration. **Nothing by mouth while sedated.**', 'Observe until fully recovered or taken to hospital.'], next: [['Next: check the pupils', 'e3']] },
    e3: { short: 'Pupils', q: 'What are the pupils like?', opts: [['Pinpoint', 'eOp'], ['Normal', 'eNorm']] },
    eOp: { title: 'Suspect opioid overdose', tone: 'warn', items: ['**Naloxone 0.4 to 2 mg**, i.v., i.m., intranasal or subcutaneous.', '**Continue respiratory support.**'], next: [['Check at 2 minutes', 'eNal']] },
    eNorm: { title: 'Opioid overdose less likely', tone: 'warn', items: ['Consider overdose of **alcohol or other sedatives**.', 'Look for **head injury, infection and hypoglycaemia**, and treat what you find.', 'The 2016 flowchart still goes on to **naloxone 0.4 to 2 mg** with respiratory support.'], next: [['Check at 2 minutes', 'eNal']] },
    eNal: { short: 'Responded to naloxone', q: 'Did the person respond to naloxone within 2 minutes?', opts: [['Yes', 'eObs'], ['No', 'eSec']] },
    eObs: { title: 'Observe for 1 to 2 hours', tone: 'warn', items: ['**Repeat naloxone** as needed.', 'Keep resuscitating and observing until **fully recovered or in hospital**.'], next: [['Next: agitated?', 'e4']] },
    eSec: { title: 'Give a second dose', tone: 'warn', items: ['**Naloxone again**, with respiratory support.', 'Look again for another cause: other sedatives, head injury, infection, hypoglycaemia.', 'Observe until **fully recovered or in hospital**.'], next: [['Next: agitated?', 'e4']] },
    e4: { short: 'Overstimulated, anxious or agitated', q: 'Does the person appear overstimulated, anxious or agitated?', opts: [['Yes', 'e5'], ['No', 'e6']] },
    e5: { short: 'What happened', q: 'Which of these fits?', opts: [['Stopped alcohol or sedatives: tremor, sweating, vomiting, raised pulse and BP', 'e5a'], ['Used stimulants: dilated pupils, racing thoughts, raised pulse and BP', 'eStim'], ['Stopped opioids: dilated pupils, aches, cramps, diarrhoea, runny eyes and nose', 'eOw'], ['None of these', 'eOther']] },
    e5a: { short: 'Danger signs in withdrawal', q: 'Suspect alcohol or benzodiazepine withdrawal. Is any of these present?', list: ['Serious medical problem: hepatic encephalopathy, gastrointestinal bleeding, head injury', 'Seizures', 'Delirium'], opts: [['Yes', 'eWdH'], ['No', 'eWd']] },
    eWdH: { title: 'Transfer immediately to a hospital', tone: 'warn', items: ['**Seizures or delirium: diazepam 10 to 20 mg** p.o., i.v. or rectally **first**.', 'Severe delirium not responding: antipsychotic such as **haloperidol 1 to 2.5 mg** p.o. or i.m., while diazepam continues for the other withdrawal signs.', '**Other serious medical problem: transfer at once.** Benzodiazepines need great caution in hepatic encephalopathy.', 'Alcohol: **thiamine**, before any glucose.'], links: [['Emergency step 2', '#/m/sub/guide/agitated']], next: [['Next: confused?', 'e6']] },
    eWd: { title: 'Manage withdrawal', tone: 'warn', items: ['Tremors, sweating or vital sign changes: **diazepam 10 to 20 mg p.o.**', 'Transfer to a hospital or detoxification facility if possible.', 'Observe, and **repeat** while signs continue.', '**Alcohol only: thiamine 100 mg daily for 5 days.**'], next: [['Next: confused?', 'e6']] },
    eStim: { title: 'Suspect acute stimulant intoxication', tone: 'warn', items: ['**Diazepam**, two doses in print: **5 to 10 mg** p.o., i.v. or rectally, titrated until calm and lightly sedated (emergency pages), or **10 to 20 mg**, repeated as needed (agitation page, p.o.; medicine table, every 2 hours).', 'Psychosis not responding: consider **haloperidol 1 to 2.5 mg** p.o. or i.m. If it persists, go to PSY.', '**Chest pain, tachyarrhythmia or neurological signs: transfer to hospital.**', 'Afterwards, watch for **suicidal thoughts**.'], links: [['Agitation steps (PSY)', '#/m/psy/guide/agitation']], next: [['Next: confused?', 'e6']] },
    eOw: { title: 'Suspect acute opioid withdrawal', tone: 'warn', items: ['**Methadone 20 mg**, plus 5 to 10 mg after 4 hours if needed.', 'Or **buprenorphine 4 to 8 mg**, with another dose after 12 hours if needed. Only once withdrawal signs are present.', 'Neither available: **morphine sulphate 10 to 20 mg**, plus 10 mg if needed. Consider clonidine or lofexidine.', 'Once stable, go to the management protocols.'], next: [['Next: confused?', 'e6'], ['Stable: manage', 'm1']] },
    eOther: { title: 'Rule out other causes', tone: 'warn', items: ['Look for **other medical causes**.', 'Look for other **priority MNS conditions**.'], links: [['Master Chart lookup', '#/chart']], next: [['Next: confused?', 'e6']] },
    e6: { short: 'Confused', q: 'Does the person appear confused?', opts: [['Yes', 'e7'], ['No', 'a1']] },
    e7: { short: 'Medical cause of confusion', q: 'Is there a medical condition that might explain the confusion?', list: ['Head trauma', 'Hypoglycaemia', 'Pneumonia or another infection', 'Hepatic encephalopathy', 'Stroke'], opts: [['Yes', 'ePhys'], ['No', 'e8']] },
    ePhys: { title: 'Manage it and refer to hospital', tone: 'warn', items: ['Treat the physical condition.', '**Refer the person to hospital.**', 'Heavy drinker? Give **thiamine before glucose**.', 'Heavy drinker with **nystagmus, ophthalmoplegia or ataxia**: treat for Wernicke\'s encephalopathy too, **thiamine 100 to 500 mg i.v. or i.m., 2 to 3 times a day, for 3 to 5 days**.'] },
    e8: { short: 'What fits the confusion', q: 'Which of these fits best?', hint: 'More than one can be present. Come back for the others.', opts: [['Stopped drinking or sedatives in the last week', 'eDel'], ['Heavy drinking in the last few days, with nystagmus, ophthalmoplegia or ataxia', 'eWer'], ['Stimulants in the last few days, dilated pupils, erratic', 'eStim2'], ['None of these', 'eOther2']] },
    eDel: { title: 'Suspect withdrawal delirium', tone: 'warn', items: ['**Transfer to hospital.**', '**Diazepam first: 10 to 20 mg**, for delirium and for tremors, sweating or vital sign changes.', 'Delirium severe and not responding: antipsychotic such as **haloperidol 1 to 2.5 mg** p.o. or i.m.', 'Alcohol: check for Wernicke\'s encephalopathy as well.'], next: [['Once managed: assess', 'a1']] },
    eWer: { title: 'Suspect Wernicke\'s encephalopathy', tone: 'warn', items: ['**Thiamine 100 to 500 mg i.v. or i.m., 2 to 3 times a day, for 3 to 5 days.**', '**Transfer to hospital.**', '**Thiamine before glucose.**'], next: [['Once managed: assess', 'a1']] },
    eStim2: { title: 'Suspect stimulant intoxication', tone: 'warn', items: ['**Diazepam**, two doses in print: **5 to 10 mg** p.o., i.v. or rectally, titrated until calm and lightly sedated (emergency pages), or **10 to 20 mg**, repeated as needed (agitation page, p.o.; medicine table, every 2 hours).', 'Psychosis not responding: consider **haloperidol 1 to 2.5 mg** p.o. or i.m.', 'If psychosis persists, go to PSY.', '**Chest pain, tachyarrhythmia or neurological signs: transfer to hospital.**'], links: [['Psychoses (PSY)', '#/m/psy']], next: [['Once managed: assess', 'a1']] },
    eOther2: { title: 'Look again for a cause', tone: 'warn', items: ['Confusion needs an explanation. Examine again for a **medical cause**.', 'Refer to hospital if it is not clear.', 'Older person: think of delirium on top of **dementia** (DEM).'], links: [['Dementia', '#/m/dem']] },

    a1: { short: 'Uses substances', q: 'Does the person use substances?', list: ['Ask everyone: tobacco, alcohol, psychoactive prescription medicines', 'Consider: cannabis and other substances'], opts: [['Yes', 'a2'], ['No', 'rNone']] },
    rNone: { title: 'No substance use', tone: 'stop', items: ['Stress the **health benefits of not using** psychoactive substances.', 'Leave the module.'], links: [['Master Chart lookup', '#/chart']] },
    a2: { short: 'Harmful use', q: 'Is the use harmful? Check each substance: how often, how much, and any problems.', list: ['Injuries, accidents, driving while intoxicated', 'Injecting, sharing or reusing needles', 'Relationship problems, violence', 'Risky or regretted sex while intoxicated', 'Legal or financial problems', 'Poor care of children, poor performance at school, work or home'], opts: [['Yes', 'a3h'], ['No', 'a3n']] },
    a3h: { short: 'Dependence', q: 'Is dependence likely?', list: ['High levels of frequent use', 'Strong craving or compulsion', 'Hard to control use despite the harm', 'Tolerance, and withdrawal on stopping'], hint: 'Suggestive: more than 6 standard drinks at a time and daily; 1 g or more of cannabis daily; tobacco several times a day; more pills than prescribed.', opts: [['Yes', 'a4d'], ['No', 'a4h']] },
    a3n: { short: 'Dependence', q: 'No harm reported. Is dependence likely all the same?', list: ['High levels of frequent use', 'Strong craving or compulsion', 'Hard to control use despite the risks', 'Tolerance, and withdrawal on stopping'], opts: [['Yes', 'a4d'], ['No', 'rEdu']] },
    rEdu: { title: 'Neither harmful nor dependent', tone: 'go', items: ['**Psychoeducation** on the risks of different levels of use.', 'Leave the module.'], note: 'Adult using cannabis or a psychostimulant: offer a brief intervention even without harm (DRU1.1 and DRU1.2, strong).', links: [['DRU1.1', '#/recs/DRU1.1'], ['DRU1.2', '#/recs/DRU1.2']] },
    a4d: { short: 'Imminent suicide risk', q: 'Dependence is likely. Is there an imminent risk of suicide?', opts: [['Yes', 'rSuiD'], ['No', 'mDep']] },
    a4h: { short: 'Imminent suicide risk', q: 'This is harmful use. Is there an imminent risk of suicide?', opts: [['Yes', 'rSuiH'], ['No', 'mHarm']] },
    rSuiD: { title: 'Manage the suicide risk first', tone: 'warn', items: ['Use the **Self-harm and suicide module (SUI)** before continuing.'], links: [['Self-harm and suicide', '#/m/sui/helper']], next: [['Risk managed: Protocol 2', 'mDep']] },
    rSuiH: { title: 'Manage the suicide risk first', tone: 'warn', items: ['Use the **Self-harm and suicide module (SUI)** before continuing.'], links: [['Self-harm and suicide', '#/m/sui/helper']], next: [['Risk managed: Protocol 1', 'mHarm']] },

    m1: { short: 'Pattern of use', q: 'What did the assessment show?', opts: [['Harmful use, not dependent', 'mHarm'], ['Dependence', 'mDep']] },
    mHarm: { title: 'Protocol 1: harmful use', items: ['**Psychoeducation**: this pattern is harming health.', '**Motivational interviewing** on the reasons for use.', 'Advise **stopping, or a non-harmful level if one exists**. Offer support. Ask if they are ready.', 'Strategies to reduce use and harm.', 'Food, housing and employment.', 'Follow up in **1 month**.'], links: [['Motivational interviewing', '#/m/sub/guide/psychosocial']], next: [['Next: special groups', 'mSp']] },
    mDep: { short: 'Substance', q: 'Protocol 2: dependence. On which substance?', hint: 'More than one? Work through each. Alcohol and benzodiazepines are the ones where sudden stopping can kill.', opts: [['Alcohol', 'mAl'], ['Opioids', 'mOp'], ['Benzodiazepines', 'mBz'], ['Cocaine or another stimulant', 'mSti'], ['Cannabis, tobacco or another substance', 'mOth']] },
    mAl: { short: 'High risk of severe withdrawal', q: 'Planning to stop alcohol. Is any of these present?', list: ['Past severe withdrawal, with seizures or delirium', 'Other significant medical or psychiatric problems', 'Withdrawal within 6 hours of the last drink', 'Failed outpatient attempts', 'Homeless or without social support'], opts: [['Yes', 'mAlIn'], ['No', 'mAlOut']] },
    mAlIn: { title: 'Protocol 3: inpatient detoxification preferred', tone: 'warn', items: ['**Thiamine 100 mg a day by mouth**, and always **before glucose**.', 'Fluids, potassium, magnesium. Quiet room, lit at night.', '**Diazepam**: start with up to 40 mg a day. In hospital it can be given hourly, up to **120 mg a day for the first 3 days**, with frequent assessment.', 'Liver disease or older person: **5 to 10 mg** once first, or **oxazepam**.', 'Caution in respiratory disease and hepatic encephalopathy.'], links: [['Alcohol withdrawal', '#/m/sub/guide/alcohol']], next: [['Next: prevent relapse', 'mRel']] },
    mAlOut: { title: 'Protocol 3: outpatient detoxification is possible', items: ['**Thiamine 100 mg a day by mouth.**', '**Diazepam** up to **10 mg four times a day** for **3 to 7 days**, reduced as symptoms improve. Monitor often.', 'Liver disease or older person: **5 to 10 mg** once first, or **oxazepam**.', 'Caution in respiratory disease and hepatic encephalopathy.', 'No driving, no other sedatives. Supervise dosing.', '**Seizure or confusion: hospital.**'], links: [['Alcohol withdrawal', '#/m/sub/guide/alcohol']], next: [['Next: prevent relapse', 'mRel']] },
    mRel: { title: 'Prevent relapse to alcohol', items: ['**Acamprosate** 666 mg 3 times a day for 12 months (under 60 kg, twice a day; moderate kidney disease, 333 mg 3 times a day). Not in severe kidney disease or liver disease.', '**Naltrexone** 50 mg a day for 6 to 12 months. Not with opioids (in opioid dependence, 7 days free of them first), liver failure or acute hepatitis.', '**Disulfiram** 200 to 400 mg a day. Never with alcohol, in pregnancy or breastfeeding, or with hypertension, heart, liver or kidney disease, past stroke, psychosis, impulsivity or suicide risk.'], note: '**Offer medicine and psychosocial treatment together** (ALC4, strong). Baclofen should be considered after detoxification (ALC1, conditional); taper it.', links: [['Medicine tables', '#/m/sub/guide/medicines'], ['ALC4', '#/recs/ALC4'], ['ALC1', '#/recs/ALC1']], next: [['Next: for every dependence', 'mAll']] },
    mOp: { short: 'Maintenance available and suitable', q: 'Is opioid agonist maintenance treatment available and suitable?', hint: 'It is generally more effective than detoxification. It needs a regulated national framework.', opts: [['Yes', 'mOat'], ['No', 'mOw']] },
    mOat: { title: 'Protocol 5: maintenance treatment', tone: 'go', items: ['**Methadone**: start 10 to 20 mg, plus 10 mg if needed, then up by 5 to 10 mg every few days.', 'Or **buprenorphine**: start 4 to 8 mg, up by 4 to 8 mg a day. Wait for withdrawal signs first.', 'Aim: no withdrawal, no illicit opioids.', '**Daily, supervised** doses.', '**Naloxone for the family** to keep.'], links: [['Medicine tables', '#/m/sub/guide/medicines']], next: [['Next: for every dependence', 'mAll']] },
    mOw: { title: 'Protocol 4: planned opioid withdrawal', tone: 'warn', items: ['**Pregnant: generally use an opioid agonist such as methadone instead** (Protocol 5).', 'Warn first: **tolerance falls**, so the usual dose can later cause **overdose**.', 'Have a rehabilitation or psychosocial plan in place.', '**Buprenorphine** 4 to 16 mg a day sublingually for 3 to 14 days. Wait at least **8 hours** after heroin, **24 to 48 hours** after methadone.', 'Or **methadone** 15 to 20 mg, up to 30 mg a day, tapered over 3 to 10 days.', 'Neither available: **clonidine or lofexidine**, watching blood pressure.', '**Naloxone for the family** to keep.'], links: [['Opioid protocols', '#/m/sub/guide/opioid']], next: [['Next: for every dependence', 'mAll']] },
    mBz: { short: 'Severe, uncontrolled withdrawal', q: 'Is there severe, uncontrolled withdrawal?', hint: 'It can follow a sudden or unplanned stop.', opts: [['Yes', 'mBzH'], ['No', 'mBzT']] },
    mBzH: { title: 'Hospitalize and consult a specialist now', tone: 'warn', items: ['A specialist starts **high-dose benzodiazepine sedation**.', 'Watch for **seizures and delirium**.'], next: [['Next: for every dependence', 'mAll']] },
    mBzT: { title: 'Protocol 6: gradual taper', items: ['Switch to a **long-acting** benzodiazepine.', 'Taper over **8 to 12 weeks**, with psychosocial support and supervised dispensing.', 'Faster only as an **inpatient**.'], next: [['Next: for every dependence', 'mAll']] },
    mSti: { title: 'Stimulant dependence', items: ['Advise **stopping completely**. Strategies to reduce use and harm.', 'Watch for **depression and suicidal thoughts** after stopping.', 'Treat other conditions, ideally after **2 to 3 weeks** of abstinence.', 'Peer groups or rehabilitation. Food, housing and work.'], note: 'Offer **CBT and contingency management** (DRU3, strong). **Dexamphetamine, methylphenidate and modafinil are not recommended** (DRU2).', links: [['DRU3', '#/recs/DRU3'], ['DRU2', '#/recs/DRU2']], next: [['Next: for every dependence', 'mAll']] },
    mOth: { title: 'Other substances', items: ['Advise **stopping completely**, and offer support.', 'Strategies to reduce use and harm.', 'Treat other conditions, ideally after **2 to 3 weeks** of abstinence.', 'Peer groups or rehabilitation. Food, housing and work.'], note: 'Cannabis: at least one brief intervention session (DRU1.1, strong). No response: consider specialist referral (DRU1.3).', links: [['DRU1.1', '#/recs/DRU1.1'], ['DRU1.3', '#/recs/DRU1.3']], next: [['Next: for every dependence', 'mAll']] },
    mAll: { title: 'For every dependence', items: ['**Psychoeducation**, and a **brief intervention** to bring the person into treatment.', 'Treat withdrawal symptoms as they come. Watch for **depression and suicide risk**.', '**Detoxification or inpatient care** if needed.', 'Brief work not enough: consider **6 to 12 weeks or more** of structured therapy.', 'Support the family.'], note: 'Drug dependence: consider voluntary recovery-oriented services (DRU5, conditional).', links: [['Psychosocial interventions', '#/m/sub/guide/psychosocial']], next: [['Next: special groups', 'mSp']] },
    mSp: { short: 'Special group', q: 'Does one of these apply?', opts: [['Adolescent', 'mAdo'], ['Pregnant, or could become pregnant', 'mPreg'], ['Breastfeeding', 'mBf'], ['Injects drugs', 'mInj'], ['None of these', 'f1']] },
    mAdo: { title: 'Adolescent', items: ['Explain **confidentiality** and its limits.', 'Open questions: home, school, eating, activities, drugs, sexuality, safety, suicide.', 'Change the **environment and activities**. Parents know where, with whom, doing what, and until when.', 'Other conditions: go to CMH.'], links: [['Child and adolescent module', '#/m/cmh']], next: [['Another group applies', 'mSp'], ['Go to follow-up', 'f1']] },
    mPreg: { title: 'Pregnant, or could become pregnant', tone: 'warn', items: ['Pregnant or planning: **no alcohol at all**, no illicit drugs.', '**Opioid dependent and pregnant: generally an opioid agonist such as methadone.**', 'Not planning pregnancy: ensure **effective contraception**. Drug use can hide fertility.', 'No **disulfiram** in pregnancy. Avoid **clonidine**.', 'Screen the newborn for **neonatal abstinence syndrome**.'], next: [['Another group applies', 'mSp'], ['Go to follow-up', 'f1']] },
    mBf: { title: 'Breastfeeding', tone: 'warn', items: ['**No alcohol, no illicit drugs.**', 'Still drinks: feed first, then wait **2 hours per drink**, or use expressed milk.', 'Support exclusive breastfeeding for **at least 6 months**, unless a specialist advises against it.', 'No **disulfiram**. Avoid **clonidine**.', 'Offer extra postnatal visits and parenting support.'], next: [['Another group applies', 'mSp'], ['Go to follow-up', 'f1']] },
    mInj: { title: 'Injects drugs', tone: 'warn', items: ['Sterile equipment **every time**, never shared. Needle and syringe programme.', 'Offer testing for **HIV, hepatitis B and C** at least once a year. Hepatitis B vaccine. Condoms.', 'Inspect the injection sites. Low threshold for **TB** screening.', 'Opioids: **naloxone for the family**.'], links: [['Reducing harm', '#/m/sub/guide/harm']], next: [['Another group applies', 'mSp'], ['Go to follow-up', 'f1']] },

    f1: { short: 'Current use', q: 'What is the person\'s use now?', hint: 'Harmful use: see in 1 month. Dependence: several times a week for 2 weeks, then weekly in the first month, then monthly once improving, and as needed. Each time, review use, health, risks and supports.', opts: [['Still using', 'fOn'], ['Recently stopped, or now at a non-harmful level', 'fRec'], ['Stopped, or non-harmful, for a long time', 'fLong']] },
    fOn: { title: 'Ongoing use', tone: 'warn', items: ['Strategies to reduce **harm**, then use.', 'Treat health problems.', '**Detoxification or maintenance** if the person agrees.', '**Frequent review and outreach.**'], links: [['Reducing harm', '#/m/sub/guide/harm']], next: [['Back to management', 'm1']] },
    fRec: { title: 'Recent change', tone: 'go', items: ['Consider **urine testing**. Give **positive feedback**.', 'Treat other medical problems.', 'Consider **relapse prevention medicine** for alcohol and opioid dependence.', 'Consider psychosocial therapy and **mutual help groups**.', 'Support **housing and employment**.'], links: [['Medicine tables', '#/m/sub/guide/medicines']] },
    fLong: { title: 'Long-term change', tone: 'go', items: ['**Occasional** urine testing. Positive feedback.', 'Support housing and employment.', 'Treat other medical problems.', 'Encourage **mutual help groups**.', '**Less frequent** review.'] }
  }
});

MG.add('sub', 'cards', {
  core: [
    { id: 'k01', tag: 'Definition', q: 'Define harmful use.', a: 'A pattern of psychoactive substance use that damages health, physical (such as liver disease) or mental (such as depressive episodes).' },
    { id: 'k02', tag: 'Definition', q: 'What characterizes dependence?', a: 'The substance takes priority over behaviours that once mattered more, with strong craving and loss of control. High use and withdrawal are common.' },
    { id: 'k03', tag: 'Emergency', q: 'What are the three emergency questions?', a: 'Does the person appear sedated? Overstimulated, anxious or agitated? Confused?' },
    { id: 'k04', tag: 'Overdose', q: 'Which triad suggests opioid overdose?', a: 'Unresponsive or minimally responsive, slow breathing, pinpoint pupils.' },
    { id: 'k05', tag: 'Overdose', q: 'What is the care of a sedated person who barely responds?', a: 'Respiratory support, oxygen, on the side, vital signs, consider i.v. fluids, nothing by mouth. Observe until recovered or in hospital.' },
    { id: 'k06', tag: 'Protocols', q: 'Name the six protocols in the module.', a: 'Harmful use, dependence, alcohol withdrawal, opioid withdrawal, opioid agonist maintenance, benzodiazepine withdrawal.' },
    { id: 'k07', tag: 'Alcohol', q: 'Which findings predict severe alcohol withdrawal?', a: 'Past severe withdrawal with seizures or delirium, other significant illness, features within 6 hours of the last drink, failed outpatient attempts, homelessness or no support.' },
    { id: 'k08', tag: 'Alcohol', q: 'Why is thiamine given before glucose?', a: 'Glucose first can precipitate Wernicke\'s encephalopathy.' },
    { id: 'k09', tag: 'Opioids', q: 'What must a person be told before opioid withdrawal?', a: 'What to expect and for how long, and that tolerance falls, so going back to the usual dose raises the risk of overdose.' },
    { id: 'k10', tag: 'Opioids', q: 'What does opioid agonist maintenance treatment achieve?', a: 'Less illicit drug use, HIV spread, mortality and crime, and better physical health, mental health and social functioning.' },
    { id: 'k11', tag: 'Benzodiazepines', q: 'How is planned benzodiazepine withdrawal done?', a: 'Switch to a long-acting benzodiazepine and taper over 8 to 12 weeks with psychosocial support. Faster only as an inpatient.' },
    { id: 'k12', tag: 'Interviewing', q: 'What do you avoid in motivational interviewing?', a: 'Arguing, criticizing, showing surprise, and forcing the person to say what they think is expected.' },
    { id: 'k13', tag: 'Harm reduction', q: 'What should the family of a person who uses opioids be given?', a: 'Intramuscular or intranasal naloxone, to use while waiting for help or on the way to hospital.' },
    { id: 'k14', tag: 'Harm reduction', q: 'What do you offer a person who injects drugs?', a: 'Sterile equipment, blood-borne virus testing at least yearly, hepatitis B vaccination, condoms, and treatment for HIV and hepatitis.' },
    { id: 'k15', tag: 'Pregnancy', q: 'What is advised for a pregnant woman dependent on opioids?', a: 'Generally an opioid agonist such as methadone. Screen the baby for neonatal abstinence syndrome.' },
    { id: 'k16', tag: 'Follow-up', q: 'How often is a person with dependence seen?', a: 'Several times a week for the first two weeks, weekly in the first month, then monthly once improving, and as needed after that.' }
  ],
  recs: [
    { id: 'r01', tag: 'ALC1', q: 'What does ALC1 say about baclofen?', a: 'It should be considered for adults with alcohol dependence after detoxification.', why: 'Conditional, moderate certainty. The 2016 guide kept it mainly for specialist settings.' },
    { id: 'r02', tag: 'ALC1', q: 'What does "post-detoxification" mean in ALC1, and how is baclofen stopped?', a: 'Withdrawal management was completed at least three days before. Baclofen is reduced gradually, because stopping can cause a mild benzodiazepine-like withdrawal.' },
    { id: 'r03', tag: 'ALC2', q: 'What does ALC2 recommend, and is one type of therapy better?', a: 'Structured, standardized psychosocial interventions should be considered for alcohol dependence. It is uncertain whether any particular type works better.', why: 'Conditional, low certainty.' },
    { id: 'r04', tag: 'ALC4', q: 'Which ALC recommendation is strong?', a: 'ALC4: combined psychosocial and pharmacological interventions should be offered for adults with alcohol dependence.', why: 'New in 2023. Moderate certainty.' },
    { id: 'r05', tag: 'ALC3, DRU4', q: 'What conditions apply to digital interventions?', a: 'They should not replace other care, and must ensure informed consent, safety, confidentiality, privacy and security.', why: 'Both conditional and new. Low certainty for alcohol, very low for drugs.' },
    { id: 'r06', tag: 'DRU1', q: 'Who should be offered screening and brief intervention in DRU1?', a: 'Adults using cannabis (DRU1.1) and adults using psychostimulants (DRU1.2).', why: 'Strong, very low certainty.' },
    { id: 'r07', tag: 'DRU1', q: 'What are the three parts of the brief intervention in DRU1?', a: 'At least one session, with individualized feedback and advice on reducing or stopping, and the offer of follow-up care.' },
    { id: 'r08', tag: 'DRU1.3', q: 'Brief intervention for cannabis did not work. What next?', a: 'Consider referral for specialist intervention.', why: 'Conditional, very low certainty.' },
    { id: 'r09', tag: 'DRU2', q: 'Which medicines are not recommended for cocaine or stimulant use disorders?', a: 'Dexamphetamine, methylphenidate and modafinil, for safety reasons.', why: 'Conditional, low certainty.' },
    { id: 'r10', tag: 'DRU3', q: 'Which psychosocial interventions should be offered in stimulant dependence?', a: 'Cognitive behavioural therapy and contingency management.', why: 'Strong, low certainty.' },
    { id: 'r11', tag: 'DRU5', q: 'Which recovery-oriented services does DRU5 name?', a: 'Case management, long-term residential and continuing community care, occupation-based therapies, and peer support groups, all voluntary.', why: 'New. Conditional, low certainty.' },
    { id: 'r12', tag: 'DRU1', q: 'What must you think about before screening an adult for drug use?', a: 'Local rules: in some places a positive result may be passed to the police or other authorities. Screen with informed consent and confidentiality, where assessment, treatment or referral can follow.' },
    { id: 'r13', tag: 'DRU, ethics', q: 'Name four ethical standards for drug treatment in the 2023 guideline.', a: 'Informed consent before treatment, the right to withdraw at any time, strict confidentiality of records, and no humiliating or degrading interventions.' },
    { id: 'r14', tag: 'DRU2', q: 'Which two complications do you monitor for during treatment of methamphetamine dependence?', a: 'Cardiovascular events and psychosis.' }
  ],
  dx: [
    { id: 'd01', tag: 'Screening', q: 'What should everyone be asked about?', a: 'Tobacco and alcohol. In the assessment, add psychoactive prescription medicines, and consider cannabis and other substances.' },
    { id: 'd02', tag: 'Clues', q: 'Which clues suggest substance use that the person does not report?', a: 'Repeated requests for psychoactive medicines including analgesics, injuries, and infections linked to injecting (HIV, hepatitis C).' },
    { id: 'd03', tag: 'Dependence', q: 'List the features of dependence to ask about.', a: 'High levels of frequent use, craving or compulsion, difficulty controlling use despite harm, tolerance, and withdrawal on stopping.' },
    { id: 'd04', tag: 'Dependence', q: 'Which alcohol and cannabis patterns suggest dependence?', a: 'Alcohol: daily drinking with over 6 standard drinks each time. Cannabis: at least 1 g daily.' },
    { id: 'd05', tag: 'Withdrawal', q: 'Which signs suggest alcohol or benzodiazepine withdrawal?', a: 'Tremors, sweating, vomiting, raised blood pressure and heart rate, agitation. Severe: seizures and confusion.' },
    { id: 'd06', tag: 'Withdrawal', q: 'Which signs suggest opioid withdrawal?', a: 'Dilated pupils, muscle aches, cramps, diarrhoea, nausea, runny eyes and nose, yawning, hair standing up, anxiety.' },
    { id: 'd07', tag: 'Intoxication', q: 'How do the pupils look with opioids, stimulants and cannabis?', a: 'Opioids: pinpoint. Stimulants: dilated. Cannabis: normal, with red eyes.' },
    { id: 'd08', tag: 'Confusion', q: 'Which medical causes of confusion are excluded first?', a: 'Head trauma, hypoglycaemia, pneumonia or other infection, hepatic encephalopathy and stroke.' },
    { id: 'd09', tag: 'Wernicke', q: 'When do you suspect Wernicke\'s encephalopathy?', a: 'A confused person who drank heavily in the last few days and has any of nystagmus, ophthalmoplegia or ataxia.' },
    { id: 'd10', tag: 'Tramadol', q: 'How does tramadol differ from other opioids?', a: 'Opioid effects are followed by stimulant effects, with seizures at high doses. Withdrawal adds SNRI-type symptoms.' },
    { id: 'd11', tag: 'Tests', q: 'Which blood tests point to heavy drinking in the guide?', a: 'Raised liver enzymes and ammonia, macrocytic anaemia with raised MCV, and low platelets.' },
    { id: 'd12', tag: 'Follow-up', q: 'What do you assess at every follow-up visit?', a: 'Quantity and frequency of use, mental and physical health, risk and protective factors, and what leads to and follows from use.' }
  ],
  pharm: [
    { id: 'p01', tag: 'Naloxone', q: 'Naloxone: dose, routes and next step?', a: '0.4 to 2 mg i.v., i.m., subcutaneous or intranasal. Repeat if there is no response in 2 minutes.' },
    { id: 'p02', tag: 'Diazepam', q: 'Diazepam in acute alcohol withdrawal: dose?', a: '10 to 20 mg, repeated as needed while signs continue. The medicine table gives every 2 hours.' },
    { id: 'p03', tag: 'Diazepam', q: 'Diazepam for planned alcohol detoxification: standard and hospital maximum?', a: 'Up to 40 mg a day for 3 to 7 days, then reduced. In hospital, up to 120 mg a day for the first 3 days.' },
    { id: 'p04', tag: 'Diazepam', q: 'How does treatment change in liver disease or older age?', a: 'A single low dose first, 5 to 10 mg, or a shorter-acting benzodiazepine such as oxazepam.' },
    { id: 'p05', tag: 'Thiamine', q: 'Thiamine: preventive and treatment doses?', a: 'Prevention: 100 mg a day by mouth. Wernicke\'s encephalopathy: 100 to 500 mg i.v. or i.m., 2 to 3 times a day, for 3 to 5 days.' },
    { id: 'p06', tag: 'Haloperidol', q: 'Haloperidol dose in withdrawal delirium or stimulant psychosis, and when?', a: '1 to 2.5 mg p.o. or i.m. In stimulant psychosis, and for severe delirium in the withdrawal pathway, when diazepam has not worked.' },
    { id: 'p07', tag: 'Methadone', q: 'Methadone: starting dose for acute withdrawal and for maintenance?', a: 'Acute withdrawal: 20 mg, plus 5 to 10 mg after 4 hours if needed. Maintenance: 10 to 20 mg, then up by 5 to 10 mg every few days.' },
    { id: 'p08', tag: 'Methadone', q: 'Methadone: which cardiac effect is listed?', a: 'Prolonged QT interval. Bradycardia and hypotension are listed too.' },
    { id: 'p09', tag: 'Buprenorphine', q: 'When can buprenorphine be started, and why wait?', a: 'When withdrawal signs are evident: at least 8 hours after heroin, 24 to 48 hours after methadone. Too early, it precipitates withdrawal.' },
    { id: 'p10', tag: 'Clonidine', q: 'Clonidine: dose and main warning?', a: 'Start 0.1 mg 2 to 3 times a day, maximum 1 mg a day. Never stop abruptly, because of rebound hypertension.' },
    { id: 'p11', tag: 'Lofexidine', q: 'Lofexidine: who should avoid it?', a: 'People with long QT syndrome or metabolic disarray, or who take other QT-prolonging medicines.' },
    { id: 'p12', tag: 'Acamprosate', q: 'Acamprosate: dose and contraindications?', a: 'Two 333 mg tablets 3 times a day for 12 months, twice a day under 60 kg. Contraindicated in severe kidney disease and in liver disease.' },
    { id: 'p13', tag: 'Naltrexone', q: 'Naltrexone: dose and contraindications?', a: '50 mg a day for 6 to 12 months. Not in liver failure or acute hepatitis, and only after 7 days without opioids.' },
    { id: 'p14', tag: 'Disulfiram', q: 'Disulfiram: dose, and how long is alcohol dangerous after the last tablet?', a: '200 to 400 mg a day. Sensitivity to alcohol lasts 6 to 14 days.' },
    { id: 'p15', tag: 'Disulfiram', q: 'Who must not take disulfiram?', a: 'Anyone still drinking; pregnant or breastfeeding women; people with hypertension, heart, liver or kidney disease, past stroke, psychosis, impulsivity or suicide risk.' }
  ],
  cases: [
    { id: 'c01', tag: 'Overdose', q: 'A 24-year-old man is brought in unresponsive, breathing 6 times a minute, with pinpoint pupils. You support his breathing. What do you give?', choices: ['Diazepam 10 mg i.v.', 'Naloxone 0.4 to 2 mg i.m.', 'Glucose alone, then wait for a urine drug screen result', 'Methadone 20 mg by mouth'], answer: 1, why: 'This is opioid overdose. Naloxone can go i.v., i.m., subcutaneously or intranasally. Diazepam and methadone would depress breathing further, and nothing is given by mouth to a sedated person.' },
    { id: 'c02', tag: 'Overdose', q: 'The same man has not responded 2 minutes after naloxone. What does the guide advise?', choices: ['Give a second dose and keep supporting his breathing', 'Stop naloxone, since opioids have now been ruled out', 'Wait 1 to 2 hours before giving any further naloxone', 'Give flumazenil'], answer: 0, why: 'No response within 2 minutes means a second dose, with observation until recovery or transfer. The 1 to 2 hours of observation applies to those who did respond.' },
    { id: 'c03', tag: 'Wernicke', q: 'A 50-year-old man who has been drinking heavily all week is confused and walks unsteadily. His eyes show nystagmus. His blood sugar is low. What comes first?', choices: ['I.v. glucose, with thiamine tablets started the next day', 'Haloperidol 2.5 mg i.m. for the confusion', 'Oral thiamine 100 mg once', 'Parenteral thiamine, then glucose'], answer: 3, why: 'Suspect Wernicke\'s encephalopathy: thiamine 100 to 500 mg i.v. or i.m., 2 to 3 times a day, and hospital. The guide gives thiamine before glucose. The low sugar still needs prompt treatment, so give the two back to back.' },
    { id: 'c04', tag: 'Alcohol withdrawal', q: 'A 45-year-old man stopped drinking two days ago. He is trembling and sweating, his pulse is 118, and he has just had a seizure. What do you do?', choices: ['Phenytoin 15 mg/kg by mouth, then discharge with a review in a week', 'Thiamine alone, and observe him at the clinic', 'Diazepam 10 to 20 mg, then immediate transfer', 'Haloperidol 5 mg i.m., then diazepam if it fails'], answer: 2, why: 'A withdrawal seizure needs diazepam 10 to 20 mg first and immediate transfer to hospital. Thiamine is added for alcohol but does not treat the seizure.' },
    { id: 'c05', tag: 'Planned detox', q: 'A 38-year-old woman wants to stop drinking. She had delirium during her last attempt, and lives alone without support. Which setting is best?', choices: ['Outpatient, with diazepam 10 mg four times a day', 'Outpatient, with weekly visits and a mutual help group', 'Inpatient detoxification', 'Home, with a gradual reduction in drinking and no medicine'], answer: 2, why: 'Past delirium and lack of support both raise the risk of severe withdrawal, so inpatient detoxification is preferred.' },
    { id: 'c06', tag: 'Relapse prevention', q: 'A man has finished alcohol detoxification. He takes codeine every day for back pain and his liver tests are normal. Which medicine does the codeine rule out?', choices: ['Acamprosate', 'Naltrexone', 'Disulfiram, as it reacts with codeine', 'Thiamine'], answer: 1, why: 'Codeine is an opioid, and naltrexone blocks opioids. In opioid dependence the guide asks for 7 days without any opioid first, and it warns of fatal overdose when opioids are taken once the block wears off. Disulfiram reacts with alcohol; its listed interactions do not include opioids.' },
    { id: 'c07', tag: 'Opioid withdrawal', q: 'A woman last used heroin 3 hours ago and asks to start buprenorphine now. She feels well and has no withdrawal signs. What do you advise?', choices: ['Wait for withdrawal signs, at least 8 hours after heroin', 'Start 4 mg now, as early treatment prevents withdrawal', 'Give a larger first dose of 16 mg to cover the heroin', 'Wait 24 to 48 hours in every case, whatever the opioid'], answer: 0, why: 'Given too early, buprenorphine itself precipitates withdrawal. The 24 to 48 hour wait applies after methadone.' },
    { id: 'c08', tag: 'Stimulants', q: 'A 29-year-old man is dependent on methamphetamine and wants treatment. What does the 2023 guideline say should be offered?', choices: ['Methylphenidate as replacement treatment, under supervision', 'Modafinil for 12 weeks', 'Bupropion with naltrexone, as first-line treatment', 'CBT and contingency management'], answer: 3, why: 'DRU3 is strong for CBT and contingency management. DRU2 advises against dexamphetamine, methylphenidate and modafinil, and the evidence for the others was too weak.' },
    { id: 'c09', tag: 'Stimulants', q: 'A 26-year-old man who used cocaine an hour ago is agitated, with dilated pupils and a pulse of 140. He now reports chest pain. What is the key step?', choices: ['Naloxone 2 mg intranasally', 'Transfer to hospital', 'Haloperidol 2.5 mg, repeated until he sleeps', 'Observe him in a quiet room until the drug wears off'], answer: 1, why: 'Chest pain, tachyarrhythmia or neurological signs in stimulant intoxication mean transfer to hospital. Diazepam treats the agitation meanwhile: 5 to 10 mg, titrated, on the emergency pages, or 10 to 20 mg in the medicine table.' },
    { id: 'c10', tag: 'Assessment', q: 'A 20-year-old student smokes cannabis at weekends. She reports no problems and no features of dependence. What fits the 2023 guideline?', choices: ['Nothing, as there is no harm', 'Referral to a specialist drug treatment service', 'A brief intervention with feedback, advice and an offer of follow-up', 'A urine drug screen at every visit'], answer: 2, why: 'DRU1.1 covers adults who use cannabis, not only those with harm. Referral is for those who do not respond (DRU1.3). Screening means asking, not testing body fluids.' },
    { id: 'c11', tag: 'Benzodiazepines', q: 'A 60-year-old woman has taken alprazolam daily for 5 years and wants to stop. She is well. What is the plan?', choices: ['Stop now, with carbamazepine cover', 'Halve the dose every 3 days at home until finished', 'Switch to a long-acting one and taper over 8 to 12 weeks', 'Continue for life, as stopping is not safe'], answer: 2, why: 'Protocol 6. Sudden stopping can cause seizures and delirium. A faster taper is only for inpatients.' },
    { id: 'c12', tag: 'Pregnancy', q: 'A pregnant woman is dependent on heroin and asks how to protect her baby. What does the guide generally advise?', choices: ['An opioid agonist such as methadone', 'Immediate detoxification at home', 'Naltrexone 50 mg daily throughout the pregnancy', 'Clonidine until delivery, then methadone'], answer: 0, why: 'Pregnant women dependent on opioids are generally advised to take an opioid agonist such as methadone. The baby is screened for neonatal abstinence syndrome. Clonidine is avoided in pregnancy.' },
    { id: 'c13', tag: 'Disulfiram', q: 'A man in recovery from alcohol dependence took his last disulfiram tablet 4 days ago. He asks if he can drink at a wedding tomorrow. What do you tell him?', choices: ['Beer is safe, but not spirits', 'It is safe, as the medicine is gone after 2 days', 'It is safe, as long as he eats first and keeps to one glass of wine', 'It is not safe: a reaction is possible for up to 2 weeks'], answer: 3, why: 'Sensitivity to alcohol lasts 6 to 14 days after the last dose. A severe reaction can cause cardiovascular collapse and death. Use the question to talk about the wedding as a trigger.' },
    { id: 'c14', tag: 'Opioids', q: 'A 31-year-old man has just completed opioid withdrawal and is going home. Which warning matters most?', choices: ['His usual dose could now kill him', 'He must refuse all pain relief from now on, even in hospital', 'Withdrawal will come back every month', 'He needs diazepam at home for sleep'], answer: 0, why: 'Withdrawal lowers tolerance, so going back to the old dose carries a higher risk of overdose. Offer continued treatment, consider maintenance, and give the family naloxone where it is available.' },
    { id: 'c15', tag: 'Alcohol withdrawal', q: 'A 70-year-old man with liver cirrhosis is trembling and sweating 12 hours after his last drink. He is alert, has had no seizure, and is being admitted. How do you begin diazepam?', choices: ['20 mg every hour until he sleeps', '40 mg a day in divided doses, as for any adult', 'A single dose of 5 to 10 mg, then watch the effect', 'No benzodiazepine at all; give haloperidol instead'], answer: 2, why: 'In older people or liver disease, start with one low dose, or use a shorter-acting medicine such as oxazepam. Watch breathing and alertness. He also needs thiamine, before any glucose.' }
  ]
});
