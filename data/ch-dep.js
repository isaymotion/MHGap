/* Chapter 3: Depression (DEP).
   Sources: mhGAP Intervention Guide version 2.0 (WHO, 2016), pages 19 to 31, written in the app's own words;
   mhGAP guideline, 3rd edition (WHO, 2023), section 3.6 (DEP1 to DEP4). Beyond mhGAP panels name their own source. */
MG.add('dep', 'guide', {
  source: 'mhGAP Intervention Guide 2.0, Depression (pages 19 to 31), and mhGAP guideline 2023, section 3.6 (pages 58 to 63)',
  objectives: [
    'Decide whether depression is likely from core symptoms, additional symptoms, duration and functioning.',
    'Rule out physical causes, a history of mania and a normal reaction to recent major loss.',
    'Choose between Protocol 1 (depression) and Protocol 2 (depressive episode in bipolar disorder).',
    'State the doses, side-effects and cautions of amitriptyline and fluoxetine.',
    'Apply the 2023 recommendations on psychological treatment, antidepressants and duration.',
    'Plan follow-up, dose review and stopping of medicine.'
  ],
  sections: [
    { id: 'overview', title: 'Overview', body: [
      'Depression in this module means **2 weeks or more of depressed mood that does not lift, or of lost interest and pleasure**, with other symptoms and **considerable difficulty in daily functioning**. It often occurs together with other MNS conditions and with physical illness.',
      { ul: [
        'Many people with depression also have **anxiety symptoms** and **medically unexplained somatic symptoms**.',
        'Symptoms that do not fully meet the description are handled in **Other Significant Mental Health Complaints (OTH)**, chapter 10.'
      ] },
      'In clinic it usually shows up in one of four ways.',
      { ul: [
        'Several persistent **physical symptoms with no clear cause**.',
        'Low energy, fatigue or sleep problems.',
        'Persistent sadness, depressed mood or anxiety.',
        'Loss of interest or pleasure in things the person normally enjoys.'
      ] },
      { note: 'The 2023 guideline uses "depression" for a **moderate-to-severe** depressive episode or disorder. All four recommendations (DEP1 to DEP4) are about adults at that level of severity.' }
    ], check: [
      { q: 'What is the minimum duration of symptoms?', a: 'At least 2 weeks.' },
      { q: 'Where do you go if the symptoms do not fully meet the description of depression?', a: 'Other Significant Mental Health Complaints (OTH).' }
    ] },

    { id: 'assess', title: 'Assessment step 1: is it depression?', body: [
      'Ask three questions in order. A "no" at any of them makes depression **unlikely** and sends you to OTH.',
      { table: { head: ['Question', 'What to look for'], rows: [
        ['**1. Core symptoms**, at least one for at least 2 weeks', 'Persistent **depressed mood**; markedly reduced **interest in or pleasure** from activities.'],
        ['**2. Additional symptoms**, several for at least 2 weeks', 'Disturbed sleep or sleeping too much; marked change in appetite or weight, up or down; feeling worthless or too guilty; tiredness; poor concentration; trouble deciding; visible restlessness, or slowed speech and movement; hopelessness; thoughts or acts of suicide.'],
        ['**3. Functioning**', 'Considerable difficulty in personal, family, social, educational, occupational or other areas.']
      ] } },
      'Three "yes" answers mean **consider depression**, then go on to step 2.',
      { tip: 'Delusions or hallucinations can occur in depression. When they are present the treatment has to be adapted, so **consult a specialist**.' }
    ], check: [
      { q: 'What are the two core symptoms?', a: 'Persistent depressed mood, and markedly diminished interest in or pleasure from activities.' },
      { q: 'How many additional symptoms does the guide ask for?', a: '"Several" of its list of ten, for at least 2 weeks. It does not set a number.' },
      { q: 'A person has core and additional symptoms but functions normally. What next?', a: 'Depression is unlikely by this module. Go to OTH.' }
    ] },

    { id: 'explain', title: 'Assessment step 2: other explanations', body: [
      '**A. A physical condition that resembles or worsens depression.** Look for signs of:',
      { ul: [
        '**Anaemia**',
        '**Malnutrition**',
        '**Hypothyroidism**',
        'Mood change from **substance use**',
        'Mood change from **medication**, for example **steroids**'
      ] },
      'If one is found, manage it and **reassess**. If the depressive symptoms are gone, no treatment for depression is needed. If they remain, continue the assessment.',
      '**B. A history of mania.** Ask whether several of these occurred **at the same time, for at least 1 week**, and were severe enough to disrupt work and social life or to need hospitalization or confinement.',
      { ul: [
        'Elevated or irritable mood',
        'Decreased need for sleep',
        'More activity or energy, more talkative, rapid speech',
        'Impulsive or reckless behaviour: overspending, big decisions without planning, sexual indiscretion',
        'Loss of normal social inhibitions',
        'Easily distracted',
        'Unrealistically inflated self-esteem'
      ] },
      'If yes, a **depressive episode in bipolar disorder** is likely, and **Protocol 2** applies. The person is at risk of mania and the treatment is different.',
      '**C. A major loss in the last 6 months**, such as bereavement.',
      { ol: [
        'No major loss: **depression is likely**.',
        'Major loss **with** any of these four: suicidal ideation, beliefs of worthlessness, psychotic symptoms, or talking or moving more slowly than normal. **Depression is likely**.',
        'Major loss, none of the four, but a **previous history of depression**: **depression is likely**.',
        'Major loss, none of the four and no previous depression: **do not manage as depression**. Go to OTH.'
      ] }
    ], check: [
      { q: 'Name five physical or medication-related causes to look for.', a: 'Anaemia, malnutrition, hypothyroidism, mood change from substance use, and medication side-effects such as steroids.' },
      { q: 'How long must manic symptoms have lasted to count?', a: 'At least 1 week, several symptoms at the same time, severe enough to interfere significantly with work and social activities or to need hospitalization or confinement.' },
      { q: 'Which four symptoms make depression likely even after a recent major loss?', a: 'Suicidal ideation, beliefs of worthlessness, psychotic symptoms, and psychomotor slowing (talking or moving more slowly than normal).' }
    ] },

    { id: 'concurrent', title: 'Assessment step 3: suicide risk and other conditions', body: [
      { title: 'Safety first', tip: 'If there is an **imminent risk of suicide**, assess and manage it before anything else (Self-harm and suicide module, SUI).' },
      'People with depression are at higher risk of most other priority MNS conditions. Use the Master Chart to check for them, and **assess for disorders due to substance use** in particular.',
      'Then go to **Protocol 1** for depression, or **Protocol 2** if there was a history of mania.'
    ], check: [
      { q: 'What takes priority over the rest of step 3?', a: 'Imminent risk of suicide. Assess and manage it before continuing.' },
      { q: 'Which concurrent condition does the guide single out?', a: 'Disorders due to substance use.' }
    ] },

    { id: 'protocols', title: 'Management protocols', body: [
      { table: { head: ['Protocol 1: Depression', 'Protocol 2: Depressive episode in bipolar disorder'], rows: [
        ['Psychoeducation for the person and carers', '**Consult a specialist**'],
        ['Reduce stress and strengthen social supports', 'If no specialist is immediately available, follow Protocol 1, **but never give an antidepressant alone**. It needs a **mood stabilizer** with it (lithium, carbamazepine or valproate)'],
        ['Promote functioning in daily activities and community life', 'If manic symptoms develop, the person and carers should **stop the antidepressant immediately** and return for help'],
        ['Brief psychological treatment; consider antidepressants', 'See the Psychoses and bipolar disorder module (PSY)'],
        ['Regular follow-up', '']
      ] } },
      { dodont: { 'do': ['Offer regular follow-up to everyone.', 'Decide on treatment together with the person.'], dont: ['Do not use ineffective treatments such as **vitamin injections**.', 'Do not prescribe an antidepressant alone in bipolar disorder.'] } },
      { note: '**Psychological treatment moves to the front.** In 2016 it was a referral to consider if available. In 2023, structured psychological interventions **should be offered** (DEP3, strong), and psychological or combined treatment should be considered ahead of medicine alone. **An antidepressant alone is for when psychological interventions are not available** (DEP4, conditional).' },
      { title: 'Updated 2023: bipolar depression', note: 'PSY9 names fluoxetine, olanzapine, quetiapine, valproic acid or venlafaxine for adults with bipolar depression. Fluoxetine or venlafaxine must be given with a mood stabilizer (quetiapine, olanzapine, carbamazepine, valproic acid or lithium). **Valproic acid should not be used in women and girls of childbearing potential.**' }
    ], check: [
      { q: 'Why is an antidepressant never given alone in bipolar disorder?', a: 'It can lead to mania.' },
      { q: 'When does the 2023 guideline accept an antidepressant alone?', a: 'Only when psychological interventions are not available (DEP4).' }
    ] },

    { id: 'psychosocial', title: 'Psychosocial interventions', body: [
      '**Psychoeducation: key messages**',
      { ul: [
        'Depression is **very common** and can happen to anybody. It does not mean the person is weak or lazy.',
        'Other people may say "be stronger" because depression **cannot be seen**, unlike a wound or fracture, and because they wrongly think willpower controls it.',
        'Depression makes people see themselves, their life and their future more negatively than is justified. These views are **likely to improve** as the depression improves.',
        'Thoughts of self-harm or suicide are common. The person should **not act on them**, should **tell someone they trust**, and should **come back for help immediately**.'
      ] },
      '**Reduce stress and strengthen social support**',
      { ul: [
        'Identify stressors and try to reduce them (see Essential Care and Practice).',
        '**Reactivate the previous social network**: find earlier social activities that could start again, such as family gatherings, visiting neighbours or community events.'
      ] },
      '**Promote functioning.** Even when it is hard, encourage the person to:',
      { ul: [
        'Restart or keep up activities that used to be **pleasurable**',
        'Keep **regular sleep and waking times**',
        'Be as **physically active** as possible',
        '**Eat regularly** despite changes in appetite',
        'Spend time with trusted friends and family',
        'Take part in community and social activities'
      ] },
      'Explain to the person and carers that all of these help to improve mood.'
    ], check: [
      { q: 'What do you advise about suicidal thoughts during psychoeducation?', a: 'They are common; do not act on them; tell a trusted person; come back for help immediately.' },
      { q: 'What does "reactivate the social network" mean in practice?', a: 'Identify social activities the person did before that could provide direct or indirect support, and help them start again.' }
    ] },

    { id: 'psychological', title: 'Brief psychological treatments', body: [
      { table: { head: ['Named in 2016', 'Named in 2023 (DEP3)'], rows: [
        ['Interpersonal therapy (**IPT**)', 'Interpersonal therapy (IPT)'],
        ['Cognitive behavioural therapy (**CBT**)', 'Cognitive behavioural therapy (CBT)'],
        ['**Behavioural activation**', 'Behavioural activation therapy (BAT)'],
        ['**Problem-solving counselling**', 'Problem-solving therapy (PST)'],
        ['', '**Brief psychodynamic therapy (DYN)**'],
        ['', '**Third wave therapies (3WV)**: mindfulness-based, acceptance and commitment, metacognitive and dialectical behavioural therapy']
      ] } },
      'The Intervention Guide does not give therapy protocols. It points to WHO manuals instead.',
      { ul: [
        '**Problem Management Plus**: behavioural activation, relaxation training, problem solving, strengthening social support',
        '**Group Interpersonal Therapy (IPT) for Depression**',
        '**Thinking Healthy**: cognitive behavioural therapy for **perinatal depression**'
      ] },
      { title: '2023 evidence notes', note: 'The interventions reviewed averaged **8 to 10 sessions** (range 1 to 20). They work in individual, group and internet formats and through task sharing. Guided internet CBT was more effective than unguided for moderate-to-severe depression. **Life review therapy and non-directive supportive counselling were left out** of the recommendation, and brief psychodynamic therapy had a higher dropout rate than usual care.' },
      { title: '2023: medicine, therapy or both?', note: 'In the short term, antidepressants and psychological interventions work **equally well**. Psychological interventions hold their effect better at **6 to 12 months**, and antidepressants have more adverse effects. **Combined treatment** gave the best results in most analyses. Stepped care is an option: start with psychological treatment, then consider adding medicine if the person does not improve.' }
    ], check: [
      { q: 'Which two approaches were added to the named list in 2023?', a: 'Brief psychodynamic therapy and third wave therapies.' },
      { q: 'Which WHO manual covers perinatal depression?', a: 'Thinking Healthy.' },
      { q: 'How do medicine and psychological treatment compare over time?', a: 'Equal in the short term. Psychological treatment has better sustained response at 6 to 12 months.' }
    ] },

    { id: 'starting', title: 'Starting an antidepressant', body: [
      'Decide **together** with the person. Consider age, other medical conditions and side-effect profile. Start **one** medicine at the **lowest starting dose**.',
      '**What to explain**',
      { ul: [
        'Antidepressants are **not addictive**.',
        'They must be taken **every day** as prescribed.',
        'Side-effects may appear in the **first few days** and usually settle.',
        'Improvement in mood, interest or energy usually takes **several weeks**.',
        'Do not stop just because of feeling better.'
      ] },
      { note: '**Which medicines (DEP1):** citalopram, escitalopram, fluoxetine, fluvoxamine, paroxetine or sertraline (SSRIs), or amitriptyline (TCA). SSRIs are generally better tolerated and safer than TCAs.' },
      { note: '**How long (DEP2):** at least **6 months after remission**, with regular review of adherence, symptoms and adverse effects. These medicines work best in the **first 6 to 12 months**. Go on longer only with a **clear need and clinical oversight**: long use can add adverse effects such as **weight gain**. The 2016 guide said at least 9 to 12 months after symptoms resolve. Remission here means relief from depressive symptoms.' },
      { title: 'Caution', tip: '**Mania** develops: stop the antidepressant immediately. **Two antidepressants together** can cause serotonin syndrome, so do not combine them. **Suicidal ideation** may increase, especially in adolescents and young adults.' }
    ], check: [
      { q: 'Name four things to tell a person before starting an antidepressant.', a: 'It is not addictive; take it every day as prescribed; early side-effects usually resolve; benefit usually takes several weeks.' },
      { q: 'What are the 2016 and 2023 durations of treatment?', a: '2016: at least 9 to 12 months after resolution of symptoms. 2023: at least 6 months after remission.' }
    ] },

    { id: 'medicines', title: 'Amitriptyline and fluoxetine', body: [
      { table: { head: ['', 'Amitriptyline (TCA)', 'Fluoxetine (SSRI)'], rows: [
        ['**Adult dose**', 'Start **25 mg at bedtime**. Increase by 25 to 50 mg a week to **100 to 150 mg daily** (maximum 300 mg). Minimum effective dose **75 mg**; sedation can appear below that.', 'Start **10 mg daily for 1 week, then 20 mg daily**. No response in **6 weeks**: increase to 40 mg (maximum 80 mg).'],
        ['**Older or medically ill**', 'Start 25 mg at bedtime, to **50 to 75 mg daily** (maximum 100 mg). Avoid in older adults if possible.', '**Preferred choice.** Start 10 mg daily, then 20 mg (maximum 40 mg).'],
        ['**Children and adolescents**', '**Do not use.**', 'Adolescents: start 10 mg daily; 20 mg if no response in 6 weeks (maximum 40 mg). See the 2023 note below.'],
        ['**Common side-effects**', 'Sedation, **orthostatic hypotension (falls)**, blurred vision, difficulty urinating, nausea, weight gain, sexual dysfunction', 'Sedation, insomnia, headache, dizziness, gastrointestinal disturbance, appetite change, sexual dysfunction'],
        ['**Serious side-effects**', 'ECG changes such as **QTc prolongation**, arrhythmia, higher risk of seizure', '**Bleeding** in people using aspirin or other NSAIDs; **low sodium**'],
        ['**Avoid or use with caution**', 'Avoid in **cardiac disease**, history of seizure, hyperthyroidism, urinary retention, narrow angle-closure glaucoma, bipolar disorder', 'Caution with a history of **seizure**'],
        ['**Interactions**', 'Antimalarials, including **quinine**, can raise its level', 'Avoid with **warfarin** (bleeding). Can raise levels of TCAs, antipsychotics and beta-blockers. Reduces the effect of **tamoxifen, codeine and tramadol**']
      ] } },
      { title: 'Overdose', tip: 'Amitriptyline overdose can cause **seizures, cardiac arrhythmias, hypotension, coma or death**.' },
      { note: 'The 2023 guideline also says to avoid TCAs in people with glaucoma, heart conditions, or **prostatism and other prostate conditions**, or at risk of these. The WHO Essential Medicines List carries amitriptyline and fluoxetine, with the other five SSRIs as alternatives to fluoxetine.' }
    ], check: [
      { q: 'What is the minimum effective adult dose of amitriptyline?', a: '75 mg.' },
      { q: 'When do you increase fluoxetine above 20 mg in an adult?', a: 'If there is no response in 6 weeks: to 40 mg, maximum 80 mg.' },
      { q: 'Which three medicines lose effect when taken with fluoxetine?', a: 'Tamoxifen, codeine and tramadol.' }
    ] },

    { id: 'special', title: 'Special populations', body: [
      { table: { head: ['Group', 'What changes'], rows: [
        ['**Pregnant or breastfeeding**', 'Protocol 1, but **avoid antidepressants if possible, especially in the first trimester**. If there is no response to psychological treatment, consider the **lowest effective dose** with caution. When breastfeeding, avoid long-acting medicines such as **fluoxetine**. Consult a specialist if available.'],
        ['**Adolescents**', 'Managed in the Child and adolescent module (CMH). 2016: fluoxetine only, and no other SSRI or TCA, if symptoms persist or worsen despite psychosocial interventions. Return **weekly for the first 4 weeks** to monitor suicidal thoughts or plans.'],
        ['**Older adults**', '**Avoid amitriptyline** if possible. SSRIs: higher risk of **bleeding**, more so with NSAIDs (2023).'],
        ['**Cardiovascular disease**', '**Do not prescribe amitriptyline.**'],
        ['**Thoughts or plans of suicide (adults)**', '**SSRIs are first choice**; avoid TCAs because overdose may be fatal. If risk is imminent, give a **limited supply (for example 1 week)**. Ask carers to keep and monitor the medicine, and follow up often.']
      ] } },
      { title: 'Updated 2023: age limits', note: 'Antidepressants are **not recommended at 12 years of age and below** (CAMH4.2). At **13 to 17 years**, if psychosocial interventions alone fail in moderate-to-severe depression, offer **referral or specialist consultation** to assess and explore fluoxetine **combined with psychological treatment** (CAMH4.3). The 2016 guide allowed fluoxetine from age 12.' }
    ], check: [
      { q: 'Why avoid fluoxetine when breastfeeding?', a: 'It is long acting.' },
      { q: 'How should medicine be supplied when suicide risk is imminent?', a: 'In limited amounts, for example one week at a time, with carers keeping and monitoring it, and frequent follow-up.' },
      { q: 'A 12-year-old has depression. Can you start fluoxetine under the 2023 guideline?', a: 'No. Antidepressants are not recommended at 12 years and below.' }
    ] },

    { id: 'followup', title: 'Follow-up', body: [
      '**How often:** second appointment **within 1 week**. Then regular contact by phone, home visit, letter or contact card, for example **monthly for the first 3 months**.',
      '**1. Is the person improving?**',
      { table: { head: ['Not improving', 'Improving'], rows: [
        ['Not in psychological treatment: **consider it**. Already in it: review engagement and experience.', 'Continue the plan until **symptom free** for long enough (see step 3).'],
        ['Not on an antidepressant: **consider one**. On one: check **adherence**, then **side-effects**.', 'Next appointment in **1 to 2 weeks**.'],
        ['Side-effects present: weigh the benefits. No side-effects: **increase the dose** and see again in **1 to 2 weeks**, with close follow-up.', 'Reduce contact as symptoms improve, for example every **3 months** after the first 3 months.'],
        ['**Check for mania.** If present: stop the antidepressant, treat mania and consult a specialist.', 'Keep following up until no symptoms remain.']
      ] } },
      '**2. Monitor at every contact**',
      { ul: [
        'Repeat psychoeducation, stress reduction, social support and functioning; review medicine and psychological treatment.',
        'Look for **new symptoms**, MNS or physical.',
        'Woman of childbearing age considering pregnancy: **consult a specialist**.',
        'Assess for **imminent risk of suicide**.'
      ] },
      '**3. Revise treatment.** Once the person has been symptom free for long enough, discuss the risks and benefits of stopping. **Taper over at least 4 weeks** and watch for recurrence. If not yet, continue.',
      { note: 'The 2016 guide waits for 9 to 12 symptom-free months. The 2023 recommendation is continuation for **at least 6 months after remission** (DEP2). It also says to review effect and side-effects through the first 3 months and every 3 months after that, avoid abrupt stopping, taper slowly and monitor for withdrawal symptoms.' }
    ], check: [
      { q: 'When is the second appointment?', a: 'Within 1 week.' },
      { q: 'The person is not improving, takes the medicine as prescribed and has no side-effects. What do you do?', a: 'Increase the dose with caution, and follow up in 1 to 2 weeks.' },
      { q: 'What is the minimum taper?', a: '4 weeks.' }
    ] },

    { id: 'updates', title: 'What changed in 2023', body: [
      { table: { head: ['Topic', '2016 guide', '2023 guideline'], rows: [
        ['Psychological treatment', 'Consider referral if available', '**Should be offered** (DEP3: strong, moderate certainty)'],
        ['Medicine alone', 'Antidepressants considered as part of Protocol 1', '**Only when psychological interventions are not available** (DEP4: conditional, low)'],
        ['Named medicines', 'Amitriptyline, fluoxetine', 'Six SSRIs and amitriptyline (DEP1: conditional, very low)'],
        ['Duration', 'At least 9 to 12 months after symptoms resolve', '**At least 6 months after remission** (DEP2: conditional, very low)'],
        ['Young people', 'Fluoxetine may be considered from age 12', 'No antidepressants at 12 and below; specialist input at 13 to 17 (CAMH4.2, CAMH4.3)']
      ] } },
      { tip: 'For adults with depression **and a physical health condition**, ANX7 adds that collaborative care should be considered. See chapter 10.' }
    ], check: [
      { q: 'Which depression recommendation is strong?', a: 'DEP3, structured psychological interventions. The other three are conditional.' }
    ] },
    { id: 'beyond', title: 'Beyond mhGAP', body: [
      'These panels add detail from other books for comparison. They are **not part of the WHO guidance**. Where they differ from mhGAP, know which source you are quoting.',
      { beyond: { src: 'DSM-5-TR', title: 'Major depressive episode: the count', from: 'From the DSM-5-TR Study Companion, chapter 4', items: [
        '**Five or more of nine** symptoms in the same **2-week** period, at least one being depressed mood or loss of interest or pleasure. mhGAP asks for "several" and gives no number.',
        'There must **never have been a manic or hypomanic episode** (unless substance- or medically induced).',
        '**Persistent depressive disorder**: depressed mood more days than not for at least **2 years** (1 year in children and adolescents).',
        '**Peripartum onset**: during pregnancy or in the **4 weeks** after delivery.'
      ] } },
      { beyond: { src: 'DSM-5-TR', title: 'Grief or a major depressive episode?', from: 'From the DSM-5-TR Study Companion, chapter 4 (book page 214)', items: [
        '**Grief**: emptiness and loss, in **waves** tied to reminders, with self-esteem usually **preserved**.',
        '**Major depressive episode**: persistent low mood not tied to specific thoughts, with **worthlessness** and self-loathing.',
        'DSM-5-TR sets **no 6-month cut-off** in this note: an episode on top of a normal response to loss should still be carefully considered.'
      ] } },
      { beyond: { src: 'Kaplan', title: 'Phases of treatment', from: 'From Kaplan Study, chapter 7', items: [
        'Acute and continuation phase **8 to 12 weeks**; maintenance **6 to 24 months or longer**.',
        'Continue for at least **6 months or the length of a previous episode**, whichever is longer.',
        'Kaplan tapers over **1 to 2 weeks**, depending on half-life. mhGAP asks for **at least 4 weeks**.',
        'Consider prophylaxis when episodes are less than **2½ years** apart, or when past episodes had significant suicidal ideation or impairment.'
      ] } },
      { beyond: { src: 'Stahl', title: 'Why benefit is delayed but side-effects are not', from: 'From the Stahl Study Companion, chapter 7', items: [
        'SSRIs block the serotonin transporter (**SERT**) at once. That can explain early side-effects, not the late benefit.',
        'Benefit follows the slow desensitization of **5HT1A autoreceptors**. Tolerance to side-effects follows desensitization of **postsynaptic** receptors.',
        '**Fluoxetine** also blocks **5HT2C** and tends to be activating.'
      ] } },
      { beyond: { src: 'Stahl', title: 'Receptors behind the amitriptyline cautions', from: 'From the Stahl Study Companion, chapter 7', items: [
        '**H1** block: sedation and weight gain. **Muscarinic** block: blurred vision, urinary retention. **Alpha-1** block: orthostatic hypotension.',
        '**Sodium channel** block in heart and brain explains arrhythmias, seizures and coma in overdose. The lethal dose is only about a **30-day supply**.',
        'In **bipolar depression**, reuptake inhibitors often fail and can cause activation, manic episodes and suicidality.'
      ] } }
    ], check: [
      { q: 'How does DSM-5-TR differ from mhGAP on the number of symptoms?', a: 'DSM-5-TR requires five or more of nine. mhGAP asks for one core symptom plus several additional symptoms.' }
    ] }
  ]
});

