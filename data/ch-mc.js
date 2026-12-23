/* Chapter 2: Master Chart (MC).
   Source: mhGAP Intervention Guide version 2.0 (WHO, 2016), pages 16 to 18. Written in the app's own words.
   MG_MASTER feeds the Master Chart lookup screen. */
window.MG_MASTER = {
  rules: [
    'A common presentation means the person needs assessment, not that they have the condition.',
    'If a person has features of more than one condition, assess all of them.',
    'Every condition applies to all ages unless stated otherwise.',
    'Check the emergency presentations first, and manage the most serious condition first.'
  ],
  conditions: [
    { mod: 'dep', name: 'Depression', items: [
      'Many persistent physical symptoms with no clear cause',
      'Low energy, fatigue, sleep problems',
      'Persistent sadness or depressed mood, anxiety',
      'Loss of interest or pleasure in activities that are normally pleasurable'
    ] },
    { mod: 'psy', name: 'Psychoses', items: [
      'Marked change in behaviour; neglecting usual responsibilities at work, school, home or socially',
      'Agitated or aggressive behaviour, decreased or increased activity',
      'Fixed false beliefs not shared by others in the person\'s culture',
      'Hearing voices or seeing things that are not there',
      'Not realizing that one has mental health problems'
    ] },
    { mod: 'epi', name: 'Epilepsy', items: [
      'Convulsive movement, fits or seizures',
      'During the convulsion: loss of or impaired consciousness, stiffness, rigidity, tongue bite, injury, incontinence of urine or faeces',
      'After the convulsion: fatigue, drowsiness, sleepiness, confusion, abnormal behaviour, headache, muscle aches, or weakness on one side of the body'
    ] },
    { mod: 'cmh', name: 'Child and adolescent mental and behavioural disorders', note: 'Presentations of emotional, behavioural and developmental disorders vary with age.', items: [
      'Child or adolescent seen for physical complaints or a general check who has a problem with development, emotions or behaviour (inattention, overactivity, repeated defiant, disobedient or aggressive behaviour)',
      'Risk factors such as malnutrition, abuse or neglect, frequent illness, chronic disease (for example HIV/AIDS or a history of difficult birth)',
      'Carer worried that the child has difficulty keeping up with peers or doing daily activities normal for age',
      'Carer worried about behaviour: too active, aggressive, frequent or severe tantrums, wanting to be alone too much, refusing regular activities or school',
      'Teacher concerned: easily distracted, disruptive in class, often in trouble, difficulty completing school work',
      'Community health or social services worker concerned: rule- or law-breaking behaviour, physical aggression at home or in the community'
    ] },
    { mod: 'dem', name: 'Dementia', note: 'Marked with the older adult symbol in the guide.', items: [
      'Decline or problems with memory (severe forgetfulness) and orientation (awareness of time, place and person)',
      'Mood or behaviour problems such as apathy (seeming uninterested) or irritability',
      'Loss of emotional control: easily upset, irritable or tearful',
      'Difficulty carrying out usual work, domestic or social activities'
    ] },
    { mod: 'sub', name: 'Disorders due to substance use', note: 'Ask everyone who comes to a health facility about tobacco and alcohol use.', items: [
      'Appearing affected by alcohol or another substance: smell of alcohol, slurred speech, sedated, erratic behaviour',
      'Signs of acute behavioural effects, withdrawal features or effects of prolonged use',
      'Deteriorating social functioning: difficulties at work or home, unkempt appearance',
      'Signs of chronic liver disease: abnormal liver enzymes, jaundice, palpable and tender liver edge, ascites, spider naevi, altered mental status (hepatic encephalopathy)',
      'Problems with balance, walking and coordinated movements, and nystagmus',
      'Incidental findings: macrocytic anaemia, low platelet count, raised mean corpuscular volume (MCV)',
      'Emergency presentation from withdrawal, overdose or intoxication: sedated, overstimulated, agitated, anxious or confused',
      'People may not report substance use. Look for repeated requests for psychoactive medicines including analgesics, injuries, and infections linked to intravenous drug use (HIV/AIDS, hepatitis C)'
    ] },
    { mod: 'sui', name: 'Self-harm and suicide', items: [
      'Extreme hopelessness and despair',
      'Current thoughts, plan or act of self-harm or suicide, or a history of these',
      'Any of the other priority conditions, chronic pain, or extreme emotional distress'
    ] }
  ],
  emergencies: [
    { present: 'Act of self-harm with signs of poisoning or intoxication, bleeding from a self-inflicted wound, loss of consciousness or extreme lethargy', consider: ['Medically serious act of self-harm'], go: ['sui'] },
    { present: 'Current thoughts, plan or act of self-harm or suicide, or a history of these in a person who is now extremely agitated, violent, distressed or not communicating', consider: ['Imminent risk of self-harm or suicide'], go: ['sui'] },
    { present: 'Acute convulsion with loss of or impaired consciousness; continuous convulsions', consider: ['Epilepsy', 'Status epilepticus', 'Alcohol or other sedative withdrawal'], go: ['epi', 'sub'] },
    { present: 'Agitated or aggressive behaviour', consider: [], go: ['dem', 'psy', 'sub'] },
    { present: 'Smell of alcohol on the breath, slurred speech, uninhibited behaviour; disturbed level of consciousness, cognition, perception, affect or behaviour', consider: ['Acute alcohol intoxication'], go: ['sub'] },
    { present: 'Tremor in the hands, sweating, vomiting, raised pulse and blood pressure, agitation, headache, nausea, anxiety; seizure and confusion in severe cases', consider: ['Alcohol withdrawal', 'Alcohol withdrawal delirium'], go: ['sub'] },
    { present: 'Unresponsive or minimally responsive, slow respiratory rate, pinpoint pupils', consider: ['Sedative overdose or intoxication'], go: ['sub'] },
    { present: 'Dilated pupils, excited, racing thoughts, disordered thinking, strange behaviour, recent use of cocaine or other stimulants, raised pulse and blood pressure, aggressive, erratic or violent behaviour', consider: ['Acute stimulant intoxication or overdose'], go: ['sub'] }
  ]
};

