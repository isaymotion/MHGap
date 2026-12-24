/* Chapter 10: Other significant mental health complaints (OTH), with the 2023 anxiety (ANX) and stress (STR) sections.
   Sources: mhGAP Intervention Guide version 2.0 (WHO, 2016), pages 141 to 149, written in the app's own words;
   mhGAP guideline, 3rd edition (WHO, 2023), sections 3.2 and 3.4. Beyond mhGAP panels name their own source. */
MG.add('oth', 'guide', {
  source: 'mhGAP Intervention Guide 2.0, Other Significant Mental Health Complaints (pages 141 to 149), and mhGAP guideline 2023, sections 3.2 (pages 18 to 27) and 3.4 (pages 46 to 49)',
  objectives: [
    'State when this module applies, and what to rule out first.',
    'Manage medically unexplained somatic symptoms without needless tests or medicines.',
    'Support a person after a major loss or a potentially traumatic event.',
    'Recognize when prolonged grief disorder or PTSD should be suspected.',
    'Teach the breathing exercise.',
    'Apply the 2023 recommendations for generalized anxiety disorder, panic disorder and PTSD.'
  ],
  sections: [
    { id: 'overview', title: 'When to use this module', body: [
      'This module gives basic guidance on mental health complaints that no other module covers. Some look like depression but turn out to be different, and some are due to **stress**. A complaint is **significant** when it **impairs daily functioning** or when the person **seeks help** for it.',
      { ul: [
        'Do not use it for people who meet the criteria for **any mhGAP priority condition** (self-harm is the exception).',
        'Use it only after **explicitly ruling out depression**.',
        'It is for **adults**. For a child or adolescent, go to CMH.'
      ] },
      '**Common presentations**',
      { ul: [
        'Feeling extremely **tired, depressed, irritated, anxious or stressed**.',
        '**Medically unexplained somatic complaints**: physical symptoms with no known cause that fully explains them.'
      ] },
      { note: 'The 2016 guide has no anxiety module. The 2023 guideline adds one, with seven new recommendations (**ANX1 to ANX7**) for **generalized anxiety disorder (GAD)** and **panic disorder**, and it updates two on **PTSD** (**STR1, STR2**). They are covered in the second half of this chapter.' }
    ], check: [
      { q: 'When is a complaint "significant"?', a: 'When it impairs daily functioning or the person seeks help for it.' },
      { q: 'What must be ruled out first?', a: 'Depression, explicitly, and any other mhGAP priority condition (except self-harm).' }
    ] },

    { id: 'assess', title: 'Assessment', body: [
      { table: { head: ['Step', 'If yes', 'If no'], rows: [
        ['**1.** Is there a **physical cause that fully explains** the symptoms?', 'Manage it and recheck whether symptoms persist', 'Step 2'],
        ['**2.** Is this **depression** or another MNS condition in the guide?', 'Go to that module', 'Step 3'],
        ['**3.** Is the person **seeking help** or having **considerable difficulty functioning** because of the symptoms?', 'Other significant mental health complaints are likely. Step 4', '**No treatment needed**'],
        ['**4.** Has the person been exposed to **extreme stressors**: physical or sexual violence, major accidents, bereavement or other major loss?', '**Protocols 1 and 2**', '**Protocol 1**']
      ] } },
      { title: 'Safety first', tip: 'If there is **imminent risk of suicide**, assess and manage it before starting either protocol (SUI).' }
    ], check: [
      { q: 'Which protocols apply after sexual violence?', a: 'Both Protocol 1 and Protocol 2.' },
      { q: 'The symptoms are mild, cause no difficulty and the person is not asking for help. What do you do?', a: 'No treatment is needed.' }
    ] },

    { id: 'protocol1', title: 'Protocol 1: every person', body: [
      { dodont: { 'do': ['Address current **psychosocial stressors**.', '**Strengthen supports**.', 'Teach **stress management**, such as relaxation (see the breathing exercise below).'], dont: ['Do not prescribe **anti-anxiety or antidepressant medicines**, unless a specialist advises it.', 'Do not give **vitamin injections** or other ineffective treatments.'] } },
      { note: 'The rule against medicines still fits the complaints this module is written for. When an adult has **GAD or panic disorder**, the 2023 anxiety recommendations apply instead: CBT-based treatment should be offered, and an **SSRI should be considered** (ANX1, ANX2). **Benzodiazepines are not recommended** (ANX6).' }
    ], check: [
      { q: 'Which two "do not" rules open Protocol 1?', a: 'No anti-anxiety or antidepressant medicines unless advised by a specialist, and no vitamin injections or other ineffective treatments.' }
    ] },

    { id: 'somatic', title: 'Unexplained somatic symptoms', body: [
      'When no physical condition fully explains the symptom, **acknowledge that the symptom is real** and offer possible explanations.',
      { table: { head: ['Task', 'How'], rows: [
        ['**Tests**', 'Do not order more unless there is a **clear medical indication**, such as abnormal vital signs. If one is ordered anyway, say beforehand that the result is **likely to be normal**.'],
        ['**Findings**', 'Say that **no serious disease** has been found, and share the normal clinical and test findings.'],
        ['**Pressure for more tests**', 'Explain that unnecessary investigations can be **harmful**: they cause worry and side-effects.'],
        ['**Validation**', 'The symptoms are **not imaginary**, and it is still important to address them.'],
        ['**The person\'s own explanation**', 'Ask what they think is the cause and what worries them. This gives clues to the distress, builds trust and improves adherence.'],
        ['**The link with stress**', 'Emotional suffering often comes with bodily sensations such as stomach aches or muscle tension. Explore possible links together.'],
        ['**Activity**', 'Encourage continuing, or **gradually returning to**, daily activities.']
      ] } }
    ], check: [
      { q: 'What justifies a further investigation?', a: 'A clear medical indication, for example abnormal vital signs.' },
      { q: 'Why ask for the person\'s own explanation?', a: 'It may show the source of distress, helps build trust, and increases adherence to treatment.' }
    ] },

    { id: 'protocol2', title: 'Protocol 2: after an extreme stressor', body: [
      'Give the support in Protocol 1 to **everyone** exposed to an extreme stressor, whether or not they present with emotional, physical or behavioural problems. **Listen carefully.**',
      { tip: '**Do not pressure the person to talk about the event.**' },
      '**Address social needs**',
      { ul: [
        '**Ask** about needs and concerns.',
        '**Help** with basic needs, access to services, and contact with family and other supports.',
        '**Protect** from further harm, if needed.',
        '**Encourage** a return to normal activities at school, work, home and socially, if feasible and culturally appropriate.'
      ] }
    ], check: [
      { q: 'What are the four verbs for social needs?', a: 'Ask, help, protect, encourage.' },
      { q: 'Should you encourage the person to describe the event?', a: 'Do not pressure them. Listen carefully if they choose to talk.' }
    ] },

    { id: 'grief', title: 'Major loss and grief', body: [
      '**What to explain after any major loss**',
      { ul: [
        'Grief is **normal** after any major loss: a person, a place, property, or one\'s own health. It has mental and physical effects.',
        'People grieve **differently**. Crying is not weakness, and people who do not cry may hurt just as deeply.',
        'In most cases grief **lessens over time**. It can return strongly with a reminder. There is **no right or wrong way** to feel it.'
      ] },
      '**After the loss of a loved one**, support culturally appropriate adjustment and mourning. Ask whether **ceremonies or rituals** have taken place or been planned. If not, discuss the obstacles and how to address them.',
      { title: 'Suspect prolonged grief disorder', tip: 'Considerable difficulty with daily functioning for **at least 6 months**, with severe preoccupation with or intense longing for the deceased, and intense emotional pain. **Consult a specialist.**' }
    ], check: [
      { q: 'When do you suspect prolonged grief disorder by the guide?', a: 'Difficulty functioning for at least 6 months, with severe preoccupation with or longing for the deceased and intense emotional pain.' },
      { q: 'What do you ask about mourning?', a: 'Whether appropriate ceremonies or rituals have happened or been planned, and if not, what the obstacles are.' }
    ] },

    { id: 'trauma', title: 'Reactions to a traumatic event', body: [
      '**What to explain after recent exposure to a potentially traumatic event**',
      { ul: [
        'Reactions are common, **vary greatly** between people and change over time.',
        '**Somatic**: palpitations, aches and pains, gastric upset, headaches.',
        '**Emotional and behavioural**: poor sleep, sadness, anxiety, irritation, aggression.',
        'They can worsen or come back with **reminders** or new stressors.',
        'In most cases they **diminish over time**, especially with rest, social support and stress reduction.'
      ] },
      { title: 'Suspect PTSD', tip: 'Considerable difficulty with daily functioning for **at least 1 month**, with three groups of symptoms: **re-experiencing** (frightening dreams, flashbacks or intrusive memories with intense fear or horror), **deliberate avoidance** of reminders, and a **heightened sense of threat** (excessive alertness to danger, strong reactions to loud noises or sudden movements). **Consult a specialist.**' }
    ], check: [
      { q: 'What is the minimum duration to suspect PTSD?', a: 'At least 1 month, with considerable difficulty functioning.' },
      { q: 'What three symptom groups point to PTSD?', a: 'Re-experiencing, deliberate avoidance, and a heightened sense of threat.' },
      { q: 'What helps early reactions settle?', a: 'Rest, social support and stress reduction.' }
    ] },

    { id: 'breathing', title: 'Breathing exercise', body: [
      { ol: [
        '**Explain.** Stress makes breathing fast and shallow, which adds to tension. Changing the breathing helps body and mind relax. It takes practice.',
        '**Loosen the body.** Shake out the arms and legs, roll the shoulders back, move the head gently from side to side.',
        '**Demonstrate belly breathing.** One hand on the belly, one on the upper chest. Picture a balloon in the stomach that fills on the in-breath and empties on the out-breath. **Start by breathing out fully.**',
        '**Slow it down.** In for **3 seconds**, hold for **2**, out for **3**. If possible, in through the nose and out through the mouth. Eyes open or closed.',
        '**Repeat.** About **1 minute** of breathing, 1 minute of rest, then the cycle **two more times**.',
        '**Practise alone.** Let the person try for 1 minute, and encourage them to use it on their own.'
      ] }
    ], check: [
      { q: 'What is the count?', a: 'In 3 seconds, hold 2 seconds, out 3 seconds.' },
      { q: 'What is the first breath?', a: 'A full breath out.' }
    ] },

    { id: 'followup', title: 'Follow-up', body: [
      'Ask the person to return in **2 to 4 weeks** if symptoms do not improve, or **at any time** if they worsen.',
      { table: { head: ['Improving', 'Not improving, or the person or carer insists on more tests and treatment'], rows: [
        ['Continue the plan. Follow up as needed.', 'Review **Protocols 1 and 2**. Consider **consulting a specialist**.']
      ] } }
    ], check: [
      { q: 'When should the person come back?', a: 'In 2 to 4 weeks if there is no improvement, or at any time if symptoms worsen.' }
    ] },

    { id: 'anx-psych', title: '2023 anxiety: psychological treatment', body: [
      'The anxiety recommendations are for **adults with GAD and/or panic disorder**. Social anxiety disorder and specific phobias were outside the review questions.',
      { table: { head: ['', 'Recommendation', 'Strength and certainty'], rows: [
        ['**ANX2**', 'Brief, structured psychological interventions based on **CBT principles should be offered**', '**Strong**, moderate'],
        ['**ANX3**', 'Consider **different formats** by resources and preference: individual or group, digital or face-to-face, guided or unguided self-help, specialist or non-specialist', 'Conditional, low'],
        ['**ANX4**', 'Consider **stress management**: relaxation and/or mindfulness training', 'Conditional, low'],
        ['**ANX5**', 'Consider **structured physical exercise**', 'Conditional, very low']
      ] } },
      '**Points to remember**',
      { ul: [
        'The formats in ANX3 are **not ranked**. Specialist care and guided self-help are likely to do better, but the other formats suit people who cannot get or do not want them. Group therapy had **higher dropout**.',
        'Digital formats need safeguards for safety, confidentiality, consent and **data privacy**, and can widen the **digital divide**.',
        'Stress management may be **more feasible** where resources are limited. Many people with **transient** anxiety improve with it, or with basic support and problem solving.',
        'In moderate-to-severe anxiety disorders, exercise is best as an **adjunct**. It suits less active people more than those already doing physical labour.'
      ] },
      'The WHO activity advice for all adults aged 18 to 64 is at least **150 to 300 minutes of moderate** or **75 to 150 minutes of vigorous** aerobic activity a week, or an equivalent mix.'
    ], check: [
      { q: 'Which psychological recommendation for anxiety is strong?', a: 'ANX2: CBT-based brief, structured interventions should be offered.' },
      { q: 'What does ANX4 count as stress management?', a: 'Relaxation and/or mindfulness training.' }
    ] },

    { id: 'anx-med', title: '2023 anxiety: medicines', body: [
      { table: { head: ['', 'GAD', 'Panic disorder'], rows: [
        ['**SSRIs** (ANX1)', 'Should be considered', 'Should be considered'],
        ['**TCAs** (ANX1)', 'Not in the recommendation. Imipramine showed no significant effect against placebo', 'Consider **if SSRIs are not available**'],
        ['**Benzodiazepines** (ANX6)', '**Not recommended**', '**Not recommended**']
      ] } },
      'ANX1 is conditional, low certainty. ANX6 is **strong despite low certainty**, because the group judged that the risks outweigh the benefits.',
      '**Using an antidepressant**',
      { ul: [
        'Combine it with **psychological treatment** when resources allow.',
        'Prescribers must be competent. Explain benefits, harms, interactions, daily use and the time to improvement, **in writing and verbally**.',
        'Avoid TCAs in **older adults** and in people with, or at risk of, **glaucoma, heart conditions or prostate conditions**. Watch for **bleeding** with SSRIs, especially in older people or with NSAIDs.',
        'Review regularly in the **first 3 months**, then every 3 months.',
        'If it works, continue for **at least 6 months after remission**.'
      ] },
      { title: '2023: the SSRIs are not all alike', note: '**Panic disorder:** sertraline and escitalopram may work best with the fewest adverse effects. Fluvoxamine, paroxetine and fluoxetine worked, with more adverse events. Citalopram showed **minimal efficacy** and more adverse events. **GAD:** only paroxetine had more dropout from adverse events than placebo. These single-medicine results rest on **limited data**, and differences between medicines were not statistically significant. So where resources are limited, the guideline favours the SSRI that is **accessible**.' },
      { ul: [
        'Do not start an antidepressant where nobody is **trained and supervised** to prescribe psychotropic medicines.'
      ] },
      { title: 'Adults under 30', tip: 'Tell them that suicidal thinking and self-harm are more likely in younger people on these medicines. Follow up **within 1 week** of starting if at all possible, then check for them regularly, for example **weekly, in the first month** after starting or changing the dose.' },
      { title: 'Benzodiazepines: the one exception', tip: '**Emergency management of acute and severe anxiety symptoms**, for **3 to 7 days at most**, in selected cases where other approaches **have failed or are not available**. Explain the risks of dependence and of driving or operating machinery. Reduce gradually as soon as symptoms improve. Longer use needs trained specialist follow-up.' }
    ], check: [
      { q: 'Which medicine class has no place in routine treatment of GAD or panic disorder?', a: 'Benzodiazepines. Only for emergency management of acute, severe symptoms, 3 to 7 days at most.' },
      { q: 'When are TCAs an option?', a: 'In panic disorder, when SSRIs are not available.' },
      { q: 'A 24-year-old starts an SSRI for panic disorder. When is the first follow-up?', a: 'Within 1 week if at all possible.' }
    ] },

    { id: 'collab', title: '2023 anxiety: collaborative care', body: [
      '**ANX7**: collaborative care should be considered for adults with **depression and/or anxiety and a physical health condition** (conditional, low certainty). It is conditional only because of resources: where these exist, it should be implemented.',
      'The model adds a **care manager** to the medical team. It usually includes:',
      { ul: [
        'A team that shares tasks, coordinated by the **care manager**',
        '**Systematic screening** or case finding',
        '**Evidence-based interventions**, with medicine from the general medical provider if indicated',
        '**Measured symptoms** kept in a simple registry that is reviewed regularly',
        'A **mental health provider** who consults and supervises'
      ] }
    ], check: [
      { q: 'Which new role defines collaborative care?', a: 'The care manager.' }
    ] },

    { id: 'ptsd', title: '2023 stress: PTSD', body: [
      { table: { head: ['Intervention', 'Adults (STR1)', 'Children and adolescents (STR2)'], rows: [
        ['Individual face-to-face **CBT with a trauma focus**', 'Yes', 'Yes'],
        ['Group face-to-face CBT with a trauma focus', 'Yes', 'Yes'],
        ['Digital or remote CBT with a trauma focus', 'Yes', 'Not listed'],
        ['**EMDR**', 'Yes', 'Yes'],
        ['Stress management', 'Yes', 'Not listed'],
        ['**Strength and certainty**', '**Should be considered.** Conditional, low', '**Should be offered.** Strong, moderate']
      ] } },
      'EMDR is eye movement desensitization and reprocessing.',
      { ul: [
        'In adults, individual trauma-focused CBT is likely better than group, and EMDR better than stress management. Stress management may still be the more **feasible** choice.',
        'In young people, EMDR did better in trials, but trauma-focused CBT is also effective and suits those without access to EMDR.',
        'These techniques are complex. Providers need training and proven competence, and **lay providers need comprehensive training and close supervision**.'
      ] },
      { note: 'The 2016 guide tells the non-specialist to **consult a specialist** when PTSD is suspected. The 2023 recommendations name the treatments that should follow.' }
    ], check: [
      { q: 'Which two adult interventions are not listed for children and adolescents?', a: 'Digital or remote trauma-focused CBT, and stress management.' },
      { q: 'Which is the strong recommendation, STR1 or STR2?', a: 'STR2, for children and adolescents.' }
    ] },

    { id: 'beyond', title: 'Beyond mhGAP', body: [
      'These panels add detail from other books for comparison. They are **not part of the WHO guidance**. Where they differ from mhGAP, know which source you are quoting.',
      { beyond: { src: 'DSM-5-TR', title: 'GAD and panic disorder criteria', from: 'From the DSM-5-TR Study Companion, chapter 5', items: [
        '**GAD**: excessive worry, hard to control, more days than not for at least **6 months**, with **3 of 6** symptoms in adults (1 in children): restlessness, fatigue, poor concentration, irritability, muscle tension, sleep disturbance.',
        '**Panic attack**: abrupt surge peaking within minutes, with **4 or more of 13** symptoms.',
        '**Panic disorder**: recurrent **unexpected** attacks, at least one followed by **1 month or more** of worry about attacks or a maladaptive change in behaviour.'
      ] } },
      { beyond: { src: 'DSM-5-TR', title: 'Trauma, stress and grief: the timelines', from: 'From the DSM-5-TR Study Companion, chapters 7 and 9', items: [
        '**Acute stress disorder**: 3 days to 1 month after exposure. **PTSD**: more than 1 month.',
        '**PTSD minimum counts**: intrusion 1, avoidance 1, negative cognitions and mood 2, arousal 2.',
        '**Adjustment disorder**: starts within **3 months** of the stressor and ends within **6 months** after the stressor or its consequences end.',
        '**Prolonged grief disorder**: death at least **12 months** ago (6 months in children and adolescents), with at least **3 of 8** symptoms. The mhGAP guide uses **6 months**.',
        '**Somatic symptom disorder** rests on excessive thoughts, feelings or behaviours about the symptom, usually for more than 6 months. It does not depend on the symptom being unexplained.'
      ] } },
      { beyond: { src: 'Kaplan', title: 'Anxiety disorders and PTSD', from: 'From Kaplan Study, chapters 8 and 10', items: [
        '**SSRIs and SNRIs** are first line for GAD and panic disorder. mhGAP names SSRIs only.',
        'Allow **8 to 12 weeks** at an optimal dose to judge effect. Maintenance for at least **6 months**.',
        'Kaplan lists benzodiazepines as **second line**, mostly short term beside a new SSRI. mhGAP is stricter.',
        '**Clues to a medical cause of panic**: ataxia, altered consciousness or loss of bladder control during attacks, and late onset. Think of thyroid disease, phaeochromocytoma, insulinoma, seizures, arrhythmia and asthma.',
        'In PTSD the best medicine evidence is for **sertraline and paroxetine**. Evidence for benzodiazepines is lacking.'
      ] } },
      { beyond: { src: 'Stahl', title: 'How benzodiazepines act', from: 'From the Stahl Study Companion, chapter 3', items: [
        'They are positive allosteric modulators of the **GABA-A receptor**: with GABA present, the chloride channel opens more, or more often.'
      ] } }
    ], check: [
      { q: 'How long after a death does each source suspect prolonged grief in adults?', a: 'mhGAP guide: at least 6 months. DSM-5-TR: at least 12 months.' }
    ] }
  ]
});