MG.add('dep', 'highyield', [
  { h: 'Recognizing depression', items: [
    'Core symptoms: **depressed mood** or **loss of interest or pleasure**, for at least **2 weeks**.',
    'Also needed: **several** additional symptoms and **considerable difficulty with daily functioning**.',
    'If any of these is missing, depression is unlikely: go to **OTH**.',
    'Psychotic symptoms in depression: **consult a specialist**.'
  ] },
  { h: 'Rule out before you treat', items: [
    'Physical causes: **anaemia, malnutrition, hypothyroidism, substance use, medicines such as steroids**.',
    'History of mania: several symptoms together for at least **1 week**. If yes, use **Protocol 2**.',
    'Major loss within **6 months**: depression is still likely with **suicidal ideation, worthlessness, psychotic symptoms, slowing** or **previous depression**.',
    'Imminent suicide risk is managed **before anything else**.'
  ] },
  { h: 'Management', items: [
    'Protocol 1: **psychoeducation**, stress and social support, functioning, **psychological treatment**, consider antidepressants, follow-up.',
    'Protocol 2: **consult a specialist**; never an antidepressant without a **mood stabilizer**.',
    'Never use **vitamin injections** for depression.',
    '2023: psychological treatment **should be offered** (strong). Antidepressant alone only if it is **not available**.'
  ] },
  { h: 'Doses', items: [
    'Amitriptyline: start **25 mg at bedtime**, usual **100 to 150 mg**, maximum **300 mg**, minimum effective **75 mg**.',
    'Amitriptyline, older or medically ill: **50 to 75 mg**, maximum **100 mg**.',
    'Fluoxetine: **10 mg** for 1 week, then **20 mg**; at 6 weeks **40 mg**; maximum **80 mg**.',
    'Fluoxetine, older or medically ill, and adolescents: maximum **40 mg**.'
  ] },
  { h: 'Cautions', items: [
    'Amitriptyline: avoid in **cardiac disease**, seizures, hyperthyroidism, **urinary retention**, **narrow angle-closure glaucoma**, bipolar disorder.',
    'Fluoxetine: avoid with **warfarin**; bleeding with **NSAIDs**; **low sodium**; weakens **tamoxifen, codeine, tramadol**.',
    'Suicidal adult: **SSRI** first, **1 week** supply at a time if risk is imminent.',
    'Breastfeeding: avoid **fluoxetine** because it is long acting.',
    'Two antidepressants together: risk of **serotonin syndrome**.'
  ] },
  { h: 'Follow-up and stopping', items: [
    'Second appointment within **1 week**; about **monthly** for the first 3 months.',
    'Continue for at least **6 months after remission** (2023; the 2016 guide said **9 to 12 months**).',
    'Taper over at least **4 weeks**.',
    'Mania on treatment: **stop the antidepressant immediately**.'
  ] }
]);