MG.add('mc', 'guide', {
  source: 'mhGAP Intervention Guide 2.0, Master Chart (pages 16 to 18)',
  objectives: [
    'State the four rules for reading the Master Chart.',
    'Match each common presentation to its priority condition.',
    'Recognize the emergency presentations and the module each one sends you to.'
  ],
  sections: [
    { id: 'use', title: 'How the Master Chart works', body: [
      'The Master Chart is the entry point to the guide. It lists the **common presentations** of the priority MNS conditions and points you to the module to open. The most serious condition is managed first.',
      { ol: [
        'A common presentation shows the **need for assessment**. It is not a diagnosis.',
        'If the person has features of **more than one condition**, assess **all** the relevant conditions.',
        'All conditions apply to **all ages**, unless otherwise specified.',
        'For **emergency presentations**, use the emergency table.'
      ] },
      'Each module then has three sections: **Assessment**, **Management** and **Follow-up**. Start at the top of the assessment and go through every decision point, so that the assessment and the plan are complete.',
      { note: 'The priority conditions of the 2016 guide are depression, psychoses (including bipolar disorder), epilepsy, child and adolescent mental and behavioural disorders, dementia, disorders due to substance use, and self-harm and suicide, plus other significant mental health complaints. The 2023 guideline adds a separate anxiety module.' }
    ], check: [
      { q: 'A person has features of depression and of harmful alcohol use. Which module do you use?', a: 'Both. All relevant conditions are assessed when features of more than one are present.' },
      { q: 'What are the three sections of every module?', a: 'Assessment, Management and Follow-up.' }
    ] },

    { id: 'adult', title: 'Depression, psychoses and epilepsy', body: [
      { table: { head: ['Common presentation', 'Condition'], rows: [
        ['Many persistent **physical symptoms with no clear cause**. Low energy, fatigue, sleep problems. Persistent sadness or depressed mood, anxiety. **Loss of interest or pleasure** in activities that are normally pleasurable.', '**Depression (DEP)**'],
        ['Marked behavioural change, **neglecting usual responsibilities**. Agitated or aggressive behaviour, decreased or increased activity. **Fixed false beliefs** not shared by others in the person\'s culture. **Hearing voices or seeing things** that are not there. **Lack of realization** that one has mental health problems.', '**Psychoses (PSY)**'],
        ['Convulsive movement, fits or seizures. **During**: loss of or impaired consciousness, stiffness, rigidity, tongue bite, injury, incontinence of urine or faeces. **After**: fatigue, drowsiness, sleepiness, confusion, abnormal behaviour, headache, muscle aches, or **weakness on one side of the body**.', '**Epilepsy (EPI)**']
      ] } },
      { tip: 'Anxiety is listed under depression in the Master Chart, and unexplained physical symptoms are a depression presentation. Symptoms that do not meet the criteria for depression are handled in Other Significant Mental Health Complaints.' }
    ], check: [
      { q: 'Which condition does "many persistent physical symptoms with no clear cause" point to?', a: 'Depression.' },
      { q: 'Name three features seen after a convulsion.', a: 'Any three of: fatigue, drowsiness, sleepiness, confusion, abnormal behaviour, headache, muscle aches, weakness on one side of the body.' },
      { q: 'Which presentation of psychoses concerns insight?', a: 'Lack of realization that one is having mental health problems.' }
    ] },

    { id: 'child-dementia', title: 'Children and adolescents, and dementia', body: [
      'For children and adolescents the chart is organized by **who raises the concern**. Presentations vary with age.',
      { table: { head: ['Who notices', 'Presentation'], rows: [
        ['**Health worker**, in a child seen for physical complaints or a general check', 'A problem with development, emotions or behaviour (inattention, overactivity, repeated defiant, disobedient and aggressive behaviour). **Risk factors**: malnutrition, abuse or neglect, frequent illness, chronic disease such as HIV/AIDS or a history of difficult birth.'],
        ['**Carer**', 'Difficulty keeping up with peers or with daily activities normal for age. Behaviour: too active, aggressive, frequent or severe tantrums, wanting to be alone too much, refusing regular activities or school.'],
        ['**Teacher**', 'Easily distracted, disruptive in class, often in trouble, difficulty completing school work.'],
        ['**Community health or social services worker**', 'Rule- or law-breaking behaviour, physical aggression at home or in the community.']
      ] } },
      '**Dementia (DEM)** presents with four features.',
      { ul: [
        'Decline or problems with **memory** (severe forgetfulness) and **orientation** (time, place and person).',
        'Mood or behaviour problems such as **apathy** or irritability.',
        '**Loss of emotional control**: easily upset, irritable or tearful.',
        'Difficulty carrying out usual **work, domestic or social activities**.'
      ] }
    ], check: [
      { q: 'Who are the four sources of concern about a child in the Master Chart?', a: 'The health worker during a visit, the carer, the teacher, and a community health or social services worker.' },
      { q: 'What are the four presentations of dementia?', a: 'Decline in memory and orientation; mood or behaviour problems such as apathy or irritability; loss of emotional control; difficulty with usual work, domestic or social activities.' }
    ] },

    { id: 'sub-sui', title: 'Substance use and self-harm', body: [
      { tip: 'Everyone who comes to a health care facility should be asked about **tobacco and alcohol use**.' },
      '**Disorders due to substance use (SUB)**',
      { ul: [
        'Appearing affected by alcohol or another substance: smell of alcohol, slurred speech, sedated, erratic behaviour.',
        'Acute behavioural effects, withdrawal features, or effects of prolonged use.',
        'Deterioration of social functioning: difficulties at work or home, unkempt appearance.',
        '**Signs of chronic liver disease**: abnormal liver enzymes, jaundice, palpable and tender liver edge (early), ascites, spider naevi, and altered mental status (hepatic encephalopathy).',
        'Problems with balance, walking and coordinated movements, and **nystagmus**.',
        '**Incidental findings**: macrocytic anaemia, low platelet count, raised mean corpuscular volume (MCV).',
        'Emergency presentation from withdrawal, overdose or intoxication: sedated, overstimulated, agitated, anxious or confused.'
      ] },
      'People with substance use disorders **may not report it**. Look for recurrent requests for psychoactive medicines including analgesics, injuries, and infections linked to intravenous drug use (HIV/AIDS, hepatitis C).',
      '**Self-harm and suicide (SUI)**',
      { ul: [
        'Extreme **hopelessness and despair**.',
        'Current thoughts, plan or act of self-harm or suicide, **or a history** of these.',
        '**Any of the other priority conditions**, chronic pain, or extreme emotional distress.'
      ] }
    ], check: [
      { q: 'Which three incidental laboratory findings suggest a substance use disorder?', a: 'Macrocytic anaemia, low platelet count and raised MCV.' },
      { q: 'What three hidden clues suggest unreported substance use?', a: 'Recurrent requests for psychoactive medicines including analgesics, injuries, and infections associated with intravenous drug use.' },
      { q: 'Why does every other module lead to a self-harm assessment?', a: 'Having any other priority condition is itself a common presentation for self-harm and suicide, along with chronic pain and extreme emotional distress.' }
    ] },

    { id: 'emergency', title: 'Emergency presentations', body: [
      'The emergency table was new in version 2.0. It helps you spot emergencies and tells you which module holds the management.',
      { table: { head: ['Emergency presentation', 'Condition to consider', 'Go to'], rows: [
        ['Act of self-harm with **signs of poisoning or intoxication**, bleeding from a self-inflicted wound, loss of consciousness or extreme lethargy', 'Medically serious act of self-harm', 'SUI'],
        ['Current thoughts, plan or act of self-harm or suicide, or a history of these in a person who is now **extremely agitated, violent, distressed or lacks communication**', 'Imminent risk of self-harm or suicide', 'SUI'],
        ['Acute convulsion with loss of or impaired consciousness. **Continuous convulsions**.', 'Epilepsy. Status epilepticus. Alcohol or other sedative withdrawal.', 'EPI, SUB'],
        ['**Agitated or aggressive behaviour**', '', 'DEM, PSY, SUB'],
        ['Smell of alcohol on the breath, slurred speech, uninhibited behaviour; disturbed consciousness, cognition, perception, affect or behaviour', 'Acute alcohol intoxication', 'SUB'],
        ['**Tremor in the hands**, sweating, vomiting, raised pulse and blood pressure, agitation, headache, nausea, anxiety; **seizure and confusion in severe cases**', 'Alcohol withdrawal. Alcohol withdrawal delirium.', 'SUB'],
        ['Unresponsive or minimally responsive, **slow respiratory rate, pinpoint pupils**', 'Sedative overdose or intoxication', 'SUB'],
        ['**Dilated pupils**, excited, racing thoughts, disordered thinking, strange behaviour, recent use of cocaine or other stimulants, raised pulse and blood pressure, aggressive, erratic or violent behaviour', 'Acute stimulant intoxication or overdose', 'SUB']
      ] } },
      { tip: 'Pupils help to separate two substance emergencies: **pinpoint** with slow breathing suggests sedative overdose, and **dilated** with excitement and raised pulse suggests stimulant intoxication.' }
    ], check: [
      { q: 'Which three modules does agitated or aggressive behaviour send you to?', a: 'Dementia, psychoses and disorders due to substance use.' },
      { q: 'Continuous convulsions: which conditions and which modules?', a: 'Status epilepticus, and alcohol or other sedative withdrawal. Go to the epilepsy and substance use modules.' },
      { q: 'Unresponsive, slow breathing, pinpoint pupils. What do you consider?', a: 'Sedative overdose or intoxication (substance use module).' }
    ] }
  ]
});

