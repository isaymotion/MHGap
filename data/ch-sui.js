/* Chapter 9: Self-harm and suicide (SUI).
   Sources: mhGAP Intervention Guide version 2.0 (WHO, 2016), pages 131 to 139, written in the app's own words;
   mhGAP guideline, 3rd edition (WHO, 2023), section 3.11 (SUI1 to SUI3). Beyond mhGAP panels name their own source. */
MG.add('sui', 'guide', {
  source: 'mhGAP Intervention Guide 2.0, Self-harm and suicide (pages 131 to 139), and mhGAP guideline 2023, section 3.11 (pages 108 to 111)',
  objectives: [
    'Say who must be asked about self-harm, and over what period.',
    'Work through the five assessment steps in order.',
    'Tell a medically serious act, imminent risk and risk apart, and match each to its protocol.',
    'List what a facility needs before it can treat acute pesticide poisoning, and what never to do.',
    'Offer psychosocial support, carer support and psychoeducation.',
    'Prescribe safely for a person at risk.',
    'Plan follow-up over two years.',
    'Apply the 2023 recommendations on safety planning, media campaigns and digital interventions.'
  ],
  sections: [
    { id: 'overview', title: 'Overview: who to ask', body: [
      { title: 'Before you read', tip: 'This chapter can be hard to read, for anyone. If it touches something of your own, stop, and talk to a person you trust or a mental health professional. In the Philippines you can call the NCMH Crisis Hotline, **1553**, at any hour.' },
      { table: { head: ['Term', 'Meaning'], rows: [
        ['**Suicide**', 'Deliberately ending one\'s own life'],
        ['**Self-harm**', 'The **broader** term: intentional self-inflicted poisoning or injury, **with or without** the intent to die']
      ] } },
      'Ask **everyone over 10 years of age** who has any of these:',
      { ul: ['Any of the **priority MNS conditions**', '**Chronic pain**', '**Acute emotional distress**'] },
      'Ask about two periods:',
      { ul: ['**Thoughts or plans**: the **last month**', '**Acts** of self-harm: the **last year**'] },
      'Ask at the **first assessment**, and again **from time to time** as needed. Attend to the person\'s mental state and distress as you go.',
      { title: 'Asking does not cause it', tip: 'Asking about self-harm **does not provoke** it. It often lowers the anxiety around these thoughts and helps the person feel understood. **Build some rapport first**, then ask, and invite the person to explain the reasons.' }
    ], check: [
      { q: 'What are the two time windows to ask about?', a: 'Thoughts or plans in the last month, and acts in the last year.' },
      { q: 'Is intent to die needed for an act to count as self-harm?', a: 'No. The term covers acts with and without the intent to die.' },
      { q: 'Name the three groups who must be asked.', a: 'People over 10 years of age with a priority MNS condition, chronic pain, or acute emotional distress.' }
    ] },

    { id: 'assess', title: 'Assessment: five steps', body: [
      'Start this assessment for **extreme hopelessness or despair**, for current or past thoughts, plans or acts of self-harm, for signs of a serious act, or for anyone in the groups above.',
      { table: { head: ['Step', 'Question', 'If yes'], rows: [
        ['**1**', 'A **medically serious act** of self-harm?', '**Protocol 1**. Back to step 2 once medically stable'],
        ['**2**', '**Imminent risk** of self-harm or suicide?', '**Protocol 2**, then step 3. If not imminent but there is a recent history: **Protocol 3**, then step 3'],
        ['**3**', '**Concurrent MNS** conditions?', 'Manage them with their own modules'],
        ['**4**', '**Chronic pain**?', 'Manage the pain, and treat any relevant medical condition'],
        ['**5**', '**Emotional symptoms** severe enough to need clinical management?', 'Manage them with the other complaints module (OTH)']
      ] } },
      { title: 'Finish the list', tip: 'Every path goes on to **steps 3, 4 and 5**, even when the risk looks unlikely. Managing the crisis is not the end of the assessment.' }
    ], check: [
      { q: 'Give the five steps in order.', a: 'Medically serious act, imminent risk, concurrent MNS conditions, chronic pain, severe emotional symptoms.' },
      { q: 'The risk of self-harm is unlikely after step 2. Do you stop?', a: 'No. Go on to steps 3, 4 and 5.' }
    ] },

    { id: 'serious', title: 'Step 1 and Protocol 1: a medically serious act', body: [
      'Look for self-injury, and for signs that need **urgent medical treatment**.',
      { ul: ['Signs of **poisoning or intoxication**', '**Bleeding** from a self-inflicted wound', '**Loss of consciousness**', '**Extreme lethargy**'] },
      '**None of these:** treat any injury as needed, and go to step 2.',
      '**Any of these: Protocol 1**',
      { ol: [
        'Bring the person to a **secure, supportive place in a health facility**.',
        '**Do not leave the person alone.**',
        '**Treat the injury or poisoning.** For pesticides, see the next section.',
        'If the person must be admitted, **keep up close monitoring** to prevent suicide on the ward.',
        'Care for the person who has self-harmed, and offer **psychosocial support** and **support for carers**.',
        'Consult a **mental health specialist** if one is available.',
        'Keep **regular contact** and follow up.'
      ] },
      { tip: 'Protocol 1 treats the body first. **Once the person is medically stable, go back to step 2** and assess the risk that remains.' }
    ], check: [
      { q: 'Which four findings point to a medically serious act?', a: 'Signs of poisoning or intoxication, bleeding from a self-inflicted wound, loss of consciousness, and extreme lethargy.' },
      { q: 'The person is now medically stable. What next?', a: 'Return to step 2 and assess for imminent risk.' }
    ] },

    { id: 'pesticide', title: 'Acute pesticide poisoning', body: [
      'First ask: **can this facility treat it?** It needs a minimum set of skills and resources.',
      { ul: [
        'Skill in **resuscitation**, and in recognizing the clinical features of pesticide poisoning',
        'Skill in managing the **airway**: able to **intubate**, and to keep the person breathing until a ventilator is connected',
        '**Atropine**, and the means to give it **i.v.**, if signs of **cholinergic poisoning** develop',
        '**Diazepam**, and the means to give it **i.v.**, if the person has **seizures**'
      ] },
      { table: { head: ['Can the facility do this?', 'Action'], rows: [
        ['**Yes**', 'Treat, using the WHO document **Clinical Management of Acute Pesticide Intoxication**'],
        ['**No**', '**Transfer immediately** to a facility that can']
      ] } },
      { dodont: { 'do': ['Consider **activated charcoal** only if **all three** are true: the person is **conscious**, gives **informed consent**, and arrives **within 1 hour** of the poisoning.'], dont: ['Do not **force vomiting** (not recommended).', 'Do not give **oral fluids**.'] } },
      { title: 'No doses here', tip: 'This module names atropine and diazepam but prints **no doses** for poisoning. Use the WHO document, your hospital\'s protocol or a poison control centre.' }
    ], check: [
      { q: 'Your clinic cannot intubate. A person arrives after pesticide poisoning. What do you do?', a: 'Transfer immediately to a facility with the skills and resources, and do not leave the person alone.' },
      { q: 'When may activated charcoal be considered?', a: 'The person is conscious, gives informed consent, and presents within 1 hour.' },
      { q: 'Name two things not to do.', a: 'Force vomiting, or give oral fluids.' }
    ] },

    { id: 'imminent', title: 'Step 2: imminent risk, or risk?', body: [
      'Ask **the person and the carers**. Risk is **imminent** if either is true:',
      { ul: [
        '**Current** thoughts or plan of self-harm or suicide',
        'A **recent history** (thoughts or plan in the past month, or an act in the past year) **plus** one of these now: **extreme agitation, violence, distress, or no communication**'
      ] },
      { table: { head: ['Finding', 'Meaning', 'Go to'], rows: [
        ['**Current** thoughts or plan', 'Imminent risk is likely', '**Protocol 2**'],
        ['Recent history, **and** agitated, violent, distressed or not communicating', 'Imminent risk is likely', '**Protocol 2**'],
        ['Recent history, none of these', 'Imminent risk is unlikely, but **a risk may persist**', '**Protocol 3**'],
        ['Neither', 'Risk is unlikely', 'Step 3']
      ] } },
      { title: 'A person who will not talk', tip: '**Lack of communication** counts as a warning sign when there is a recent history. Silence is not reassurance. Ask the carers.' }
    ], check: [
      { q: 'A man had suicidal thoughts two weeks ago, none now, and he is calm. Which protocol?', a: 'Protocol 3. Imminent risk is unlikely, but a risk may persist.' },
      { q: 'Which four states make a recent history count as imminent risk?', a: 'Extreme agitation, violence, distress, or lack of communication.' }
    ] },

    { id: 'protocols', title: 'Protocols 2 and 3', body: [
      { table: { head: ['Action', 'Protocol 2: imminent risk', 'Protocol 3: risk'], rows: [
        ['**Remove means**', 'Yes', 'Through advice to the person and carers'],
        ['**Secure place**', 'Yes. A **separate, quiet room** while waiting, if possible', ''],
        ['**Never alone**', '**Yes.** A **named** staff or family member at all times', ''],
        ['**Mental state and distress**', 'Attend to them', ''],
        ['**Psychoeducation**', 'Person and carers', ''],
        ['**Psychosocial support**', 'Yes', 'Yes'],
        ['**Carers support**', 'Yes', ''],
        ['**Specialist**', 'Consult if available', 'Consult if available'],
        ['**Regular contact, follow-up**', 'Yes', 'Yes']
      ] } },
      'After either protocol, **continue to step 3**.',
      { title: 'Reading the empty boxes', tip: 'A blank means the 2016 protocol does not list that action there. It does not forbid it. Protocol 3 has three actions: psychosocial support, a specialist if available, and regular contact.' }
    ], check: [
      { q: 'What are the first and most specific actions in Protocol 2?', a: 'Remove the means of self-harm, create a secure and supportive environment, never leave the person alone, and assign a named person to ensure safety at all times.' },
      { q: 'What are the three actions of Protocol 3?', a: 'Offer and activate psychosocial support, consult a mental health specialist if available, and maintain regular contact and follow-up.' }
    ] },

    { id: 'care', title: 'Care for the person who has self-harmed', body: [
      { ul: [
        '**The same care, respect and privacy** as anyone else, with sensitivity to the distress behind the act.',
        '**Constant supervision** while waiting, with a designated staff or family member.',
        '**Remove access to means.**',
        'Bring in family, friends and community resources to **monitor and support** during the period of imminent risk.',
        'Include carers **if the person wants them**. If possible, still make time for a **one-to-one interview**, so that private issues can come out.',
        'Offer carers emotional support if they need it.',
        'Ensure **continuity of care**.'
      ] },
      { title: 'Admission to a general ward', tip: 'A **non-psychiatric** ward of a general hospital **is not the place to prevent self-harm**, and the guide does not recommend it for that. If the medical consequences of the act make it necessary, **monitor closely** to prevent more self-harm in the hospital.' }
    ], check: [
      { q: 'Is admission to a general medical ward recommended to prevent self-harm?', a: 'No. It is used only when the medical consequences need it, and then with close monitoring.' },
      { q: 'The family wants to stay for the whole interview. What does the guide advise?', a: 'Include them if the person wants it, but if possible also hold a one-to-one interview.' }
    ] },

    { id: 'medicines', title: 'Prescribing safely', body: [
      'The module has **no medicine for self-harm itself**. Medicines treat the **concurrent conditions**, by their own modules.',
      { ul: [
        'Choose the medicine that is **least hazardous in an intentional overdose**.',
        'Give **short courses**, for example **one week at a time**.'
      ] },
      '**Cautions from the other chapters of this app**',
      { table: { head: ['Medicine', 'Caution', 'Chapter'], rows: [
        ['**Tricyclics** (amitriptyline)', 'Avoid with thoughts or plans of suicide: overdose **may be fatal**. **SSRIs** are first choice in adults', 'DEP'],
        ['**SSRIs**, adolescents and young adults', 'Suicidal ideation **may increase**. Monitor closely', 'DEP, CMH'],
        ['**Phenytoin**', 'More suicidal ideation is listed among its serious side-effects', 'EPI'],
        ['**Disulfiram**', 'Contraindicated with **suicide risk**', 'SUB'],
        ['**Acamprosate**', 'Suicidality is among its side-effects', 'SUB']
      ] } },
      { title: 'Who keeps the medicine', tip: 'When risk is imminent, the depression chapter asks **carers to keep and monitor the medicine**, with frequent follow-up.' }
    ], check: [
      { q: 'What two rules guide prescribing for a person who has self-harmed?', a: 'Use the medicines that are least hazardous in overdose, and prescribe short courses, such as one week at a time.' },
      { q: 'Depression with suicidal thoughts in an adult: SSRI or tricyclic?', a: 'SSRI. Avoid tricyclics because overdose may be fatal.' }
    ] },

    { id: 'psychosocial', title: 'Psychosocial support', body: [
      '**Offer support to the person**',
      { ul: [
        'Explore **reasons and ways to stay alive**.',
        'Focus on **strengths**: ask how earlier problems were resolved.',
        'Consider **problem-solving therapy** for people with an act of self-harm **within the last year**, if there are enough trained people.'
      ] },
      '**Activate support around the person**',
      { ul: [
        'Family, friends and others **monitor closely for as long as the risk lasts**.',
        '**Restrict access to means** while there are thoughts or plans: pesticides and other toxic substances, prescription medicines, firearms.',
        '**Informal** resources: relatives, friends, colleagues, religious leaders.',
        '**Formal** resources, if available: crisis centres and local mental health centres. Philippine numbers are in the hotlines section below.'
      ] },
      '**Support the carers**',
      { ul: [
        'Tell them that asking about suicide often brings **relief**, less anxiety and a sense of being understood.',
        'They may be under **severe stress**. Offer them emotional support too.',
        'Frustration is understandable, but they should avoid **hostility and severe criticism** towards the person.'
      ] },
      { title: 'New 2023: two ways to add support', note: 'Consider **safety planning-type interventions** with follow-up or other support (SUI1). **Stand-alone digital interventions** based on CBT, DBT, problem-solving therapy or mindfulness should be considered as support for people with suicidal thoughts (SUI3). Both are conditional.' }
    ], check: [
      { q: 'What does the guide mean by restricting access to means?', a: 'Keeping pesticides and other toxic substances, prescription medicines and firearms away from the person while there are thoughts or plans.' },
      { q: 'What should carers avoid?', a: 'Hostility and severe criticism towards the person.' }
    ] },

    { id: 'psychoed', title: 'Psychoeducation: key messages', body: [
      'For the person **and** the carers:',
      { ul: [
        'If thoughts of self-harm or suicide come, **seek help at once** from a trusted family member, a friend or a health worker.',
        '**It is okay to talk about suicide.** Talking does not provoke the act.',
        '**Suicides are preventable.**',
        'An episode of self-harm shows **severe emotional distress**: the person sees no other way out. So support for the emotional problems and stressors must be **immediate**.',
        '**Remove means** of self-harm from the home, such as pesticides, firearms and medicines.',
        'The **social network**, family included, matters for support.'
      ] }
    ], check: [
      { q: 'A mother is afraid that talking about suicide will give her son the idea. What do you tell her?', a: 'Talking about suicide does not provoke the act, and it often brings relief.' }
    ] },

    { id: 'followup', title: 'Follow-up', body: [
      'Keep **regular contact** by telephone, home visits, letters or contact cards.',
      { table: { head: ['Period', 'How often (examples in the guide)'], rows: [
        ['**First 2 months**', 'Most often: **daily or weekly**'],
        ['**After 2 months**, improving', 'Every **2 to 4 weeks**'],
        ['**Second year**, improving', '**Twice** in the year'],
        ['**Total**', '**2 years**, and for as long as the risk persists']
      ] } },
      { ul: [
        '**Improving:** decrease contact step by step, and continue for 2 years.',
        '**Not improving:** more intense or longer contact as needed, and **refer to a specialist** as needed.',
        '**At every contact, in both groups:** ask about **suicidal thoughts and plans**. If the risk may be imminent, go back to the assessment.'
      ] }
    ], check: [
      { q: 'How long does follow-up last when the person is improving?', a: '2 years, with less and less contact.' },
      { q: 'What is asked at every contact?', a: 'Suicidal thoughts and plans.' }
    ] },

    { id: 'hotlines', title: 'Crisis hotlines in the Philippines', body: [
      'mhGAP asks you to link the person with **formal support**. These are the Philippine lines to give to patients and carers, or to use yourself.',
      { hotlines: true },
      { title: 'A number is not a plan', tip: 'With **imminent risk**, a hotline does not replace Protocol 2: remove means, and never leave the person alone. **Call the line together** if you can, and write the number down for the person and the carers.' }
    ], check: [
      { q: 'What is the short number of the NCMH Crisis Hotline?', a: '1553, toll-free from a landline. Mobile numbers are listed for Smart and Globe.' },
      { q: 'Can you give a person at imminent risk a hotline number and send them home?', a: 'No. Protocol 2 comes first: remove means, a secure place, and never alone.' }
    ] },

    { id: 'updates', title: 'What changed in 2023', body: [
      'The 2023 guideline asked **three questions** on self-harm and suicide. The 2016 protocols are not replaced.',
      { table: { head: ['Question', 'Answer', 'Strength, certainty'], rows: [
        ['**SUI1** Safety planning (new)', 'Safety planning-**type** interventions, with several components or with follow-up or support, **can be considered**', 'Conditional, very low'],
        ['**SUI2** Media campaigns alone', '**No recommendation**: not enough evidence', 'None'],
        ['**SUI3** Stand-alone digital interventions (new)', '**Should be considered** as support for people with suicidal thoughts, when based on CBT, DBT, problem-solving therapy or mindfulness', 'Conditional, low']
      ] } },
      { title: 'SUI1: why "type"', note: 'The evidence for safety planning **alone**, as first defined, is **insufficient**. Interventions built on it reduced a combined outcome of **suicide attempts and deaths** in one meta-analysis, **not suicidal ideation**. A separate narrative review did link safety planning with less ideation. The studies differed in how they defined suicidal behaviour, so the effect may be overstated. The value of **keeping contact** also counted.' },
      { title: 'SUI2: media campaigns', note: 'The question was about campaigns **on their own**. As part of a **combination** of interventions, they may reduce suicide attempts. Possible harms need study too, above all where services are lacking.' },
      { title: 'SUI3: what digital tools can and cannot do', note: 'Pooled effects on **suicidal thoughts** were **small**. Effects on suicides and attempts were not shown, because studies were too small. All came from **high-income countries**. Protect **safety, confidentiality, informed consent and privacy**, and keep other services for people without a device. Some people **prefer a person** to a screen. A digital tool can also **take resources** from interventions that work better.' }
    ], check: [
      { q: 'Does the 2023 guideline recommend safety planning on its own?', a: 'No. It supports safety planning-type interventions with several components, or supplemented with follow-up or support.' },
      { q: 'What did digital interventions change in the studies?', a: 'Suicidal thoughts, by a small amount. No effect on suicides or attempts was shown.' }
    ] },

    { id: 'beyond', title: 'Beyond mhGAP', body: [
      'These panels add detail from other books for comparison. They are **not part of the WHO guidance**. Where they differ from mhGAP, know which source you are quoting.',
      { beyond: { src: 'DSM-5-TR', title: 'Two proposed conditions, not official diagnoses', from: 'From the DSM-5-TR Study Companion, chapter 25 (book pages 920 to 926)', items: [
        '**Suicidal behavior disorder**: an attempt within the last **24 months**. Ideation and preparatory acts do not count.',
        '**Nonsuicidal self-injury disorder**: self-injury on **5 or more days** in the last year, without suicidal intent, for relief or another expected effect.',
        'The line between them is the **goal**: a wish to die, or relief. mhGAP puts both under self-harm.',
        'Self-injury still calls for a **suicide risk assessment**. It often comes before attempts by about 1 to 2 years.'
      ] } },
      { beyond: { src: 'DSM-5-TR', title: 'Can risk be predicted?', from: 'From the DSM-5-TR Study Companion, chapter 25 (book page 921)', items: [
        '**No instrument or biomarker** predicts suicidal behavior well enough for one person.',
        'Talking about future plans, or agreeing to a **safety contract**, is a less reliable sign of safety.',
        'About **25 to 30%** of people who attempt will attempt again.'
      ] } },
      { beyond: { src: 'Kaplan', title: 'Warning signs in the interview', from: 'From Kaplan Study, section 25.3 and chapter 7', items: [
        'Ask about suicide **directly in every mental status examination**.',
        'About **8 in 10** people who die by suicide gave some warning.',
        'A **plan of action** is a dangerous sign. So is **sudden calm** in a person who had been threatening suicide.',
        'Raised risk: previous attempt, family history, impulsivity, hopelessness, available means.',
        'Risk can rise in **early recovery** from depression, when energy returns before hope does.'
      ] } },
      { beyond: { src: 'Kaplan', title: 'Safety plan, not a promise', from: 'From Kaplan Study, section 25.3 (an update added in that app, after the book)', items: [
        'The book advises asking the person to promise to call. The app\'s update says that **no-suicide contracts have no evidence** of protecting patients.',
        'A safety plan covers **warning signs, coping steps, people and services to contact**, and **less access to means**.',
        'In one 2018 study in emergency departments, a safety plan **plus follow-up calls** roughly halved suicidal behavior over 6 months. This fits SUI1: the plan **with** support.'
      ] } },
      { beyond: { src: 'Stahl', title: 'Medicines linked to suicide risk', from: 'From the Stahl Study Companion, chapters 5 to 7', items: [
        '**Lithium**: well established to help prevent suicide in mood disorders.',
        '**Clozapine**: the only antipsychotic documented to reduce suicide risk in schizophrenia.',
        '**Ketamine**: can reduce suicidal thoughts within hours, but the effect often lasts only days.',
        '**Mixed features** in depression raise suicidality about fourfold. Antidepressants that block reuptake can make it worse.'
      ] } }
    ], check: [
      { q: 'What separates suicidal behavior from nonsuicidal self-injury in DSM-5-TR?', a: 'The goal: a wish to die, or relief.' },
      { q: 'Which two medicines does Stahl link to lower suicide risk, and in which conditions?', a: 'Lithium in mood disorders, and clozapine in schizophrenia.' }
    ] }
  ]
});

