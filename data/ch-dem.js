/* Chapter 7: Dementia (DEM).
   Sources: mhGAP Intervention Guide version 2.0 (WHO, 2016), pages 93 to 104, written in the app's own words;
   mhGAP guideline, 3rd edition (WHO, 2023), section 3.5 (DEM1 to DEM3). Beyond mhGAP panels name their own source. */
MG.add('dem', 'guide', {
  source: 'mhGAP Intervention Guide 2.0, Dementia (pages 93 to 104), and mhGAP guideline 2023, section 3.5 (pages 50 to 57)',
  objectives: [
    'Recognize dementia from memory, orientation and daily function, with help from an informant.',
    'Tell dementia from delirium and from depression (pseudodementia).',
    'Find the unusual features that need a specialist, and the risk factors that can be treated.',
    'Assess the carer as well as the person.',
    'Manage behavioural and psychological symptoms without medicine first, and know when an antipsychotic is considered.',
    'State when cholinesterase inhibitors or memantine may be considered.',
    'Apply the 2023 recommendations on carers, psychological treatment, exercise and cognitive interventions.'
  ],
  sections: [
    { id: 'overview', title: 'Overview', body: [
      'Dementia is a **chronic and progressive syndrome** caused by changes in the brain. It is more common in older people but **is not part of normal ageing**, and it can start at any age.',
      { ul: [
        '**Alzheimer\'s disease** is the most common cause. Many other diseases and brain injuries can cause it.',
        'It affects **memory, thinking, personality and behaviour**, and usually interferes with daily activities such as washing, dressing, eating and using the toilet.',
        'People often come with **forgetfulness or feeling depressed**.',
        'The person may be **unaware** of the changes. The person and carers may also deny or play them down.',
        'Families may notice memory problems, a change in personality, confusion, **wandering or incontinence**.'
      ] },
      '**There is no cure**, but early recognition and support can greatly improve life for the person and the carers.',
      '**Common presentations**',
      { ul: [
        'Severe forgetfulness, or problems with **orientation** to time, place and person',
        'Apathy or irritability',
        'Loss of emotional control: easily upset, irritable or tearful',
        'Difficulty with usual work, domestic or social activities'
      ] }
    ], check: [
      { q: 'Is dementia part of normal ageing?', a: 'No. It is more common in older people, but it is a syndrome caused by changes in the brain.' },
      { q: 'What is the most common cause?', a: 'Alzheimer\'s disease.' }
    ] },

    { id: 'signs', title: 'Assessment step 1: signs of dementia', body: [
      'Two questions, and **both must be yes**.',
      { ol: [
        'Are there problems with **memory or orientation**? For example, forgetting what happened the day before, or not knowing where they are.',
        'Is it hard to carry out **key roles or activities**? For example, shopping, paying bills or cooking.'
      ] },
      'If either is no, dementia is **unlikely**. Screen for other MNS conditions.',
      { title: 'Interview someone who knows the person well', tip: 'Ask about **recent changes** in thinking, memory and orientation, **when they started**, and whether they are **getting worse**. Occasional lapses are common in older people. Some problems matter even if they are infrequent.' },
      { title: 'Test directly', tip: 'Check **memory, orientation and language**, with a general neurological assessment. Use tools adapted to the culture if you have them.' }
    ], check: [
      { q: 'An older man forgets names but manages his money, shopping and cooking. Is dementia likely by the guide?', a: 'No. He has no difficulty with key roles or activities.' },
      { q: 'What do you ask the informant about time course?', a: 'When the problems started and whether they have been getting worse.' }
    ] },

    { id: 'delirium', title: 'Assessment step 2: delirium or depression?', body: [
      '**Have the symptoms lasted 6 months or more, getting slowly worse?**',
      'If **no**, ask about any of these: **abrupt onset**; short duration (**days to weeks**); disturbance at night with **impaired consciousness**; disorientation to time and place. **Any one: suspect delirium.** None of them: go on to the question about depression.',
      { table: { head: ['', 'Delirium', 'Dementia', 'Depression'], rows: [
        ['**Onset**', 'Abrupt', 'Slow', 'Depressive episode'],
        ['**Course**', 'Days to weeks, **fluctuates** within the day', 'Progresses for **6 months or more**', 'Cognition may recover with treatment'],
        ['**Key sign**', 'Disturbed **attention**', 'Memory, orientation **and** function', 'Moderate to severe depression'],
        ['**Next**', 'Find the medical cause', 'Go to step 3', 'Treat depression first (DEP)']
      ] } },
      '**Suspected delirium: look for toxic, metabolic and infectious causes.**',
      { ul: [
        '**Urinalysis** for infection',
        '**Review medicines**, especially those with strong **anticholinergic** effects: antidepressants, many antihistamines, antipsychotics',
        '**Pain**',
        '**Nutrition**: vitamin deficiency or an electrolyte problem'
      ] },
      '**Then ask about moderate to severe depression.** Depression can impair cognition: this is **pseudodementia**. Manage it first, then return to **step 1** and review the criteria for dementia.',
      'Neither delirium nor depression explains it: **suspect dementia**.'
    ], check: [
      { q: 'Symptoms have lasted less than 6 months. What do you do?', a: 'Ask about delirium: abrupt onset, days to weeks, night-time disturbance with impaired consciousness, disorientation. If none is present, go on to ask about depression.' },
      { q: 'What four checks does the guide list for suspected delirium?', a: 'Urinalysis for infection, a review of medicines (especially anticholinergic ones), pain, and nutrition with vitamin or electrolyte problems.' },
      { q: 'What do you do after treating depression in a person with memory problems?', a: 'Go back to step 1 and review the criteria for dementia.' }
    ] },

    { id: 'medical', title: 'Assessment step 3: other medical issues', body: [
      '**Unusual features: any one means referral to a specialist.**',
      { ul: [
        'Symptoms began **before age 60**',
        'Onset linked to **head injury, stroke**, or altered or lost consciousness',
        '**Goitre, slow pulse, dry skin**: possible hypothyroidism',
        'History of a **sexually transmitted infection, including HIV**'
      ] },
      { table: { head: ['Also check', 'If present'], rows: [
        ['**Poor diet, malnutrition or anaemia**', 'Fortify food and **monitor weight**'],
        ['**Cardiovascular risk factors**: hypertension, high cholesterol, diabetes, smoking, obesity, heart disease, previous stroke or TIA', 'Refer to the appropriate specialist. Advise **stopping smoking**, treat **hypertension** and **diabetes**, and give a weight-reducing diet for obesity']
      ] } },
      { title: 'Do not mix these up', tip: 'A weight-reducing diet is for **obesity**. A person with poor intake or weight loss needs **more** food, fortified.' }
    ], check: [
      { q: 'Name the four unusual features that need a specialist.', a: 'Onset before 60; onset with head injury, stroke or altered consciousness; signs of hypothyroidism; history of a sexually transmitted infection, including HIV.' },
      { q: 'A person with dementia is malnourished. What two things does the guide ask for?', a: 'Fortification of food and monitoring of weight.' }
    ] },

    { id: 'carers', title: 'Assessment step 4: the carers', body: [
      'First find out **who the main carers are**, who else helps and with what, and **what is difficult to manage**.',
      { table: { head: ['Ask about', 'If yes'], rows: [
        ['**Difficulty coping, or strain**', 'Psychosocial interventions: **respite care**, community support, family or individual therapy if available'],
        ['**Depressed mood**', 'Assess with the Depression module (DEP). Support, psychoeducation, problem-solving counselling or CBT'],
        ['**Loss of income or extra costs**', 'Look for local financial support, such as **disability services**']
      ] } },
      { title: 'Updated 2023: treat the carer\'s depression and anxiety', note: 'Depression and anxiety in carers **should be assessed and treated** in line with the mhGAP recommendations for those conditions (DEM1.3, strong). Both are common in carers.' }
    ], check: [
      { q: 'What three areas do you ask the carer about?', a: 'Coping and strain, depressed mood, and loss of income or extra expenses.' }
    ] },

    { id: 'bpsd', title: 'Assessment step 5: behaviour and psychological symptoms', body: [
      { table: { head: ['Behavioural', 'Psychological'], rows: [
        ['Wandering', 'Hallucinations'],
        ['Night-time disturbance', 'Delusions'],
        ['Agitation', 'Anxiety'],
        ['Aggression', 'Uncontrollable emotional outbursts']
      ] } },
      '**None:** Protocol 1. **Any:** Protocol 2.',
      { title: 'Safety first', tip: 'If there is an **imminent risk of suicide**, assess and manage it first (SUI). Do the same for any **other MNS condition** before you continue to the protocol.' }
    ], check: [
      { q: 'Which protocol applies to a woman with dementia who wanders at night?', a: 'Protocol 2, dementia with behavioural or psychological symptoms.' }
    ] },

    { id: 'protocols', title: 'Management protocols', body: [
      { table: { head: ['Protocol 1: without behavioural or psychological symptoms', 'Protocol 2: with them'], rows: [
        ['Psychoeducation for the person and carers', '**All of Protocol 1**'],
        ['Carers help to improve cognitive functioning', '**Manage the behavioural and psychological symptoms**'],
        ['Promote **independence**, functioning and mobility', 'Symptoms persist, or **imminent risk of harm**: consider an **antipsychotic**'],
        ['**Support the carers**', 'Refer to a specialist when available'],
        ['Medicine **only** where Alzheimer\'s disease can be specifically diagnosed **and** specialists can support and supervise', '']
      ] } }
    ], check: [
      { q: 'What does Protocol 2 add to Protocol 1?', a: 'Management of behavioural and psychological symptoms, an antipsychotic only if symptoms persist or there is imminent risk of harm, and referral to a specialist when available.' }
    ] },

    { id: 'psychosocial', title: 'Psychoeducation and daily living', body: [
      '**Telling the diagnosis.** Ask the person **whether they want to know**, and with whom it should be shared. Fit the explanation to what they can understand and remember. **Do not overload them.**',
      '**Key messages**',
      { ul: [
        'Dementia is a brain illness that usually worsens over the years.',
        'There is no cure, but **much can be done** to help the person and the family.',
        'Many concerns and behaviours can be managed as they come up.'
      ] },
      '**Daily living and independence**',
      { ul: [
        '**Toileting**: prompting and regulating fluid intake. If incontinence occurs, evaluate and try to treat **all possible causes** before calling it permanent.',
        '**Falls**: a safe home, floors free of clutter, hand-rails or ramps.',
        '**Signs** for the toilet, bathroom and bedroom.',
        '**Physical activity** to keep mobility and lower the risk of falls.',
        '**Recreation** that suits the stage of dementia.',
        '**Low vision or hearing**: magnifying glass, hearing aids.',
        '**Occupational therapy**, if available.'
      ] },
      '**Helping cognition: what carers can do**',
      { ul: [
        'Give regular **orientation**: day, date, time, names.',
        'Use newspapers, radio, TV, **family albums** and household items to prompt memories and conversation.',
        'Use **short, simple sentences**. Cut background noise. Listen carefully.',
        'Keep to a **routine**, and avoid unfamiliar or bewildering places.'
      ] },
      { title: 'Updated 2023: physical exercise', note: 'Physical exercise **should be offered**: **3 to 4 times a week, 30 to 45 minutes, for more than 12 weeks** (DEM3.1, strong, **high** certainty). It includes aerobic and strength training. It gives small gains in cognition and medium gains in everyday function.' },
      { title: 'Updated 2023: cognitive interventions', note: '**CBT, cognitive stimulation therapy and cognitive training** should be considered (DEM3.2, conditional). **Stimulation** is usually in groups, with social interaction, and works on many functions together. **Training** is individual, repeated practice of one function, such as memory.' }
    ], check: [
      { q: 'Give the exercise prescription in DEM3.1.', a: '3 to 4 times a week, 30 to 45 minutes each, for more than 12 weeks.' },
      { q: 'How do cognitive stimulation and cognitive training differ?', a: 'Stimulation uses group activity and social interaction and targets global cognition. Training is individual, repetitive practice of isolated functions.' },
      { q: 'What do you ask before sharing the diagnosis?', a: 'Whether the person wants to know it, and with whom it should be shared.' }
    ] },

    { id: 'behaviour', title: 'Managing behavioural symptoms', body: [
      { ol: [
        '**Look for a physical cause and treat it**: pain, infection and others. Refer to a specialist if needed.',
        '**Find the trigger**: a busy market, going out alone. Change it if possible.',
        '**Adapt the surroundings**: suitable seating, safe areas for wandering, signs such as "no exit" on the street door.',
        '**Soothe, calm or distract** with something the person enjoys: a walk, music, conversation.'
      ] },
      { dodont: { 'do': ['Start with **psychosocial interventions**.', 'Ask what happened just before the behaviour.', 'Consider an antipsychotic if there is imminent risk to the person or carer, or if symptoms persist.'], dont: ['Avoid **i.v. haloperidol**.', 'Avoid **diazepam**.'] } },
      { title: 'Also studied in 2023', note: 'Music therapy, reminiscence, animal-assisted therapy, aromatherapy, horticultural therapy and tailored activities may help single symptoms. The evidence was too limited for a **specific recommendation**.' },
      { title: '2023: fit the activity to the person', note: 'Match every activity to the person\'s **needs, abilities and preferences**, and offer choices. **Review regularly**, and adjust as the dementia progresses. An activity that is too hard can do harm through **frustration or overload**. Keep the person included in hobbies and community life (DEM3).' }
    ], check: [
      { q: 'What comes first when a person with dementia becomes agitated?', a: 'Look for and treat an underlying physical problem, such as pain or infection.' },
      { q: 'Which two medicines does the guide tell you to avoid for behavioural symptoms?', a: 'Intravenous haloperidol and diazepam.' }
    ] },

    { id: 'carer-support', title: 'Supporting carers', body: [
      { ul: [
        'Acknowledge that caring can be **extremely frustrating and stressful**.',
        'Encourage carers to respect the **dignity** of the person, and to avoid hostility or neglect.',
        'Encourage them to **ask for help** when they are struggling.',
        'Give information about dementia, keeping to the **wishes of the person**.',
        'Train specific skills, such as handling difficult behaviour. **Active practice, such as role play, works best.**',
        '**Respite care**: another family member or suitable person takes over for a time.',
        'Check whether the person qualifies for **disability benefits** or other support.'
      ] },
      { title: 'Updated 2023: carers of people with dementia', note: '**Should be offered** (DEM1.1, strong): **mindfulness-based interventions, multicomponent interventions, psychoeducation, and psychotherapy or counselling**. **Should be considered** (DEM1.2, conditional): **respite care**. The most robust evidence is for multicomponent interventions. The evidence was not enough to recommend support groups or case management alone, but they can be part of a multicomponent programme.' },
      { title: 'Do not confuse DEM1 with OVE1', tip: 'DEM1 is for carers in **dementia**. OVE1 is for carers in **psychosis or bipolar disorder**, and it does include mutual support groups (chapter 4).' }
    ], check: [
      { q: 'Which four carer interventions should be offered in 2023?', a: 'Mindfulness-based interventions, multicomponent interventions, psychoeducation, and psychotherapy or counselling.' },
      { q: 'What is the strength of the recommendation on respite care?', a: 'Conditional, with low certainty.' }
    ] },

    { id: 'medicines', title: 'Medicines in dementia', body: [
      'The guide gives **no dose table** in this module. Medicine has a small, specialist-led role.',
      { table: { head: ['Medicine', 'When it may be considered', 'Limits'], rows: [
        ['**Cholinesterase inhibitors**: donepezil, galantamine, rivastigmine', 'Suspected **Alzheimer\'s disease**, with close monitoring', '**Not routine for all dementia.** Only where Alzheimer\'s can be specifically diagnosed, specialists supervise, and carers can monitor side-effects and response'],
        ['**Memantine**', 'Suspected Alzheimer\'s disease, or dementia with **vascular disease**', 'Same limits'],
        ['**Antipsychotic**', 'Behavioural or psychological symptoms with **imminent risk**, or that persist after psychosocial interventions', 'Start low, go slow. **Lowest effective dose.** Review the need **at least monthly**. Watch for **EPS**. No i.v. haloperidol'],
        ['**SSRI**', '**Severe** depression, or when psychosocial interventions have not worked', '**Not a tricyclic.** Not first line in mild to moderate depression'],
        ['**Diazepam**', '**Avoid**', '']
      ] } },
      { title: 'Antipsychotics and older adults', tip: 'Chapter 4 warns that antipsychotics raise the risk of **cerebrovascular events and death** in older people with dementia-related psychosis. Weigh this with the person and family each time. See Psychoses, Special populations.' },
      { title: '2023: depression in dementia', note: '**Mild to moderate depression:** CBT, interpersonal therapy, structured counselling or behavioural activation should be considered (DEM2, conditional, retained). Antidepressants **should not be offered first**. **Severe depression, or no response to psychosocial interventions:** consider an **SSRI, not a TCA**. Psychological treatment may not be feasible in severe dementia, so a **qualified health worker** should assess first. A non-specialist who gives it needs **training and supervision**.' }
    ], check: [
      { q: 'What conditions must be met before a cholinesterase inhibitor?', a: 'A specific diagnosis of Alzheimer\'s disease can be made, and there is adequate support and supervision by specialists, with monitoring by carers.' },
      { q: 'Dementia with vascular disease: which medicine may be considered?', a: 'Memantine.' },
      { q: 'How often is the need for an antipsychotic reviewed?', a: 'At least monthly.' }
    ] },

    { id: 'followup', title: 'Follow-up', body: [
      '**How often:** at least every **3 months**. If on medicine, **monthly**.',
      '**1. Is the person stable?** That means no worsening of symptoms or function, and any behavioural symptoms are improving.',
      { table: { head: ['Stable', 'Not stable'], rows: [
        ['Continue the plan', 'Not on medicine: start it **if appropriate**'],
        ['Follow up at least every 3 months', 'On medicine: review **adherence, side-effects and dose**; adjust or change'],
        ['', 'Review psychosocial interventions, and look for **medical problems**']
      ] } },
      '**2. At every visit check**',
      { ul: [
        '**Side-effects.** On an antipsychotic with **EPS: stop or reduce the dose**',
        'Medical and MNS conditions',
        'Ability in daily activities, and care needs',
        '**Safety**: limit driving, cooking and similar risks as the disease progresses',
        'New behavioural or psychological symptoms',
        '**Depression**, and any imminent risk of self-harm or suicide',
        '**The needs of the carers**'
      ] },
      '**3. Keep going with psychosocial interventions.**'
    ], check: [
      { q: 'How often do you see a person with dementia who takes an antipsychotic?', a: 'Monthly.' },
      { q: 'A person with dementia on risperidone becomes stiff. What does the guide say?', a: 'Stop or reduce the dose. The guide does not add an anticholinergic here.' }
    ] },

    { id: 'updates', title: 'What changed in 2023', body: [
      { table: { head: ['Topic', '2016 guide', '2023 guideline'], rows: [
        ['Carer interventions', 'Information, skills training, practical support', 'Four named, **should be offered** (DEM1.1: strong, low)'],
        ['Respite care', 'Consider when feasible', 'Should be considered (DEM1.2: conditional, low)'],
        ['Carer\'s own mental health', 'Assess for depression', 'Assess and treat **depression and anxiety** (DEM1.3: strong, low)'],
        ['Depression in dementia', 'Use the Depression module', 'Four psychological treatments for mild to moderate (DEM2: **retained**, conditional, low)'],
        ['Physical exercise', 'Recommended for mobility and falls', 'A stated **amount**: 3 to 4 times a week (DEM3.1: strong, **high**)'],
        ['Cognitive interventions', 'Orientation and conversation by carers', 'CBT, stimulation, training (DEM3.2: conditional, low)']
      ] } },
      { tip: 'The 2023 guideline has **no new recommendation on medicines** for dementia. What you know about cholinesterase inhibitors, memantine and antipsychotics here comes from the 2016 guide.' }
    ], check: [
      { q: 'Which DEM recommendation has high certainty?', a: 'DEM3.1, physical activity interventions.' },
      { q: 'Which DEM recommendations are strong?', a: 'DEM1.1, DEM1.3 and DEM3.1.' }
    ] },

    { id: 'beyond', title: 'Beyond mhGAP', body: [
      'These panels add detail from other books for comparison. They are **not part of the WHO guidance**. Where they differ from mhGAP, know which source you are quoting.',
      { beyond: { src: 'DSM-5-TR', title: 'Major and mild neurocognitive disorder', from: 'From the DSM-5-TR Study Companion, chapter 17', items: [
        '**Major NCD**: significant decline in **one or more** of six domains that interferes with independence. The six are complex attention, executive function, learning and memory, language, perceptual-motor, and social cognition.',
        '**Mild NCD**: modest decline, with independence kept through extra effort.',
        '**Memory need not be affected.** mhGAP starts from memory or orientation, so it can miss a behavioural or language onset.',
        'Neither is diagnosed if the deficits occur **only during delirium**. When both are present, delirium usually takes priority.'
      ] } },
      { beyond: { src: 'DSM-5-TR', title: 'Lewy bodies: why the antipsychotic matters', from: 'From the DSM-5-TR Study Companion, chapter 17', items: [
        '**Core features**: fluctuating cognition, recurrent **visual hallucinations**, spontaneous parkinsonism.',
        '**Suggestive features**: REM sleep behaviour disorder and **severe neuroleptic sensitivity**.',
        'Up to **50%** of people with NCD with Lewy bodies have severe neuroleptic sensitivity. Look for this pattern before any antipsychotic.'
      ] } },
      { beyond: { src: 'Kaplan', title: 'Pseudodementia, delirium and reversible causes', from: 'From Kaplan Study, chapter 3', items: [
        'Pseudodementia: prominent depressive symptoms, **more insight**, often earlier episodes. Memory usually improves with treatment.',
        'Dementia: the person **complains little and conceals** deficits.',
        'About **10 to 15%** of dementias may be reversible: look for hypothyroidism, B12 deficiency, medicines and depression.',
        '**Patterns**: steady decline (Alzheimer), **stepwise** (vascular), static (head trauma).'
      ] } },
      { beyond: { src: 'Kaplan', title: 'Cholinesterase inhibitors and memantine', from: 'From Kaplan Study, chapters 3 and 21', items: [
        '**Donepezil**: start **5 mg** at night, to **10 mg** after 4 weeks. mhGAP gives no dose.',
        'They give modest gains and **do not stop** the degeneration.',
        'Watch for **slow heart rate and syncope**, especially with heart disease, and for weight loss.',
        '**Memantine** is an NMDA antagonist for **moderate to severe** Alzheimer disease.'
      ] } },
      { beyond: { src: 'Stahl', title: 'Agitation and psychosis are different targets', from: 'From the Stahl Study Companion, chapter 12', items: [
        'First check **pain**, nicotine withdrawal, medicine side-effects, medical illness and the environment. **Care without medicine is first line.**',
        'Dopamine-blocking antipsychotics carry a US **boxed warning** for increased mortality in dementia-related psychosis.',
        '**Brexpiprazole** was approved in the US in 2023 for agitation in Alzheimer\'s dementia. It is not in the mhGAP guidance.',
        'Avoid **benzodiazepines** and **valproate** for agitation.'
      ] } }
    ], check: [
      { q: 'Can DSM-5-TR major NCD be diagnosed without memory loss?', a: 'Yes. Decline in one of six domains is enough if it interferes with independence.' },
      { q: 'Why ask about visual hallucinations, fluctuation and parkinsonism before an antipsychotic?', a: 'They suggest NCD with Lewy bodies, where severe neuroleptic sensitivity is common.' }
    ] }
  ]
});