MG.add('oth', 'highyield', [
  { h: 'Using the module', items: [
    'For **adults** only, after **ruling out depression** and the other priority conditions.',
    'Significant means **impaired functioning** or **seeking help**.',
    'Exposed to an extreme stressor: **Protocols 1 and 2**. Not exposed: **Protocol 1**.',
    'No **anti-anxiety or antidepressant medicines** unless a specialist advises; no **vitamin injections**.'
  ] },
  { h: 'Unexplained symptoms', items: [
    'Say the symptoms are **not imaginary**.',
    'More tests only for a **clear medical indication**, such as **abnormal vital signs**.',
    'Ask for the person\'s **own explanation**.',
    'Encourage a gradual return to **daily activities**.'
  ] },
  { h: 'After loss or trauma', items: [
    'Do not **pressure the person to talk** about the event.',
    'Ask, **help, protect, encourage**.',
    'Suspect prolonged grief disorder after at least **6 months** of difficulty functioning.',
    'Suspect PTSD after at least **1 month**: **re-experiencing, avoidance, heightened sense of threat**.',
    'Breathing: in **3** seconds, hold **2**, out **3**.',
    'Return in **2 to 4 weeks** if not improving.'
  ] },
  { h: 'Anxiety, 2023', items: [
    'Offer **CBT-based** brief structured treatment (ANX2, **strong**).',
    'Consider an **SSRI** for GAD or panic disorder. **TCA** only in panic disorder, if SSRIs are not available.',
    'Benzodiazepines are **not recommended**. Emergency use only, **3 to 7 days** at most (ANX6, **strong**).',
    'Also consider **stress management** (ANX4) and **structured exercise** (ANX5).',
    'Under 30 on an antidepressant: follow up within **1 week**.'
  ] },
  { h: 'PTSD, 2023', items: [
    'Adults (STR1, **conditional**): trauma-focused CBT, **EMDR**, stress management.',
    'Children and adolescents (STR2, **strong**): trauma-focused CBT, face-to-face, or **EMDR**.',
    'Physical illness with depression or anxiety: consider **collaborative care** (ANX7).'
  ] }
]);