MG.add('sui', 'highyield', [
  { h: 'Who and what to ask', items: [
    'Ask everyone over **10** years with a priority MNS condition, **chronic pain** or acute emotional distress.',
    'Thoughts or plans in the last **month**. Acts in the last **year**.',
    'Asking about self-harm **does not provoke** it.',
    'Self-harm may or may not have a **fatal intent**.'
  ] },
  { h: 'The five steps', items: [
    'Step 1: a **medically serious act**?',
    'Step 2: **imminent risk**?',
    'Step 3: **concurrent MNS** conditions?',
    'Step 4: **chronic pain**?',
    'Step 5: severe **emotional symptoms**? Go to OTH.'
  ] },
  { h: 'Sorting the risk', items: [
    '**Current** thoughts or plan: imminent.',
    'Recent history **and** extreme agitation, violence, distress or **lack of communication**: imminent.',
    'Recent history without these: **Protocol 3**.'
  ] },
  { h: 'Imminent risk', items: [
    '**Remove the means** of self-harm.',
    '**Never leave** the person alone. Assign a **named** person.',
    'A **separate, quiet** room while waiting, if possible.',
    'Admission to a general **non-psychiatric** ward is **not recommended** as a way to prevent self-harm.'
  ] },
  { h: 'Pesticide poisoning', items: [
    'The facility cannot manage it: **transfer immediately**.',
    'Cholinergic signs: **atropine** i.v. Seizures: **diazepam** i.v.',
    'Charcoal only if conscious, consenting and within **1 hour**.',
    '**No forced vomiting. No oral fluids.**'
  ] },
  { h: 'Prescribing and follow-up', items: [
    'Least hazardous medicine, in short courses such as **one week**.',
    'Contact **daily or weekly** for the first **2 months**.',
    'Then every **2 to 4 weeks**, and **twice** in the second year.',
    'Continue for **2 years**. Ask about suicidal thoughts at **every contact**.'
  ] },
  { h: '2023', items: [
    'SUI1: safety planning-type interventions **with follow-up or support** (conditional, very low).',
    'SUI2: media campaigns alone, **no recommendation**.',
    'SUI3: stand-alone **digital** interventions (conditional, low).'
  ] }
]);