MG.add('dem', 'highyield', [
  { h: 'Is it dementia?', items: [
    'Memory or orientation problems **and** difficulty with **key roles or activities**.',
    'Typical course: slowly progressing for at least **6 months**. If shorter, look for **delirium** first.',
    'Always interview an **informant**: when did it start, is it getting worse?',
    'Dementia is **not normal ageing**. Most common cause: **Alzheimer\'s disease**.'
  ] },
  { h: 'Look-alikes', items: [
    'Delirium: **abrupt**, days to weeks, **fluctuates**, disturbed **attention**.',
    'Delirium work-up: **urinalysis**, medicines (**anticholinergic**), pain, nutrition and electrolytes.',
    'Pseudodementia: cognitive impairment from **depression**. Treat, then reassess.'
  ] },
  { h: 'Refer to a specialist', items: [
    'Onset **before 60**.',
    'Onset with **head injury, stroke** or altered consciousness.',
    'Goitre, slow pulse, dry skin: **hypothyroidism**.',
    'History of **sexually transmitted infection, including HIV**.'
  ] },
  { h: 'Behavioural and psychological symptoms', items: [
    'First **pain, infection** and other physical causes, then **triggers**, then surroundings.',
    'Antipsychotic: only for **imminent risk** or persistent symptoms; review at least **monthly**.',
    'Avoid **i.v. haloperidol** and **diazepam**.',
    'EPS on an antipsychotic: **stop or reduce** the dose.',
    'Older people with dementia-related psychosis: antipsychotics raise the risk of **cerebrovascular events and death**.'
  ] },
  { h: 'Medicines for cognition and mood', items: [
    'Cholinesterase inhibitors or memantine: **not routine**; suspected **Alzheimer\'s** with specialist supervision.',
    'Vascular disease with dementia: consider **memantine**.',
    'Severe depression in dementia: **SSRI, not a TCA**.',
    'Mild to moderate depression: **psychological treatment** first (DEM2).'
  ] },
  { h: '2023 recommendations', items: [
    'Exercise: **3 to 4 times a week, 30 to 45 minutes, more than 12 weeks** (strong, high).',
    'Carers, should be offered: **mindfulness, multicomponent, psychoeducation, psychotherapy or counselling**.',
    'Respite care: **should be considered** (conditional).',
    'Consider **CBT, cognitive stimulation, cognitive training** (DEM3.2).'
  ] },
  { h: 'Follow-up', items: [
    'At least every **3 months**; **monthly** if on medicine.',
    'Every visit: side-effects, daily function, **safety (driving, cooking)**, depression, **carers**.'
  ] }
]);