MG.add('mc', 'highyield', [
  { h: 'Rules', items: [
    'A common presentation indicates the need for **assessment**, not a diagnosis.',
    'Features of more than one condition: assess **all** relevant conditions.',
    'Conditions apply to **all ages** unless otherwise specified.',
    'Every module has **Assessment**, **Management** and **Follow-up**.'
  ] },
  { h: 'Common presentations', items: [
    'Many persistent physical symptoms with no clear cause point to **depression**.',
    'Anxiety appears in the Master Chart under **depression**.',
    'Fixed false beliefs, hearing voices and lack of insight point to **psychoses**.',
    'After a convulsion, look for confusion, drowsiness and **weakness on one side of the body**.',
    'Child and adolescent presentations are grouped by who is concerned: health worker, **carer**, **teacher**, community or social services worker.',
    'Dementia: decline in **memory and orientation**, apathy or irritability, loss of emotional control, difficulty with usual activities.',
    'Ask **all** people attending health facilities about **tobacco and alcohol** use.',
    'Incidental findings in substance use: **macrocytic anaemia**, **low platelets**, **raised MCV**.',
    'Any other priority condition, **chronic pain** or extreme emotional distress is a presentation for self-harm and suicide.'
  ] },
  { h: 'Emergencies', items: [
    'Agitated or aggressive behaviour: go to **DEM, PSY and SUB**.',
    'Convulsions: go to **EPI and SUB**; consider **alcohol or other sedative withdrawal**.',
    'Slow respiratory rate and **pinpoint pupils**: sedative overdose or intoxication.',
    '**Dilated pupils**, excitement, raised pulse and blood pressure: acute stimulant intoxication or overdose.',
    'Tremor, sweating, vomiting, raised pulse and blood pressure: **alcohol withdrawal**; with seizure and confusion, severe withdrawal or **delirium**.',
    'Self-harm with poisoning, bleeding or loss of consciousness: **medically serious act of self-harm**.',
    'Thoughts or plan in a person who is extremely agitated, violent, distressed or not communicating: **imminent risk**.'
  ] }
]);

