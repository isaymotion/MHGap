/* Chapter 5: Epilepsy (EPI).
   Sources: mhGAP Intervention Guide version 2.0 (WHO, 2016), pages 51 to 68, written in the app's own words;
   mhGAP guideline, 3rd edition (WHO, 2023), section 3.8 (EPI1 to EPI5). Beyond mhGAP panels name their own source. */
MG.add('epi', 'guide', {
  source: 'mhGAP Intervention Guide 2.0, Epilepsy (pages 51 to 68), and mhGAP guideline 2023, section 3.8 (pages 76 to 85)',
  objectives: [
    'Manage a person who is convulsing: first steps, emergency medicine doses, and the two-dose limit.',
    'Recognize eclampsia and status epilepticus, and act on each.',
    'Tell a convulsive seizure from syncope and pseudoseizures, and look for an acute cause.',
    'Apply the guide\'s threshold for epilepsy: two seizures on two different days in the past year.',
    'State the doses, side-effects and cautions of the four medicines in the 2016 guide.',
    'Apply the 2023 choices: lamotrigine and levetiracetam first, and the rule on valproic acid.',
    'Plan follow-up, change treatment that is failing, and know when stopping can be discussed.'
  ],
  sections: [
    { id: 'overview', title: 'Overview', body: [
      'Epilepsy is a **chronic, noncommunicable brain disorder** with **recurrent unprovoked seizures**. It is one of the most common neurological disorders, and treatment controls it well in most people.',
      { table: { head: ['Convulsive', 'Non-convulsive'], rows: [
        ['Sudden abnormal movements, with **stiffening and shaking** of the body', 'Features such as a **change in mental status**'],
        ['More stigma, and higher morbidity and mortality', 'Not covered by this module']
      ] } },
      'This module covers **convulsive epilepsy only**.',
      '**Causes** include genetic factors, birth trauma, brain injury (head trauma, stroke) and brain infection. In some people no cause is found.',
      { title: 'New name in 2023', note: 'The 2016 guide says **antiepileptic medicines**. The 2023 guideline says **antiseizure medicines (ASMs)**. They are the same group.' }
    ], check: [
      { q: 'Which type of epilepsy does this module cover?', a: 'Convulsive epilepsy only.' },
      { q: 'What two words define the seizures of epilepsy?', a: 'Recurrent and unprovoked.' }
    ] },

    { id: 'emergency', title: 'Emergency: convulsing or unresponsive and stiff', body: [
      '**Assess and manage at the same time.**',
      { ol: [
        'Look for **head or neck injury**. If there is any sign, keep the head and neck stable.',
        '**Airway, breathing, circulation.** Nothing in the airway, breathing well, stable pulse.',
        'Blood pressure, temperature and respiratory rate.',
        '**Start timing** the convulsion.',
        'Safe place, **on the side** if possible, clothing loosened at the neck, glasses off, something soft under the head.',
        'Place an **i.v. line** if possible.'
      ] },
      { dodont: { 'do': ['Stay with the person.', 'Refer **urgently to hospital** if there may be a head injury, a brain infection (fever) or a focal deficit.'], dont: ['Do not leave the person alone.', 'Do not put anything in the mouth.'] } },
      { title: 'Eclampsia', tip: 'Second half of pregnancy, or up to **1 week** after delivery, **and no past epilepsy**: suspect eclampsia. Give **magnesium sulphate 10 g i.m.** If diastolic pressure is above **110 mmHg**, give **hydralazine 5 mg i.v. slowly** over 3 to 4 minutes, repeated every 30 minutes until it is 90 or below, **20 mg at most in total**. Refer urgently to hospital.' },
      '**Everyone else: give medicine to stop the convulsion.**',
      { table: { head: ['Access', 'Adult', 'Child'], rows: [
        ['**No i.v. line**: diazepam rectally', '**10 mg**', '**1 mg per year of age**. Other guides: **0.5 mg/kg** (see below)'],
        ['**No i.v. line**: or midazolam, buccal or intranasal', '**5 to 10 mg**', '**0.2 mg/kg**'],
        ['**I.v. line**: diazepam i.v.', '**10 mg**', '**1 mg per year of age**. Other guides: by **weight** (see below)'],
        ['**I.v. line**: or lorazepam i.v.', '**4 mg**', '**0.1 mg/kg**']
      ] } },
      'For **rectal diazepam in a child**, the guides differ:',
      { table: { head: ['Source', 'Rectal dose', 'Child of 4 years, 16 kg'], rows: [
        ['**WHO mhGAP**, 2016 (page 54)', '**1 mg per year of age**', '**4 mg** (0.8 ml)'],
        ['**WHO Pocket Book**, hospital care for children, 2013 (chart 9)', '**0.5 mg/kg**', '**1.5 ml, or 7.5 mg** (its volume for 3 to under 5 years)'],
        ['**MSF**, Essential drugs', '**0.5 mg/kg**, maximum **10 mg**, from 1 month to 11 years', '**1.5 ml, or 7.5 mg** (its volume for 3 to under 5 years)']
      ] } },
      { title: 'Rectal diazepam in children: mhGAP gives less', tip: 'Volumes are for the **10 mg in 2 ml** ampoule, where 0.5 mg/kg is **0.1 ml/kg**. The gap is widest in the youngest: a 1-year-old of 10 kg gets **1 mg** by mhGAP and **5 mg** at 0.5 mg/kg. By 10 years, mhGAP and MSF both give **10 mg**. The Pocket Book chart stops at **5 years** and prints no maximum. The Pocket Book and MSF are **not mhGAP text**. Diazepam can stop the breathing: have a **bag and mask** ready. MSF does not use it in **newborns**, or in severe respiratory or liver failure. All three allow **2 doses at most**; MSF repeats after **5 minutes**, the two WHO books after **10**. Follow your hospital\'s protocol. Full references: Sources and licence, in the menu.' },
      'For **i.v. diazepam in a child**, the guides differ too:',
      { table: { head: ['Source', 'I.v. dose', 'Child of 1 year, 10 kg'], rows: [
        ['**WHO mhGAP**, 2016 (page 54)', '**1 mg per year of age**', '**1 mg** (0.2 ml)'],
        ['**WHO Pocket Book**, hospital care for children, 2013 (chart 9)', '**0.25 mg/kg**, as the second dose', '**2.5 mg** (0.5 ml)'],
        ['**MSF**, Essential drugs', '**0.2 to 0.3 mg/kg**, maximum **10 mg**, from 1 month to 11 years', '**2 to 3 mg** (0.4 to 0.6 ml)']
      ] } },
      { title: 'I.v. diazepam in children: the gap changes with age', tip: 'Volumes are for the **10 mg in 2 ml** ampoule. In **infants and toddlers** mhGAP gives less. At about **4 years** the three agree (16 kg: about 4 mg). In **school-age children** mhGAP can give slightly more: at 8 years and 25 kg, **8 mg** against 5 to 7.5 mg by MSF. **Above 10 years** the mhGAP rule passes the adult dose of 10 mg, and mhGAP prints no maximum; MSF stops at **10 mg**. The Pocket Book gives its i.v. dose as the **second dose**, when a line is running. MSF injects **slowly, over 3 to 5 minutes**, and prefers the **rectal** route for seizures in children. The i.v. dose is about **half the rectal dose** per kg: do not mix them up. The Pocket Book and MSF are **not mhGAP text**. Have a **bag and mask** ready, and give **2 doses at most**. Follow your hospital\'s protocol.' },
      'With an i.v. line, also start normal saline slowly (30 drops a minute) and give **i.v. glucose**. The guides differ on the volume:',
      { table: { head: ['Source', 'Adult', 'Child'], rows: [
        ['**WHO mhGAP**, 2016 (page 54) and 2010 (page 32)', '**5 ml of 50%** (2.5 g)', '**2 to 5 ml/kg of 10%**'],
        ['**MSF**, Essential drugs', '**1 ml/kg of 50%**, slowly over 3 to 5 minutes (at 50 kg: 50 ml, 25 g)', '**2 ml/kg of 10%**'],
        ['**American Epilepsy Society**, 2016', '**50 ml of 50%** (25 g), after thiamine 100 mg i.v.', 'From 2 years: **2 ml/kg of 25%**. Under 2 years: **4 ml/kg of 12.5%**']
      ] } },
      { title: 'Adult glucose: WHO\'s volume is probably too small', tip: 'Both WHO editions print **5 ml of 50%**, about **a tenth** of the glucose the other two guides give. MSF and the American Epilepsy Society are **not WHO mhGAP text**, and both give glucose for **low blood sugar** (below **60 mg/dl**): test first if you can. MSF repeats the test after 15 minutes. Use a large vein, because 50% glucose damages tissue if it leaks. Follow your hospital\'s hypoglycaemia protocol. Full references: Sources and licence, in the menu.' },
      '**Still convulsing 10 minutes after the first dose?** Give a **second dose**. **Still convulsing after that?** Refer urgently to a health facility. **Never more than 2 doses** of emergency medicine.'
    ], check: [
      { q: 'What are the two "do nots" at the bedside of a convulsing person?', a: 'Do not leave the person alone, and do not put anything in the mouth.' },
      { q: 'There is no i.v. line. What can you give an adult?', a: 'Diazepam 10 mg rectally, or midazolam 5 to 10 mg into the cheek or nose.' },
      { q: 'When do you suspect eclampsia?', a: 'A convulsion in the second half of pregnancy or up to 1 week after delivery, in a woman with no history of epilepsy.' }
    ] },

    { id: 'status', title: 'Status epilepticus', body: [
      'It is likely when either is true:',
      { ul: ['Convulsions continue **after 2 doses** of emergency medicine', '**No recovery** between convulsions'] },
      'Manage it in **secondary or tertiary care** (2023: the person needs monitoring and may need a ventilator). Keep checking airway, breathing and circulation, give **oxygen**, and watch all the time for the need to **intubate or ventilate**. Then give **one** of these.',
      { table: { head: ['Medicine', 'Dose (2016) and time', 'Watch for'], rows: [
        ['**Valproic acid** i.v.', '**20 mg/kg** once, maximum 1 g. 2016: over **30 minutes**. 2023: **within 10 minutes**', '**Liver disease**: contraindicated (2023)'],
        ['**Phenobarbital** i.v. (i.m. at the same dose if there is no i.v. access)', '**15 to 20 mg/kg**, maximum 1 g. 2016: at **100 mg per minute**. 2023: over **20 minutes**', '**Respiratory depression**, more so after a benzodiazepine (2023)'],
        ['**Phenytoin** i.v.', '**15 to 20 mg/kg**, maximum 1 g. 2016: over **60 minutes**. 2023: over **20 minutes**', '**Second i.v. line**, separate from diazepam. Severe tissue damage if it leaks. Arrhythmia and hypotension']
      ] } },
      '**How fast? The two editions differ**',
      { table: { head: ['Medicine i.v.', '2016 guide', '2023 guideline'], rows: [
        ['Valproic acid', '30 minutes', '**Within 10 minutes**'],
        ['Phenytoin', '60 minutes', '**20 minutes**'],
        ['Phenobarbital', '100 mg per minute (1 g in 10 minutes)', '**20 minutes**'],
        ['Levetiracetam', 'Not listed', '**Within 10 minutes**'],
        ['Fosphenytoin', 'Not listed', '**Within 10 minutes**']
      ] } },
      { title: 'Infusion times: 2016 and 2023', note: 'The 2023 times stand on **pages 76 and 78** (EPI1 and EPI2), as part of the evidence, and the guideline gives **no doses** with them. The doses above are from **2016** (page 56). For valproic acid and phenytoin, 2023 is **faster**. For a full dose of phenobarbital in an adult, 2023 is **slower**. Never give phenytoin in less than 20 minutes: it can cause **arrhythmia and hypotension**. Watch breathing with phenobarbital. Follow your hospital\'s protocol.' },
      { title: '2023: do not delay, do not underdose', note: 'Both have been **seen in practice** in status epilepticus. Give the **full recommended dose**, of the benzodiazepine too, and start the second-line medicine **on time**: about **30 to 40%** of people do not respond to a benzodiazepine. There is not enough evidence to recommend **lacosamide** or a **diazepam infusion**.' },
      { ul: [
        '**Not stopped?** Use another of the three, or a further **10 mg/kg phenytoin** over 30 minutes. Monitor for **respiratory depression, hypotension and arrhythmia**.',
        '**Look for the cause and treat it:** brain infection, alcohol withdrawal or drug ingestion, trauma, sodium disturbance or hypoglycaemia, stroke, tumour, known epilepsy.',
        '**Still not stopped?** Refer to a specialist.'
      ] },
      { title: 'Updated 2023: five medicines', note: 'After two doses of a benzodiazepine, consider i.v. **fosphenytoin, phenytoin, levetiracetam, phenobarbital or valproic acid**, in adults (EPI1) and children (EPI2). Both are conditional. The guideline gives no doses. **Levetiracetam** and fosphenytoin are new. Efficacy is similar for most, so availability and monitoring decide. In children, i.v. levetiracetam should be considered if available because it is **safer**.' },
      { title: '2023: valproic acid here', note: 'The rule against valproic acid in women and girls of childbearing potential **was not applied to EPI1 and EPI2**, because this is short-term use. For women with epilepsy in status, **fosphenytoin or levetiracetam may be a better choice**. In children, valproic acid is also contraindicated in **inherited metabolic and mitochondrial disorders**.' }
    ], check: [
      { q: 'Give the two definitions of status epilepticus in the guide.', a: 'Convulsions that continue after 2 doses of emergency medicine, or no recovery in between convulsions.' },
      { q: 'What must you make sure of before giving i.v. phenytoin?', a: 'A good i.v. line, separate from the one used for diazepam, because phenytoin damages tissue if it leaks.' },
      { q: 'Which two i.v. medicines did the 2023 guideline add for status epilepticus?', a: 'Levetiracetam and fosphenytoin.' },
      { q: 'How fast does each edition give i.v. phenytoin in status epilepticus?', a: '2016: over 60 minutes. 2023: over 20 minutes.' }
    ] },

    { id: 'convulsive', title: 'Assessment step 1: convulsive seizures?', body: [
      'Two questions, and both must be yes.',
      { ol: [
        'Did the convulsive movements last **longer than 1 to 2 minutes**?',
        'Were there **at least 2** of these?'
      ] },
      { ul: [
        'Loss of or impaired consciousness',
        'Stiffness or rigidity',
        'Bitten or bruised tongue, or another injury',
        'Incontinence of urine or faeces',
        '**Afterwards**: tiredness, drowsiness, confusion, odd behaviour, headache, aching muscles, or **weakness on one side**'
      ] },
      'If either answer is no, convulsive seizures are **unlikely**. Consult a specialist if episodes recur, and follow up in **3 months**.',
      { table: { head: ['Think of', 'Clues'], rows: [
        ['**Syncope**', 'Flushing, sweating, **pallor**, sometimes vision darkening **before** the episode. Mild shaking can come at the end'],
        ['**Pseudoseizure**', 'A **stress trigger**. Often prolonged, **non-rhythmic jerking**, eyes may be closed, pelvic thrusting. **Rapid return** to normal. Go to Other significant complaints (OTH)']
      ] } },
      { tip: 'Think of both again when **treatment fails**.' }
    ], check: [
      { q: 'What clue before the episode points to syncope?', a: 'Flushing, sweating or pallor, sometimes with darkening vision.' },
      { q: 'How does recovery differ between a convulsive seizure and a pseudoseizure?', a: 'After a convulsive seizure there is fatigue, drowsiness or confusion. After a pseudoseizure there is typically a rapid return to baseline.' }
    ] },

    { id: 'acute', title: 'Assessment step 2: an acute cause?', body: [
      'Check for **fever, headache, confusion, stiff neck, head injury, a metabolic problem** such as hypoglycaemia or hyponatraemia, and **alcohol or drug** intoxication or withdrawal.',
      '**If there is an acute cause:**',
      { ul: [
        'Evaluate and treat it.',
        'Refer to **hospital** if possible for head injury, meningitis and metabolic abnormalities.',
        '**Antiepileptic medicine is not required.**',
        'Follow up in **3 months** to assess for possible epilepsy.'
      ] },
      '**A child aged 6 months to 6 years with fever**',
      { table: { head: ['', 'Simple febrile seizure', 'Complex febrile seizure'], rows: [
        ['**Pattern**', 'None of the three complex features', '**Any** of: **focal** (starts in one part of the body), **prolonged** (more than 15 minutes), **repetitive** (more than 1 in this illness)'],
        ['**Action**', 'Look for the cause (local IMCI guidelines), and check for the acute causes above. **Observe for 24 hours.** No antiepileptic treatment', '**Refer to hospital for admission**']
      ] } },
      'No acute cause: suspect epilepsy and go to step 3.'
    ], check: [
      { q: 'What makes a febrile seizure complex?', a: 'Any one of: focal onset, longer than 15 minutes, or more than one episode in the current illness.' },
      { q: 'A man had a seizure from hypoglycaemia. Does he need maintenance medicine?', a: 'No. Treat the cause, and follow up in 3 months to assess for possible epilepsy.' }
    ] },

    { id: 'epilepsy', title: 'Assessment steps 3 and 4: is it epilepsy?', body: [
      '**The threshold:** at least **two seizures on two different days in the past year**.',
      'Ask how often the episodes come, how many there were in the past year, and when the last one was.',
      { ul: [
        '**Not met:** no maintenance medicine. Follow up in **3 months** and reassess.',
        '**Met:** epilepsy is likely. Look for an underlying cause.'
      ] },
      '**Examine the person**, including a neurological examination for **focal deficits**, such as asymmetry of strength or reflexes. Refer to a **specialist** to evaluate the cause if there is a history of:',
      { ul: ['Birth asphyxia or birth trauma', 'Head injury', 'Brain infection', 'Seizures in the family'] },
      '**Step 4. Other MNS conditions.** People with epilepsy have a higher risk of **depression** and **substance use disorders**. Children and adolescents may have mental and behavioural disorders too.',
      { title: 'Safety first', tip: 'If there is an **imminent risk of suicide**, assess and manage it before starting the protocol (Self-harm and suicide module, SUI).' }
    ], check: [
      { q: 'A woman had two seizures on the same day last month, and none before. Does she meet the threshold?', a: 'No. The guide needs two seizures on two different days in the past year. No maintenance medicine; follow up in 3 months.' },
      { q: 'Which four findings in the history lead to a specialist referral for cause?', a: 'Birth asphyxia or trauma, head injury, brain infection, and family history of seizures.' }
    ] },

    { id: 'protocol', title: 'Management protocol', body: [
      'There is **one protocol**, with three parts.',
      { ol: ['**Psychoeducation** for the person and carers', 'Start an **antiepileptic medicine**', '**Promote functioning** in daily activities'] },
      { title: 'Updated 2023: which medicine first', note: '**Generalized onset seizures (EPI3.1, strong):** lamotrigine, levetiracetam or valproic acid. **Focal onset seizures (EPI3.2, strong):** lamotrigine or levetiracetam. **Women and girls of childbearing potential (EPI4.1, strong):** lamotrigine or levetiracetam for both types. **Valproic acid (sodium valproate) should not be used in women and girls of childbearing potential**, because of a high risk of birth defects and neurodevelopmental disorders in the baby.' }
    ], check: [
      { q: 'Which two medicines are first line for both seizure types in 2023?', a: 'Lamotrigine and levetiracetam.' }
    ] },

    { id: 'psychosocial', title: 'Psychosocial interventions', body: [
      '**What to explain**',
      { ul: [
        'A convulsion comes from **excess electrical activity in the brain**, not from witchcraft or spirits.',
        'It is a chronic condition, but with medicine taken as prescribed **most people can be fully controlled**.',
        'It is **not contagious**. Helping someone during a convulsion is safe.',
        'If the person also sees a traditional or faith healer, be respectful, stress the need for care at the health facility, and ask about **everything they take**, since herbal products can interact.'
      ] },
      '**What carers do at home**',
      { dodont: { 'do': ['Lay the person down **on the side**, head turned to help breathing.', 'Check that the person is breathing properly.', 'Stay until the convulsion stops and the person wakes.', 'If the person feels one coming, have them lie down somewhere safe.'], dont: ['Do not put anything in the mouth.', 'Do not restrain the person.'] } },
      { title: 'When to get medical help', tip: 'Trouble breathing during a convulsion. A convulsion **longer than 5 minutes**. Not waking up afterwards.' },
      '**Daily life**',
      { ul: [
        'People with epilepsy can **marry, have children and work in most jobs**. Children should **stay in school**.',
        'Avoid jobs with a high risk of injury, such as heavy machinery.',
        'Avoid **cooking on open fires** and **swimming alone**.',
        'Avoid excess alcohol, recreational substances, too little sleep, and places with flashing lights.',
        'Follow local **driving laws**. Ask about disability benefits and community programmes.'
      ] },
      { title: 'Updated 2023: preventing SUDEP', note: 'SUDEP is **sudden unexpected death in epilepsy**, about 1.2 to 1.3 per 1000 person-years. **Nocturnal supervision should be considered** (EPI5, new, conditional): someone aged at least 10 in the bedroom, regular checks, or a listening device. It fits best when convulsive seizures come **from sleep**. Also advise taking medicine reliably, **showers instead of baths**, and **not sleeping face down**.' }
    ], check: [
      { q: 'After how many minutes is a convulsion at home a reason to go to a health facility?', a: 'More than 5 minutes.' },
      { q: 'What does EPI5 recommend, and how strong is it?', a: 'Nocturnal supervision should be considered to prevent SUDEP. It is conditional, with very low certainty.' }
    ] },

    { id: 'starting', title: 'Starting and changing medicine', body: [
      { ol: [
        'Choose a medicine that will be **consistently available**.',
        'Check first for a **special population**: child, woman of childbearing age, person living with HIV.',
        '**One medicine**, at the **lowest starting dose**.',
        'Increase **slowly until convulsions are controlled**.',
        'Consider blood count, blood chemistry and liver tests, if available.'
      ] },
      { ul: [
        '**Interactions:** antiepileptics can raise or lower each other\'s effect, and can weaken **hormonal birth control**, immunosuppressants, antipsychotics, methadone and some antiretrovirals.',
        '**Rare but serious:** severe bone marrow depression, hypersensitivity including **Stevens-Johnson syndrome**, altered vitamin D metabolism, and **vitamin K-deficient bleeding in newborns**.',
        '**Never stop suddenly.** Abrupt stopping can bring seizures back.'
      ] },
      { title: 'Updated 2023: the sequence', note: 'Start **one first-line medicine**. If it fails, try **another first-line medicine alone**. **Generalized**, when lamotrigine, levetiracetam and valproic acid are not available: phenytoin or phenobarbital can be considered. **Focal**, when neither lamotrigine nor levetiracetam is available: **carbamazepine**. **Focal**, when no first-line medicine works: **lacosamide**, alone, as second line. If monotherapy is unsuccessful, **refer promptly to a specialist**.' },
      { title: 'Type of seizure unclear?', note: '**Levetiracetam** and valproic acid work against all seizure types, so they may be chosen when the type is not clear. Carbamazepine is mainly for **focal** seizures and can make some generalized types worse.' }
    ], check: [
      { q: 'The first medicine fails in 2023. Do you add a second one?', a: 'No. Try an alternative first-line medicine as monotherapy. If monotherapy is unsuccessful, refer to a specialist.' },
      { q: 'What role does lacosamide have?', a: 'Second-line monotherapy for focal onset seizures when none of the first-line medicines works.' }
    ] },

    { id: 'medicines', title: 'Antiepileptic medicines', body: [
      'These are the four medicines in the 2016 table, all by mouth. The phenobarbital and phenytoin figures that differ between WHO editions are explained in the notes below.',
      { table: { head: ['Medicine', 'Adult, daily dose', 'Child, daily dose'], rows: [
        ['**Carbamazepine** (in 2 to 3 doses)', 'Start **100 to 200 mg**. Up by 200 mg a week. Maximum **1400 mg**', 'Start **5 mg/kg**. Up by 5 mg/kg a week. Maximum **40 mg/kg or 1400 mg**'],
        ['**Phenobarbital** (in 1 to 2 doses; child 2)', 'Start **60 mg**. If seizures go on: **120 mg** after 2 weeks, then **180 mg** after 2 more months. Maximum **180 mg** (2010 steps: see the note below)', 'Start **2 to 3 mg/kg**. Up weekly by 1 to 2 mg/kg. Maximum **6 mg/kg** (corrected: see the note below)'],
        ['**Phenytoin** (in 2 doses)', 'Start **150 to 200 mg**. 2016: up by **50 mg** every 3 to 4 weeks. 2010: up by **25 to 30 mg** at a time, usual range **200 to 400 mg**. Maximum **400 mg** (see the note below)', 'Start **3 to 4 mg/kg**. 2016: up by 5 mg/kg every 3 to 4 weeks. 2010: up by **25 to 30 mg** at a time, usual range **3 to 8 mg/kg**. Maximum **300 mg** (see the note below)'],
        ['**Sodium valproate** (in 2 doses; child 2 to 3)', 'Start **400 mg**. Up by 500 mg a week. Maximum **3000 mg**', 'Start **15 to 20 mg/kg**. Up by 15 mg/kg a week. Maximum **15 to 40 mg/kg**']
      ] } },
      { table: { head: ['Medicine', 'Side-effects', 'Cautions and interactions'], rows: [
        ['**Carbamazepine**', 'Sedation, confusion, dizziness, ataxia, **double vision**, nausea, diarrhoea, benign leucopenia. Serious: **liver toxicity, cardiac conduction delay, low sodium**', 'Caution: blood disorders; kidney, liver or cardiac disease; pregnancy and breastfeeding. **Induces its own metabolism**: adjust after 2 weeks'],
        ['**Phenobarbital**', 'Sedation, **hyperactivity in children**, ataxia, nystagmus, sexual dysfunction, depression. Serious: **liver failure** (hypersensitivity), lower bone density', '**Do not use:** acute intermittent porphyria. Lower dose in kidney or liver disease. Avoid if possible in children with a behavioural disorder'],
        ['**Phenytoin**', 'Sedation, confusion, dizziness, tremor, motor twitching, ataxia, double vision, **nystagmus, slurred speech**, nausea, vomiting, constipation. Serious: blood disorders, hepatitis, polyneuropathy, **gum hypertrophy**, acne, lymphadenopathy, **more suicidal ideation**', 'Avoid in pregnancy (2016). Breastfeeding: 2016 said avoid; **2023 allows it** (see Special populations). Lower dose in older adults and in kidney or liver disease'],
        ['**Sodium valproate**', 'Sedation, headache, tremor, ataxia, nausea, vomiting, diarrhoea, **weight gain**, transient hair loss. Serious: **liver failure**, thrombocytopenia, leucopenia, **haemorrhagic pancreatitis**. Drowsiness or confusion can mean raised **ammonia**, a sign of toxicity', '**Not in women and girls of childbearing potential** (2023). Caution in liver disease (2023: **contraindicated**). Lower dose in older adults. Level lowered by carbamazepine, raised by **aspirin**']
      ] } },
      { title: 'Phenobarbital in adults: the 2010 steps', tip: 'The 2016 guide prints weekly increases of **2.5 to 5 mg**. At that rate, going from 60 mg to 180 mg would take **24 to 48 weeks**, so it is probably a misprint. The app uses the steps in WHO\'s first edition (mhGAP Intervention Guide 1.0, 2010, page 38): **60 mg** a day for 2 weeks, **120 mg** for 2 months if the response is poor, then **180 mg** if seizures persist. Blood levels need **14 to 21 days** to settle, so do not judge a dose too early.' },
      { title: 'Phenytoin in adults: two sets of steps', tip: 'The 2016 guide prints increases of **50 mg** a day every 3 to 4 weeks. WHO\'s first edition (2010, page 38) says **25 to 30 mg** at a time, because small increases can raise the blood level a lot, with a maintenance dose of **200 to 400 mg** a day. That line names no age group, so it can be read for adults too. An adult on **200 mg** would go to **250 mg** in one 2016 step, or to **225 to 230 mg** in one 2010 step. Both stop at **400 mg** a day. With either step, look for **nystagmus, double vision and ataxia** before the next increase: they are dose-related.' },
      { title: 'Phenytoin in children: two sets of steps', tip: 'The 2016 guide prints increases of **5 mg/kg** a day every 3 to 4 weeks. WHO\'s first edition (2010, page 38) says **25 to 30 mg** at a time, because small increases can raise the blood level a lot, with a maintenance dose of **3 to 8 mg/kg** a day. The two do not fit together: a child of **20 kg** on 4 mg/kg (80 mg) would go to **180 mg** (9 mg/kg) in one 2016 step, past the 2010 range, but to **105 to 110 mg** in one 2010 step. Both give a maximum of **300 mg** a day. The 2010 line on 25 to 30 mg steps names no age group.' },
      { title: 'Phenobarbital in children: a corrected maximum', tip: 'The 2016 guide prints a maximum of **"6 mg daily"**, less than the starting dose of most children. Read it as **6 mg/kg a day**: WHO\'s first edition (mhGAP Intervention Guide 1.0, 2010, page 38) gives that maximum. WHO prints no child maximum in milligrams, so do not pass the **adult maximum of 180 mg a day** without a specialist and serum levels. A child of **30 kg** reaches 180 mg at 6 mg/kg. Some specialist sources go to 8 mg/kg a day in young children; that is a specialist decision.' },
      { title: 'Updated 2023: lamotrigine and levetiracetam', note: 'Both are now first line because they control seizures as well as carbamazepine with **fewer adverse events**. The 2023 guideline **gives no doses**, and the 2016 table does not list them. Use your national formulary.' },
      { title: 'Epilepsy doses are not the bipolar doses', tip: 'Chapter 4 lists sodium valproate from **500 mg** and carbamazepine to a maximum of **1200 mg** for bipolar disorder. In this module they are **400 mg** and **1400 mg**.' }
    ], check: [
      { q: 'What are the adult starting dose and maximum of phenytoin?', a: 'Start 150 to 200 mg daily in two doses. Maximum 400 mg daily.' },
      { q: 'Which medicine is contraindicated in acute intermittent porphyria?', a: 'Phenobarbital.' },
      { q: 'A person on valproate becomes drowsy and confused. What does the guide say this may be?', a: 'Hyperammonaemic encephalopathy, a sign of valproate toxicity.' }
    ] },

    { id: 'special', title: 'Special populations', body: [
      { table: { head: ['Group', 'What changes'], rows: [
        ['**Women of childbearing age**', '**Folate 5 mg a day for all**, to prevent neural tube defects. **No valproic acid.** If she is considering pregnancy, consult a specialist.'],
        ['**Pregnant**', '**Avoid polytherapy**, which raises the risk of birth defects. If medicine is stopped, always **taper**. Deliver **in hospital**. Newborn: **vitamin K 1 mg i.m.** to prevent bleeding.'],
        ['**Breastfeeding**', '2016: carbamazepine preferred. See the 2023 note.'],
        ['**Children and adolescents**', 'Developmental disorder: manage it too (CMH). Behavioural disorder: **avoid phenobarbital** if possible.'],
        ['**People living with HIV**', 'Check interactions with the antiretroviral regimen. **Valproate** is preferred (fewer interactions), but not in women and girls of childbearing potential. **Avoid phenytoin and carbamazepine** when possible.'],
        ['**Older adults**', 'Lower doses of phenytoin and valproate.']
      ] } },
      { title: 'Updated 2023: childbearing potential', note: 'EPI4.1 (strong): **lamotrigine or levetiracetam**, one medicine at the **minimum effective dose**. Major birth defects were **not** significantly raised with either. Risk was **highest with valproic acid**, and also higher with phenobarbital, phenytoin, carbamazepine and topiramate.' },
      { title: 'Already taking valproic acid?', note: 'She needs **effective contraception without interruption**, information on the risks, and regular **specialist review**. Every effort should be made to **switch before conception**. If that is not possible, she needs **further counselling** on the risk to the unborn child, so that her decision is informed. She should seek advice as soon as she plans a pregnancy, and **urgently** if she becomes pregnant.' },
      { title: 'Updated 2023: breastfeeding', note: 'EPI4.2 (strong): **standard breastfeeding recommendations** stay appropriate for women taking phenobarbital, phenytoin, valproic acid, carbamazepine, lamotrigine, levetiracetam, topiramate or lacosamide.' }
    ], check: [
      { q: 'What is given to the newborn of a mother on antiepileptic medicine, and why?', a: 'Vitamin K 1 mg i.m. at delivery, to prevent haemorrhagic disease.' },
      { q: 'A mother on levetiracetam asks whether she may breastfeed. What does EPI4.2 say?', a: 'Standard breastfeeding recommendations remain appropriate.' },
      { q: 'Which medicine is avoided in a child with epilepsy and a behavioural disorder?', a: 'Phenobarbital, if possible.' }
    ] },

    { id: 'followup', title: 'Follow-up', body: [
      '**How often:** every **3 to 6 months**, and more often if the person is not improving.',
      '**1. Have convulsions dropped by more than 50%?**',
      '**If not**, work down this list:',
      { ol: [
        'Review **adherence**.',
        'Consider **raising the dose**, up to the maximum, if there are no adverse effects.',
        'Still poor: consider **switching**. Bring the new medicine to its **optimum dose first**, then slowly stop the old one.',
        'Still poor: **review the diagnosis** and **refer to a specialist**.'
      ] },
      { table: { head: ['Problem', 'Meaning', 'What to do'], rows: [
        ['**Drowsiness, nystagmus, double vision, ataxia**', 'The dose is **too high** for this person', 'Reduce the dose'],
        ['**Allergic reaction, bone marrow depression, liver failure**', 'An **idiosyncratic** reaction', '**Switch** the medicine']
      ] } },
      '**2. Monitor at every contact**',
      { ul: [
        'Side-effects, clinically and with laboratory tests when available',
        'Psychoeducation and psychosocial interventions',
        '**Considering pregnancy?** Consult a specialist',
        'New symptoms of **depression or anxiety**',
        '**New medicines** that may interact: consult a specialist'
      ] },
      '**3. Can medicine be stopped?**',
      { ul: [
        '**Not yet seizure free for several years:** continue the lowest dose that controls seizures. Review for stopping once seizure free for **at least 2 years**.',
        '**Seizure free for several years:** discuss the risk of recurrence, which is higher after **head injury, stroke or brain infection**. If the person agrees, reduce **gradually over 2 months** and watch closely.'
      ] }
    ], check: [
      { q: 'What reduction in convulsions counts as a good response at follow-up?', a: 'More than 50%.' },
      { q: 'How do you switch from one antiepileptic to another?', a: 'Bring the new medicine to an optimum dose, then slowly discontinue the first.' },
      { q: 'Over how long is medicine tapered when stopping?', a: 'Over 2 months, with close monitoring for recurrence.' }
    ] },

    { id: 'updates', title: 'What changed in 2023', body: [
      { table: { head: ['Topic', '2016 guide', '2023 guideline'], rows: [
        ['Generalized onset seizures', 'Carbamazepine, phenobarbital, phenytoin or valproate, by availability', '**Lamotrigine, levetiracetam or valproic acid** first (EPI3.1: strong, high)'],
        ['Focal onset seizures', 'Same four; seizure type not separated', '**Lamotrigine or levetiracetam**; carbamazepine if neither is available; lacosamide second line (EPI3.2: strong, high)'],
        ['Valproic acid', 'Avoid in women of childbearing age', '**Not in women and girls of childbearing potential** (EPI4.1: strong, very low). Lamotrigine or levetiracetam instead'],
        ['Status epilepticus', 'Valproic acid, phenobarbital or phenytoin', 'Adds **levetiracetam** and **fosphenytoin** (EPI1: conditional, low. EPI2: conditional, moderate)'],
        ['Status epilepticus: infusion time', 'Valproic acid 30 minutes, phenytoin 60, phenobarbital 100 mg per minute', 'Valproic acid **within 10 minutes**; phenytoin and phenobarbital **20**'],
        ['Breastfeeding', 'Carbamazepine preferred', 'Standard breastfeeding advice for **all eight** medicines reviewed (EPI4.2: strong, very low)'],
        ['SUDEP', 'Not covered', '**Nocturnal supervision** considered (EPI5: new, conditional, very low)']
      ] } },
      { tip: 'EPI4.1 and EPI4.2 are **strong with very low certainty**. For EPI4.1 the reason is the high risk of harm to the baby from valproic acid.' }
    ], check: [
      { q: 'Which EPI recommendation is completely new in 2023?', a: 'EPI5, nocturnal supervision to prevent SUDEP.' },
      { q: 'Which EPI recommendations have high certainty?', a: 'EPI3.1 and EPI3.2, the choice of first-line medicine by seizure type.' }
    ] },

    { id: 'beyond', title: 'Beyond mhGAP', body: [
      'These panels add detail from other books for comparison. They are **not part of the WHO guidance**. Where they differ from mhGAP, know which source you are quoting.',
      { beyond: { src: 'Kaplan', title: 'Epilepsy seen by a psychiatrist', from: 'From Kaplan Study, chapter 3', items: [
        'About **30 to 50%** of people with epilepsy have psychiatric problems. The commonest is **personality change**.',
        '**Complex partial seizures** are the most common adult epilepsy: an aura, altered consciousness, automatisms and amnesia. mhGAP does not cover non-convulsive epilepsy.',
        '**Interictal psychosis** looks like schizophrenia, but **affect stays warm**.',
        'Suspect epilepsy in **abrupt psychosis or delirium**, recurrent self-limited episodes, or unexplained falls and faints.',
        '**Olfactory hallucinations**: think of temporal lobe epilepsy.'
      ] } },
      { beyond: { src: 'Kaplan', title: 'Tests: what they can and cannot show', from: 'From Kaplan Study, chapters 1 and 3', items: [
        'An EEG finds a focus in only **25 to 50%** of complex partial epilepsy. **A normal EEG does not exclude it.**',
        '**Prolactin** rises briefly after a true seizure, so an early level can help.',
        'Psychogenic nonepileptic seizures: **asynchronous movements**, suggestible, **no postictal confusion**, no EEG changes.'
      ] } },
      { beyond: { src: 'DSM-5-TR', title: 'The diagnosis behind "pseudoseizure"', from: 'From the DSM-5-TR Study Companion, chapter 9', items: [
        'The current name is **functional neurological symptom disorder**, with attacks or seizures (**F44.5**).',
        'It is diagnosed from **positive signs**, such as eyes held closed and resisting opening, not only from normal tests.',
        'Persistent means **6 months or more**.'
      ] } },
      { beyond: { src: 'Stahl', title: 'How the medicines work, and a rash to respect', from: 'From the Stahl Study Companion, chapters 2 and 7', items: [
        '**Levetiracetam** binds the synaptic vesicle protein **SV2A**.',
        '**Carbamazepine** acts on the voltage-sensitive sodium channel and **induces CYP3A4**.',
        '**Lamotrigine** rash: the risk rises with **fast titration** and with **valproate**.',
        '**Valproate** risks: neural tube defects, liver, pancreas, bone marrow and **polycystic ovaries**.'
      ] } }
    ], check: [
      { q: 'A normal EEG comes back in a person with suspected complex partial seizures. What can you conclude?', a: 'It does not exclude epilepsy. Kaplan gives a focus in only 25 to 50%.' },
      { q: 'Which two things raise the risk of lamotrigine rash?', a: 'Fast titration, and taking it with valproate.' }
    ] }
  ]
});