MG.add('sui', 'helper', {
  source: 'mhGAP Intervention Guide 2.0, Self-harm and suicide (pages 133 to 139), with 2023 guideline updates marked',
  stages: [['emergency', 'Emergency', 'e1'], ['assess', 'Assess', 'a1'], ['manage', 'Manage', 'm1'], ['follow', 'Follow-up', 'f1']],
  nodes: {
    e1: { short: 'Medically serious act', q: 'Step 1. Is there self-injury, or a sign that needs urgent medical treatment?', list: ['Signs of poisoning or intoxication', 'Bleeding from a self-inflicted wound', 'Loss of consciousness', 'Extreme lethargy'], opts: [['Yes', 'eSer'], ['No', 'eSt']] },
    eSer: { title: 'Medically serious act: Protocol 1', tone: 'warn', items: ['**Do not leave the person alone.**', 'Secure, supportive place in a **health facility**.', '**Treat the injury or poisoning.**', 'Admitted? **Keep monitoring closely** to prevent suicide.'], links: [['Protocol 1', '#/m/sui/guide/serious']], next: [['Next: pesticide?', 'e2']] },
    e2: { short: 'Pesticide poisoning', q: 'Is this acute pesticide poisoning?', opts: [['Yes', 'e3'], ['No', 'eCare']] },
    e3: { short: 'Facility can manage it', q: 'Does your facility have all of these?', list: ['Skill to resuscitate, and to recognize pesticide poisoning', 'Skill to manage the airway: intubate, and keep the person breathing until a ventilator is connected', 'Atropine, and the means to give it i.v.', 'Diazepam, and the means to give it i.v.'], opts: [['Yes', 'eTreat'], ['No', 'eTrans']] },
    eTreat: { title: 'Pesticide poisoning: treat here', tone: 'warn', items: ['**Do not leave the person alone.**', 'Follow the WHO document **Clinical Management of Acute Pesticide Intoxication**, or your hospital\'s protocol. mhGAP prints no doses.', '**Airway and breathing.** Be ready to intubate.', 'Signs of cholinergic poisoning: **atropine i.v.**', 'Seizures: **diazepam i.v.**', 'Consider **activated charcoal** only if conscious, consenting and **within 1 hour**.', '**No forced vomiting. No oral fluids.**'], links: [['Pesticide section', '#/m/sui/guide/pesticide']], next: [['Next: care for the person', 'eCare']] },
    eTrans: { title: 'Pesticide poisoning: transfer immediately', tone: 'warn', items: ['Go to a facility that can **resuscitate, intubate, and give atropine and diazepam i.v.**', '**Do not leave the person alone.**', 'Consider **activated charcoal** only if conscious, consenting and **within 1 hour**.', '**No forced vomiting. No oral fluids.**'], links: [['Pesticide section', '#/m/sui/guide/pesticide']], next: [['At the facility: care for the person', 'eCare']] },
    eCare: { title: 'Care for the person', tone: 'warn', items: ['**Remove access to means** of self-harm.', '**Constant supervision** by a designated staff or family member.', 'The same **care, respect and privacy** as anyone else.', 'Offer **psychosocial support**, and support the **carers**.', 'Consult a **mental health specialist** if available.', '**Once medically stable, assess the suicide risk.** Regular contact and follow-up.'], links: [['Care section', '#/m/sui/guide/care']], next: [['Medically stable: step 2', 'a1']] },
    eSt: { title: 'No urgent medical need', tone: 'go', items: ['Medically stable: treat any injury as needed.', 'Go on to assess the risk.'], next: [['Next: step 2', 'a1']] },

    a1: { short: 'Imminent risk', q: 'Step 2. Ask the person and the carers. Is either of these present?', list: ['Current thoughts or plan of self-harm or suicide', 'Recent history (thoughts or plan in the past month, or an act in the past year) plus extreme agitation, violence, distress or lack of communication now'], hint: 'First rule out a medically serious act (Emergency stage).', opts: [['Yes', 'rImm'], ['No', 'a2']] },
    rImm: { title: 'Imminent risk is likely: Protocol 2', tone: 'warn', items: ['**Remove means** of self-harm or suicide.', 'Secure, supportive place. A **separate, quiet room** while waiting, if possible.', '**Do not leave the person alone.** Assign a **named** staff or family member at all times.', 'Attend to **mental state and distress**.', '**Psychoeducation** and **psychosocial support**. Support the carers.', 'Consult a **mental health specialist** if available.', 'Regular contact and follow-up.'], note: 'Consider a safety planning-type intervention **with** follow-up or support (SUI1, conditional).', links: [['Protocols', '#/m/sui/guide/protocols'], ['Prescribing safely', '#/m/sui/guide/medicines'], ['SUI1', '#/recs/SUI1']], next: [['Next: step 3', 'a3']] },
    a2: { short: 'Recent history', q: 'Were there thoughts or a plan in the past month, or an act of self-harm in the past year?', opts: [['Yes', 'rRisk'], ['No', 'rLow']] },
    rRisk: { title: 'Risk may persist: Protocol 3', tone: 'warn', items: ['Imminent risk is unlikely, but **a risk may still persist**.', 'Offer and activate **psychosocial support**.', 'Consult a **mental health specialist** if available.', '**Regular contact** and follow-up.'], note: 'Consider a safety planning-type intervention **with** follow-up or support (SUI1, conditional).', links: [['Protocols', '#/m/sui/guide/protocols'], ['SUI1', '#/recs/SUI1']], next: [['Next: step 3', 'a3']] },
    rLow: { title: 'Risk is unlikely', tone: 'go', items: ['The assessment is **not finished**. Continue with step 3.'], next: [['Next: step 3', 'a3']] },
    a3: { short: 'Concurrent MNS conditions', q: 'Step 3. Is there a concurrent MNS condition?', list: ['Depression', 'Disorders due to substance use', 'Child and adolescent mental and behavioural disorders', 'Psychoses', 'Epilepsy'], opts: [['Yes', 'rMns'], ['No', 'a4']] },
    rMns: { title: 'Manage the concurrent condition', items: ['Use its own module.', 'Medicines: **least hazardous in overdose**, in **short courses** such as one week.'], links: [['Depression', '#/m/dep'], ['Substance use', '#/m/sub'], ['Child and adolescent', '#/m/cmh'], ['Psychoses', '#/m/psy'], ['Epilepsy', '#/m/epi']], next: [['Next: step 4', 'a4']] },
    a4: { short: 'Chronic pain', q: 'Step 4. Does the person have chronic pain?', opts: [['Yes', 'rPain'], ['No', 'a5']] },
    rPain: { title: 'Manage the pain', items: ['Treat the pain and any relevant medical condition.', 'Prescribing? The same rules apply: **least hazardous in overdose**, in **short courses**.'], next: [['Next: step 5', 'a5']] },
    a5: { short: 'Severe emotional symptoms', q: 'Step 5. Are there emotional symptoms severe enough for clinical management?', list: ['Difficulty with usual work, school, domestic or social activities', 'Repeated self-medication for distress, or unexplained physical symptoms', 'Marked distress, or repeated help-seeking'], opts: [['Yes', 'rEmo'], ['No', 'f1']] },
    rEmo: { title: 'Manage the emotional symptoms', items: ['Use the **Other significant complaints** module (OTH).', 'Keep following up for self-harm at the same time.'], links: [['Other significant complaints', '#/m/oth']], next: [['Go to follow-up', 'f1']] },

    m1: { short: 'What is needed', q: 'What do you need to manage?', opts: [['Medically serious act', 'eSer'], ['Imminent risk', 'rImm'], ['Risk, not imminent', 'rRisk'], ['Psychosocial support', 'mPs'], ['Carers and psychoeducation', 'mCar'], ['Prescribing', 'mRx']] },
    mPs: { title: 'Offer and activate psychosocial support', items: ['Explore **reasons and ways to stay alive**.', 'Focus on **strengths**, and how earlier problems were resolved.', 'Act of self-harm in the last year: consider **problem-solving therapy**, if there are enough trained people.', 'Family, friends and others **monitor closely** while the risk lasts.', '**Restrict access to means**: pesticides, medicines, firearms.', 'Community resources, such as crisis centres and local mental health centres.'], note: 'Consider safety planning-type interventions with follow-up or support (SUI1). Digital interventions based on CBT, DBT, problem-solving therapy or mindfulness should be considered as support for suicidal thoughts (SUI3).', links: [['Psychosocial section', '#/m/sui/guide/psychosocial'], ['SUI3', '#/recs/SUI3']], next: [['Next: carers and psychoeducation', 'mCar']] },
    mCar: { title: 'Carers and psychoeducation', items: ['Asking and talking about suicide **does not provoke it**, and often brings relief.', 'Thoughts of self-harm: **seek help at once** from someone trusted or a health worker.', '**Suicides are preventable.**', '**Remove means** from the home.', 'Carers: offer emotional support. Avoid **hostility and severe criticism**.'], links: [['Key messages', '#/m/sui/guide/psychoed']], next: [['Go to follow-up', 'f1']] },
    mRx: { title: 'Prescribing safely', tone: 'warn', items: ['No medicine for self-harm itself. Treat the **concurrent condition**.', 'Choose the medicine **least hazardous in overdose**.', '**Short courses**, for example one week at a time.', 'Adult with depression: **SSRI first**, avoid tricyclics.'], links: [['Prescribing section', '#/m/sui/guide/medicines'], ['Depression', '#/m/dep/guide/special']], next: [['Go to follow-up', 'f1']] },

    f1: { short: 'Improving', q: 'Is the person improving?', hint: 'Contact by telephone, home visit, letter or contact card: daily or weekly for the first 2 months, then less often. Do not stop while the risk persists.', opts: [['Yes', 'fYes'], ['No', 'fNo']] },
    fYes: { title: 'Improving: less contact, step by step', tone: 'go', items: ['After the first 2 months: every **2 to 4 weeks**.', 'Second year: **twice**.', 'Continue for **2 years**.'], next: [['Next: ask about thoughts and plans', 'f2']] },
    fNo: { title: 'Not improving: more contact', tone: 'warn', items: ['**More intense or longer** contact as needed.', '**Refer to a specialist** as needed.'], next: [['Next: ask about thoughts and plans', 'f2']] },
    f2: { short: 'Suicidal thoughts or plans', q: 'At every contact: are there thoughts or plans of self-harm or suicide?', opts: [['Yes', 'a1'], ['No', 'fEnd']] },
    fEnd: { title: 'Keep in contact', tone: 'go', items: ['Book the next contact before the person leaves.', 'Ask again **every time**.', 'Remind the person and carers to **seek help at once** if thoughts return.'], links: [['Follow-up section', '#/m/sui/guide/followup']] }
  }
});

