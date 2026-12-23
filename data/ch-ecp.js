/* Chapter 1: Essential Care and Practice (ECP).
   Source: mhGAP Intervention Guide version 2.0 (WHO, 2016), pages 5 to 14. Written in the app's own words. */
MG.add('ecp', 'guide', {
  source: 'mhGAP Intervention Guide 2.0, Essential Care and Practice (pages 5 to 14)',
  objectives: [
    'Name the two general principles of care and the three essentials of mental health clinical practice.',
    'Use the six communication tips with adults, adolescents and children.',
    'List the steps of history taking and of the assessment for mental, neurological and substance use (MNS) conditions.',
    'Recite the eight management steps and what a written treatment plan covers.',
    'Adapt care for children and adolescents, women who are pregnant or breastfeeding, and older adults.'
  ],
  sections: [
    { id: 'overview', title: 'What this module covers', body: [
      'Essential Care and Practice sets out the care that every person seeking help should receive, whatever the condition. It applies to people with mental, neurological and substance use (**MNS**) conditions and to their carers, and the other modules assume you already follow it.',
      { table: { head: ['Part', 'Contents'], rows: [
        ['**A. General principles**', 'Use effective communication skills. Promote respect and dignity.'],
        ['**B. Essentials of mental health clinical practice**', 'Assess physical health. Conduct an MNS assessment. Manage MNS conditions.']
      ] } },
      'The aim of part A is care that protects privacy, builds a good relationship between health workers, service users and carers, and is **non-judgemental, non-stigmatizing and supportive**. Part B gives an overview of assessment and management in non-specialized settings.'
    ], check: [
      { q: 'What are the two general principles of care?', a: 'Use effective communication skills, and promote respect and dignity.' },
      { q: 'What are the three essentials of mental health clinical practice?', a: 'Assess physical health, conduct an MNS assessment, and manage MNS conditions.' }
    ] },

    { id: 'communication', title: 'Effective communication skills', body: [
      'Good communication is what lets a non-specialist deliver good care to adults, adolescents and children. The guide gives six tips.',
      { table: { head: ['Tip', 'What to do'], rows: [
        ['**1. Create an environment that helps open communication**', 'Use a private space if you can. Welcome the person and introduce yourself in a culturally appropriate way. Use eye contact, body language and facial expression that build trust. Explain that what is discussed is **confidential** and will not be shared without permission. If carers are present, suggest seeing the person **alone** (except young children) and get consent before sharing clinical information. When interviewing a young woman, consider having another female staff member or carer present.'],
        ['**2. Involve the person**', 'Include the person in every part of assessment and management as far as possible, and their carers and family **with the person\'s consent**. This applies to children, adolescents and older adults too.'],
        ['**3. Start by listening**', 'Listen actively, with empathy and sensitivity. Let the person speak **without interruption**. If the history is unclear, be patient and ask for clarification. With children, use words they understand and ask about their interests (toys, friends, school). With adolescents, show that you understand their feelings and situation.'],
        ['**4. Be friendly, respectful and non-judgemental at all times**', 'Do not judge people by their behaviour or appearance. Stay calm and patient.'],
        ['**5. Use good verbal communication skills**', 'Use simple, clear and concise language. Use **open-ended questions**, and summarizing and clarifying statements. Summarize and repeat key points. Let the person ask questions.'],
        ['**6. Respond with sensitivity to difficult disclosures**', 'For example sexual assault, violence or self-harm. Show extra sensitivity, remind the person that what they say stays confidential, and acknowledge that it may have been hard to tell you.']
      ] } }
    ], check: [
      { q: 'When carers come with an adult, what does the guide suggest?', a: 'Suggest speaking with the person alone (young children are the exception), and obtain consent before sharing clinical information with carers.' },
      { q: 'Name three verbal skills from tip 5.', a: 'Simple, clear language; open-ended questions with summarizing and clarifying statements; repeating key points and inviting questions.' },
      { q: 'A person discloses sexual assault. What three things should you do?', a: 'Show extra sensitivity, remind them it stays confidential, and acknowledge that it may have been difficult to disclose.' }
    ] },

    { id: 'respect', title: 'Respect and dignity', body: [
      'People with MNS conditions are **more vulnerable to human rights violations**. Health workers are expected to respect the person\'s will and preferences, support and engage the person and carers inclusively, and promote rights in line with international standards, including the UN **Convention on the Rights of Persons with Disabilities (CRPD)**.',
      { dodont: {
        'do': ['Treat people with MNS conditions with respect and dignity.', 'Protect their confidentiality.', 'Ensure privacy in the clinical setting.', 'Always give access to information, and explain the risks and benefits of proposed treatment, in writing if possible.', 'Make sure the person consents to treatment.', 'Promote autonomy and independent living in the community.', 'Give access to supported decision-making options.'],
        dont: ['Do not discriminate against people with MNS conditions.', 'Do not ignore their priorities or wishes.', 'Do not make decisions for, on behalf of, or instead of the person.', 'Do not use overly technical language when explaining treatment.']
      } }
    ], check: [
      { q: 'Which international convention does the guide name?', a: 'The UN Convention on the Rights of Persons with Disabilities (CRPD).' },
      { q: 'What should replace making decisions on the person\'s behalf?', a: 'Supported decision-making: give information, explain risks and benefits, obtain consent and promote autonomy.' }
    ] },

    { id: 'physical', title: 'Assess physical health', body: [
      'People with MNS disorders have a higher risk of **premature death from preventable disease**, so a physical health assessment is always part of the evaluation, and always with informed consent.',
      { tip: 'People with severe mental disorders are **2 to 3 times** more likely to die of preventable disease such as infections and cardiovascular disorders. Reduce risk through education and monitoring.' },
      { table: { head: ['Assessment', 'Management'], rows: [
        ['Take a detailed history and ask about **risk factors**: physical inactivity, inappropriate diet, tobacco, harmful alcohol or substance use, risky behaviour and chronic disease.', 'Treat comorbidities **at the same time** as the MNS disorder. Refer to or consult specialists if needed.'],
        ['Perform a **physical examination**.', 'Educate about modifiable risk factors and encourage a healthy lifestyle.'],
        ['Consider a **differential diagnosis**: rule out physical conditions and underlying causes by history, examination and basic laboratory tests as needed and available.', 'Advise on physical activity and diet, harmful alcohol use, stopping tobacco and substance use, and other risky behaviour such as unprotected sex.'],
        ['Identify **comorbidities**: a person may have more than one MNS condition at once, and each needs assessment and management.', 'Do regular physical health checks and vaccinations. Prepare people for developmental life changes such as puberty and menopause. Discuss pregnancy plans and contraception with women of childbearing age.']
      ] } }
    ], check: [
      { q: 'How much more likely are people with severe mental disorders to die of preventable disease?', a: '2 to 3 times more likely, for example from infections and cardiovascular disorders.' },
      { q: 'What are the four parts of the physical health assessment?', a: 'Detailed history with risk factors, physical examination, differential diagnosis, and identifying comorbidities.' }
    ] },

    { id: 'assessment', title: 'Conduct an MNS assessment', body: [
      'The assessment explores the presenting complaint, takes a history, observes the person (Mental Status Examination), builds a differential diagnosis and identifies the MNS condition. A physical examination and basic laboratory tests are part of it. The whole assessment needs the person\'s **informed consent**.',
      { table: { head: ['History taking', 'What to ask'], rows: [
        ['**1. Presenting complaint**', 'The main symptom or reason for seeking care. Ask when, why and how it started, and gather as much as you can about the symptoms and the situation.'],
        ['**2. Past MNS history**', 'Similar problems before, psychiatric hospitalizations, medicines prescribed for MNS conditions, and **past suicide attempts**. Explore tobacco, alcohol and substance use.'],
        ['**3. General health history**', 'Physical health problems, a list of current medicines, and medicine allergies.'],
        ['**4. Family history of MNS conditions**', 'Whether anyone in the family had similar symptoms or was treated for an MNS condition.'],
        ['**5. Psychosocial history**', 'Current stressors, coping methods and social support. Current functioning at home, at work and in relationships. Basic details: where the person lives, education, work history, marital status, children, income and household. For children and adolescents, whether they have a carer and the quality of that relationship.']
      ] } },
      { table: { head: ['Assessment', 'What to do'], rows: [
        ['**1. Physical examination**', 'Targeted, guided by what the MNS assessment found.'],
        ['**2. Mental Status Examination (MSE)**', 'Ask about and observe appearance and behaviour, mood and affect, content of thought, perceptual disturbances and cognition.'],
        ['**3. Differential diagnosis**', 'Rule out conditions with similar presenting symptoms.'],
        ['**4. Basic laboratory tests**', 'When indicated and possible, especially to rule out physical causes.'],
        ['**5. Identify the MNS condition**', 'Use the appropriate module, check for other MNS symptoms and priority conditions with the Master Chart, then follow the management algorithm and protocols.']
      ] } },
      { tip: 'Once an MNS disorder is suspected, **always assess for self-harm and suicide**.' },
      'The MSE adapted for non-specialists has five parts.',
      { table: { head: ['MSE part', 'Meaning'], rows: [
        ['Behaviour and appearance', 'How the person looks and acts.'],
        ['Mood and affect', 'How emotions and feeling states are regulated and expressed.'],
        ['Content of thought', 'The subject matter of thoughts, including delusions, paranoia, suspiciousness and suicidal ideation.'],
        ['Perceptual disturbance', 'Sensory perceptions without an external stimulus, such as auditory or visual hallucinations. The person may or may not have insight.'],
        ['Cognition', 'Attention, memory, judgement, reasoning, problem solving, decision making and comprehension, and how these work together.']
      ] } }
    ], check: [
      { q: 'List the five headings of history taking, in order.', a: 'Presenting complaint, past MNS history, general health history, family history of MNS conditions, psychosocial history.' },
      { q: 'What are the five parts of the MSE adapted for non-specialists?', a: 'Behaviour and appearance, mood and affect, content of thought, perceptual disturbance, cognition.' },
      { q: 'What must you always assess once an MNS disorder is suspected?', a: 'Self-harm and suicide.' }
    ] },

    { id: 'management', title: 'The eight management steps', body: [
      'Many MNS conditions are **chronic** and need long-term monitoring and follow-up. Managing one over time follows eight steps.',
      { ol: [
        '**Develop a treatment plan** together with the person and their carer.',
        '**Always offer psychosocial interventions** for the person and their carers.',
        '**Treat with pharmacological interventions when indicated.**',
        '**Refer** to specialists or hospital when indicated and available.',
        'Make sure a plan for **follow-up** is in place.',
        '**Work with carers and families** in supporting the person.',
        'Build strong **links with other sectors**: employment, education, social services (including housing) and others.',
        '**Modify the plan for special populations.**'
      ] },
      { tip: 'A written treatment plan covers pharmacological interventions (if any), psychosocial interventions, referrals, the follow-up plan, and management of any concurrent physical or other MNS conditions.' },
      'When planning treatment, set goals that respect the person\'s **willingness and preferences** for care, involve the carer once the person agrees, encourage **self-monitoring** of symptoms, and explain when to seek care urgently.'
    ], check: [
      { q: 'Which intervention is "always" offered, and which only "when indicated"?', a: 'Psychosocial interventions are always offered to the person and carers. Pharmacological interventions are used when indicated.' },
      { q: 'What five things does a written treatment plan cover?', a: 'Pharmacological interventions (if any), psychosocial interventions, referrals, follow-up plan, and management of concurrent physical or other MNS conditions.' }
    ] },

    { id: 'psychosocial', title: 'Psychosocial interventions', body: [
      'The guide groups psychosocial interventions under four headings.',
      { table: { head: ['Heading', 'Content'], rows: [
        ['**A. Psychoeducation**', 'Tell the person what the condition is and its expected course and outcome; the available treatments and their expected benefits; how long treatment lasts; why adherence matters, including what the person and the carers can do; the short- and long-term side-effects to watch for; and who else may be involved (social workers, case managers, community health workers or other trusted community members).'],
        ['**B. Reduce stress and strengthen social supports**', 'Identify and discuss current psychosocial stressors (family and relationships, work and livelihood, housing, finances, security and basic services, stigma and discrimination). Help with stress through methods such as **problem solving**. Assess and manage **maltreatment, abuse and neglect**, and discuss referral to a trusted protection agency or network, using legal and community resources as appropriate. Involve supportive family members. Reactivate the person\'s social networks and earlier social activities. Teach stress management such as relaxation techniques.'],
        ['**C. Promote functioning in daily activities**', 'Support the person to continue regular social, educational and occupational activities as far as possible. Help inclusion in economic activities. Offer life skills or social skills training if needed.'],
        ['**D. Psychological treatment**', 'Interventions that usually need substantial dedicated time and are usually given by trained specialists, but can be delivered effectively by **trained and supervised non-specialized workers** and through **guided self-help** (for example e-mental health programmes or self-help books).']
      ] } },
      'The guide lists examples of psychological treatments and the modules that recommend them.',
      { table: { head: ['Psychological treatment', 'Recommended in'], rows: [
        ['Behavioural activation', 'DEP'], ['Relaxation training', 'DEP'], ['Problem-solving treatment', 'DEP'],
        ['Cognitive behavioural therapy (CBT)', 'DEP, CMH, SUB, PSY'], ['Contingency management therapy', 'SUB'],
        ['Family counselling or therapy', 'PSY, SUB'], ['Interpersonal therapy (IPT)', 'DEP'],
        ['Motivational enhancement therapy', 'SUB'], ['Parent skills training', 'CMH']
      ] } },
      { note: 'This table is from the 2016 guide. The 2023 guideline adds recommendations on psychological interventions, for example for anxiety and for carers. Open Recommendations to see them.' }
    ], check: [
      { q: 'What are the four headings of psychosocial interventions?', a: 'Psychoeducation; reducing stress and strengthening social supports; promoting functioning in daily activities; psychological treatment.' },
      { q: 'In the guide\'s table, which psychological treatment is listed for the most modules?', a: 'CBT: depression, child and adolescent disorders, substance use and psychoses.' },
      { q: 'Who can deliver psychological treatments besides specialists?', a: 'Trained and supervised non-specialized workers, and guided self-help.' }
    ] },

    { id: 'pharmacological', title: 'Pharmacological interventions', body: [
      'Follow the psychopharmacology guidance in each module, and use medicines when they are available and indicated in that module\'s algorithm and table.',
      { ul: [
        'When choosing an essential medicine, weigh its **side-effect profile** (short and long term), the **efficacy of past treatment**, and **drug-drug or drug-disease interactions**.',
        'Consult the National Formulary or the WHO Formulary as needed.',
        'Educate the person about risks and benefits, possible side-effects, duration of treatment and the importance of adherence.',
        'Take care with **special groups**: older people, people with chronic disease, women who are pregnant or breastfeeding, and children and adolescents. Consult a specialist as needed.'
      ] }
    ], check: [
      { q: 'What three things do you weigh when choosing a medicine?', a: 'Side-effect profile (short and long term), efficacy of past treatment, and drug-drug or drug-disease interactions.' },
      { q: 'Which groups need extra caution with medicines?', a: 'Older people, people with chronic disease, women who are pregnant or breastfeeding, and children and adolescents.' }
    ] },

    { id: 'followup', title: 'Referral and follow-up', body: [
      '**Referral.** Stay alert for situations that may need a specialist or hospital: non-response to treatment, serious side-effects of medicines, comorbid physical or MNS conditions, and risk of self-harm or suicide.',
      '**Follow-up.** Arrange a visit after the initial assessment, and after every visit book the next one at a mutually convenient time. See the person **more often at first**, until symptoms begin to respond, then less often but regularly.',
      { table: { head: ['At each follow-up visit, assess', 'Throughout follow-up'], rows: [
        ['Response to treatment, side-effects, and adherence to medicines and psychosocial interventions.', 'Acknowledge all progress towards the goals and reinforce adherence.'],
        ['General health status, with regular physical health monitoring.', 'Keep regular contact with the person and, when appropriate, the carer. If available, assign a community worker or another trusted person to support them.'],
        ['Self-care (diet, hygiene, clothing) and functioning in the person\'s own environment.', 'Explain that the person can come back between visits if needed, for example for side-effects.'],
        ['Psychosocial issues or changes in living conditions that affect management.', 'Have a plan for missed appointments, and use family and community resources to reach people who have not returned.'],
        ['What the person and carer understand and expect of treatment. Correct misconceptions.', 'Consult a specialist if the person does not improve or gets worse. Document key points in the case notes.']
      ] } }
    ], check: [
      { q: 'Name four situations that may call for referral.', a: 'Non-response to treatment, serious medicine side-effects, comorbid physical or MNS conditions, and risk of self-harm or suicide.' },
      { q: 'How does follow-up frequency change over time?', a: 'More frequent at first until symptoms start to respond, then less frequent but regular.' }
    ] },

    { id: 'carers', title: 'Carers and other sectors', body: [
      'Involve the carer or family member when appropriate and **with the person\'s consent**.',
      { ul: [
        'Acknowledge that caring for someone with an MNS condition can be challenging.',
        'Explain to the carer why the person\'s dignity and rights must be respected.',
        'Identify the psychosocial impact on carers, and assess their needs for family life, employment, social activities and health.',
        'Encourage self-help and family support groups where available.',
        'With consent, keep carers informed about assessment, treatment, follow-up and possible side-effects.'
      ] },
      '**Links with other sectors.** Based on the initial assessment, link the person to employment, education, social services (including housing) and other relevant sectors.',
      { note: 'The 2023 guideline adds a recommendation on psychosocial interventions for carers of people with psychosis or bipolar disorder (OVE1) and for carers of people living with dementia (DEM1).' }
    ], check: [
      { q: 'What is needed before a carer is involved or informed?', a: 'The consent of the person concerned.' },
      { q: 'Which sectors does the guide name for linkage?', a: 'Employment, education, social services including housing, and other relevant sectors.' }
    ] },

    { id: 'special', title: 'Special populations', body: [
      { table: { head: ['Group', 'Adapt care by'], rows: [
        ['**Children and adolescents**', 'Exploring exposure to adverse factors such as violence and neglect. Assessing the needs of carers. **Treating adolescents who come alone**, with the adolescent\'s informed consent, even without a parent or guardian. Giving the child or adolescent the chance to speak in private. Adapting language to their level of understanding. Exploring resources in the family, school and community.'],
        ['**Women who are pregnant or breastfeeding**', 'Asking any woman of childbearing age about breastfeeding, possible pregnancy and, if pregnant, the last menstrual period. Liaising with a maternal health specialist to organize care. Considering consultation with a mental health specialist if available. Using medicines with caution: check **toxicity to the fetus** and **passage into breast milk**, and consult a specialist as needed.'],
        ['**Older adults**', 'Addressing the stressors that matter to the person while respecting their need for **autonomy**. Identifying and treating physical health problems, and managing sensory deficits with devices such as a magnifying glass or hearing aids. Using **lower doses** of medicines. Anticipating a higher risk of **drug interactions**. Addressing the needs of carers.']
      ] } }
    ], check: [
      { q: 'An adolescent comes alone asking for help. What does the guide say?', a: 'Treat them even if they are not accompanied by a parent or guardian, and obtain informed consent from the adolescent.' },
      { q: 'What two medicine rules apply to older adults?', a: 'Use lower doses and anticipate an increased risk of drug interactions.' },
      { q: 'What do you ask a woman of childbearing age?', a: 'About breastfeeding, possible pregnancy and, if pregnant, the last menstrual period.' }
    ] }
  ]
});