MG.add('dep', 'helper', {
  source: 'mhGAP Intervention Guide 2.0, Depression (pages 21 to 31), in the app\'s own words, with 2023 guideline notes',
  stages: [['assess', 'Assess', 'a1'], ['manage', 'Manage', 'm1'], ['follow', 'Follow-up', 'f1']],
  nodes: {
    a1: { short: 'Core symptom for 2 weeks', q: 'Has at least one core symptom been present for at least 2 weeks?', list: ['Persistent depressed mood', 'Markedly reduced interest in or pleasure from activities'], opts: [['Yes', 'a2'], ['No', 'rOth']] },
    a2: { short: 'Several additional symptoms', q: 'Have several additional symptoms been present for at least 2 weeks?', list: ['Disturbed sleep, or sleeping too much', 'Marked change in appetite or weight', 'Beliefs of worthlessness or excessive guilt', 'Fatigue or loss of energy', 'Reduced concentration, or indecisiveness', 'Agitation or restlessness, or talking and moving slowly', 'Hopelessness', 'Suicidal thoughts or acts'], opts: [['Yes', 'a3'], ['No', 'rOth']] },
    a3: { short: 'Difficulty functioning', q: 'Is there considerable difficulty with daily functioning?', list: ['Personal, family, social, educational, occupational or other areas'], hint: 'If there are delusions or hallucinations, consult a specialist: treatment has to be adapted.', opts: [['Yes', 'a4'], ['No', 'rOth']] },
    a4: { short: 'Physical cause', q: 'Are there signs of a physical condition that resembles or worsens depression?', list: ['Anaemia', 'Malnutrition', 'Hypothyroidism', 'Mood change from substance use', 'Medication side-effects, such as steroids'], opts: [['Yes', 'a4b'], ['No', 'a5']] },
    a4b: { short: 'Symptoms remain after treatment', q: 'Manage the physical condition first. Do depressive symptoms remain after treatment?', opts: [['Yes, they remain', 'a5'], ['No', 'rNone']] },
    a5: { short: 'History of mania', q: 'Is there a history of mania?', list: ['Several of these together, for at least 1 week', 'Elevated or irritable mood; less need for sleep; more energy, activity or talking; reckless behaviour; loss of inhibitions; easily distracted; inflated self-esteem', 'Severe enough to disrupt work and social life, or to need hospitalization or confinement'], opts: [['Yes', 'rBip'], ['No', 'a6']] },
    a6: { short: 'Major loss in 6 months', q: 'Has there been a major loss, such as bereavement, in the last 6 months?', opts: [['Yes', 'a7'], ['No', 'rDep']] },
    a7: { short: 'Any of the four symptoms', q: 'Is any of these present?', list: ['Suicidal ideation', 'Beliefs of worthlessness', 'Psychotic symptoms', 'Talking or moving more slowly than normal'], opts: [['Yes', 'rDep'], ['No', 'a8']] },
    a8: { short: 'Previous depression', q: 'Is there a previous history of depression?', opts: [['Yes', 'rDep'], ['No', 'rLoss']] },
    rOth: { title: 'Depression is unlikely', tone: 'stop', items: ['Go to **Other Significant Mental Health Complaints (OTH)**.'], links: [['Open OTH helper', '#/m/oth/helper']] },
    rNone: { title: 'No treatment for depression needed', tone: 'stop', items: ['The symptoms cleared once the physical condition was treated.'] },
    rLoss: { title: 'Do not manage as depression', tone: 'stop', items: ['This may be a normal reaction to a recent major loss.', 'Go to **OTH** for support after a loss.'], links: [['Open OTH helper', '#/m/oth/helper']] },
    rDep: { title: 'Depression is likely', items: ['Continue to step 3: suicide risk and other conditions.', 'Then use **Protocol 1**.'], next: [['Go to step 3', 'a9']] },
    rBip: { title: 'Depressive episode in bipolar disorder is likely', items: ['The person is at risk of mania and treatment is different.', 'Continue to step 3, then use **Protocol 2**.'], next: [['Go to step 3', 'a9b']] },
    a9: { short: 'Imminent suicide risk', q: 'Is there an imminent risk of suicide?', opts: [['Yes', 'rSui'], ['No', 'a10']] },
    a9b: { short: 'Imminent suicide risk', q: 'Is there an imminent risk of suicide?', opts: [['Yes', 'rSuiB'], ['No', 'a10b']] },
    rSui: { title: 'Manage the suicide risk first', tone: 'warn', items: ['Assess and manage imminent risk before continuing. Use the **Self-harm and suicide module (SUI)**.', 'Come back to this step once the immediate risk is managed.'], links: [['Self-harm and suicide', '#/m/sui/helper']], next: [['Continue: other conditions', 'a10']] },
    rSuiB: { title: 'Manage the suicide risk first', tone: 'warn', items: ['Assess and manage imminent risk before continuing. Use the **Self-harm and suicide module (SUI)**.', 'Come back to this step once the immediate risk is managed.'], links: [['Self-harm and suicide', '#/m/sui/helper']], next: [['Continue: other conditions', 'a10b']] },
    a10: { title: 'Check for other priority MNS conditions', items: ['Go through the Master Chart.', 'Assess for **disorders due to substance use**.'], links: [['Master Chart lookup', '#/chart']], next: [['Go to Protocol 1', 'mP1']] },
    a10b: { title: 'Check for other priority MNS conditions', items: ['Go through the Master Chart.', 'Assess for **disorders due to substance use**.'], links: [['Master Chart lookup', '#/chart']], next: [['Go to Protocol 2', 'mP2']] },

    m1: { short: 'Situation', q: 'Which situation applies?', opts: [['Adult with depression', 'mP1'], ['Depressive episode in bipolar disorder', 'mP2'], ['Pregnant or breastfeeding', 'mPreg'], ['Child or adolescent', 'mChild']] },
    mP1: { title: 'Protocol 1: Depression', items: ['**Psychoeducation** for the person and carers', '**Reduce stress** and strengthen social supports', '**Promote functioning** in daily activities and community life', '**Brief psychological treatment**', '**Consider antidepressants**', 'No ineffective treatments such as vitamin injections', 'Regular **follow-up**'], note: 'Structured psychological interventions should be offered (DEP3). Use an antidepressant alone only when they are not available (DEP4).', next: [['Considering an antidepressant', 'm2'], ['Go to follow-up', 'f1']] },
    mP2: { title: 'Protocol 2: Depressive episode in bipolar disorder', tone: 'warn', items: ['**Consult a specialist.**', 'If none is immediately available, follow Protocol 1, but **never give an antidepressant without a mood stabilizer**.', 'If manic symptoms develop: stop the antidepressant immediately and return for help.'], note: 'PSY9 names fluoxetine, olanzapine, quetiapine, valproic acid or venlafaxine; fluoxetine and venlafaxine only with a mood stabilizer. Valproic acid should not be used in women and girls of childbearing potential.', links: [['PSY recommendations', '#/recs/PSY9']], next: [['Go to follow-up', 'f1']] },
    mPreg: { title: 'Pregnant or breastfeeding', items: ['Follow Protocol 1, but **avoid antidepressants if possible**, especially in the first trimester.', 'No response to psychological treatment: consider the **lowest effective dose** with caution.', 'Breastfeeding: avoid long-acting medicines such as **fluoxetine**.', 'Consult a specialist if available.'], next: [['Go to follow-up', 'f1']] },
    mChild: { title: 'Child or adolescent', tone: 'stop', items: ['Use the **Child and adolescent module (CMH)**.', 'Start with psychosocial interventions.', 'Amitriptyline is never used.'], note: 'No antidepressants at 12 years and below (CAMH4.2). At 13 to 17, offer specialist referral or consultation if psychosocial interventions alone fail, to explore fluoxetine with psychological treatment (CAMH4.3).', links: [['CMH recommendations', '#/recs/CAMH4.2']] },
    m2: { short: 'Prescribing', q: 'Does any of these apply?', hint: 'If more than one applies, go back and read each. Choose one medicine at the lowest starting dose, and decide together with the person.', opts: [['Thoughts or plans of suicide', 'xSui'], ['Cardiovascular disease', 'xCv'], ['Older adult', 'xOld'], ['Takes warfarin or an NSAID', 'xBleed'], ['None of these', 'xNone']] },
    xSui: { title: 'Thoughts or plans of suicide', tone: 'warn', items: ['An **SSRI** is first choice. Avoid TCAs: overdose may be fatal.', 'Imminent risk: give a **limited supply**, for example 1 week.', 'Ask carers to keep and monitor the medicine, and follow up often.'], links: [['Self-harm and suicide', '#/m/sui/helper']], next: [['Go to follow-up', 'f1']] },
    xCv: { title: 'Cardiovascular disease', tone: 'warn', items: ['**Do not prescribe amitriptyline.**'], next: [['Go to follow-up', 'f1']] },
    xOld: { title: 'Older adult', items: ['Avoid **amitriptyline** if possible.', '**Fluoxetine** is preferred: 10 mg daily, then 20 mg, maximum 40 mg.', 'Watch for bleeding, more so with NSAIDs, and for low sodium.'], next: [['Go to follow-up', 'f1']] },
    xBleed: { title: 'Warfarin or an NSAID', tone: 'warn', items: ['**Avoid fluoxetine with warfarin**: bleeding risk may rise.', 'SSRIs with aspirin or other **NSAIDs** can cause bleeding abnormalities. Weigh the risk.'], next: [['Go to follow-up', 'f1']] },
    xNone: { title: 'Start one medicine at the lowest dose', items: ['**Fluoxetine**: 10 mg daily for 1 week, then 20 mg.', '**Amitriptyline**: 25 mg at bedtime, up by 25 to 50 mg a week to 100 to 150 mg. Check the avoid list first: seizures, hyperthyroidism, urinary retention, narrow angle-closure glaucoma, bipolar disorder.', 'Explain: not addictive, take daily, early side-effects usually settle, benefit takes several weeks.'], note: 'Citalopram, escitalopram, fluvoxamine, paroxetine and sertraline are also recommended (DEP1).', links: [['Medicines table', '#/m/dep/guide/medicines']], next: [['Go to follow-up', 'f1']] },

    f1: { short: 'Improving', q: 'Is the person improving?', hint: 'Second appointment within 1 week, then for example monthly for the first 3 months.', opts: [['Yes', 'fYes'], ['No', 'f2']] },
    fYes: { title: 'Continue the plan', items: ['Next appointment in **1 to 2 weeks**.', 'Reduce contact as symptoms improve, for example every 3 months after the first 3 months.', 'Keep following up until no symptoms of depression remain.'], next: [['Monitor treatment', 'fMon']] },
    f2: { short: 'On an antidepressant', q: 'Is the person taking an antidepressant?', hint: 'Also: if not in psychological treatment, consider it. If already in it, review engagement and experience.', opts: [['Yes', 'f3'], ['No', 'fNoAd']] },
    fNoAd: { title: 'Consider an antidepressant', items: ['Consider starting one, together with the person.', 'Consider psychological treatment if it has not started.'], next: [['Next: check for mania', 'f5']] },
    f3: { short: 'Takes it as prescribed', q: 'Does the person take the medicine as prescribed?', opts: [['Yes', 'f4'], ['No', 'fAdh']] },
    fAdh: { title: 'Work on adherence', items: ['Explore the reasons and encourage adherence.'], next: [['Next: side-effects', 'f4']] },
    f4: { short: 'Side-effects', q: 'Are there side-effects?', opts: [['Yes', 'fSe'], ['No', 'fUp']] },
    fSe: { title: 'Weigh the benefits of treatment', items: ['Evaluate the side-effects against the benefits.'], note: 'Consider closer monitoring, a lower dose, or stopping gradually and offering another intervention.', next: [['Next: check for mania', 'f5']] },
    fUp: { title: 'Increase the dose, with caution', items: ['If the medicine is taken as prescribed, increase the dose within the dose table.', 'See the person again in **1 to 2 weeks**: side-effects may increase.'], links: [['Medicines table', '#/m/dep/guide/medicines']], next: [['Next: check for mania', 'f5']] },
    f5: { short: 'Mania', q: 'Are there symptoms of mania?', opts: [['Yes', 'fMania'], ['No', 'fMon']] },
    fMania: { title: 'Stop the antidepressant', tone: 'warn', items: ['Discontinue the antidepressant.', 'Treat mania and **consult a specialist**. Go to PSY.'], links: [['Psychoses and bipolar disorder', '#/m/psy']] },
    fMon: { title: 'Monitor at every contact', items: ['Repeat psychoeducation, stress reduction, social support and functioning.', 'Review medicine and psychological treatment.', 'Look for new MNS or physical symptoms.', 'Considering pregnancy: **consult a specialist**.', 'Assess for **imminent risk of suicide**.'], next: [['Next: time to stop medicine?', 'f6']] },
    f6: { short: 'Symptom free long enough', q: 'Has the person been symptom free long enough to consider stopping medicine?', list: ['2023 guideline: at least **6 months after remission** (DEP2)', '2016 guide: 9 to 12 months'], opts: [['Yes', 'fStop'], ['Not yet', 'fCont']] },
    fStop: { title: 'Discuss stopping', items: ['Go over the risks and benefits of stopping.', 'Taper gradually over **at least 4 weeks**.', 'Monitor for recurrence and withdrawal symptoms.'] },
    fCont: { title: 'Continue the medicine', items: ['Feeling better is not a reason to stop early.', 'Keep reviewing adherence, symptoms and side-effects.'] }
  }
});