MG.add('dem', 'helper', {
  source: 'mhGAP Intervention Guide 2.0, Dementia (pages 95 to 104), in the app\'s own words, with 2023 guideline notes',
  stages: [['assess', 'Assess', 'a1'], ['manage', 'Manage', 'm1'], ['follow', 'Follow-up', 'f1']],
  nodes: {
    a1: { short: 'Memory or orientation', q: 'Are there problems with memory or orientation?', hint: 'Ask someone who knows the person well. For example: forgetting what happened yesterday, or not knowing where they are.', opts: [['Yes', 'a2'], ['No', 'rUnl']] },
    a2: { short: 'Key roles or activities', q: 'Is it difficult for the person to carry out key roles or activities?', list: ['Shopping', 'Paying bills', 'Cooking'], opts: [['Yes', 'a3'], ['No', 'rUnl']] },
    rUnl: { title: 'Dementia unlikely', tone: 'stop', items: ['Screen for other MNS conditions.', 'A sudden change in alertness or attention is not explained by this answer: check for **delirium**.'], links: [['Master Chart lookup', '#/chart']] },
    a3: { short: 'Six months, slowly progressing', q: 'Have the symptoms lasted 6 months or more, getting slowly worse?', opts: [['Yes', 'a5'], ['No', 'a4']] },
    a4: { short: 'Delirium features', q: 'Is any of these present?', list: ['Abrupt onset', 'Short duration, days to weeks', 'Disturbance at night with impaired consciousness', 'Disorientation to time and place'], opts: [['Yes, any', 'rDel'], ['None', 'a5']] },
    rDel: { title: 'Suspect delirium', tone: 'warn', items: ['Look for **toxic, metabolic and infectious** causes.', '**Urinalysis** for infection.', 'Review medicines, especially **anticholinergic** ones: antidepressants, many antihistamines, antipsychotics.', 'Check for **pain**.', 'Nutrition: vitamin deficiency or an electrolyte problem.', 'Severe illness or reduced consciousness: **emergency care**.'], links: [['Delirium or depression', '#/m/dem/guide/delirium']] },
    a5: { short: 'Moderate to severe depression', q: 'Does the person have moderate to severe depression?', opts: [['Yes', 'rDep'], ['No', 'a6']] },
    rDep: { title: 'Manage the depression first', tone: 'warn', items: ['Depression can impair cognition: **pseudodementia**.', 'After treatment, **review the criteria for dementia** again.'], links: [['Depression', '#/m/dep']], next: [['After treatment: start again', 'a1']] },
    a6: { short: 'Unusual features', q: 'Suspect dementia. Is any of these present?', list: ['Symptoms began before age 60', 'Onset with head injury, stroke, or altered or lost consciousness', 'Goitre, slow pulse or dry skin', 'History of a sexually transmitted infection, including HIV'], opts: [['Yes, any', 'rSpec'], ['None', 'a7']] },
    rSpec: { title: 'Unusual features: refer to a specialist', tone: 'warn', items: ['The cause needs specialist evaluation. Some causes can be treated.', 'Support the person and the carers while they wait.'], links: [['Supporting carers', '#/m/dem/guide/carer-support']] },
    a7: { short: 'Poor diet or anaemia', q: 'Is there poor dietary intake, malnutrition or anaemia?', opts: [['Yes', 'rNut'], ['No', 'a8']] },
    rNut: { title: 'Improve nutrition', items: ['**Fortify food** and **monitor weight**.'], next: [['Continue', 'a8']] },
    a8: { short: 'Cardiovascular risk', q: 'Are there cardiovascular risk factors?', list: ['Hypertension, high cholesterol or diabetes', 'Smoking or obesity', 'Heart disease', 'Previous stroke or TIA'], opts: [['Yes', 'rCv'], ['No', 'a9']] },
    rCv: { title: 'Refer and reduce the risk', items: ['Refer to the appropriate **specialist**.', 'Stop smoking. Treat **hypertension** and **diabetes**.', 'Weight-reducing diet for **obesity** only.'], next: [['Continue', 'a9']] },
    a9: { short: 'Carer needs', q: 'Is the carer under strain, low in mood, or losing income because of caring?', opts: [['Yes', 'rCar'], ['No', 'a10']] },
    rCar: { title: 'Support the carer', items: ['Strain: **respite care**, community support, therapy if available.', 'Low mood: assess for **depression**.', 'Money: disability services or other support.'], note: 'Offer mindfulness-based or multicomponent interventions, psychoeducation, or counselling (DEM1.1). Treat depression and anxiety (DEM1.3).', links: [['DEM1.1', '#/recs/DEM1.1'], ['Depression', '#/m/dep']], next: [['Continue', 'a10']] },
    a10: { short: 'Imminent suicide risk', q: 'Is there an imminent risk of suicide?', hint: 'Also manage any other MNS condition before the protocol.', opts: [['Yes', 'rSui'], ['No', 'a11']] },
    rSui: { title: 'Manage the suicide risk first', tone: 'warn', items: ['Assess and manage imminent risk with the **Self-harm and suicide module (SUI)** before continuing.'], links: [['Self-harm and suicide', '#/m/sui/helper']], next: [['Risk managed: continue', 'a11']] },
    a11: { short: 'Behavioural or psychological symptoms', q: 'Is any of these present?', list: ['Wandering, night-time disturbance, agitation or aggression', 'Hallucinations, delusions, anxiety or uncontrollable emotional outbursts'], opts: [['Yes', 'mP2'], ['No', 'mP1']] },

    m1: { short: 'Situation', q: 'Which situation applies?', opts: [['Dementia without behavioural or psychological symptoms', 'mP1'], ['Dementia with them', 'mP2'], ['Dementia and depression', 'mDep'], ['The carer needs support', 'mCar']] },
    mP1: { title: 'Protocol 1', items: ['**Psychoeducation**: ask first if the person wants to know the diagnosis.', 'Orientation, familiar materials, short sentences and **routine**.', 'Promote **independence** and mobility. Make the home safe.', '**Support the carers.**'], note: 'Offer exercise 3 to 4 times a week, 30 to 45 minutes, for more than 12 weeks (DEM3.1). Consider CBT, cognitive stimulation or cognitive training (DEM3.2).', links: [['Daily living', '#/m/dem/guide/psychosocial'], ['DEM3.1', '#/recs/DEM3.1']], next: [['Is a medicine for cognition appropriate?', 'mCog'], ['Go to follow-up', 'f1']] },
    mCog: { short: 'Conditions for medicine met', q: 'Are all of these in place?', list: ['Alzheimer\'s disease can be specifically diagnosed', 'Specialists support and supervise', 'Carers can monitor side-effects and response'], opts: [['Yes', 'mCogY'], ['No', 'mCogN']] },
    mCogY: { title: 'May be considered, with close monitoring', items: ['Suspected **Alzheimer\'s disease**: donepezil, galantamine or rivastigmine, **or** memantine.', 'With **vascular disease**: memantine.', 'See the person **monthly**.'], links: [['Medicines in dementia', '#/m/dem/guide/medicines']], next: [['Go to follow-up', 'f1']] },
    mCogN: { title: 'Do not start a medicine for cognition', tone: 'stop', items: ['Cholinesterase inhibitors and memantine are **not routine** for all dementia.', 'Continue the psychosocial interventions.'], next: [['Go to follow-up', 'f1']] },
    mP2: { title: 'Protocol 2: Protocol 1, plus this', items: ['Look for **pain, infection** and other physical causes, and treat them.', 'Find and change the **trigger**.', 'Adapt the surroundings. Soothe, calm or distract.'], links: [['Managing behavioural symptoms', '#/m/dem/guide/behaviour']], next: [['Next: risk or persistent symptoms?', 'mRisk']] },
    mRisk: { short: 'Imminent risk or persistent', q: 'Is there imminent risk to the person or carer, or have symptoms persisted despite psychosocial interventions?', opts: [['Yes', 'mAp'], ['No', 'mP1']] },
    mAp: { title: 'Consider an antipsychotic, and refer', tone: 'warn', items: ['**Refer to a specialist** when available.', '**Start low, go slow.** Lowest effective dose.', 'Review the need **at least monthly**. Watch for **EPS**.', 'Avoid **i.v. haloperidol** and **diazepam**.', 'Higher risk of **cerebrovascular events and death** in dementia-related psychosis: discuss it with the person and family.'], links: [['Antipsychotic table', '#/m/psy/guide/medicines'], ['Older adults', '#/m/psy/guide/special']], next: [['The rest of the plan: Protocol 1', 'mP1'], ['Go to follow-up', 'f1']] },
    mDep: { short: 'Severity of depression', q: 'How severe is the depression?', opts: [['Mild to moderate', 'mDepM'], ['Severe, or psychosocial care has not worked', 'mDepS']] },
    mDepM: { title: 'Psychological treatment', items: ['Consider **CBT, interpersonal therapy, structured counselling or behavioural activation**.', 'An antidepressant is **not first line**.', 'It may not be feasible in severe dementia.'], links: [['DEM2', '#/recs/DEM2'], ['Depression', '#/m/dep']], next: [['Go to follow-up', 'f1']] },
    mDepS: { title: 'Consider an SSRI', tone: 'warn', items: ['An **SSRI**, **not a tricyclic**.', 'Check for **suicide risk**.', 'See the person **monthly** while on medicine.'], links: [['Depression medicines', '#/m/dep/guide/medicines'], ['Self-harm and suicide', '#/m/sui/helper']], next: [['Go to follow-up', 'f1']] },
    mCar: { title: 'Carer support', items: ['Acknowledge the stress. Encourage asking for help.', 'Train skills with **active practice**, such as role play.', 'Arrange **respite care** and look for financial support.', 'Assess for **depression and anxiety**.'], note: 'Should be offered: mindfulness-based interventions, multicomponent interventions, psychoeducation, psychotherapy or counselling (DEM1.1).', links: [['Supporting carers', '#/m/dem/guide/carer-support'], ['DEM1.2', '#/recs/DEM1.2']], next: [['Go to follow-up', 'f1']] },

    f1: { short: 'Stable', q: 'Is the person stable?', list: ['No worsening of symptoms', 'No decline in function', 'Behavioural or psychological symptoms, if any, are improving'], hint: 'See the person at least every 3 months, and monthly if on medicine.', opts: [['Yes', 'fYes'], ['No', 'f2']] },
    fYes: { title: 'Continue the plan', items: ['Follow up at least every **3 months**; **monthly** if on medicine.'], next: [['Routine checks', 'fMon']] },
    f2: { short: 'Sudden change', q: 'Was the change sudden, over hours to weeks?', opts: [['Yes', 'rDel'], ['No', 'f3']] },
    f3: { short: 'On medicine', q: 'Is the person taking medicine for dementia or its symptoms?', opts: [['Yes', 'fMed'], ['No', 'fNo']] },
    fMed: { title: 'Review the medicine', items: ['Check **adherence, side-effects and dose**.', 'Adjust, or consider an alternative.', 'Review psychosocial interventions and look for medical problems.'], next: [['Routine checks', 'fMon']] },
    fNo: { title: 'Review the plan', items: ['Review psychosocial interventions.', 'Look for **medical problems**.', 'Consider medicine only **if appropriate**.'], next: [['Is a medicine for cognition appropriate?', 'mCog'], ['Behavioural symptoms', 'mP2'], ['Routine checks', 'fMon']] },
    fMon: { title: 'At every visit', items: ['**Side-effects.** EPS on an antipsychotic: **stop or reduce** the dose.', 'Medical and MNS conditions.', 'Daily activities and care needs.', '**Safety**: driving and cooking.', 'New behavioural symptoms, **depression, suicide risk**.', '**The carers\' needs.**', 'Continue psychosocial interventions.'] }
  }
});