MG.add('ecp', 'highyield', [
  { h: 'Structure', items: [
    'Two general principles: **effective communication** and **respect and dignity**.',
    'Three essentials of clinical practice: **assess physical health**, **conduct an MNS assessment**, **manage MNS conditions**.',
    'MNS stands for **mental, neurological and substance use**.'
  ] },
  { h: 'Communication and rights', items: [
    'There are **six** communication tips; tip 3 is **start by listening**.',
    'See the person **alone** when carers are present, except **young children**.',
    'Share clinical information with carers only with the person\'s **consent**.',
    'The convention named for rights is the **CRPD** (Convention on the Rights of Persons with Disabilities).',
    'Do not make decisions **for, on behalf of, or instead of** the person; offer **supported decision-making**.'
  ] },
  { h: 'Physical health', items: [
    'People with severe mental disorders are **2 to 3 times** more likely to die of preventable disease.',
    'The named causes are **infections** and **cardiovascular disorders**.',
    'Treat physical comorbidities **concurrently** with the MNS disorder.'
  ] },
  { h: 'Assessment', items: [
    'History has **five** headings: presenting complaint, past MNS history, general health history, family history, **psychosocial history**.',
    'Past suicide attempts are asked under **past MNS history**.',
    'The MSE for non-specialists has **five** parts: behaviour and appearance, mood and affect, content of thought, perceptual disturbance, **cognition**.',
    'Once an MNS disorder is suspected, always assess for **self-harm and suicide**.'
  ] },
  { h: 'Management', items: [
    'There are **eight** management steps, starting with a **treatment plan** made with the person and carer.',
    'Psychosocial interventions are **always** offered; medicines are used **when indicated**.',
    'Psychosocial interventions: **psychoeducation**, reducing stress and strengthening **social supports**, promoting **functioning**, and **psychological treatment**.',
    'Choosing a medicine: **side-effect profile**, **efficacy of past treatment**, and **interactions**.',
    'Follow-up visits are **more frequent** at first, until symptoms begin to respond.',
    'Refer for **non-response**, **serious side-effects**, **comorbidity**, or **risk of self-harm or suicide**.'
  ] },
  { h: 'Special populations', items: [
    'Adolescents who come alone are **treated**, with the adolescent\'s own **informed consent**.',
    'In pregnancy and breastfeeding, check **toxicity to the fetus** and **passage into breast milk**.',
    'In older adults use **lower doses** and expect more **drug interactions**.'
  ] }
]);