MG.add('oth', 'helper', {
  source: 'mhGAP Intervention Guide 2.0, Other Significant Mental Health Complaints (pages 143 to 148), in the app\'s own words, with 2023 guideline notes',
  stages: [['assess', 'Assess', 'a1'], ['manage', 'Manage', 'm1'], ['follow', 'Follow-up', 'f1']],
  nodes: {
    a1: { short: 'Physical cause', q: 'Is there a physical cause that fully explains the symptoms?', hint: 'This module is for adults. For a child or adolescent, use the CMH module.', opts: [['Yes', 'rPhys'], ['No', 'a2']] },
    rPhys: { title: 'Manage the physical cause', items: ['Treat it, then recheck whether the symptoms persist.'], next: [['Symptoms persist', 'a2']] },
    a2: { short: 'Depression or other MNS condition', q: 'Is this depression, or another condition covered in the guide?', hint: 'Depression must be explicitly ruled out before going on.', opts: [['Yes', 'rOther'], ['No', 'a3']] },
    rOther: { title: 'Go to the module for that condition', tone: 'stop', items: ['Use the Master Chart if you are not sure which one.'], links: [['Depression helper', '#/m/dep/helper'], ['Master Chart lookup', '#/chart']] },
    a3: { short: 'Seeking help or difficulty', q: 'Is the person seeking help, or having considerable difficulty with daily functioning, because of the symptoms?', opts: [['Yes', 'a4'], ['No', 'rNone']] },
    rNone: { title: 'No treatment needed', tone: 'stop', items: ['The complaint is not significant by the guide\'s definition.'] },
    a4: { short: 'Extreme stressor', q: 'Has the person been exposed to an extreme stressor?', list: ['Physical or sexual violence', 'Major accident', 'Bereavement or other major loss'], hint: 'Other significant mental health complaints are likely.', opts: [['Yes', 'a5b'], ['No', 'a5']] },
    a5: { short: 'Imminent suicide risk', q: 'Is there an imminent risk of suicide?', opts: [['Yes', 'rSui'], ['No', 'mP1']] },
    a5b: { short: 'Imminent suicide risk', q: 'Is there an imminent risk of suicide?', opts: [['Yes', 'rSuiB'], ['No', 'mBoth']] },
    rSui: { title: 'Manage the suicide risk first', tone: 'warn', items: ['Assess and manage imminent risk before starting a protocol. Use the **Self-harm and suicide module (SUI)**.', 'Come back to this step once the immediate risk is managed.'], links: [['Self-harm and suicide', '#/m/sui/helper']], next: [['Continue to Protocol 1', 'mP1']] },
    rSuiB: { title: 'Manage the suicide risk first', tone: 'warn', items: ['Assess and manage imminent risk before starting a protocol. Use the **Self-harm and suicide module (SUI)**.', 'Come back to this step once the immediate risk is managed.'], links: [['Self-harm and suicide', '#/m/sui/helper']], next: [['Continue to Protocols 1 and 2', 'mBoth']] },

    m1: { short: 'Situation', q: 'What is the main situation?', opts: [['No extreme stressor', 'mP1'], ['Exposed to an extreme stressor', 'mBoth'], ['Unexplained physical symptoms', 'mSom'], ['GAD or panic disorder in an adult', 'mAnx']] },
    mP1: { title: 'Protocol 1', items: ['No anti-anxiety or antidepressant medicines, unless a specialist advises it.', 'No vitamin injections or other ineffective treatments.', 'Address current **psychosocial stressors** and **strengthen supports**.', 'Teach **stress management**, such as the breathing exercise.'], links: [['Breathing exercise', '#/m/oth/guide/breathing']], next: [['Unexplained physical symptoms', 'mSom'], ['Go to follow-up', 'f1']] },
    mBoth: { title: 'Protocols 1 and 2', items: ['Give Protocol 1: stressors, supports, stress management, no needless medicines.', 'Listen carefully. **Do not pressure the person to talk about the event.**', '**Ask** about needs. **Help** with basic needs and services. **Protect** from further harm. **Encourage** normal activities.'], links: [['Breathing exercise', '#/m/oth/guide/breathing']], next: [['Major loss', 'g1'], ['Potentially traumatic event', 't1'], ['Go to follow-up', 'f1']] },
    mSom: { title: 'Unexplained physical symptoms', items: ['Acknowledge that the symptoms are **real**.', 'Order more tests only for a **clear medical indication**, such as abnormal vital signs.', 'Share the normal findings and say no serious disease has been found.', 'Ask for the person\'s **own explanation**, and discuss links with stress.', 'Encourage a gradual return to daily activities.'], next: [['Go to follow-up', 'f1']] },
    mAnx: { title: 'GAD or panic disorder in an adult', items: ['Offer **CBT-based** brief, structured treatment (ANX2).', 'Consider an **SSRI** (ANX1). TCA only for panic disorder, when SSRIs are not available.', 'Consider **relaxation or mindfulness** (ANX4) and **structured exercise** (ANX5).', '**No benzodiazepines**, except emergency management of acute, severe symptoms for 3 to 7 days at most (ANX6).'], note: 'The 2016 guide has no steps for these disorders. This card comes from the 2023 guideline.', links: [['Anxiety recommendations', '#/recs/ANX']], next: [['Go to follow-up', 'f1']] },
    g1: { short: 'Prolonged grief', q: 'Have there been at least 6 months of considerable difficulty functioning, with severe preoccupation with or longing for the deceased and intense emotional pain?', opts: [['Yes', 'gYes'], ['No', 'gNo']] },
    gYes: { title: 'Suspect prolonged grief disorder', tone: 'warn', items: ['**Consult a specialist** for assessment and management.', 'Continue the support in Protocols 1 and 2.'], next: [['Go to follow-up', 'f1']] },
    gNo: { title: 'Support normal grief', items: ['Grief is normal, differs between people, and usually lessens over time.', 'Ask about **mourning ceremonies or rituals**, and address any obstacles.'], next: [['Go to follow-up', 'f1']] },
    t1: { short: 'PTSD symptoms', q: 'Have all of these been present for at least 1 month, with considerable difficulty functioning?', list: ['Frightening dreams, flashbacks or intrusive memories, with intense fear or horror', 'Deliberate avoidance of reminders', 'Excessive alertness to danger, or strong reactions to noise or sudden movement'], opts: [['Yes', 'tYes'], ['No', 'tNo']] },
    tYes: { title: 'Suspect PTSD', tone: 'warn', items: ['**Consult a specialist** for assessment and management.', 'Continue the support in Protocols 1 and 2.'], note: 'For adults: CBT with a trauma focus, EMDR or stress management should be considered (STR1).', links: [['Stress recommendations', '#/recs/STR']], next: [['Go to follow-up', 'f1']] },
    tNo: { title: 'Explain common reactions', items: ['Reactions vary, can be physical or emotional, and may return with reminders.', 'Most lessen over time with rest, social support and stress reduction.'], next: [['Go to follow-up', 'f1']] },

    f1: { short: 'Improving', q: 'Is the person improving?', hint: 'Return in 2 to 4 weeks if symptoms do not improve, or at any time if they worsen.', opts: [['Yes', 'fYes'], ['No, or more tests are requested', 'fNo']] },
    fYes: { title: 'Continue the plan', items: ['Follow up as needed.'] },
    fNo: { title: 'Review and consider a specialist', items: ['Review Protocols 1 and 2.', 'Consider **consulting a specialist**.'], links: [['Protocol 1', '#/m/oth/guide/protocol1'], ['Protocol 2', '#/m/oth/guide/protocol2']] }
  }
});