MG.add('epi', 'highyield', [
  { h: 'Convulsing now', items: [
    'ABCs, **time the convulsion**, on the side, i.v. line. **Nothing in the mouth.** Do not leave.',
    'No line, adult: **diazepam 10 mg rectally**, or midazolam **5 to 10 mg** buccal or intranasal.',
    'Line, adult: **diazepam 10 mg i.v.** or **lorazepam 4 mg i.v.**',
    'Child: diazepam **1 mg per year of age**; midazolam **0.2 mg/kg**; lorazepam **0.1 mg/kg**.',
    'Child, rectal diazepam: WHO\'s Pocket Book and MSF give more, **0.5 mg/kg** (MSF maximum **10 mg**).',
    'Child, i.v. diazepam: Pocket Book **0.25 mg/kg** (as the second dose), MSF **0.2 to 0.3 mg/kg** (maximum **10 mg**).',
    'Adult i.v. glucose: WHO prints **5 ml of 50%**; MSF **1 ml/kg** and the American Epilepsy Society **50 ml** of 50% for low blood sugar.',
    'Second dose if not stopped at **10 minutes**. Never more than **2 doses**.'
  ] },
  { h: 'Eclampsia', items: [
    'Second half of pregnancy or up to **1 week post partum**, with **no past epilepsy**.',
    '**Magnesium sulphate 10 g i.m.**, then urgent hospital referral.',
    'Diastolic above **110**: hydralazine **5 mg i.v. slowly**, maximum **20 mg**.'
  ] },
  { h: 'Status epilepticus', items: [
    'Still convulsing after **2 doses**, or **no recovery** between convulsions.',
    'Valproic acid **20 mg/kg**, phenobarbital **15 to 20 mg/kg**, phenytoin **15 to 20 mg/kg**, each to a maximum of **1 g**.',
    'Phenytoin: **separate i.v. line**; damages tissue if it leaks.',
    '2023 adds **levetiracetam** and **fosphenytoin**.',
    'Infusion, 2016: valproic acid **30 minutes**, phenytoin **60**, phenobarbital **100 mg per minute**.',
    'Infusion, 2023: valproic acid, levetiracetam and fosphenytoin **within 10 minutes**; phenytoin and phenobarbital over **20**.'
  ] },
  { h: 'Is it epilepsy?', items: [
    'Convulsive seizure: longer than **1 to 2 minutes**, plus **at least 2** features.',
    'Epilepsy: **two seizures on two different days** in the past year.',
    'Acute cause found: treat it, **no antiepileptic**, review in **3 months**.',
    'Complex febrile seizure: **focal, over 15 minutes, or repeated**. Refer for admission.',
    'Syncope: **pallor and sweating** first. Pseudoseizure: stress trigger, **rapid recovery**.'
  ] },
  { h: 'Choosing a medicine (2023)', items: [
    'Generalized: **lamotrigine, levetiracetam or valproic acid**.',
    'Focal: **lamotrigine or levetiracetam**; then **carbamazepine** if neither is available.',
    'Valproic acid: not for **women and girls of childbearing potential**.',
    'First one fails: **another first-line medicine alone**, then a specialist.',
    'All women of childbearing age: **folate 5 mg a day**.'
  ] },
  { h: 'Doses and side-effects (2016)', items: [
    'Carbamazepine: start **100 to 200 mg**, maximum **1400 mg**. Double vision, **low sodium**.',
    'Phenobarbital: **60 mg**, then **120 mg**, then **180 mg** at most (2010 steps). Children: **2 to 3 mg/kg**, maximum **6 mg/kg a day**. Not in **porphyria**. Hyperactivity in children.',
    'Phenytoin: start **150 to 200 mg**, up by **50 mg** (2016) or **25 to 30 mg** (2010) at a time, maximum **400 mg**. **Gum hypertrophy**, nystagmus.',
    'Valproate: start **400 mg**, maximum **3000 mg**. **Liver failure, pancreatitis**.',
    'HIV: avoid **phenytoin and carbamazepine** when possible.'
  ] },
  { h: 'Follow-up', items: [
    'Every **3 to 6 months**. Good response: more than **50%** fewer convulsions.',
    'Drowsy, ataxic, double vision: **dose too high**. Allergy, marrow or liver failure: **switch**.',
    'Stopping: seizure free for **several years** (at least 2), then taper over **2 months**.',
    'SUDEP: consider **nocturnal supervision** (EPI5).'
  ] }
]);