MG.add('dep', 'cards', {
  core: [
    { id: 'k01', tag: 'Definition', q: 'What defines depression in this module?', a: 'Two weeks or more of depressed mood that does not lift, or of lost interest and pleasure, with several additional symptoms and considerable difficulty in daily functioning.' },
    { id: 'k02', tag: 'Presentation', q: 'What are the four common presentations of depression?', a: 'Multiple persistent physical symptoms with no clear cause; low energy, fatigue or sleep problems; persistent sadness, depressed mood or anxiety; loss of interest or pleasure.' },
    { id: 'k03', tag: 'Protocol 1', q: 'List the parts of Protocol 1.', a: 'Psychoeducation; reduce stress and strengthen social supports; promote functioning; brief psychological treatment; consider antidepressants; no ineffective treatments; regular follow-up.' },
    { id: 'k04', tag: 'Protocol 2', q: 'What is the first step of Protocol 2?', a: 'Consult a specialist. If none is immediately available, follow Protocol 1, but never an antidepressant without a mood stabilizer.' },
    { id: 'k05', tag: 'Psychoeducation', q: 'What do you tell a person who has suicidal thoughts with depression?', a: 'Such thoughts are common. Do not act on them, tell someone you trust, and come back for help immediately.' },
    { id: 'k06', tag: 'Psychoeducation', q: 'Why do others say "pull yourself together"?', a: 'Depression is not visible like a fracture or wound, and people wrongly think it can be controlled by willpower.' },
    { id: 'k07', tag: 'Functioning', q: 'Name the six activities to encourage.', a: 'Previously pleasurable activities; regular sleep and waking times; physical activity; regular eating; time with trusted friends and family; community and social activities.' },
    { id: 'k08', tag: 'Psychological treatment', q: 'What does Problem Management Plus combine?', a: 'Behavioural activation, relaxation training, problem solving treatment and strengthening social supports.' },
    { id: 'k09', tag: 'Psychological treatment', q: 'Which WHO manual applies CBT to perinatal depression?', a: 'Thinking Healthy.' },
    { id: 'k10', tag: 'Follow-up', q: 'When is the second appointment, and how often is contact in the first 3 months?', a: 'Within 1 week, then regular contact, for example monthly for the first 3 months.' },
    { id: 'k11', tag: 'Follow-up', q: 'What do you check at every contact?', a: 'Psychosocial interventions, medicine and psychological treatment; new MNS or physical symptoms; plans for pregnancy; imminent risk of suicide.' },
    { id: 'k12', tag: 'Follow-up', q: 'How is an antidepressant stopped?', a: 'Discuss risks and benefits, taper over at least 4 weeks, and monitor for recurrence and withdrawal symptoms.' }
  ],
  recs: [
    { id: 'r01', tag: 'DEP1', q: 'Which antidepressants does DEP1 name for moderate-to-severe depression in adults?', a: 'SSRIs: citalopram, escitalopram, fluoxetine, fluvoxamine, paroxetine, sertraline. TCA: amitriptyline.', why: 'Conditional recommendation, very low certainty.' },
    { id: 'r02', tag: 'DEP2', q: 'How long should an effective antidepressant be continued under the 2023 guideline?', a: 'At least 6 months after remission, with regular monitoring of adherence, symptoms and adverse effects.', why: 'DEP2: conditional, very low certainty. The 2016 guide said at least 9 to 12 months after symptoms resolve.' },
    { id: 'r03', tag: 'DEP3', q: 'Which six psychological interventions does DEP3 name?', a: 'Behavioural activation, brief psychodynamic therapy, CBT, interpersonal therapy, problem-solving therapy and third wave therapies.', why: 'Strong recommendation, moderate certainty.' },
    { id: 'r04', tag: 'DEP4', q: 'When should an antidepressant alone be considered?', a: 'Only when psychological interventions are not available.', why: 'DEP4: conditional, low certainty. Psychological or combined treatment is considered first, according to preference and the balance of benefits and harms.' },
    { id: 'r05', tag: 'DEP3', q: 'Which two psychological approaches were reviewed but left out of DEP3?', a: 'Life review therapy and non-directive supportive counselling.' },
    { id: 'r06', tag: 'DEP4', q: 'How do antidepressants and psychological interventions compare?', a: 'Similar effect in the short term. Psychological interventions have better sustained response at 6 to 12 months, and antidepressants have more adverse effects. Combined treatment did best in most analyses.' },
    { id: 'r07', tag: 'CAMH4', q: 'What does the 2023 guideline say about antidepressants in young people with depression?', a: 'Not recommended at 12 years and below. At 13 to 17, if psychosocial interventions alone fail in moderate-to-severe depression, offer specialist referral or consultation to explore fluoxetine with psychological treatment.' },
    { id: 'r08', tag: 'DEP3', q: 'What are the third wave therapies in the 2023 review?', a: 'Mindfulness-based interventions, acceptance and commitment therapy, metacognitive therapy and dialectical behavioural therapy.' }
  ],
  dx: [
    { id: 'd01', tag: 'Core symptoms', q: 'What are the two core symptoms, and for how long?', a: 'Persistent depressed mood, or markedly diminished interest or pleasure, for at least 2 weeks.' },
    { id: 'd02', tag: 'Additional symptoms', q: 'List the ten additional symptoms.', a: 'Sleep disturbance; appetite or weight change; worthlessness or guilt; fatigue; reduced concentration; indecisiveness; agitation or restlessness; slowing; hopelessness; suicidal thoughts or acts.' },
    { id: 'd03', tag: 'Physical causes', q: 'Which physical and medication causes should be excluded?', a: 'Anaemia, malnutrition, hypothyroidism, mood change from substance use, and medication side-effects such as steroids.' },
    { id: 'd04', tag: 'Physical causes', q: 'What do you do after treating a physical cause?', a: 'Check whether depressive symptoms remain. If they do, continue the assessment. If not, no treatment for depression is needed.' },
    { id: 'd05', tag: 'Mania', q: 'What counts as a history of mania?', a: 'Several manic symptoms at the same time, for at least 1 week, severe enough to interfere significantly with work and social activities or to need hospitalization or confinement.' },
    { id: 'd06', tag: 'Loss', q: 'After a major loss within 6 months, which symptoms still make depression likely?', a: 'Suicidal ideation, beliefs of worthlessness, psychotic symptoms, or talking or moving more slowly than normal.' },
    { id: 'd07', tag: 'Loss', q: 'Recent loss, none of the four key symptoms. What is the next question?', a: 'Is there a previous history of depression? Yes: depression is likely. No: do not manage as depression, go to OTH.' },
    { id: 'd08', tag: 'Psychotic symptoms', q: 'Depression with delusions or hallucinations: what changes?', a: 'Treatment has to be adapted. Consult a specialist.' },
    { id: 'd09', tag: 'Concurrent conditions', q: 'Which concurrent conditions do you assess in step 3?', a: 'Imminent suicide risk first, then the other priority MNS conditions with the Master Chart, especially disorders due to substance use.' }
  ],
  pharm: [
    { id: 'p01', tag: 'Amitriptyline', q: 'Amitriptyline: adult dosing?', a: 'Start 25 mg at bedtime. Increase by 25 to 50 mg a week to 100 to 150 mg daily. Maximum 300 mg. Minimum effective dose 75 mg.' },
    { id: 'p02', tag: 'Amitriptyline', q: 'Amitriptyline: dose in older or medically ill people?', a: 'Start 25 mg at bedtime, to 50 to 75 mg daily. Maximum 100 mg. Avoid in older adults if possible.' },
    { id: 'p03', tag: 'Amitriptyline', q: 'Who should not take amitriptyline?', a: 'People with cardiac disease, seizures, hyperthyroidism, urinary retention, narrow angle-closure glaucoma or bipolar disorder, and children and adolescents.', why: 'The 2023 guideline adds prostatism and other prostate conditions.' },
    { id: 'p04', tag: 'Amitriptyline', q: 'What are the common and serious side-effects of amitriptyline?', a: 'Common: sedation, orthostatic hypotension, blurred vision, difficulty urinating, nausea, weight gain, sexual dysfunction. Serious: ECG changes such as QTc prolongation, arrhythmia, seizure.' },
    { id: 'p05', tag: 'Amitriptyline', q: 'What can an amitriptyline overdose cause?', a: 'Seizures, cardiac arrhythmias, hypotension, coma or death.' },
    { id: 'p06', tag: 'Fluoxetine', q: 'Fluoxetine: adult dosing?', a: 'Start 10 mg daily for 1 week, then 20 mg. If no response in 6 weeks, 40 mg. Maximum 80 mg.' },
    { id: 'p07', tag: 'Fluoxetine', q: 'Fluoxetine: dose in older or medically ill people?', a: 'Preferred choice. Start 10 mg daily, then 20 mg. Maximum 40 mg.' },
    { id: 'p08', tag: 'Fluoxetine', q: 'What are the serious side-effects of fluoxetine?', a: 'Bleeding abnormalities in people using aspirin or other NSAIDs, and low sodium.' },
    { id: 'p09', tag: 'Fluoxetine', q: 'Which interactions of fluoxetine does the guide list?', a: 'Avoid with warfarin. May raise TCAs, antipsychotics and beta-blockers. Reduces the effect of tamoxifen, codeine and tramadol.' },
    { id: 'p10', tag: 'Safety', q: 'Why are two antidepressants not combined?', a: 'The combination may cause serotonin syndrome.' },
    { id: 'p11', tag: 'Safety', q: 'Prescribing for an adult with suicidal thoughts: what are the rules?', a: 'SSRI first choice; avoid TCAs. If risk is imminent, limited supply such as 1 week. Carers keep and monitor the medicine. Frequent follow-up.' },
    { id: 'p12', tag: 'Special populations', q: 'Antidepressants in pregnancy and breastfeeding?', a: 'Avoid if possible, especially in the first trimester. If psychological treatment does not work, lowest effective dose with caution. Avoid fluoxetine when breastfeeding. Consult a specialist if available.' },
    { id: 'p13', tag: 'Counselling', q: 'What four things do you explain when starting an antidepressant?', a: 'Not addictive; take it every day; early side-effects usually resolve; improvement takes several weeks.' },
    { id: 'p14', tag: 'Safety', q: 'When does the guide expect weekly review of fluoxetine?', a: 'In adolescents, every week during the first 4 weeks, to ask about suicidal thoughts and plans.' }
  ],
  cases: [
    { id: 'c01', tag: 'Assessment', q: 'A 42-year-old teacher has had low mood, poor sleep, poor concentration and guilt for 3 weeks and can no longer manage her classes. She is pale and reports heavy menstrual bleeding. What comes next?', choices: ['Start fluoxetine 10 mg today and review her in 1 week', 'Assess for anaemia and treat it, then check whether depressive symptoms remain', 'Go to OTH, because any physical cause rules out depression in this module', 'Give a course of vitamin injections and review in a month'], answer: 1, why: 'Anaemia can resemble or worsen depression. Manage the physical condition first, then see whether the symptoms remain.' },
    { id: 'c02', tag: 'Bipolar depression', q: 'A 29-year-old man has been depressed for a month. Two years ago he spent 10 days hardly sleeping, talking fast and spending his savings, and was admitted. Which plan fits the guide?', choices: ['Protocol 1 with an SSRI alone, reviewed within 1 week and then monthly for 3 months', 'Amitriptyline at bedtime, because sleep loss triggers mania', 'Protocol 2: consult a specialist, and no antidepressant without a mood stabilizer', 'Psychoeducation only, because medicine is contraindicated in bipolar disorder'], answer: 2, why: 'He has a history of mania: several symptoms for at least 1 week, needing admission. An antidepressant alone can lead to mania.' },
    { id: 'c03', tag: 'Loss', q: 'A 60-year-old woman lost her husband 2 months ago. She is sad, sleeps badly and struggles with housework. She has no suicidal ideation, no beliefs of worthlessness, no psychotic symptoms and no slowing. She has never been depressed before. What do you do?', choices: ['Manage as depression with Protocol 1', 'Do not manage as depression; go to OTH and support her grief', 'Start a low dose of fluoxetine to prevent depression', 'Tell her to return only if her symptoms last for at least 6 months'], answer: 1, why: 'With a major loss in the last 6 months, none of the four key symptoms and no previous depression, the guide sends you to OTH.' },
    { id: 'c04', tag: 'Medicines', q: 'A 66-year-old man with ischaemic heart disease and moderate depression wants medicine as well as therapy. Which choice is right?', choices: ['Amitriptyline 25 mg at bedtime with a monthly ECG', 'Fluoxetine 10 mg daily, rising to 20 mg, maximum 40 mg', 'Fluoxetine together with amitriptyline 25 mg for sleep', 'No antidepressant, because all of them are contraindicated in heart disease'], answer: 1, why: 'Amitriptyline is not prescribed in cardiovascular disease. Fluoxetine is preferred in older or medically ill people. Check for warfarin and NSAIDs first.' },
    { id: 'c05', tag: 'Suicide risk', q: 'A 35-year-old woman with severe depression has a plan to overdose. Imminent risk has been assessed and is being managed, and an antidepressant is started. How is it supplied?', choices: ['A 1-month supply of amitriptyline, so she need not travel', 'A 1-week supply of an SSRI, kept and monitored by her carer', 'A 3-month supply of an SSRI, because it is safe in overdose', 'No medicine until she has been free of suicidal thoughts for at least 4 weeks'], answer: 1, why: 'SSRIs are first choice, TCA overdose may be fatal, and supply is limited when risk is imminent. Carers keep the medicine and follow-up is frequent.' },
    { id: 'c06', tag: 'Follow-up', q: 'After 6 weeks on fluoxetine 20 mg daily, a 38-year-old man is no better. He takes it every day and has no side-effects. He is attending CBT. There is no mania. What next?', choices: ['Add amitriptyline to the fluoxetine', 'Stop fluoxetine today and wait a further 6 weeks for CBT to work', 'Increase fluoxetine to 40 mg and see him in 1 to 2 weeks', 'Keep 20 mg and see him in 3 months'], answer: 2, why: 'Good adherence and no side-effects: increase the dose with close follow-up. Two antidepressants together may cause serotonin syndrome.' },
    { id: 'c07', tag: '2023 update', q: 'An adult has moderate depression. A trained nurse in your clinic can deliver problem-solving therapy. Which first offer matches the 2023 guideline?', choices: ['An SSRI alone, since medicine works faster than therapy', 'Psychological treatment, or combined treatment if she prefers', 'Supportive counselling, the best evidenced therapy', 'Watchful waiting for 3 months before any treatment'], answer: 1, why: 'DEP3 says structured psychological interventions should be offered. DEP4 keeps an antidepressant alone for when they are not available. Non-directive supportive counselling was left out of the recommendation.' },
    { id: 'c08', tag: 'Stopping', q: 'A woman has been in full remission for 2 months on fluoxetine and wants to stop because she feels well. What do you advise?', choices: ['Stop now, since remission has been reached', 'Continue to at least 6 months after remission, then taper over at least 4 weeks', 'Take it on bad days only until 6 months have passed', 'Continue for life, since depression always returns once an antidepressant is stopped'], answer: 1, why: 'DEP2 (2023) advises at least 6 months after remission; the 2016 guide said 9 to 12 months. Stopping is discussed, gradual (at least 4 weeks) and monitored.' },
    { id: 'c09', tag: 'Breastfeeding', q: 'A breastfeeding mother with depression has not responded to a full course of psychological treatment. Which statement matches the guide?', choices: ['Fluoxetine is preferred, because its long action protects against missed doses while she is caring for the baby', 'Antidepressants are never used while breastfeeding', 'Consider the lowest effective dose with caution, avoid fluoxetine, and consult a specialist if available', 'She must stop breastfeeding before any treatment'], answer: 2, why: 'Antidepressants are avoided if possible, but can be considered at the lowest effective dose when psychological treatment fails. Long-acting medicines such as fluoxetine are avoided.' },
    { id: 'c10', tag: 'Interactions', q: 'A woman on tamoxifen for breast cancer needs treatment for depression. Why is fluoxetine a problem?', choices: ['It reduces the effect of tamoxifen', 'It raises tamoxifen to toxic levels', 'It causes seizures when given with tamoxifen', 'It has no interaction with tamoxifen'], answer: 0, why: 'The guide advises caution with tamoxifen, codeine and tramadol, because fluoxetine reduces their effect.' },
    { id: 'c11', tag: 'Young people', q: 'A 12-year-old boy has moderate depression that has not improved with psychosocial support. What does the 2023 guideline say about an antidepressant?', choices: ['Fluoxetine 10 mg can be started, since he is 12', 'Amitriptyline is the first choice at this age', 'Any SSRI may be used with weekly review', 'Antidepressants are not recommended at 12 years and below'], answer: 3, why: 'CAMH4.2 (2023, strong). The 2016 guide allowed fluoxetine from age 12, so this is a change.' },
    { id: 'c12', tag: 'Loss', q: 'A 55-year-old man lost his wife 2 months ago. For 4 weeks he has had low mood, no interest in anything, poor sleep and little appetite, and he cannot work. He is convinced that he is a worthless person. He has no thoughts of suicide and was never depressed or manic before. He is physically well. What fits the guide?', choices: ['Treat this as grief, since the loss is less than 6 months old', 'Depression is likely: start Protocol 1', 'Wait until 6 months have passed, then assess again', 'Refer for prolonged grief disorder'], answer: 1, why: 'After a major loss in the last 6 months, any one of four features makes depression likely: suicidal ideation, beliefs of worthlessness, psychotic symptoms, or slowed talking and moving. Without them, and with no past depression, it would be managed in OTH.' },
    { id: 'c13', tag: 'Follow-up', q: 'Six weeks after starting fluoxetine 20 mg, a 44-year-old woman is no better. She has no side-effects, but takes a capsule only on her bad days. She has no manic symptoms. What do you do first?', choices: ['Raise the dose to 40 mg', 'Add amitriptyline at bedtime', 'Change to another SSRI, as 6 weeks is a full trial', 'Find out why, and explain that it works only if taken every day'], answer: 3, why: 'Check adherence before changing the dose. Irregular use is not a proper trial. Ask about suicide at every contact. Two antidepressants are not combined, because of the risk of serotonin syndrome.' },
    { id: 'c14', tag: 'Psychotic symptoms', q: 'A 47-year-old woman has had severe depression for 2 months. She now hears a voice telling her that she has ruined her family. She has never been manic and has no thoughts of suicide. What does the guide advise?', choices: ['Consult a specialist, since her treatment has to be adapted', 'Give fluoxetine alone and review her in 3 months', 'Move her to the psychosis protocol and forget the depression', 'Offer problem-solving therapy alone, and no medicine'], answer: 0, why: 'Delusions and hallucinations can be part of depression. The usual plan then needs adapting, so a specialist is consulted. Keep asking about suicide at every contact.' }
  ]
});