MG.add('sui', 'cards', {
  core: [
    { id: 'k01', tag: 'Definition', q: 'How does self-harm differ from suicide in mhGAP?', a: 'Suicide is deliberately ending one\'s own life. Self-harm is broader: intentional self-inflicted poisoning or injury, with or without fatal intent or outcome.' },
    { id: 'k02', tag: 'Asking', q: 'Who should be asked about self-harm?', a: 'Anyone over 10 years of age with a priority MNS condition, chronic pain or acute emotional distress.' },
    { id: 'k03', tag: 'Asking', q: 'What does asking about self-harm do?', a: 'It does not provoke self-harm. It often lowers anxiety about the thoughts and helps the person feel understood.' },
    { id: 'k04', tag: 'Protocol 1', q: 'What are the first actions after a medically serious act of self-harm?', a: 'A secure and supportive place in a health facility, never leaving the person alone, and treating the injury or poisoning.' },
    { id: 'k05', tag: 'Protocol 2', q: 'What are the key safety actions in imminent risk?', a: 'Remove means, create a secure and supportive environment, do not leave the person alone, and assign a named staff or family member at all times.' },
    { id: 'k06', tag: 'Protocol 3', q: 'What are the three actions of Protocol 3?', a: 'Offer and activate psychosocial support, consult a mental health specialist if available, and maintain regular contact with follow-up.' },
    { id: 'k07', tag: 'Pesticide', q: 'What must a facility have to manage acute pesticide poisoning?', a: 'Skills to resuscitate and recognize the poisoning, skills to manage the airway and intubate, and i.v. atropine and diazepam with the means to give them.' },
    { id: 'k08', tag: 'Pesticide', q: 'Which two things are not done in pesticide poisoning?', a: 'Forced vomiting and giving oral fluids.' },
    { id: 'k09', tag: 'Hospital', q: 'What does mhGAP say about admission to a general hospital?', a: 'Non-psychiatric admission is not recommended for preventing self-harm. If the medical consequences require it, monitor closely.' },
    { id: 'k10', tag: 'Interview', q: 'How are carers included in the assessment?', a: 'If the person wants their support. If possible, there is also a one-to-one interview to explore private issues.' },
    { id: 'k11', tag: 'Psychosocial', q: 'For whom does the 2016 guide consider problem-solving therapy?', a: 'People with an act of self-harm within the last year, if there are sufficient human resources.' },
    { id: 'k12', tag: 'Means', q: 'Which means of self-harm does the guide name for restriction?', a: 'Pesticides and other toxic substances, prescription medicines and firearms.' },
    { id: 'k13', tag: 'Carers', q: 'What are carers told about frustration?', a: 'It is understandable, but they should avoid hostility and severe criticism towards the person.' },
    { id: 'k14', tag: 'Follow-up', q: 'How often is contact in the first 2 months?', a: 'More frequent, for example daily or weekly, by telephone, home visits, letters or contact cards.' },
    { id: 'k15', tag: 'Follow-up', q: 'How does contact change when the person improves?', a: 'It falls step by step, for example every 2 to 4 weeks after 2 months and twice in the second year, for 2 years in all.' },
    { id: 'k16', tag: 'Follow-up', q: 'What do you do if the person is not improving?', a: 'Increase the intensity or duration of contact, and refer to a specialist as needed.' }
  ],
  recs: [
    { id: 'r01', tag: 'SUI1', q: 'What does SUI1 recommend?', a: 'Safety planning-type interventions that are multicomponent, or supplemented with follow-up or support, can be considered.', why: 'New. Conditional, very low certainty.' },
    { id: 'r02', tag: 'SUI1', q: 'Why does SUI1 say "safety planning-type" and not "safety planning"?', a: 'The evidence for safety planning alone, as originally defined, is insufficient. There is some evidence for interventions based on its principles.' },
    { id: 'r03', tag: 'SUI1', q: 'In the main meta-analysis for SUI1, which outcome improved and which did not?', a: 'The combined outcome of suicide attempts and mortality was reduced. Suicidal ideation was not.' },
    { id: 'r04', tag: 'SUI2', q: 'What does SUI2 say about media campaigns?', a: 'The evidence on stand-alone campaigns is insufficient to make a recommendation.', why: 'As part of multicomponent interventions, campaigns may reduce suicide attempts.' },
    { id: 'r05', tag: 'SUI3', q: 'Which approaches can the digital interventions in SUI3 be based on?', a: 'Cognitive behavioural therapy, dialectical behaviour therapy, problem-solving therapy and mindfulness.', why: 'New. Conditional, low certainty.' },
    { id: 'r06', tag: 'SUI3', q: 'What is the main limit of the evidence behind SUI3?', a: 'Small effects on suicidal thoughts only. Studies were underpowered for suicides and attempts, and all came from high-income countries.' },
    { id: 'r07', tag: 'SUI3', q: 'Which safeguards apply to digital interventions?', a: 'Safety and security, confidentiality, informed consent and data privacy, with other services for people who lack a device.' }
  ],
  dx: [
    { id: 'd01', tag: 'Windows', q: 'Over what periods do you ask about thoughts and about acts?', a: 'Thoughts or plans in the last month. Acts in the last year.' },
    { id: 'd02', tag: 'Steps', q: 'List the five assessment steps.', a: 'Medically serious act, imminent risk, concurrent MNS conditions, chronic pain, severe emotional symptoms.' },
    { id: 'd03', tag: 'Step 1', q: 'Which findings show a medically serious act?', a: 'Signs of poisoning or intoxication, bleeding from a self-inflicted wound, loss of consciousness, extreme lethargy.' },
    { id: 'd04', tag: 'Step 2', q: 'What makes the risk imminent?', a: 'Current thoughts or plan. Or a recent history together with extreme agitation, violence, distress or lack of communication now.' },
    { id: 'd05', tag: 'Step 2', q: 'Thoughts last month, none now, calm and talking. What is the level of risk?', a: 'Imminent risk is unlikely, but a risk may persist. Use Protocol 3.' },
    { id: 'd06', tag: 'Step 3', q: 'Which concurrent MNS conditions does step 3 list?', a: 'Depression, disorders due to substance use, child and adolescent mental and behavioural disorders, psychoses and epilepsy.' },
    { id: 'd07', tag: 'Step 5', q: 'What suggests emotional symptoms severe enough for clinical management?', a: 'Trouble with usual activities, repeated self-medication, physical symptoms with no explanation, marked distress, or asking for help again and again.' },
    { id: 'd08', tag: 'Order', q: 'After Protocol 1, where does the assessment go?', a: 'Back to step 2, once the person is medically stable.' }
  ],
  pharm: [
    { id: 'p01', tag: 'Choice', q: 'Is there a medicine for self-harm itself in the module?', a: 'No. Medicines treat the concurrent conditions, by their own modules.' },
    { id: 'p02', tag: 'Supply', q: 'What two rules apply when prescribing for a person who has self-harmed?', a: 'Choose the medicine least hazardous in intentional overdose, and give short courses, for example one week at a time.' },
    { id: 'p03', tag: 'Depression', q: 'Which antidepressant class is avoided in an adult with suicidal thoughts, and why?', a: 'Tricyclics, because overdose may be fatal. SSRIs are first choice.' },
    { id: 'p04', tag: 'Pesticide', q: 'What are atropine and diazepam for in pesticide poisoning?', a: 'I.v. atropine for signs of cholinergic poisoning. I.v. diazepam for seizures.', why: 'The module prints no doses. Use the WHO pesticide document or your hospital\'s protocol.' },
    { id: 'p05', tag: 'Charcoal', q: 'What three conditions allow activated charcoal to be considered?', a: 'The person is conscious, gives informed consent, and presents within 1 hour of the poisoning.' },
    { id: 'p06', tag: 'Alcohol', q: 'Which medicine for alcohol dependence is contraindicated with suicide risk?', a: 'Disulfiram.' }
  ],
  cases: [
    { id: 'c01', tag: 'Asking', q: 'A 34-year-old woman comes about long-standing back pain. She seems low but does not mention self-harm. What does mhGAP advise?', choices: ['Ask about thoughts, plans and acts of self-harm', 'Wait until she raises the subject herself', 'Ask only if she meets criteria for depression', 'Avoid the subject, because asking may give her the idea'], answer: 0, why: 'Chronic pain is one of the three reasons to ask. Asking does not provoke self-harm.' },
    { id: 'c02', tag: 'Step 1', q: 'A 22-year-old man is brought in after self-poisoning. He is very drowsy. What comes first?', choices: ['A full interview about his reasons and his plans', 'Referral to a psychiatric clinic for the next day', 'Medical treatment in a secure place, never left alone', 'Psychoeducation for the family on removing means'], answer: 2, why: 'Signs of poisoning and extreme lethargy mean a medically serious act: Protocol 1. Return to step 2 once he is medically stable.' },
    { id: 'c03', tag: 'Pesticide', q: 'A farmer arrives at a rural health unit 30 minutes after swallowing pesticide. No one there can intubate. What do you do?', choices: ['Give water to dilute the poison, then watch him for 4 hours', 'Transfer immediately to a facility with the skills and resources', 'Make him vomit, then refer him if he gets worse', 'Admit him there and start oral fluids'], answer: 1, why: 'Without the skills and resources, transfer at once. Forced vomiting is not recommended and oral fluids are not given.' },
    { id: 'c04', tag: 'Charcoal', q: 'A woman took a pesticide 3 hours ago. She is awake and agrees to treatment. A colleague suggests activated charcoal. Is it indicated?', choices: ['Yes, because she is conscious', 'Yes, because she gives consent', 'No, because charcoal is never used in pesticide poisoning', 'No, because more than 1 hour has passed'], answer: 3, why: 'All three conditions are needed: conscious, consenting, and within 1 hour.' },
    { id: 'c05', tag: 'Step 2', q: 'A teacher says she thinks about ending her life now and has a plan. She is calm and cooperative. Which protocol applies?', choices: ['Protocol 1', 'Protocol 2', 'Protocol 3', 'None, because she is calm'], answer: 1, why: 'Current thoughts or a plan mean that imminent risk is likely, whatever her manner.' },
    { id: 'c06', tag: 'Step 2', q: 'A man harmed himself 5 months ago. Today he denies any thoughts, but he is extremely agitated and will hardly speak. How do you classify him?', choices: ['Risk unlikely, because the act was more than a month ago', 'A medically serious act of self-harm', 'Imminent risk of self-harm or suicide is likely', 'Not imminent, because he denies thoughts'], answer: 2, why: 'A recent act (past year) together with extreme agitation or lack of communication counts as imminent risk.' },
    { id: 'c07', tag: 'Protocol 3', q: 'A student had suicidal thoughts 3 weeks ago. She has none now, is calm, and talks freely. What fits best?', choices: ['Psychosocial support, a specialist if available, and regular contact', 'Constant one-to-one supervision at a health facility', 'Reassurance and discharge from follow-up', 'Admission to a general medical ward for safety'], answer: 0, why: 'Imminent risk is unlikely but a risk may persist: Protocol 3. Then go on to steps 3 to 5.' },
    { id: 'c08', tag: 'Hospital', q: 'A clinic wants to admit a medically well man at imminent risk to a general surgical ward "to keep him safe". What does mhGAP say?', choices: ['It is recommended for every person at imminent risk', 'It is recommended if the stay is less than 48 hours', 'It is acceptable without extra monitoring', 'It is not recommended for the prevention of self-harm'], answer: 3, why: 'Non-psychiatric admission is for the medical consequences of self-harm, with close monitoring. Protocol 2 asks for a secure and supportive environment and a named person at all times.' },
    { id: 'c09', tag: 'Prescribing', q: 'An adult with depression and suicidal thoughts needs an antidepressant. Which plan fits mhGAP?', choices: ['Amitriptyline, one month at a time', 'An SSRI, one week at a time, kept by a carer', 'Amitriptyline, one week at a time, with weekly visits', 'An SSRI, three months at a time, to help adherence'], answer: 1, why: 'Choose the medicine least hazardous in overdose, in short courses. Tricyclic overdose may be fatal.' },
    { id: 'c10', tag: 'Follow-up', q: 'After an act of self-harm, a woman improves steadily. How long should planned follow-up go on?', choices: ['2 months', '6 months', '1 year', '2 years'], answer: 3, why: 'Contact becomes less frequent as she improves, but goes on for 2 years.' },
    { id: 'c11', tag: 'Carers', q: 'A father is angry after his daughter\'s second act of self-harm. What is the best advice?', choices: ['Be strict with her, so that she understands the harm she has done to the family', 'Do not mention suicide at home again', 'Your frustration is understandable, but avoid hostility and severe criticism', 'Leave all contact to the health workers from now on'], answer: 2, why: 'Carers often feel frustrated and severely stressed. They need support, and the person needs an environment without hostility.' },
    { id: 'c12', tag: '2023', q: 'A clinic wants to start safety planning for people with suicidal thoughts. Which plan matches SUI1?', choices: ['A signed no-suicide agreement at the first visit, kept in the chart', 'A safety plan with follow-up calls after the visit', 'A safety plan handed over once, with no further contact', 'A poster campaign in the waiting room'], answer: 1, why: 'SUI1 supports safety planning-type interventions with several components, or with follow-up or support. The evidence for safety planning alone is insufficient.' },
    { id: 'c13', tag: 'Steps 3 to 5', q: 'You have managed the imminent risk of a man who drinks heavily every day. What is the next step?', choices: ['Assess and manage concurrent MNS conditions', 'Start follow-up, with the first contact in 1 month', 'Start disulfiram to stop the drinking', 'End the assessment, because the crisis is over'], answer: 0, why: 'After Protocol 2, go on to step 3. Disulfiram is contraindicated with suicide risk, and first contacts are daily or weekly.' },
    { id: 'c14', tag: 'Asking', q: 'A 12-year-old girl is brought in acutely distressed after a family crisis. She does not mention self-harm. A colleague says that asking might give her the idea. What does mhGAP say?', choices: ['Wait until she brings it up herself', 'Ask her: asking does not provoke self-harm', 'Ask only her parents, and not her', 'Ask only if she has already been diagnosed with depression'], answer: 1, why: 'Everyone over 10 years with a priority MNS condition, chronic pain or acute emotional distress is asked. Build some rapport first, offer her time alone, and explain the limits of confidentiality.' },
    { id: 'c15', tag: 'Means', q: 'A woman had thoughts of suicide 2 weeks ago. She has none today, is calm, and talks openly. Her husband says that there are farm pesticides in the house. What do you advise him?', choices: ['Leave things as they are, so that she feels trusted by the family', 'Tell her never to go near them', 'Take care not to speak of suicide in front of her', 'Remove them from the home, and stay watchful'], answer: 3, why: 'She has a recent history without signs of imminent risk, so Protocol 3 fits. Restricting access to means is part of the support for the person and carers. Talking about suicide does not provoke it.' },
    { id: 'c16', tag: 'Follow-up', q: 'Ten weeks after an act of self-harm, a man smiles and says that he is fine. When asked, he admits that thoughts of suicide came back this week and that he has them now. What do you do?', choices: ['Treat the risk as imminent and start Protocol 2', 'See him in 4 weeks as planned, because he is calm and smiling', 'Call him in a week to check on his mood', 'Praise his progress and space out the visits'], answer: 0, why: 'Current thoughts are enough for imminent risk, however calm the person looks. He is not left alone, means are removed, and a specialist is consulted if available. That is why every contact includes the question.' }
  ]
});