MG.add('epi', 'helper', {
  source: 'mhGAP Intervention Guide 2.0, Epilepsy (pages 53 to 68), in the app\'s own words, with 2023 guideline notes',
  stages: [['emergency', 'Emergency', 'e1'], ['assess', 'Assess', 'a1'], ['manage', 'Manage', 'm1'], ['follow', 'Follow-up', 'f1']],
  nodes: {
    e1: { title: 'Convulsing, or unresponsive and stiff', tone: 'warn', items: ['Head or neck injury possible: **keep head and neck stable**.', '**Airway, breathing, circulation.** Blood pressure, temperature, respiratory rate.', '**Start timing.** Safe place, on the side, loosen clothing at the neck.', 'I.v. line if possible.', '**Do not leave. Nothing in the mouth.**', 'Possible head injury, brain infection or focal deficit: **refer urgently to hospital**.'], next: [['Next: possible eclampsia?', 'e2']] },
    e2: { short: 'Possible eclampsia', q: 'Is she in the second half of pregnancy, or up to 1 week after delivery, with no past epilepsy?', opts: [['Yes', 'eEcl'], ['No, or not applicable', 'e3']] },
    eEcl: { title: 'Suspect eclampsia', tone: 'warn', items: ['**Magnesium sulphate 10 g i.m.**', 'Diastolic above **110 mmHg**: **hydralazine 5 mg i.v. slowly** (3 to 4 minutes), every 30 minutes until 90 or below, maximum **20 mg** in total.', '**Refer urgently to hospital.**'] },
    e3: { short: 'I.v. line in place', q: 'Is there an i.v. line?', opts: [['Yes', 'eIv'], ['No', 'eNoIv']] },
    eIv: { title: 'First dose, i.v.', tone: 'warn', items: ['**Diazepam**, adult: **10 mg**.', '**Diazepam**, child, **the guides differ**: mhGAP prints **1 mg per year of age**. MSF gives **0.2 to 0.3 mg/kg**, maximum **10 mg**, slowly over 3 to 5 minutes. WHO\'s Pocket Book for children gives **0.25 mg/kg** i.v. as the **second dose** (neither is mhGAP text). Have a **bag and mask** ready. Follow your hospital\'s protocol.', 'Or **lorazepam**: adult **4 mg**, child **0.1 mg/kg**.', 'Normal saline slowly, and **i.v. glucose**. Child: 2 to 5 ml/kg of 10%.', 'Adult glucose, **the guides differ**: WHO prints **5 ml of 50%**, probably too small. For low blood sugar, MSF gives **1 ml/kg of 50%** and the American Epilepsy Society **50 ml of 50%**, after thiamine 100 mg i.v. (not WHO text). Follow your hospital\'s protocol.'], links: [['Emergency section', '#/m/epi/guide/emergency']], next: [['Next: check at 10 minutes', 'e4']] },
    eNoIv: { title: 'First dose, without a line', tone: 'warn', items: ['**Diazepam rectally**, adult: **10 mg**.', '**Diazepam rectally**, child, **the guides differ**: mhGAP prints **1 mg per year of age**. WHO\'s Pocket Book for children and MSF give **0.5 mg/kg**, which is 0.1 ml/kg of the 10 mg in 2 ml ampoule (maximum **10 mg**, from MSF; not mhGAP text). Have a **bag and mask** ready. Follow your hospital\'s protocol.', 'Or **midazolam, buccal or intranasal**: adult **5 to 10 mg**, child **0.2 mg/kg**.'], next: [['Next: check at 10 minutes', 'e4']] },
    e4: { short: 'Stopped within 10 minutes', q: 'Did the convulsion stop within 10 minutes of the first dose?', opts: [['Yes', 'eStop'], ['No', 'e5']] },
    e5: { short: 'Stopped after second dose', q: 'Give the second dose. Has the convulsion stopped?', hint: 'Do not give more than 2 doses of emergency medicine.', opts: [['Yes', 'eStop'], ['No', 'eRef']] },
    eRef: { title: 'Refer urgently to a health facility', tone: 'warn', items: ['**No third dose** of emergency medicine.', 'Continuing after 2 doses, or no recovery between convulsions: **status epilepticus is likely**.'], next: [['At the facility: status epilepticus', 'eSe'], ['Stopped on arrival', 'eCause']] },
    eSe: { title: 'Status epilepticus: one i.v. medicine', tone: 'warn', items: ['ABCs, **oxygen**, watch for the need to intubate.', '**Infusion times: the two editions differ.** Both are shown; the doses are from 2016.', '**Valproic acid** 20 mg/kg, maximum 1 g. 2016: over 30 minutes. 2023: **within 10 minutes**.', '**Phenobarbital** 15 to 20 mg/kg, maximum 1 g. 2016: at 100 mg per minute. 2023: over **20 minutes**.', '**Phenytoin** 15 to 20 mg/kg, maximum 1 g, on a **separate line**. 2016: over 60 minutes. 2023: over **20 minutes**, never faster.', 'Not stopped: another of these, or a further 10 mg/kg phenytoin over 30 minutes.'], note: 'I.v. levetiracetam and fosphenytoin are also options (EPI1, EPI2), each within 10 minutes; the guideline gives no doses. Secondary or tertiary care is needed. For women with epilepsy in status, fosphenytoin or levetiracetam may be a better choice. No valproic acid in liver disease.', links: [['Status section', '#/m/epi/guide/status'], ['EPI1', '#/recs/EPI1'], ['EPI2', '#/recs/EPI2']], next: [['Look for the cause', 'eCause']] },
    eCause: { short: 'Convulsions stopped', q: 'Look for and treat the cause. Have the convulsions stopped?', list: ['Brain infection: fever, stiff neck, headache, confusion', 'Alcohol withdrawal or drug ingestion', 'Trauma', 'Sodium disturbance or hypoglycaemia', 'Stroke or tumour: focal deficit', 'Known epilepsy'], opts: [['Yes', 'eStop'], ['No', 'eSpec']] },
    eSpec: { title: 'Refer to a specialist', tone: 'warn', items: ['The person needs further diagnostic evaluation.', 'Keep monitoring breathing, blood pressure and heart rhythm.'] },
    eStop: { title: 'Convulsion stopped: assess', tone: 'go', items: ['Keep the person on the side until awake.', 'Go to the assessment.'], next: [['Start the assessment', 'a1']] },

    a1: { short: 'Longer than 1 to 2 minutes', q: 'Did the convulsive movements last longer than 1 to 2 minutes?', opts: [['Yes', 'a2'], ['No', 'rUnl']] },
    a2: { short: 'Two or more features', q: 'Were at least 2 of these present?', list: ['Loss of or impaired consciousness', 'Stiffness or rigidity', 'Bitten or bruised tongue, or injury', 'Incontinence', 'Afterwards: fatigue, drowsiness, confusion, abnormal behaviour, headache, muscle aches or one-sided weakness'], opts: [['Yes', 'a3'], ['No', 'rUnl']] },
    rUnl: { title: 'Convulsive seizures unlikely', tone: 'stop', items: ['Think of **syncope** (pallor, sweating, vision darkening first) and **pseudoseizures** (stress trigger, non-rhythmic jerking, rapid recovery).', 'Consult a specialist if episodes recur.', 'Follow up in **3 months**.'], links: [['Other significant complaints', '#/m/oth']] },
    a3: { short: 'Young child with fever', q: 'Is this a child aged 6 months to 6 years with a fever?', opts: [['Yes', 'a3f'], ['No', 'a4']] },
    a3f: { short: 'Complex features', q: 'Was the seizure focal, longer than 15 minutes, or repeated in this illness?', opts: [['Yes, any', 'rCfs'], ['None', 'rSfs']] },
    rCfs: { title: 'Complex febrile seizure', tone: 'warn', items: ['**Refer to hospital for admission.**'] },
    rSfs: { title: 'Simple febrile seizure', items: ['Look for the cause of the fever (local IMCI guidelines).', 'Check for other acute causes too: **stiff neck** (meningitis), **head injury, hypoglycaemia** or another metabolic problem, and drug ingestion. If any is present, treat it and refer to hospital.', '**Observe for 24 hours.**', 'No antiepileptic treatment.'] },
    a4: { short: 'Acute cause', q: 'Is there an acute cause?', list: ['Fever, headache, confusion or stiff neck', 'Head injury', 'Metabolic problem, such as hypoglycaemia or hyponatraemia', 'Alcohol or drug intoxication or withdrawal'], opts: [['Yes', 'rAcute'], ['No', 'a5']] },
    rAcute: { title: 'Treat the acute cause', tone: 'warn', items: ['Evaluate and treat the medical condition.', '**Refer to hospital** if possible for head injury, meningitis or a metabolic abnormality.', '**No antiepileptic medicine needed.**', 'Follow up in **3 months** for possible epilepsy.'] },
    a5: { short: 'Two seizures, two days, past year', q: 'Have there been at least two seizures on two different days in the past year?', opts: [['Yes', 'a6'], ['No', 'rNot']] },
    rNot: { title: 'Criteria for epilepsy not met', tone: 'stop', items: ['**No maintenance medicine.**', 'Follow up in **3 months** and reassess.'] },
    a6: { short: 'Possible underlying cause', q: 'Epilepsy is likely. Examine for focal deficits. Is there a history of any of these?', list: ['Birth asphyxia or trauma', 'Head injury', 'Brain infection', 'Family history of seizures'], opts: [['Yes', 'rRefer'], ['No', 'a7']] },
    rRefer: { title: 'Refer to a specialist for the cause', tone: 'warn', items: ['The referral is to evaluate the cause. **Continue the assessment meanwhile.**'], next: [['Continue', 'a7']] },
    a7: { short: 'Imminent suicide risk', q: 'Check for depression, substance use and, in the young, behavioural disorders. Is there an imminent risk of suicide?', opts: [['Yes', 'rSui'], ['No', 'm1']] },
    rSui: { title: 'Manage the suicide risk first', tone: 'warn', items: ['Assess and manage imminent risk with the **Self-harm and suicide module (SUI)** before continuing.'], links: [['Self-harm and suicide', '#/m/sui/helper']], next: [['Risk managed: go to the protocol', 'm1']] },

    m1: { title: 'Protocol: epilepsy', items: ['**Psychoeducation** for the person and carers', 'Start **one** antiepileptic medicine', '**Promote functioning** in daily life', 'Regular **follow-up**'], links: [['Psychosocial interventions', '#/m/epi/guide/psychosocial']], next: [['Choose a medicine', 'm2'], ['Go to follow-up', 'f1']] },
    m2: { short: 'Group', q: 'Which of these applies?', hint: 'If more than one applies, start with the first that fits, then come back for the others.', opts: [['Pregnant', 'mPreg'], ['Woman or girl who could become pregnant', 'mWom'], ['Person living with HIV', 'mHiv'], ['Child with a behavioural or developmental disorder', 'mKid'], ['None of these', 'm3']] },
    m3: { short: 'Seizure onset', q: 'What type of onset?', opts: [['Generalized', 'mGen'], ['Focal', 'mFoc'], ['Not clear', 'mUnk']] },
    mGen: { title: 'Generalized onset', items: ['First line: **lamotrigine, levetiracetam or valproic acid**, one medicine alone.', 'None available: **phenytoin or phenobarbital**.', 'First one fails: try **another first-line medicine alone**. Then refer.', 'No valproic acid in liver disease.'], note: 'This is EPI3.1 (strong, high certainty). The 2023 guideline gives no doses.', links: [['EPI3.1', '#/recs/EPI3.1'], ['Medicine table', '#/m/epi/guide/medicines']], next: [['Go to follow-up', 'f1']] },
    mFoc: { title: 'Focal onset', items: ['First line: **lamotrigine or levetiracetam**, one medicine alone.', 'Neither available: **carbamazepine**.', 'First one fails: try **another first-line medicine alone**.', 'None works: **lacosamide** as second line, and refer promptly if monotherapy is unsuccessful.'], note: 'This is EPI3.2 (strong, high certainty). The 2023 guideline gives no doses.', links: [['EPI3.2', '#/recs/EPI3.2'], ['Medicine table', '#/m/epi/guide/medicines']], next: [['Go to follow-up', 'f1']] },
    mUnk: { title: 'Seizure type not clear', items: ['**Levetiracetam** or **valproic acid** may be chosen: both work against all seizure types.', 'Carbamazepine can make some generalized seizures worse.', 'No valproic acid in liver disease.'], links: [['EPI3.1', '#/recs/EPI3.1']], next: [['Go to follow-up', 'f1']] },
    mWom: { title: 'Woman or girl of childbearing potential', tone: 'warn', items: ['**Lamotrigine or levetiracetam**, for both seizure types.', '**Valproic acid should not be used.**', 'One medicine, at the **minimum effective dose**.', '**Folate 5 mg a day.**', 'Some antiepileptics weaken **hormonal birth control**.', 'Living with HIV too: check interactions with the antiretroviral regimen, and avoid phenytoin and carbamazepine when possible.', 'Already on valproic acid: effective contraception and specialist review. **Do not stop it suddenly.**'], links: [['EPI4.1', '#/recs/EPI4.1'], ['Special populations', '#/m/epi/guide/special']], next: [['Go to follow-up', 'f1']] },
    mPreg: { title: 'Pregnant', tone: 'warn', items: ['Consult a **specialist**.', '**Avoid polytherapy** and valproic acid.', 'Never stop suddenly. Always **taper**.', '**Folate 5 mg a day.**', 'Deliver **in hospital**. Newborn: **vitamin K 1 mg i.m.**', 'Living with HIV too: check interactions with the antiretroviral regimen, and avoid phenytoin and carbamazepine when possible.', 'First convulsion in the second half of pregnancy: suspect **eclampsia**.'], note: 'Major birth defects were not significantly raised with lamotrigine or levetiracetam. After delivery, standard breastfeeding advice applies (EPI4.2).', links: [['EPI4.1', '#/recs/EPI4.1'], ['EPI4.2', '#/recs/EPI4.2']], next: [['Go to follow-up', 'f1']] },
    mHiv: { title: 'Person living with HIV', tone: 'warn', items: ['Check interactions with the **antiretroviral regimen**.', '**Valproate** is preferred in the 2016 guide: fewer interactions. Not in women and girls of childbearing potential.', '**Avoid phenytoin and carbamazepine** when possible.'], links: [['Special populations', '#/m/epi/guide/special']], next: [['Choose by seizure type', 'm3']] },
    mKid: { title: 'Child with a behavioural or developmental disorder', tone: 'warn', items: ['**Avoid phenobarbital** if there is a behavioural disorder.', 'Manage the other condition with the child and adolescent module (CMH).', 'Doses are **per kilogram**: check the table.'], links: [['Medicine table', '#/m/epi/guide/medicines'], ['Child and adolescent module', '#/m/cmh']], next: [['Choose by seizure type', 'm3']] },

    f1: { short: 'More than 50% fewer convulsions', q: 'Have convulsions dropped by more than 50%?', hint: 'See the person every 3 to 6 months, and more often if not improving.', opts: [['Yes', 'fMon'], ['No', 'f2']] },
    f2: { short: 'Reason', q: 'What best describes the situation?', opts: [['Medicine not taken regularly', 'fAdh'], ['Taken regularly, dose below the maximum, no adverse effects', 'fUp'], ['At the maximum dose, or adverse effects limit it', 'fSw'], ['Already switched, still poor', 'fRef']] },
    fAdh: { title: 'Work on adherence', items: ['Find out why doses are missed, including supply and cost.', 'Repeat the message that regular medicine controls most epilepsy.', 'See the person more often.'], next: [['Monitor treatment', 'fMon']] },
    fUp: { title: 'Raise the dose', items: ['Increase as needed, up to the **maximum**, if there are no adverse effects.', 'See the person more often.'], links: [['Medicine table', '#/m/epi/guide/medicines']], next: [['Monitor treatment', 'fMon']] },
    fSw: { title: 'Consider switching', items: ['Bring the new medicine to its **optimum dose first**.', 'Then **slowly** stop the old one.', 'Idiosyncratic reaction (allergy, bone marrow depression, liver failure): **switch**. Severe reactions need urgent care.'], next: [['Choose a medicine', 'm2'], ['Monitor treatment', 'fMon']] },
    fRef: { title: 'Review the diagnosis and refer', tone: 'warn', items: ['Think again about **syncope** and **pseudoseizures**.', '**Refer to a specialist.**'] },
    fMon: { title: 'Monitor at every contact', items: ['Drowsiness, nystagmus, double vision, ataxia: the **dose is too high**.', 'Allergy, bone marrow depression, liver failure: **switch**.', 'New **depression or anxiety**.', '**Considering pregnancy**, or a new medicine that may interact: consult a specialist.', 'Psychoeducation, and night-time safety if seizures come from sleep.'], next: [['Next: time to stop medicine?', 'f3']] },
    f3: { short: 'Seizure free for several years', q: 'Has the person been free of convulsions for several years?', hint: 'The guide reviews for stopping once seizure free for at least 2 years.', opts: [['Yes', 'fStop'], ['No', 'fCont']] },
    fStop: { title: 'Discuss stopping', items: ['Weigh the risk of recurrence. It is **higher after head injury, stroke or brain infection**.', 'If the person agrees, reduce **gradually over 2 months**.', 'Watch closely for recurrence.'] },
    fCont: { title: 'Continue treatment', items: ['Keep the **lowest dose that controls seizures**.', 'Review again once seizure free for at least **2 years**.'] }
  }
});