MG.add('mc', 'cards', {
  core: [
    { id: 'k01', tag: 'Rules', q: 'What are the four rules for reading the Master Chart?', a: 'Presentations indicate the need for assessment; assess all relevant conditions when features overlap; conditions apply to all ages unless specified; use the emergency table for emergencies.' },
    { id: 'k02', tag: 'Depression', q: 'What are the four common presentations of depression?', a: 'Many persistent physical symptoms with no clear cause; low energy, fatigue and sleep problems; persistent sadness or depressed mood and anxiety; loss of interest or pleasure.' },
    { id: 'k03', tag: 'Psychoses', q: 'What are the five common presentations of psychoses?', a: 'Marked behavioural change with neglect of responsibilities; agitated or aggressive behaviour, decreased or increased activity; fixed false beliefs; hearing voices or seeing things; lack of realization of having mental health problems.' },
    { id: 'k04', tag: 'Epilepsy', q: 'What may be seen during a convulsion?', a: 'Loss of or impaired consciousness, stiffness, rigidity, tongue bite, injury, and incontinence of urine or faeces.' },
    { id: 'k05', tag: 'Epilepsy', q: 'What may be seen after a convulsion?', a: 'Fatigue, drowsiness, sleepiness, confusion, abnormal behaviour, headache, muscle aches, or weakness on one side of the body.' },
    { id: 'k06', tag: 'Child and adolescent', q: 'Which risk factors in a child prompt assessment?', a: 'Malnutrition, abuse or neglect, frequent illness, and chronic disease such as HIV/AIDS or a history of difficult birth.' },
    { id: 'k07', tag: 'Child and adolescent', q: 'What might a teacher report?', a: 'A child who is easily distracted, disruptive in class, often in trouble, or has difficulty completing school work.' },
    { id: 'k08', tag: 'Dementia', q: 'What are the four common presentations of dementia?', a: 'Decline in memory and orientation; mood or behaviour problems such as apathy or irritability; loss of emotional control; difficulty with usual work, domestic or social activities.' },
    { id: 'k09', tag: 'Substance use', q: 'Which signs of chronic liver disease are listed for substance use?', a: 'Abnormal liver enzymes, jaundice, palpable and tender liver edge, ascites, spider naevi, and altered mental status (hepatic encephalopathy).' },
    { id: 'k10', tag: 'Substance use', q: 'What should every person attending a health facility be asked about?', a: 'Tobacco and alcohol use.' },
    { id: 'k11', tag: 'Self-harm', q: 'What are the three common presentations for self-harm and suicide?', a: 'Extreme hopelessness and despair; current or past thoughts, plan or act of self-harm or suicide; any other priority condition, chronic pain or extreme emotional distress.' },
    { id: 'k12', tag: 'Emergency', q: 'How does the guide define the two self-harm emergencies?', a: 'Medically serious act: self-harm with poisoning or intoxication, bleeding, loss of consciousness or extreme lethargy. Imminent risk: current or past thoughts, plan or act in a person now extremely agitated, violent, distressed or not communicating.' },
    { id: 'k13', tag: 'Emergency', q: 'Which emergency presentation has no single "condition to consider" and three modules?', a: 'Agitated or aggressive behaviour: dementia, psychoses and substance use.' },
    { id: 'k14', tag: 'Emergency', q: 'How do sedative overdose and stimulant intoxication differ at the bedside?', a: 'Sedative: unresponsive or minimally responsive, slow respiratory rate, pinpoint pupils. Stimulant: dilated pupils, excited, racing thoughts, raised pulse and blood pressure, aggressive or erratic behaviour.' },
    { id: 'k15', tag: 'Emergency', q: 'What are the features of alcohol withdrawal in the emergency table?', a: 'Tremor in the hands, sweating, vomiting, raised pulse and blood pressure, agitation, headache, nausea and anxiety; seizure and confusion in severe cases.' }
  ],
  cases: [
    { id: 'c01', tag: 'Depression', q: 'A 40-year-old woman has visited the clinic six times for headaches, back pain and tiredness. Examinations and basic tests are normal. Which module does the Master Chart point to first?', choices: ['Epilepsy', 'Depression', 'Dementia', 'Disorders due to substance use'], answer: 1, why: 'Many persistent physical symptoms with no clear cause, with low energy and fatigue, are common presentations of depression.' },
    { id: 'c02', tag: 'Emergency', q: 'A 25-year-old man is brought in unresponsive, breathing 6 times a minute, with pinpoint pupils. What should you consider?', choices: ['Acute stimulant intoxication or overdose', 'Alcohol withdrawal with delirium', 'Sedative overdose or intoxication', 'Status epilepticus'], answer: 2, why: 'Unresponsive or minimally responsive, slow respiratory rate and pinpoint pupils point to sedative overdose or intoxication, managed in the substance use module.' },
    { id: 'c03', tag: 'Emergency', q: 'A 50-year-old man admitted two days ago for a fracture is now tremulous, sweating and vomiting, with a fast pulse and raised blood pressure. He becomes confused. What does the table suggest?', choices: ['Dementia, made worse by the hospital stay', 'Alcohol withdrawal with delirium', 'Acute alcohol intoxication', 'Sedative overdose from the pain medicine'], answer: 1, why: 'Tremor, sweating, vomiting and raised pulse and blood pressure suggest alcohol withdrawal; confusion and seizures mark severe cases and withdrawal delirium.' },
    { id: 'c04', tag: 'Emergency', q: 'An older man becomes agitated and aggressive on the ward. Which modules does the emergency table send you to?', choices: ['PSY only', 'DEM, PSY and SUB', 'SUI, DEP and OTH', 'EPI, SUI and CMH'], answer: 1, why: 'Agitated or aggressive behaviour has no single condition to consider. Dementia, psychoses and substance use are all assessed.' },
    { id: 'c05', tag: 'Child and adolescent', q: 'A teacher reports that a 9-year-old is easily distracted, disrupts class and rarely finishes school work. Which module applies?', choices: ['Child and adolescent mental and behavioural disorders', 'Psychoses, because behaviour has changed', 'Depression, because school work is suffering', 'Epilepsy, because lapses in attention can only be seizures'], answer: 0, why: 'A teacher\'s concern about distraction, disruption and unfinished school work is a common presentation in the child and adolescent module.' },
    { id: 'c06', tag: 'Rules', q: 'A 30-year-old man reports hearing voices and also smells of alcohol, with slurred speech. What do the Master Chart rules say?', choices: ['Assess psychoses only, as it is the more serious of the two', 'Assess substance use only, because alcohol already explains the voices', 'Assess all relevant conditions, checking for an emergency first', 'Refer without assessment'], answer: 2, why: 'When features of more than one condition are present, all relevant conditions are assessed, and emergencies are checked first.' },
    { id: 'c07', tag: 'Substance use', q: 'A routine blood count in a 48-year-old man shows macrocytic anaemia, a low platelet count and a raised MCV. He denies any problems. What should you ask about?', choices: ['Family history of dementia or stroke', 'Alcohol and other substance use', 'Seizures in childhood', 'Hearing voices'], answer: 1, why: 'These three incidental findings are listed as presentations of disorders due to substance use, and people may not report their use.' },
    { id: 'c08', tag: 'Self-harm', q: 'A 60-year-old woman with long-standing chronic pain says she feels extreme despair. Which module should also be opened?', choices: ['Self-harm and suicide', 'Epilepsy', 'Dementia', 'None, because her pain explains the despair'], answer: 0, why: 'Extreme hopelessness and despair, and chronic pain, are common presentations for the self-harm and suicide module.' }
  ]
});
