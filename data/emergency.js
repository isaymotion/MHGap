/* Emergency cards (#/emergency): one screen that gathers the emergencies already written in the chapters.
   Nothing clinical is retyped here. Each part points at text that lives in a chapter file:
     ['epi', 'eIv']              items (and 2023 note) of a step helper node; optional third value replaces its title
     { sec: ['epi','emergency'], has: 'Still convulsing 10' }   the text block of a guide section that contains these words
     { sec: ['epi','status'], list: 0 }                         the nth bullet list of a guide section (add item: 0 for one bullet)
   see: { row: ['sub','emergency','Opioid overdose'] } takes the picture (second cell) from a guide table;
        { chart: 'Medically serious act' } takes the presentation from the Master Chart (ch-mc.js).
   first: a short caution shown above the steps.
   To change a dose or a step, edit the chapter; the card follows. tools/check_content.js checks every pointer. */
window.MG_EMERGENCY = [
  { group: 'Convulsions', cards: [
    { id: 'convulsion', title: 'Convulsing, or unresponsive and stiff', mod: 'epi', see: { chart: 'Status epilepticus' }, section: 'emergency',
      parts: [['epi', 'e1', 'At once'], ['epi', 'eNoIv'], ['epi', 'eIv'], { sec: ['epi', 'emergency'], has: 'Still convulsing 10', title: 'If it does not stop' }],
      first: 'Second half of pregnancy, or up to 1 week after delivery, with no past epilepsy: use the eclampsia card.' },
    { id: 'status', title: 'Status epilepticus', mod: 'epi', see: { sec: ['epi', 'status'], list: 0 }, section: 'status',
      parts: [['epi', 'eSe'], { sec: ['epi', 'status'], list: 1, title: 'If it does not stop, and the cause' }] },
    { id: 'eclampsia', title: 'Eclampsia', mod: 'epi', see: { text: 'A convulsion in the second half of pregnancy, or up to 1 week after delivery, with no past epilepsy.' }, section: 'emergency',
      parts: [['epi', 'e1', 'At once'], ['epi', 'eEcl']] }
  ] },
  { group: 'Self-harm and suicide', hotlines: true, cards: [
    { id: 'self-harm', title: 'Medically serious act of self-harm', mod: 'sui', see: { chart: 'Medically serious act' }, section: 'serious',
      first: 'Pesticide poisoning: use the next card. Once medically stable, assess the suicide risk (step 2). Keep regular contact and follow up.',
      parts: [['sui', 'eSer', 'At once'], ['sui', 'eCare']] },
    { id: 'pesticide', title: 'Pesticide poisoning', mod: 'sui', see: { text: 'Acute pesticide poisoning. First ask whether this facility has the skills and resources to treat it.' }, section: 'pesticide',
      first: 'If this was self-harm, never leave the person alone, remove means, and assess the suicide risk once medically stable.',
      parts: [{ sec: ['sui', 'pesticide'], list: 0, title: 'The facility needs' }, ['sui', 'eTreat', 'It has all of these: treat here'], ['sui', 'eTrans', 'It does not: transfer immediately']] },
    { id: 'imminent', title: 'Imminent risk of self-harm or suicide', mod: 'sui', see: { chart: 'Imminent risk' }, section: 'imminent',
      first: 'Injured, poisoned, drowsy or unconscious: treat that first, with the card for a medically serious act. After Protocol 2, go on to assessment steps 3 to 5.',
      parts: [['sui', 'rImm', 'Protocol 2']] }
  ] },
  { group: 'Agitation', cards: [
    { id: 'agitation', title: 'Agitated or aggressive', mod: 'psy', see: { text: 'Agitated or aggressive behaviour, whatever the cause. Attempt to communicate, and look for the cause.' }, section: 'agitation',
      parts: [['psy', 'rAgit', 'Assess while you talk'], { sec: ['psy', 'agitation'], list: 0, item: 0, title: 'After haloperidol' }],
      first: 'Do not give diazepam to a person who is already sedated. Stimulant intoxication: WHO prints two diazepam doses, and both are listed below. Follow your hospital\'s protocol, and see the stimulant card.' }
  ] },
  { group: 'Alcohol and drugs', cards: [
    { id: 'overdose', title: 'Sedated: overdose or intoxication', mod: 'sub', see: { sec: ['sub', 'sedated'], has: 'Suspect sedative intoxication' }, section: 'sedated',
      first: 'Do not give diazepam or morphine to a person who is sedated.',
      parts: [['sub', 'eAbc', 'At once'], ['sub', 'eSup', 'Barely responsive, or in respiratory failure'], ['sub', 'eOp', 'Pinpoint pupils: suspect opioid overdose'], ['sub', 'eNorm', 'Normal pupils: opioid overdose less likely'], ['sub', 'eObs', 'Response within 2 minutes: observe for 1 to 2 hours'], ['sub', 'eSec', 'No response within 2 minutes: give a second dose']] },
    { id: 'withdrawal', title: 'Alcohol or sedative withdrawal', mod: 'sub', see: { row: ['sub', 'emergency', 'Alcohol or other sedative withdrawal'] }, section: 'agitated',
      first: 'Hepatic encephalopathy, gastrointestinal bleeding, head injury or another serious medical problem: transfer to hospital at once. Take great care with diazepam in hepatic encephalopathy or respiratory disease.',
      parts: [['sub', 'eWd'], ['sub', 'eWdH', 'Seizures, delirium or a serious medical problem: hospital immediately']] },
    { id: 'delirium', title: 'Withdrawal delirium', mod: 'sub', see: { row: ['sub', 'emergency', 'Delirium'] }, section: 'confused',
      parts: [['sub', 'eDel']],
      first: 'Exclude a medical cause first: head trauma, hypoglycaemia, infection, hepatic encephalopathy, stroke. Heavy drinker: thiamine before any glucose.' },
    { id: 'wernicke', title: 'Wernicke\'s encephalopathy', mod: 'sub', see: { row: ['sub', 'confused', 'Wernicke'] }, section: 'confused',
      parts: [['sub', 'eWer']] },
    { id: 'stimulant', title: 'Stimulant intoxication', mod: 'sub', see: { row: ['sub', 'emergency', 'Stimulant intoxication'] }, section: 'agitated',
      parts: [['sub', 'eStim']] },
    { id: 'opioid-withdrawal', title: 'Acute opioid withdrawal', mod: 'sub', see: { text: 'Stopped opioids: dilated pupils, muscle aches, cramps, nausea, diarrhoea, runny eyes and nose, anxiety, restlessness.' }, section: 'agitated',
      parts: [['sub', 'eOw']] }
  ] }
];