MG.add('epi', 'cards', {
  core: [
    { id: 'k01', tag: 'Definition', q: 'How does the guide define epilepsy?', a: 'A chronic, noncommunicable disorder of the brain with recurrent unprovoked seizures.' },
    { id: 'k02', tag: 'Scope', q: 'Which type of epilepsy does the module cover, and why does it matter more?', a: 'Convulsive epilepsy. It carries more stigma and higher morbidity and mortality.' },
    { id: 'k03', tag: 'Emergency', q: 'What are the first steps for a convulsing person?', a: 'Stabilize head and neck if injury is possible; ABCs; vital signs; time the convulsion; safe place on the side; i.v. line. Do not leave the person or put anything in the mouth.' },
    { id: 'k04', tag: 'Emergency', q: 'When is the second emergency dose given, and what is the limit?', a: 'If the convulsion has not stopped within 10 minutes of the first dose. Never more than 2 doses.' },
    { id: 'k05', tag: 'Status', q: 'When is status epilepticus likely?', a: 'Convulsions continue after 2 doses of emergency medicine, or there is no recovery between convulsions.' },
    { id: 'k06', tag: 'Protocol', q: 'What are the three parts of the epilepsy protocol?', a: 'Psychoeducation, an antiepileptic medicine, and promoting functioning in daily activities.' },
    { id: 'k07', tag: 'Carers', q: 'What should carers do during a convulsion at home?', a: 'Lay the person on the side, check breathing, and stay until the person wakes. Nothing in the mouth, and no restraint.' },
    { id: 'k08', tag: 'Carers', q: 'When should carers get medical help?', a: 'Trouble breathing during a convulsion, a convulsion longer than 5 minutes, or not waking up afterwards.' },
    { id: 'k09', tag: 'Daily life', q: 'Which activities should a person with epilepsy avoid?', a: 'Cooking on open fires, swimming alone, work with heavy machinery, excess alcohol and recreational substances, too little sleep, and flashing lights.' },
    { id: 'k10', tag: 'Follow-up', q: 'How often is follow-up, and what counts as a good response?', a: 'Every 3 to 6 months. More than 50% fewer convulsions.' },
    { id: 'k11', tag: 'Follow-up', q: 'Response is poor. What is the order of steps?', a: 'Check adherence; raise the dose to the maximum if tolerated; switch; then review the diagnosis and refer.' },
    { id: 'k12', tag: 'Stopping', q: 'When and how is medicine stopped?', a: 'After several years free of convulsions (at least 2), if the person agrees, over 2 months with close monitoring. Recurrence is more likely after head injury, stroke or brain infection.' }
  ],
  recs: [
    { id: 'r01', tag: 'EPI1', q: 'Which five i.v. medicines does EPI1 name for established status epilepticus in adults?', a: 'Fosphenytoin, phenytoin, levetiracetam, phenobarbital and valproic acid, after two doses of benzodiazepines.', why: 'Conditional, low certainty. Availability and monitoring decide.' },
    { id: 'r02', tag: 'EPI2', q: 'How does EPI2 for children differ from EPI1?', a: 'Same five medicines, with moderate certainty instead of low. I.v. levetiracetam should be considered if available because of its better safety profile.', why: 'Conditional recommendation.' },
    { id: 'r03', tag: 'EPI3.1', q: 'What is first line for generalized onset seizures?', a: 'Lamotrigine, levetiracetam or valproic acid as monotherapy. In women and girls of childbearing potential, lamotrigine or levetiracetam only.', why: 'Strong, high certainty.' },
    { id: 'r04', tag: 'EPI3.1', q: 'No first-line medicine is available for generalized seizures. What can be considered?', a: 'Phenytoin or phenobarbital, as monotherapy.', why: 'Part of EPI3.1.' },
    { id: 'r05', tag: 'EPI3.2', q: 'What is first line for focal onset seizures, and what are the next options?', a: 'Lamotrigine or levetiracetam. Carbamazepine if neither is available. Lacosamide as second-line monotherapy if none of the first-line medicines works.', why: 'Strong, high certainty.' },
    { id: 'r06', tag: 'EPI3', q: 'The first monotherapy fails. What does the 2023 guideline say?', a: 'Try an alternative first-line monotherapy. If monotherapy is unsuccessful, refer promptly to a specialist.' },
    { id: 'r07', tag: 'EPI4.1', q: 'Which medicines should be offered to women and girls of childbearing potential?', a: 'Lamotrigine or levetiracetam, for both generalized and focal onset seizures, as monotherapy at the minimum effective dose. Not valproic acid.', why: 'Strong, although certainty is very low, because of the high risk of harm to the baby.' },
    { id: 'r08', tag: 'EPI4.2', q: 'What does the 2023 guideline say about breastfeeding on antiseizure medicine?', a: 'Standard breastfeeding recommendations remain appropriate for the eight medicines reviewed.', why: 'Strong, very low certainty. The 2016 guide preferred carbamazepine.' },
    { id: 'r09', tag: 'EPI5', q: 'What does EPI5 recommend?', a: 'Nocturnal supervision should be considered to prevent sudden unexpected death in epilepsy (SUDEP).', why: 'New in 2023. Conditional, very low certainty.' },
    { id: 'r10', tag: 'EPI5', q: 'What counts as nocturnal supervision?', a: 'A person at least 10 years old and of normal intelligence in the bedroom, regular checks through the night, or a listening device.' }
  ],
  dx: [
    { id: 'd01', tag: 'Step 1', q: 'Which two conditions make a convulsive seizure likely?', a: 'Convulsive movements longer than 1 to 2 minutes, and at least 2 associated features.' },
    { id: 'd02', tag: 'Step 1', q: 'List the features that count in step 1.', a: 'Loss of or impaired consciousness; stiffness; tongue bite or injury; incontinence; and after-effects such as fatigue, confusion, headache, muscle aches or one-sided weakness.' },
    { id: 'd03', tag: 'Syncope', q: 'What suggests syncope?', a: 'Flushing, sweating, pallor or darkening vision before the episode. Mild shaking can come at the end.' },
    { id: 'd04', tag: 'Pseudoseizure', q: 'What suggests a pseudoseizure?', a: 'A stress trigger, a prolonged episode, non-rhythmic jerking, closed eyes, pelvic thrusting, and rapid return to baseline.' },
    { id: 'd05', tag: 'Acute cause', q: 'Which acute causes do you look for in step 2?', a: 'Brain infection, head injury, metabolic problems such as hypoglycaemia or hyponatraemia, and alcohol or drug intoxication or withdrawal.' },
    { id: 'd06', tag: 'Febrile', q: 'What age range applies to febrile seizures in the guide?', a: '6 months to 6 years, with a fever.' },
    { id: 'd07', tag: 'Febrile', q: 'What makes a febrile seizure complex, and what do you do?', a: 'Focal, longer than 15 minutes, or repeated in the same illness. Refer to hospital for admission.' },
    { id: 'd08', tag: 'Febrile', q: 'How is a simple febrile seizure managed?', a: 'Look for the cause of the fever, observe for 24 hours, and give no antiepileptic treatment.' },
    { id: 'd09', tag: 'Criteria', q: 'What is the threshold for epilepsy?', a: 'At least two seizures on two different days in the past year, without an acute cause.' },
    { id: 'd10', tag: 'Eclampsia', q: 'Which woman with a convulsion has suspected eclampsia?', a: 'One who is past mid-pregnancy, or who delivered within the last week, and has never had epilepsy.' },
    { id: 'd11', tag: 'Concurrent', q: 'Which MNS conditions are more common in people with epilepsy?', a: 'Depression and substance use disorders. Children and adolescents may have mental and behavioural disorders.' }
  ],
  pharm: [
    { id: 'p01', tag: 'Emergency', q: 'Diazepam for a convulsion: adult and child dose?', a: 'mhGAP: adult 10 mg, rectally or i.v. Child 1 mg per year of age. For a child, WHO\'s Pocket Book and MSF go by weight: 0.5 mg/kg rectally, and 0.25 (Pocket Book) or 0.2 to 0.3 mg/kg (MSF) i.v.' },
    { id: 'p02', tag: 'Emergency', q: 'Midazolam for a convulsion: route and dose?', a: 'Buccal or intranasal. Adult 5 to 10 mg, child 0.2 mg/kg.' },
    { id: 'p03', tag: 'Emergency', q: 'Lorazepam for a convulsion: dose?', a: 'I.v. Adult 4 mg, child 0.1 mg/kg.' },
    { id: 'p04', tag: 'Eclampsia', q: 'Which medicines and doses does the guide give for eclampsia?', a: 'Magnesium sulphate 10 g i.m. If diastolic is above 110 mmHg, hydralazine 5 mg i.v. slowly, every 30 minutes until 90 or below, maximum 20 mg.' },
    { id: 'p05', tag: 'Status', q: 'I.v. valproic acid in status epilepticus: dose?', a: '20 mg/kg once, maximum 1 g. 2016: over 30 minutes. 2023: within 10 minutes.' },
    { id: 'p06', tag: 'Status', q: 'I.v. phenytoin in status epilepticus: dose and precaution?', a: '15 to 20 mg/kg, maximum 1 g, over 60 minutes (2016) or 20 minutes (2023), on a good i.v. line separate from diazepam.' },
    { id: 'p07', tag: 'Status', q: 'Phenobarbital in status epilepticus: dose and main risk?', a: '15 to 20 mg/kg i.v., maximum 1 g, at 100 mg per minute (2016) or over 20 minutes (2023), or i.m. at the same dose if there is no i.v. access. Respiratory depression, especially after benzodiazepines.' },
    { id: 'p08', tag: 'Carbamazepine', q: 'Carbamazepine for epilepsy: adult dose?', a: 'Start 100 to 200 mg daily in 2 to 3 doses, up by 200 mg a week, maximum 1400 mg daily.' },
    { id: 'p09', tag: 'Carbamazepine', q: 'Carbamazepine: serious side-effects?', a: 'Liver toxicity, cardiac conduction delay and low sodium.' },
    { id: 'p10', tag: 'Phenobarbital', q: 'Phenobarbital: adult dose and contraindication?', a: 'Start 60 mg daily in 1 to 2 doses. If seizures go on, 120 mg after 2 weeks, then 180 mg (the maximum) after 2 more months. Contraindicated in acute intermittent porphyria.', why: 'These are the steps in WHO\'s 2010 edition. The 2016 guide prints increases of 2.5 to 5 mg a week, probably a misprint.' },
    { id: 'p11', tag: 'Phenytoin', q: 'Phenytoin: adult dose?', a: 'Start 150 to 200 mg daily in 2 doses, maximum 400 mg daily. Steps: 50 mg every 3 to 4 weeks (2016), or 25 to 30 mg at a time (2010).', why: 'Small increases of phenytoin can raise the blood level a lot. The 2010 line on 25 to 30 mg names no age group.' },
    { id: 'p12', tag: 'Phenytoin', q: 'Phenytoin: which side-effects are characteristic?', a: 'Gum hypertrophy, nystagmus, ataxia, slurred speech, acne, polyneuropathy, and more suicidal ideation.' },
    { id: 'p13', tag: 'Valproate', q: 'Sodium valproate for epilepsy: adult dose?', a: 'Start 400 mg daily in 2 doses, up by 500 mg a week, maximum 3000 mg daily.', why: 'Not in women and girls of childbearing potential (EPI4.1).' },
    { id: 'p14', tag: 'Valproate', q: 'Sodium valproate: serious side-effects?', a: 'Liver failure, thrombocytopenia, leucopenia, haemorrhagic pancreatitis, and hyperammonaemic encephalopathy.' },
    { id: 'p19', tag: 'Children', q: 'Phenobarbital by mouth in a child: weekly increase and maximum?', a: 'Up by 1 to 2 mg/kg a day each week, as tolerated, to a maximum of 6 mg/kg a day. The 2016 guide prints "6 mg daily"; the 2010 edition confirms 6 mg/kg a day.' },
    { id: 'p20', tag: 'Children', q: 'Phenytoin by mouth in a child: how do the 2016 and 2010 WHO guides raise the dose?', a: '2016: by 5 mg/kg a day every 3 to 4 weeks. 2010: by 25 to 30 mg at a time, with a maintenance dose of 3 to 8 mg/kg a day. Maximum in both: 300 mg a day.', why: 'Small increases of phenytoin can raise the blood level a lot. One 2016 step can pass the 2010 range.' },
    { id: 'p21', tag: 'Emergency', q: 'I.v. glucose for an adult who is convulsing: what do WHO, MSF and the American Epilepsy Society give?', a: 'WHO mhGAP: 5 ml of 50%. MSF: 1 ml/kg of 50%, over 3 to 5 minutes. American Epilepsy Society: 50 ml of 50%, after thiamine 100 mg i.v.', why: 'WHO\'s volume holds only 2.5 g of glucose and is probably too small. The other two are for low blood sugar. Follow your hospital\'s protocol.' },
    { id: 'p22', tag: 'Emergency', q: 'Rectal diazepam for a convulsing child: what do mhGAP, WHO\'s Pocket Book and MSF give?', a: 'mhGAP: 1 mg per year of age. Pocket Book: 0.5 mg/kg. MSF: 0.5 mg/kg, maximum 10 mg. No more than 2 doses in any of them.', why: 'The gap is widest in the youngest children. Have a bag and mask ready, and follow your hospital\'s protocol.' },
    { id: 'p23', tag: 'Emergency', q: 'I.v. diazepam for a convulsing child: what do mhGAP, WHO\'s Pocket Book and MSF give?', a: 'mhGAP: 1 mg per year of age. Pocket Book: 0.25 mg/kg, as the second dose. MSF: 0.2 to 0.3 mg/kg, maximum 10 mg, slowly over 3 to 5 minutes.', why: 'About half the rectal dose per kg. mhGAP gives less in infants and toddlers. Have a bag and mask ready, and follow your hospital\'s protocol.' },
    { id: 'p24', tag: 'Status', q: 'Status epilepticus: which i.v. medicines go in within 10 minutes and which over 20, in the 2023 guideline?', a: 'Within 10 minutes: fosphenytoin, levetiracetam and valproic acid. Over 20 minutes: phenytoin and phenobarbital.', why: 'The 2016 guide gives valproic acid over 30 minutes, phenytoin over 60, and phenobarbital at 100 mg per minute.' },
    { id: 'p15', tag: 'Children', q: 'Child starting doses by mouth: carbamazepine, phenobarbital, phenytoin, valproate?', a: 'Carbamazepine 5 mg/kg; phenobarbital 2 to 3 mg/kg; phenytoin 3 to 4 mg/kg; valproate 15 to 20 mg/kg. All daily, in divided doses.' },
    { id: 'p16', tag: 'Pregnancy', q: 'Which supplement goes to all women of childbearing age with epilepsy, and what does the newborn get?', a: 'Folate 5 mg a day for the woman. Vitamin K 1 mg i.m. for the newborn.' },
    { id: 'p17', tag: 'HIV', q: 'Which antiepileptics are avoided in people living with HIV, and why?', a: 'Phenytoin and carbamazepine, when possible, because of interactions with antiretrovirals.' },
    { id: 'p18', tag: 'Side-effects', q: 'How do you respond to a dose-related effect and to an idiosyncratic reaction?', a: 'Dose-related (drowsiness, nystagmus, double vision, ataxia): reduce the dose. Idiosyncratic (allergy, bone marrow depression, liver failure): switch.' }
  ],
  cases: [
    { id: 'c01', tag: 'Emergency', q: 'A 30-year-old man has been convulsing for 6 minutes at a rural clinic. Nobody can place an i.v. line. What do you give?', choices: ['Diazepam 10 mg rectally', 'Phenytoin 15 mg/kg i.m., then transfer', 'Diazepam 10 mg by mouth between the teeth', 'Nothing until an i.v. line is placed at the hospital'], answer: 0, why: 'Without i.v. access the guide uses rectal diazepam 10 mg, or buccal or intranasal midazolam 5 to 10 mg. Nothing goes in the mouth of a convulsing person except buccal midazolam placed in the cheek.' },
    { id: 'c02', tag: 'Eclampsia', q: 'A woman who gave birth 3 days ago has a convulsion. She has never had one before. Her blood pressure is 170/115. What is the first medicine?', choices: ['Diazepam 10 mg i.v.', 'Valproic acid 20 mg/kg i.v.', 'Magnesium sulphate 10 g i.m.', 'Levetiracetam, as she is of childbearing potential'], answer: 2, why: 'Within 1 week post partum with no past epilepsy, suspect eclampsia. She also needs hydralazine, since diastolic is above 110 mmHg, and urgent referral.' },
    { id: 'c03', tag: 'Status', q: 'A 40-year-old man is still convulsing in the emergency room after two doses of i.v. diazepam. He is on oxygen. What comes next?', choices: ['A third dose of diazepam, then observe', 'One i.v. antiseizure medicine, such as phenytoin', 'Oral carbamazepine through a tube, at the maximum daily dose', 'Wait 30 minutes, as most convulsions stop without treatment'], answer: 1, why: 'Convulsions after two doses mean status epilepticus. One i.v. medicine is given: phenytoin, phenobarbital or valproic acid, with levetiracetam and fosphenytoin added in 2023. No third benzodiazepine dose.' },
    { id: 'c04', tag: 'Febrile seizure', q: 'A 2-year-old with an ear infection had one generalized convulsion lasting 3 minutes. She is now alert, with no stiff neck. What does the guide advise?', choices: ['Admission and a lumbar puncture for every febrile seizure', 'Phenobarbital daily until she is 6 years old', 'Rectal diazepam at every fever', 'Treat the cause and observe for 24 hours'], answer: 3, why: 'Not focal, under 15 minutes and single: a simple febrile seizure. No antiepileptic treatment is needed.' },
    { id: 'c05', tag: 'Diagnosis', q: 'A 24-year-old man had one unprovoked convulsion last week, with tongue bite and confusion after it. Examination is normal and there is no acute cause. What is the plan?', choices: ['Start levetiracetam for life, because it is safer than the older medicines', 'No maintenance medicine, and review in 3 months', 'Start carbamazepine for 2 years', 'Refer him for psychotherapy'], answer: 1, why: 'He had a convulsive seizure but does not meet the threshold of two seizures on two different days in the past year.' },
    { id: 'c06', tag: 'Look-alikes', q: 'A 19-year-old has spells after arguments at home. She jerks irregularly for 20 minutes with her eyes closed, then talks normally at once. What is most likely?', choices: ['Pseudoseizures', 'Status epilepticus, since the spell lasts more than 5 minutes', 'Syncope from low blood pressure', 'Focal epilepsy with secondary spread'], answer: 0, why: 'A stress trigger, prolonged non-rhythmic jerking, closed eyes and rapid recovery fit pseudoseizures. The guide sends you to Other significant complaints.' },
    { id: 'c07', tag: 'Valproic acid', q: 'A 17-year-old girl has generalized epilepsy. She says that she is not sexually active. Lamotrigine, levetiracetam and valproic acid are all in stock. Which plan fits the 2023 guideline?', choices: ['Valproic acid, since she is not sexually active now', 'Valproic acid with folate 5 mg', 'Levetiracetam or lamotrigine, alone', 'Levetiracetam with lamotrigine from the start, for faster control'], answer: 2, why: 'EPI4.1 turns on childbearing potential, not on current sexual activity. Valproic acid should not be used, and treatment starts with one medicine.' },
    { id: 'c08', tag: 'Focal seizures', q: 'A 50-year-old man has focal onset epilepsy. Your pharmacy stocks carbamazepine, phenobarbital and phenytoin only. What do you choose?', choices: ['Phenobarbital, because it is cheap', 'Phenytoin, because it is broad spectrum', 'No medicine until levetiracetam arrives', 'Carbamazepine'], answer: 3, why: 'EPI3.2 names carbamazepine as the alternate first-line medicine for focal onset seizures when neither lamotrigine nor levetiracetam is available.' },
    { id: 'c09', tag: 'Side-effects', q: 'A man on phenytoin 400 mg daily is free of seizures, but is unsteady, sees double and has nystagmus. What does this mean?', choices: ['An allergic reaction; stop phenytoin today', 'The dose is too high for him', 'A new brain tumour; add carbamazepine', 'Expected effects that need no action while seizures are controlled'], answer: 1, why: 'Drowsiness, nystagmus, double vision and ataxia are dose-related. The dose is lowered. An idiosyncratic reaction, such as allergy or liver failure, needs a switch.' },
    { id: 'c10', tag: 'Follow-up', q: 'After 4 months on levetiracetam taken every day at the maximum dose, a man still has as many convulsions as before. What is the next step?', choices: ['Add phenobarbital and phenytoin together', 'Stop levetiracetam today and start lamotrigine tomorrow', 'Continue unchanged for 2 years, since response can be slow', 'Bring a second first-line medicine to its optimum dose, then slowly stop levetiracetam'], answer: 3, why: 'Adherence and dose are already adequate, so switching is next. The new medicine reaches its optimum dose before the first is withdrawn slowly.' },
    { id: 'c11', tag: 'SUDEP', q: 'The parents of a 15-year-old with convulsions during sleep ask how to lower the risk of sudden death. Which advice matches the 2023 guideline?', choices: ['Someone in the bedroom at night, or a listening device', 'Restrain his arms loosely at bedtime', 'A padded spoon by the bed to place between his teeth', 'Double his evening dose on tiring days'], answer: 0, why: 'EPI5 says that nocturnal supervision should be considered, especially with convulsive seizures from sleep. Nothing goes in the mouth, and restraint is not used.' },
    { id: 'c12', tag: 'Pregnancy', q: 'A woman with epilepsy has taken valproic acid for years. She tells you that she hopes to become pregnant next year. What is best?', choices: ['Stop valproic acid today', 'Continue it with folate, since seizures are controlled', 'Refer her to change to an alternative before conception', 'Add lamotrigine and keep the valproic acid through the pregnancy'], answer: 2, why: 'Every effort should be made to switch before conception, with specialist advice. She stays on effective contraception meanwhile. Sudden stopping can bring seizures back.' },
    { id: 'c13', tag: 'Emergency', q: 'A 4-year-old boy with known epilepsy has been convulsing for 7 minutes. There is no i.v. line, and the clinic has only diazepam. Which rectal dose does mhGAP print for him?', choices: ['0.4 mg', '10 mg, the same as an adult', '2 mg', '4 mg'], answer: 3, why: 'mhGAP gives 1 mg for each year of age. Other guides give more: at 4 years, WHO\'s Pocket Book for children and MSF both use 1.5 ml of the 10 mg in 2 ml ampoule, or 7.5 mg (0.5 mg/kg). Follow your hospital\'s protocol, with a bag and mask ready. If he is still convulsing 10 minutes later, give a second dose. Never give more than 2 doses; refer urgently.' },
    { id: 'c14', tag: 'Stopping', q: 'A 40-year-old man has had no seizures for 4 years on carbamazepine. His epilepsy began after a serious head injury. He asks to stop. What do you tell him?', choices: ['He can stop this week, as 4 years is long enough', 'After a head injury, medicine is always for life', 'Relapse is more likely after a head injury; if he still wants to stop, reduce slowly over 2 months', 'Change to phenobarbital first, then stop that'], answer: 2, why: 'Stopping can be discussed after at least 2 seizure-free years. Recurrence is more likely after head injury, stroke or brain infection. If he agrees, the dose comes down gradually over 2 months, with close follow-up.' },
    { id: 'c15', tag: 'HIV', q: 'A 45-year-old man who takes antiretroviral medicine has generalized epilepsy. His liver tests are normal. The pharmacy has carbamazepine, phenytoin and valproic acid. Which do you choose?', choices: ['Carbamazepine', 'Valproic acid', 'Phenytoin', 'Carbamazepine with phenytoin'], answer: 1, why: 'Valproic acid is preferred with antiretrovirals because it has fewer interactions, and it is first line for generalized seizures (EPI3.1). Phenytoin and carbamazepine are avoided when possible. In a woman of childbearing potential, valproic acid would be ruled out.' }
  ]
});