MG.add('dem', 'cards', {
  core: [
    { id: 'k01', tag: 'Definition', q: 'How does the guide describe dementia?', a: 'A chronic and progressive syndrome caused by changes in the brain. It affects mental ability, personality and behaviour, and usually interferes with daily activities. It is not normal ageing.' },
    { id: 'k02', tag: 'Protocols', q: 'What decides between Protocol 1 and Protocol 2?', a: 'Whether there are behavioural or psychological symptoms. Protocol 2 is Protocol 1 plus their management.' },
    { id: 'k03', tag: 'Psychoeducation', q: 'What do you ask before giving the diagnosis?', a: 'Whether the person wants to know it, and with whom it should be shared.' },
    { id: 'k04', tag: 'Daily living', q: 'Name four ways to make the home safer and easier.', a: 'Clear floors, hand-rails or ramps, signs for the toilet, bathroom and bedroom, and aids for vision and hearing.' },
    { id: 'k05', tag: 'Cognition', q: 'How can carers help cognition day to day?', a: 'Give orientation, use newspapers, radio and family albums, speak in short simple sentences with little background noise, and keep a routine.' },
    { id: 'k06', tag: 'Incontinence', q: 'What must happen before incontinence is called permanent?', a: 'All possible causes are evaluated and treatments tried.' },
    { id: 'k07', tag: 'Behaviour', q: 'What are the steps for managing behavioural symptoms without medicine?', a: 'Treat physical causes such as pain and infection; identify and change triggers; adapt the environment; soothe, calm or distract.' },
    { id: 'k08', tag: 'Carers', q: 'What makes skills training for carers most effective?', a: 'Active participation, such as role play.' },
    { id: 'k09', tag: 'Carers', q: 'What is respite care?', a: 'Another family member or suitable person takes over care for a time, so that the main carer can rest or do other things.' },
    { id: 'k10', tag: 'Follow-up', q: 'How often is follow-up in dementia?', a: 'At least every 3 months. Monthly if on medicine.' },
    { id: 'k11', tag: 'Follow-up', q: 'What does "stable" mean at follow-up?', a: 'No worsening of symptoms or decline in function, and behavioural or psychological symptoms, if present, are improving.' },
    { id: 'k12', tag: 'Follow-up', q: 'Which safety risks are reviewed as dementia progresses?', a: 'Driving, cooking and similar activities, which are limited as needed.' }
  ],
  recs: [
    { id: 'r01', tag: 'DEM1.1', q: 'Which interventions should be offered to carers of people with dementia?', a: 'Mindfulness-based interventions, multicomponent interventions, psychoeducation, and psychotherapy or counselling.', why: 'Strong, despite low certainty, because benefits exceed harms and carers often have poor mental health.' },
    { id: 'r02', tag: 'DEM1.2', q: 'What does the 2023 guideline say about respite care?', a: 'It should be considered for carers of people living with dementia.', why: 'Conditional, low certainty.' },
    { id: 'r03', tag: 'DEM1.3', q: 'What is recommended for depression and anxiety in carers?', a: 'Assess and treat them in line with the mhGAP recommendations for depression and anxiety.', why: 'Strong, low certainty.' },
    { id: 'r04', tag: 'DEM2', q: 'Which treatments should be considered for mild to moderate depression in dementia?', a: 'CBT, interpersonal therapy, structured counselling and behavioural activation.', why: 'Conditional, low certainty. Retained from 2015.' },
    { id: 'r05', tag: 'DEM2 remarks', q: 'When is an antidepressant considered in dementia, and which class is avoided?', a: 'In severe depression, or when psychosocial interventions are ineffective: an SSRI. Not a tricyclic.', why: 'Existing recommendation, confirmed by the guideline group.' },
    { id: 'r06', tag: 'DEM3.1', q: 'What amount of exercise does DEM3.1 state?', a: '3 to 4 times a week, 30 to 45 minutes, for more than 12 weeks.', why: 'Strong, high certainty: the strongest evidence in the dementia module.' },
    { id: 'r07', tag: 'DEM3.2', q: 'Which non-pharmacological interventions should be considered for people with dementia?', a: 'CBT, cognitive stimulation therapy and cognitive training.', why: 'Conditional, low certainty.' },
    { id: 'r08', tag: 'DEM3', q: 'Music, aromatherapy, reminiscence and animal-assisted therapy: are they recommended?', a: 'No specific recommendation. They may help individual symptoms, but evidence is limited.' },
    { id: 'r09', tag: 'DEM1', q: 'Why are support groups not named in DEM1.1?', a: 'Evidence was insufficient on their own. They may be part of a multicomponent intervention.', why: 'OVE1 does name mutual support groups, but for carers in psychosis and bipolar disorder.' }
  ],
  dx: [
    { id: 'd01', tag: 'Step 1', q: 'Which two findings are both needed in step 1?', a: 'Problems with memory or orientation, and difficulty with key roles or activities.' },
    { id: 'd02', tag: 'Informant', q: 'What do you ask the informant?', a: 'Recent changes in thinking, memory and orientation, when they started, and whether they are getting worse.' },
    { id: 'd03', tag: 'Time course', q: 'Which time course fits dementia?', a: 'Present and slowly progressing for at least 6 months.' },
    { id: 'd04', tag: 'Delirium', q: 'How does the guide define delirium?', a: 'A transient, fluctuating mental state with disturbed attention that develops over a short time and fluctuates during the day.' },
    { id: 'd05', tag: 'Delirium', q: 'What are the causes of delirium in the guide?', a: 'Infections, medicines, metabolic abnormalities, and substance intoxication or withdrawal.' },
    { id: 'd06', tag: 'Delirium', q: 'Which medicines do you review first in suspected delirium?', a: 'Those with strong anticholinergic effects: antidepressants, many antihistamines and antipsychotics.' },
    { id: 'd07', tag: 'Pseudodementia', q: 'What is pseudodementia, and what do you do?', a: 'Cognitive impairment caused by depression. Manage the depression, then review the criteria for dementia again.' },
    { id: 'd08', tag: 'Unusual features', q: 'Which features need referral to a specialist?', a: 'Onset before 60; onset with head injury, stroke or altered consciousness; signs of hypothyroidism; history of a sexually transmitted infection, including HIV.' },
    { id: 'd09', tag: 'Risk factors', q: 'Which cardiovascular risk factors does the guide list?', a: 'Hypertension, high cholesterol, diabetes, smoking, obesity, heart disease, and previous stroke or TIA.' },
    { id: 'd10', tag: 'Symptoms', q: 'List the behavioural and the psychological symptoms.', a: 'Behavioural: wandering, night-time disturbance, agitation, aggression. Psychological: hallucinations, delusions, anxiety, uncontrollable emotional outbursts.' },
    { id: 'd11', tag: 'Carers', q: 'Which three questions assess the carer?', a: 'Difficulty coping or strain? Depressed mood? Loss of income or extra expenses?' }
  ],
  pharm: [
    { id: 'p01', tag: 'Cholinesterase inhibitors', q: 'Name the three cholinesterase inhibitors in the guide.', a: 'Donepezil, galantamine and rivastigmine.' },
    { id: 'p02', tag: 'Cholinesterase inhibitors', q: 'When may cholinesterase inhibitors or memantine be considered?', a: 'Where Alzheimer\'s disease can be specifically diagnosed, with specialist support and supervision, and carers who can monitor side-effects and response. Not routinely for all dementia.' },
    { id: 'p03', tag: 'Memantine', q: 'Which medicine may be considered in dementia with vascular disease?', a: 'Memantine.' },
    { id: 'p04', tag: 'Antipsychotics', q: 'When is an antipsychotic considered in dementia?', a: 'When there is imminent risk to the person or carer, or symptoms persist, after psychosocial interventions have come first.' },
    { id: 'p05', tag: 'Antipsychotics', q: 'What are the rules for using an antipsychotic in dementia?', a: 'Start low and go slow, lowest effective dose, review the need at least monthly, and monitor for EPS.' },
    { id: 'p06', tag: 'Avoid', q: 'Which two medicines are avoided for behavioural symptoms of dementia?', a: 'Intravenous haloperidol and diazepam.' },
    { id: 'p07', tag: 'Antipsychotics', q: 'What is the main warning for antipsychotics in dementia-related psychosis?', a: 'A higher risk of cerebrovascular events and death.', why: 'Stated in the Psychoses module (chapter 4).' },
    { id: 'p08', tag: 'Side-effects', q: 'EPS appears on an antipsychotic in dementia. What do you do?', a: 'Stop it or reduce the dose.' },
    { id: 'p09', tag: 'Depression', q: 'Which antidepressant class is considered in dementia with severe depression?', a: 'An SSRI, not a tricyclic antidepressant.' }
  ],
  cases: [
    { id: 'c01', tag: 'Delirium', q: 'A 78-year-old woman became confused 2 days ago. She is drowsy in the afternoon, awake and shouting at night, and cannot follow a conversation. Her family says that she was managing her own shop last week. What is most likely?', choices: ['Alzheimer\'s disease with behavioural symptoms', 'Delirium', 'Pseudodementia from an unrecognized depressive episode', 'Late-onset psychosis'], answer: 1, why: 'Abrupt onset, fluctuation and poor attention point to delirium. Look for infection, medicine effects, pain, and nutritional or electrolyte problems.' },
    { id: 'c02', tag: 'Diagnosis', q: 'A 74-year-old man has become more forgetful over 18 months. He gets lost on familiar streets and can no longer pay bills. He is alert and not depressed. What does the guide suggest?', choices: ['Normal ageing; reassure the family', 'Suspect delirium and send a urinalysis', 'Suspect dementia and look for other medical issues', 'Start donepezil today'], answer: 2, why: 'Memory and function are both affected, with slow progression for more than 6 months. Step 3 comes next. Medicine is not a routine first step.' },
    { id: 'c03', tag: 'Depression', q: 'A 70-year-old widow has poor memory since her husband died 8 months ago. She has low mood, no interest in anything, poor sleep, and says that her life is over. What comes first?', choices: ['Ask about suicidal thoughts, and manage the depression', 'Start memantine and review her memory in 3 months', 'Diagnose dementia, since symptoms have lasted more than 6 months', 'Offer cognitive training'], answer: 0, why: 'Moderate to severe depression can impair cognition. Check suicide risk, treat the depression, then review the criteria for dementia again.' },
    { id: 'c04', tag: 'Unusual features', q: 'A 52-year-old teacher has had worsening memory and judgement for a year. There is no depression or delirium. What does the guide advise?', choices: ['Refer to a specialist', 'Follow Protocol 1 and see her every 3 months', 'Start rivastigmine, as early onset needs early treatment', 'Reassure her that this is stress'], answer: 0, why: 'Onset before 60 is an unusual feature, and any unusual feature means specialist referral.' },
    { id: 'c05', tag: 'Behaviour', q: 'An 82-year-old man with dementia has started hitting his daughter when she bathes him. He holds his hip and winces. What do you do first?', choices: ['Give diazepam before each bath', 'Start risperidone at a low dose, with monthly review', 'Tell the daughter to be firm with him', 'Examine him for a painful hip'], answer: 3, why: 'First look for a physical cause, such as pain or infection. Diazepam is avoided, and psychosocial and medical causes come before an antipsychotic.' },
    { id: 'c06', tag: 'Antipsychotic', q: 'A woman with dementia believes that her husband is an intruder and has twice attacked him with a knife. Pain, infection and triggers have been dealt with. Which option fits the guide?', choices: ['Haloperidol i.v. to settle her quickly', 'A low-dose antipsychotic, reviewed at least monthly', 'Diazepam at night for as long as she needs it', 'No medicine, since antipsychotics are never used in dementia'], answer: 1, why: 'There is imminent risk to the carer. Start low, go slow, use the lowest effective dose, watch for EPS, and refer to a specialist. The risks of stroke and death are discussed with the family.' },
    { id: 'c07', tag: 'Medicines', q: 'A health centre has no specialist and cannot make a specific diagnosis of Alzheimer\'s disease. A son asks for donepezil for his mother. What is the best answer?', choices: ['Give donepezil, since it cannot do harm', 'Give memantine instead, because it needs no specialist or monitoring', 'Explain that it is not suitable here, and offer psychosocial care', 'Give both at half dose'], answer: 2, why: 'These medicines are not routine. They need a specific diagnosis, specialist supervision and close monitoring.' },
    { id: 'c08', tag: 'Exercise', q: 'A family asks what their father with dementia can do to stay well. Which advice has strong support with high certainty in 2023?', choices: ['Lavender aromatherapy every evening for at least 4 weeks', 'Exercise 3 to 4 times a week, 30 to 45 minutes', 'Memory games on a phone', 'Complete rest, to prevent falls'], answer: 1, why: 'DEM3.1 is strong with high certainty: 3 to 4 times a week for 30 to 45 minutes, for more than 12 weeks.' },
    { id: 'c09', tag: 'Carers', q: 'A daughter who cares for her mother cries during the visit. She sleeps badly, has lost interest in things and has stopped working. What should you do?', choices: ['Focus on the mother, as she is the patient', 'Advise a nursing home so that the daughter can go back to work', 'Tell her that this is a normal part of caring and will pass', 'Assess the daughter for depression, and offer support'], answer: 3, why: 'DEM1.3 (strong): depression and anxiety in carers should be assessed and treated. She also needs carer interventions, respite care and help with lost income.' },
    { id: 'c10', tag: 'Depression in dementia', q: 'A man with moderate dementia has severe depression. Counselling has not helped. Which medicine group should be considered?', choices: ['An SSRI', 'A tricyclic, such as amitriptyline', 'A benzodiazepine, for a short time', 'A cholinesterase inhibitor'], answer: 0, why: 'The guideline supports an SSRI, not a tricyclic, in severe depression or when psychosocial interventions are ineffective. Tricyclics have strong anticholinergic effects.' },
    { id: 'c11', tag: 'Follow-up', q: 'A woman with dementia has taken risperidone for aggression for 5 weeks. She is calmer, but stiff and shuffling. What does the guide advise?', choices: ['Continue, as the aggression has improved', 'Add biperiden and continue the same dose', 'Stop risperidone or lower the dose', 'Change to i.v. haloperidol'], answer: 2, why: 'EPS on an antipsychotic in dementia: stop or reduce the dose. Anticholinergics can worsen confusion and memory.' },
    { id: 'c12', tag: 'Delirium', q: 'An 81-year-old woman with stable dementia was given an antihistamine for itching. Three days later she is suddenly much more confused, is drowsy at times, and sees insects on the wall. What do you do first?', choices: ['Tell the family that her dementia has moved to a new stage', 'Start low-dose haloperidol for the hallucinations', 'Suspect delirium, review the antihistamine and look for other causes', 'Give diazepam at night so that she sleeps'], answer: 2, why: 'An abrupt change over days points to delirium, not to a new stage of dementia. Many antihistamines are strongly anticholinergic. Also check for infection, pain, and nutritional or electrolyte problems.' },
    { id: 'c13', tag: 'Behaviour', q: 'A 77-year-old man with dementia walks out of the front door every afternoon to go to his old workplace. He is calm, and has no pain or infection. What do you suggest?', choices: ['A safe place to walk, a sign on the street door, and distraction', 'Give diazepam after lunch', 'Lock him in his bedroom in the afternoons, for his own safety and that of the family', 'Start risperidone and review it in 6 months'], answer: 0, why: 'Start with psychosocial steps: safe areas for wandering, signs, and something that he enjoys. Diazepam is avoided. An antipsychotic is for imminent risk, or for symptoms that persist after these steps.' },
    { id: 'c14', tag: 'Unusual features', q: 'A 68-year-old woman has been getting more forgetful for 8 months and can no longer do the marketing. She has a goitre, dry skin and a pulse of 50. What is the next step?', choices: ['Diagnose Alzheimer\'s disease and start donepezil', 'Refer her: this may be hypothyroidism', 'Start a weight-reducing diet and see her in 3 months', 'Reassure her, as forgetfulness is normal at 68'], answer: 1, why: 'Goitre, slow pulse and dry skin are among the unusual features that need referral to a specialist. The others are onset before 60, onset linked to head injury, stroke or altered consciousness, and a history of a sexually transmitted infection, including HIV.' }
  ]
});