MG.add('ecp', 'cards', {
  core: [
    { id: 'k01', tag: 'Structure', q: 'What are the two general principles of Essential Care and Practice?', a: 'Use effective communication skills, and promote respect and dignity.' },
    { id: 'k02', tag: 'Structure', q: 'What are the three essentials of mental health clinical practice?', a: 'Assess physical health, conduct an MNS assessment, and manage MNS conditions.' },
    { id: 'k03', tag: 'Communication', q: 'Name the six communication tips.', a: '1. Create an environment that helps open communication. 2. Involve the person. 3. Start by listening. 4. Be friendly, respectful and non-judgemental. 5. Use good verbal communication skills. 6. Respond with sensitivity to difficult disclosures.' },
    { id: 'k04', tag: 'Communication', q: 'When should you speak with the person alone?', a: 'When carers are present, suggest it for everyone except young children, and get consent before sharing clinical information.' },
    { id: 'k05', tag: 'Communication', q: 'How do you adapt listening for children and for adolescents?', a: 'Children: use language they understand and ask about their interests (toys, friends, school). Adolescents: convey that you understand their feelings and situation.' },
    { id: 'k06', tag: 'Rights', q: 'Which convention underpins respect and dignity in the guide?', a: 'The UN Convention on the Rights of Persons with Disabilities (CRPD).' },
    { id: 'k07', tag: 'Rights', q: 'List the four "don\'ts" of respect and dignity.', a: 'Do not discriminate; do not ignore the person\'s priorities or wishes; do not make decisions for, on behalf of or instead of the person; do not use overly technical language.' },
    { id: 'k08', tag: 'Physical health', q: 'Why does every MNS evaluation include a physical health assessment?', a: 'People with MNS disorders are at higher risk of premature death from preventable disease. Those with severe mental disorders are 2 to 3 times more likely to die of conditions such as infections and cardiovascular disorders.' },
    { id: 'k09', tag: 'Physical health', q: 'Which lifestyle risk factors do you ask about?', a: 'Physical inactivity, inappropriate diet, tobacco, harmful alcohol or substance use, risky behaviour, and chronic disease.' },
    { id: 'k10', tag: 'Assessment', q: 'What are the five headings of history taking?', a: 'Presenting complaint, past MNS history, general health history, family history of MNS conditions, and psychosocial history.' },
    { id: 'k11', tag: 'Assessment', q: 'What does the psychosocial history cover?', a: 'Current stressors, coping and social support; functioning at home, work and in relationships; living situation, education, work, marital status, children, income and household; and for children and adolescents, the carer and the quality of that relationship.' },
    { id: 'k12', tag: 'Assessment', q: 'What are the five steps of the assessment for MNS conditions?', a: 'Physical examination, Mental Status Examination, differential diagnosis, basic laboratory tests, and identifying the MNS condition.' },
    { id: 'k13', tag: 'Assessment', q: 'What are the five parts of the MSE for non-specialists?', a: 'Behaviour and appearance, mood and affect, content of thought, perceptual disturbance, and cognition.' },
    { id: 'k14', tag: 'Assessment', q: 'Under which MSE heading does suicidal ideation fall?', a: 'Content of thought, with delusions, paranoia and suspiciousness.' },
    { id: 'k15', tag: 'Management', q: 'Recite the eight management steps.', a: '1. Treatment plan with the person and carer. 2. Always offer psychosocial interventions. 3. Medicines when indicated. 4. Refer when indicated and available. 5. Follow-up plan. 6. Work with carers and families. 7. Links with employment, education, social services and other sectors. 8. Modify the plan for special populations.' },
    { id: 'k16', tag: 'Management', q: 'What does psychoeducation include?', a: 'What the condition is, its course and outcome; available treatments and expected benefits; duration of treatment; the importance of adherence and what the person and carers can do; side-effects to monitor; and who else in the community may be involved.' },
    { id: 'k17', tag: 'Management', q: 'What do you assess at each follow-up visit?', a: 'Response, side-effects and adherence; general health; self-care and functioning; psychosocial issues and changes in living conditions; and the person\'s and carer\'s understanding and expectations.' },
    { id: 'k18', tag: 'Management', q: 'When should you consider referral to a specialist or hospital?', a: 'Non-response to treatment, serious side-effects of medicines, comorbid physical or MNS conditions, and risk of self-harm or suicide.' },
    { id: 'k19', tag: 'Special populations', q: 'How is care adapted for older adults?', a: 'Address relevant stressors while respecting autonomy; treat physical problems and manage sensory deficits with devices; use lower doses; anticipate drug interactions; address carers\' needs.' },
    { id: 'k20', tag: 'Special populations', q: 'How is care adapted for women who are pregnant or breastfeeding?', a: 'Ask about breastfeeding, possible pregnancy and last menstrual period; liaise with a maternal health specialist; consider a mental health specialist; use medicines cautiously, checking fetal toxicity and passage into breast milk.' }
  ],
  cases: [
    { id: 'c01', tag: 'Communication', q: 'A 34-year-old woman is brought by her husband, who answers every question for her. What is the best next step?', choices: ['Continue with the husband, since he knows her best and she has not objected to him answering', 'Suggest speaking with her alone and ask her consent before sharing information with him', 'Ask the husband to leave and tell him nothing further', 'Refer her to a specialist because the history is unreliable'], answer: 1, why: 'When carers are present, suggest seeing the person alone and obtain consent to share clinical information. Carers are involved with the person\'s consent, not excluded.' },
    { id: 'c02', tag: 'Special populations', q: 'A 16-year-old comes to the health centre alone asking for help with low mood. No parent or guardian is with her. What does the guide advise?', choices: ['Ask her to return with a parent or guardian before any assessment is started', 'Assess and treat her, obtaining informed consent from her', 'Refer her directly to a hospital, where minors can be seen alone', 'Give advice only and do not record the visit'], answer: 1, why: 'Adolescents who come alone are treated even when not accompanied by a parent or guardian, with the adolescent\'s informed consent.' },
    { id: 'c03', tag: 'Assessment', q: 'You suspect depression in a 45-year-old man after taking the history. What must you always assess next?', choices: ['Family history of epilepsy', 'Self-harm and suicide', 'Thyroid function', 'Income and housing'], answer: 1, why: 'Once any MNS disorder is suspected, always assess for self-harm and suicide.' },
    { id: 'c04', tag: 'Physical health', q: 'A man with a long-standing psychotic disorder smokes heavily and has not had a physical check in years. Which statement matches the guide?', choices: ['Physical checks can wait until the psychosis has been fully controlled for several months', 'Physical comorbidities are treated at the same time, with regular health checks', 'Physical health is the responsibility of another clinic, so only the psychosis is managed here', 'Smoking cessation is not encouraged in people with psychosis'], answer: 1, why: 'People with severe mental disorders are 2 to 3 times more likely to die of preventable disease. Comorbidities are treated at the same time, with education, monitoring and encouragement to stop tobacco.' },
    { id: 'c05', tag: 'Management', q: 'A health worker starts a medicine for a newly identified MNS condition and books follow-up, but offers nothing else. Which management step was missed?', choices: ['Laboratory monitoring before every visit', 'Psychosocial interventions', 'Referral to a hospital for confirmation', 'A second medicine in case the first one fails'], answer: 1, why: 'Psychosocial interventions are always offered. Medicines are used when indicated.' },
    { id: 'c06', tag: 'Special populations', q: 'A 78-year-old woman with poor hearing needs a medicine for an MNS condition. Which plan fits the guide?', choices: ['Standard adult dose, with the hearing problem left for a later visit to another clinic', 'Lower dose, watch for drug interactions, and manage the hearing deficit with a hearing aid', 'Avoid all medicines in older adults', 'Standard adult dose, with twice the usual follow-up interval'], answer: 1, why: 'For older adults: use lower doses, anticipate more drug interactions, and manage sensory deficits with appropriate devices.' },
    { id: 'c07', tag: 'Follow-up', q: 'A person started on treatment two weeks ago has not improved yet. How should follow-up be scheduled?', choices: ['Less often, to avoid dependence on the clinic, until the medicine has had time to work', 'More frequently until symptoms begin to respond, then less often but regularly', 'Only if the person asks', 'Monthly from the start'], answer: 1, why: 'Initial follow-up visits are more frequent until symptoms begin to respond; then less frequent but regular.' },
    { id: 'c08', tag: 'Rights', q: 'A man with an MNS condition wants to keep working, but his family asks you to tell him to stop and to decide his treatment with them. What does the guide support?', choices: ['Follow the family\'s wishes, because they provide his care and will live with the result', 'Respect his will and preferences, promote autonomy, and offer supported decision-making', 'Decide for him to save time', 'Avoid discussing work'], answer: 1, why: 'Do not make decisions for, on behalf of or instead of the person. Promote autonomy and independent living, and provide supported decision-making.' }
  ]
});