MG.add('oth', 'cards', {
  core: [
    { id: 'k01', tag: 'Definition', q: 'When is a mental health complaint "significant" in this module?', a: 'When it impairs daily functioning or when the person seeks help for it.' },
    { id: 'k02', tag: 'Rules', q: 'What three rules limit the use of this module?', a: 'Not for people who meet criteria for a priority condition (except self-harm); only after explicitly ruling out depression; adults only.' },
    { id: 'k03', tag: 'Protocol 1', q: 'Which treatments does Protocol 1 tell you not to give?', a: 'Anti-anxiety or antidepressant medicines unless advised by a specialist, and vitamin injections or other ineffective treatments.' },
    { id: 'k04', tag: 'Protocol 2', q: 'Who receives the support in Protocol 2?', a: 'Everyone exposed to an extreme stressor, whether or not they present with emotional, physical or behavioural problems.' },
    { id: 'k05', tag: 'Protocol 2', q: 'How do you address social needs after an extreme stressor?', a: 'Ask about needs and concerns; help with basic needs, services and supports; protect from further harm; encourage return to normal activities.' },
    { id: 'k06', tag: 'Somatic symptoms', q: 'A person insists on more tests. What can you say?', a: 'That unnecessary investigations can be harmful, because they cause unnecessary worry and side-effects.' },
    { id: 'k07', tag: 'Somatic symptoms', q: 'What should you say before a test that is not clearly indicated but is ordered anyway?', a: 'That the result is likely to be normal, so expectations stay realistic.' },
    { id: 'k08', tag: 'Grief', q: 'What do you explain about grief?', a: 'It is normal after any major loss, people grieve in different ways, it usually lessens over time and may return with reminders, and there is no right or wrong way to feel it.' },
    { id: 'k09', tag: 'Breathing', q: 'Give the timing of the breathing exercise.', a: 'Breathe out fully first. In 3 seconds, hold 2, out 3. About 1 minute, rest 1 minute, then two more cycles.' },
    { id: 'k10', tag: 'Follow-up', q: 'When does the person return, and what if there is no improvement?', a: 'In 2 to 4 weeks if not improving, or at any time if worse. Then review Protocols 1 and 2 and consider consulting a specialist.' }
  ],
  recs: [
    { id: 'r01', tag: 'ANX1', q: 'What does ANX1 recommend for GAD and for panic disorder?', a: 'Consider SSRIs for both. For panic disorder, consider a TCA if SSRIs are not available.', why: 'Conditional, low certainty.' },
    { id: 'r02', tag: 'ANX2', q: 'What should be offered to adults with GAD or panic disorder?', a: 'Brief, structured psychological interventions based on CBT principles.', why: 'ANX2: strong, moderate certainty.' },
    { id: 'r03', tag: 'ANX3', q: 'Which delivery formats does ANX3 list?', a: 'Individual and/or group face-to-face; digital and/or face-to-face; guided and/or unguided self-help; specialist and/or non-specialist. The list is not ranked.', why: 'Conditional, low certainty.' },
    { id: 'r04', tag: 'ANX4', q: 'Which stress management techniques does ANX4 name?', a: 'Relaxation and/or mindfulness training.', why: 'Conditional, low certainty.' },
    { id: 'r05', tag: 'ANX5', q: 'What does ANX5 recommend, and how certain is the evidence?', a: 'Consider structured physical exercise for adults with GAD and/or panic disorder. Conditional, very low certainty.' },
    { id: 'r06', tag: 'ANX6', q: 'State ANX6 on benzodiazepines.', a: 'Not recommended for GAD or panic disorder. May be considered only for emergency management of acute, severe anxiety symptoms, for 3 to 7 days at most.', why: 'Strong recommendation, low certainty: the risks were judged to outweigh the benefits.' },
    { id: 'r07', tag: 'ANX7', q: 'Who should be considered for collaborative care?', a: 'Adults with depression and/or anxiety and a physical health condition.', why: 'Conditional only because of resources; low certainty.' },
    { id: 'r08', tag: 'STR1', q: 'Which interventions does STR1 list for adults with PTSD?', a: 'CBT with a trauma focus (individual, group, or digital/remote), EMDR, and stress management.', why: 'Conditional, low certainty.' },
    { id: 'r09', tag: 'STR2', q: 'Which interventions does STR2 list for children and adolescents with PTSD?', a: 'Individual or group face-to-face CBT with a trauma focus, and EMDR.', why: 'Strong, moderate certainty.' },
    { id: 'r10', tag: 'ANX1', q: 'Panic disorder: which SSRIs looked best in the 2023 review, and which looked weakest?', a: 'Best: sertraline and escitalopram. Weakest: citalopram, with minimal efficacy.', why: 'Based on limited data, to be read with caution.' }
  ],
  dx: [
    { id: 'd01', tag: 'Steps', q: 'List the four assessment questions of OTH.', a: '1. Does a physical cause fully explain the symptoms? 2. Is it depression or another MNS condition? 3. Is the person seeking help or having considerable difficulty functioning? 4. Has there been exposure to extreme stressors?' },
    { id: 'd02', tag: 'Presentation', q: 'What are the two common presentations?', a: 'Feeling extremely tired, depressed, irritated, anxious or stressed; and medically unexplained somatic complaints.' },
    { id: 'd03', tag: 'Stressors', q: 'Which stressors does the guide call extreme?', a: 'Physical or sexual violence, major accidents, bereavement or other major losses.' },
    { id: 'd04', tag: 'Grief', q: 'When do you suspect prolonged grief disorder by the guide?', a: 'Considerable difficulty functioning for at least 6 months, with severe preoccupation with or intense longing for the deceased and intense emotional pain.' },
    { id: 'd05', tag: 'PTSD', q: 'When do you suspect PTSD by the guide?', a: 'Considerable difficulty functioning for at least 1 month after the event, with re-experiencing, deliberate avoidance, and excessive alertness or strong startle.' },
    { id: 'd06', tag: 'Trauma reactions', q: 'Name common somatic reactions after a potentially traumatic event.', a: 'Palpitations, aches and pains, gastric upset and headaches.' },
    { id: 'd07', tag: 'Safety', q: 'What comes before starting Protocol 1 or 2?', a: 'Assessing and managing any imminent risk of suicide.' }
  ],
  pharm: [
    { id: 'p01', tag: 'Benzodiazepines', q: 'What do you explain before a short emergency course of a benzodiazepine?', a: 'The reason for it, benefits and harms, side-effects, interactions, the risk with driving or machinery, the likely time to improvement and the potential for addiction.' },
    { id: 'p02', tag: 'Benzodiazepines', q: 'How is a benzodiazepine stopped?', a: 'Gradually, as soon as symptoms improve, to avoid tolerance.' },
    { id: 'p03', tag: 'SSRIs', q: 'Follow-up of an adult under 30 who starts an antidepressant for anxiety?', a: 'Within 1 week if at all possible, then regular (for example weekly) checks for suicidal thinking and self-harm in the first month after starting or changing the dose.' },
    { id: 'p04', tag: 'TCAs', q: 'Who should not receive a TCA for panic disorder?', a: 'Older adults, and people with or at risk of glaucoma, heart conditions, prostatism or other prostate conditions.' },
    { id: 'p05', tag: 'SSRIs', q: 'How long is an effective SSRI continued in GAD or panic disorder?', a: 'At least 6 months after remission, to reduce the likelihood of relapse.' },
    { id: 'p06', tag: 'SSRIs', q: 'How often is an antidepressant for anxiety reviewed?', a: 'Regularly during the first 3 months, then every 3 months.' }
  ],
  cases: [
    { id: 'c01', tag: 'Somatic symptoms', q: 'A 40-year-old vendor has had stomach pain and headaches for a year. Examination, vital signs and tests are normal. Depression has been ruled out. She asks for a CT scan. What is the best response?', choices: ['Order the CT scan so that she feels reassured, and discuss stress only if it is normal', 'Tell her nothing is wrong and discharge her', 'Say the symptoms are real, share the normal findings, and ask what she thinks is causing them', 'Start an antidepressant, since stress causes pain'], answer: 2, why: 'There is no clear indication for more tests. Protocol 1 acknowledges the symptoms, shares normal findings and explores the person\'s own explanation. Medicines are not prescribed unless a specialist advises.' },
    { id: 'c02', tag: 'Benzodiazepines', q: 'A 35-year-old man with generalized anxiety disorder asks for a repeat of diazepam, which he has taken nightly for 2 months. What does the 2023 guideline say?', choices: ['Continue nightly, since GAD is a long-term condition and he has had no side-effects, and add CBT-based treatment', 'Benzodiazepines are not recommended in GAD; reduce gradually and offer CBT-based treatment, with an SSRI considered', 'Stop it today and give nothing else', 'Switch to a shorter-acting benzodiazepine'], answer: 1, why: 'ANX6 is a strong recommendation against. The only exception is 3 to 7 days for acute, severe symptoms. Withdrawal is gradual, and signs of dependence are managed under substance use.' },
    { id: 'c03', tag: 'Trauma', q: 'One week after a bus accident, a 28-year-old woman sleeps badly, has palpitations and jumps at loud noises. She is not suicidal. What do you do?', choices: ['Diagnose PTSD and refer for EMDR', 'Have her describe the accident in detail now, so that the emotion is released early', 'Give a benzodiazepine for a month', 'Explain that reactions like this are common, support her, and teach stress reduction'], answer: 3, why: 'Early reactions usually diminish over time. PTSD is suspected only after at least 1 month with difficulty functioning. Do not pressure her to talk about the event.' },
    { id: 'c04', tag: 'Grief', q: 'A man lost his son 8 months ago. He cannot work, is preoccupied with his son all day and is in intense emotional pain. Depression and suicide risk have been assessed and excluded. What next?', choices: ['Reassure him that it is too early to be concerned before 12 months', 'Consult a specialist for suspected prolonged grief disorder', 'Start amitriptyline at bedtime', 'Advise him to avoid all reminders of his son'], answer: 1, why: 'The guide suspects prolonged grief disorder after at least 6 months of difficulty functioning with severe preoccupation or longing and intense emotional pain.' },
    { id: 'c05', tag: 'Panic disorder', q: 'An adult with panic disorder wants medicine. The rural pharmacy has no SSRI. He has no heart, eye or prostate disease. Which option fits ANX1?', choices: ['Alprazolam for 3 months', 'A tricyclic antidepressant', 'Vitamin B injections', 'No medicine can be considered'], answer: 1, why: 'For panic disorder, TCAs can be considered when SSRIs are not available. They are less well tolerated and are avoided in older adults and in glaucoma, heart or prostate conditions.' },
    { id: 'c06', tag: 'PTSD', q: 'A 14-year-old girl has PTSD after a typhoon. EMDR is not available in the province. Which statement matches the 2023 guideline?', choices: ['Offer CBT with a trauma focus, individual or group, face-to-face', 'Wait until EMDR is available, since nothing else is effective', 'Use stress management alone, the listed option for her age', 'Use digital trauma-focused CBT, the only listed format for her age'], answer: 0, why: 'STR2 (strong) lists individual and group face-to-face trauma-focused CBT, and EMDR. Digital formats and stress management are listed for adults only.' },
    { id: 'c07', tag: 'Assessment', q: 'A 50-year-old man feels tired and irritable. No physical cause is found. He also has had low mood, loss of interest, guilt, poor sleep and trouble working for 4 weeks. Which module applies?', choices: ['OTH with Protocol 1', 'OTH with Protocols 1 and 2', 'Depression', 'No treatment is needed'], answer: 2, why: 'OTH is used only after depression is explicitly ruled out. He has core and additional symptoms for more than 2 weeks with difficulty functioning.' },
    { id: 'c08', tag: 'SSRI safety', q: 'A 23-year-old student starts sertraline for panic disorder. Which follow-up plan is right?', choices: ['Review in 3 months, when the full effect of the medicine is expected and side-effects have settled', 'Review within 1 week if possible, then check regularly for suicidal thinking in the first month', 'No review unless she reports side-effects', 'Review in 4 weeks, as with older adults'], answer: 1, why: 'For adults under 30, the 2023 guideline asks for early follow-up and regular monitoring of suicidal thinking and self-harm after starting or changing the dose.' },
    { id: 'c09', tag: 'Collaborative care', q: 'A hospital wants to improve depression and anxiety care in its diabetes clinic and has staff to assign. Which change defines collaborative care?', choices: ['Sending every patient who has diabetes and low mood or anxiety to a psychiatrist, who takes over all of their care', 'Adding a care manager who coordinates care and tracks symptoms, with a mental health provider supervising', 'Placing leaflets on stress in the waiting area', 'Giving all patients an SSRI at diagnosis'], answer: 1, why: 'ANX7. The care manager is the new role, working with the medical provider and a consulting mental health provider, with a registry of measured symptoms.' },
    { id: 'c10', tag: 'Exercise', q: 'A construction worker with moderate GAD asks if exercise alone will treat it. What is the best answer?', choices: ['Yes, exercise can replace psychological treatment in GAD when it is structured and done weekly', 'No, exercise worsens anxiety and should be avoided', 'Exercise is mainly an add-on at this severity, and adds less for someone already active at work', 'Only vigorous exercise has been shown to work'], answer: 2, why: 'ANX5 is conditional with very low certainty. In moderate-to-severe disorders exercise is most appropriate as an adjunct, and it may suit people in physical labour less.' },
    { id: 'c11', tag: 'Stress', q: 'A 32-year-old call centre agent has been tense, tired and sleepless since her shifts changed. It affects her work. Physical illness, depression, anxiety disorders and other conditions are excluded. She asks for vitamin injections. What do you offer?', choices: ['The injections, since they are harmless and she wants them', 'Diazepam at night for a month', 'Help with the work stress, stronger supports and relaxation training', 'An SSRI for 6 months'], answer: 2, why: 'This is Protocol 1: address stressors, strengthen supports and teach stress management. Vitamin injections are an ineffective treatment. Medicines for anxiety or depression are not given here unless a specialist advises it.' },
    { id: 'c12', tag: 'PTSD', q: 'Three months after a typhoon, a 35-year-old fisherman has nightmares of the flood, avoids the shore and startles at every loud sound. He cannot work. What does the 2023 guideline say should be considered?', choices: ['Making him retell the event in detail at each visit', 'CBT with a trauma focus, or EMDR', 'A benzodiazepine until the nightmares stop', 'No treatment before 6 months have passed'], answer: 1, why: 'STR1 (conditional) for adults lists individual, group or digital CBT with a trauma focus, EMDR and stress management. At least 1 month of difficulty functioning, with re-experiencing, avoidance and a sense of threat, suggests PTSD, so consult a specialist too. Never press him to talk about the event.' },
    { id: 'c13', tag: 'Benzodiazepines', q: 'A 41-year-old woman with panic disorder comes to the emergency room with acute, severe anxiety. The doctor decides to use a benzodiazepine. What limit does the 2023 guideline set?', choices: ['4 to 6 weeks, then a slow taper', 'As long as the attacks go on', '2 to 4 weeks, as in mania', '3 to 7 days at most'], answer: 3, why: 'ANX6 (strong) recommends against benzodiazepines in GAD and panic disorder. The one exception is emergency management of acute and severe symptoms, for 3 to 7 days at most. Explain the risks, and arrange CBT-based treatment.' }
  ]
});
