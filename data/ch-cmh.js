/* Chapter 6: Child and adolescent mental and behavioural disorders (CMH).
   Sources: mhGAP Intervention Guide version 2.0 (WHO, 2016), pages 69 to 92, written in the app's own words;
   mhGAP guideline, 3rd edition (WHO, 2023), section 3.3 (CAMH1 to CAMH4). Beyond mhGAP panels name their own source. */
MG.add('cmh', 'guide', {
  source: 'mhGAP Intervention Guide 2.0, Child and adolescent mental and behavioural disorders (pages 69 to 92), and mhGAP guideline 2023, section 3.3 (pages 28 to 45)',
  objectives: [
    'Sort a child\'s problem into developmental, behavioural or emotional, knowing that they often overlap.',
    'Walk through the seven assessment steps, including the home and the school.',
    'Tell ordinary tantrums, defiance and fears from a disorder, by age.',
    'Recognize the red flags for maltreatment and act on them.',
    'Choose the right protocol out of six, and know which ones never use medicine.',
    'State the only two medicines in this module, who may get them, and how they are monitored.',
    'Apply the 2023 changes: age limits for antidepressants, no medicine for anxiety, and new psychosocial interventions.'
  ],
  sections: [
    { id: 'overview', title: 'Overview', body: [
      'The module covers three groups. Children often have symptoms from **more than one**.',
      { table: { head: ['Group', 'What it covers', 'Key idea'], rows: [
        ['**Developmental**', '**Intellectual disability** and **autism spectrum disorders**', 'Childhood onset, delay or impairment in functions tied to brain maturation, and a **steady course**, not remissions and relapses'],
        ['**Behavioural**', '**ADHD** and **conduct disorders**', 'Such behaviour is very common. Diagnose only with **moderate to severe impairment in multiple settings**'],
        ['**Emotional**', 'Raised **anxiety, depression, fear and somatic symptoms**', 'Among the leading mental health causes of disease burden in young people']
      ] } },
      'Home, school and social surroundings shape how a child feels and functions. Looking for **stressors** and for **supports** is part of every assessment and every plan.',
      { title: 'Two words that matter', tip: 'The guide separates a **problem** (with behaviour or emotions) from a **disorder**. A problem gets advice and support. A disorder gets a fuller protocol. The difference is mainly **persistence, severity and impaired functioning**.' }
    ], check: [
      { q: 'Which disorders does the guide place under "developmental" and under "behavioural"?', a: 'Developmental: intellectual disability and autism spectrum disorders. Behavioural: ADHD and conduct disorders.' },
      { q: 'What course is typical of a developmental disorder?', a: 'A steady course, without the remissions and relapses of many other mental disorders.' }
    ] },

    { id: 'presentations', title: 'Common presentations by age', body: [
      'The child may come for a physical complaint. A **carer, teacher, or community worker** may raise the concern. Know the risk factors: **malnutrition, abuse or neglect, frequent illness, chronic disease** (such as HIV/AIDS) and **difficult birth**.',
      { table: { head: ['Age', 'Developmental', 'Emotional'], rows: [
        ['**Under 5**', 'Poor feeding, failure to thrive, poor motor tone, **late milestones**', 'Excessive crying, clinging, **freezing**, tantrums, extreme shyness, new wetting or soiling, thumb sucking, less play, poor sleep or eating'],
        ['**6 to 12**', 'Delay in **reading and writing**, and in **self-care** such as dressing and bathing', '**Unexplained physical symptoms** that recur, **school refusal**, extreme shyness, new wetting, soiling or thumb sucking'],
        ['**13 to 18**', 'Poor school performance, trouble understanding instructions, trouble with social interaction and change', '**Irritable**, easily annoyed or low mood, **anxiety or worry**, outbursts, trouble concentrating, falling grades, wanting to be alone'],
        ['**Any age**', 'Trouble with daily activities and instructions, oddities in communication, **restricted or repetitive** behaviour and interests', 'Excessive **fear or avoidance** of specific things, changed sleep and eating, less interest, oppositional or attention-seeking behaviour']
      ] } },
      '**Behavioural presentations (ages 4 to 18)**',
      { ul: [
        '**Overactivity:** running around, cannot stay seated, talks or moves without stopping',
        '**Inattention:** absent-minded, keeps leaving tasks unfinished',
        '**Impulsivity:** often acts without forethought',
        '**Behaviour that disturbs others:** unusually severe tantrums, cruelty, persistent disobedience, stealing',
        '**Sudden change** in behaviour or peer relations, including withdrawal and anger'
      ] }
    ], check: [
      { q: 'A 9-year-old has repeated stomach aches with no physical cause. Which group do you think of?', a: 'Emotional disorders. Recurrent unexplained physical symptoms are typical of ages 6 to 12.' },
      { q: 'From what age does the table list behavioural presentations?', a: 'From 4 years, up to 18.' }
    ] },

    { id: 'approach', title: 'How to assess: seven steps', body: [
      { ol: [
        '**Developmental** disorders',
        '**Inattention or hyperactivity**',
        '**Conduct** disorder',
        '**Emotional** disorders, and in adolescents **moderate to severe depression**',
        '**Other MNS conditions**, and suicide risk',
        '**Home** environment',
        '**School** environment'
      ] },
      'Go through **all seven**, even after a protocol is chosen. The flowchart always brings you back to the next step.',
      { title: 'Talking with an adolescent', tip: 'Always **offer time alone**, without the carer. Explain that the talk is **confidential**, and say **when parents or other adults would be told**. Explore the complaint with both the young person and the carer.' }
    ], check: [
      { q: 'You find ADHD at step 2. Do you stop there?', a: 'No. Continue through conduct, emotional, other MNS conditions, home and school.' },
      { q: 'What two things do you make clear about confidentiality?', a: 'That the discussion is confidential, and in what circumstances parents or other adults will be given information.' }
    ] },

    { id: 'developmental', title: 'Step 1: developmental disorders', body: [
      'Assess all **five domains: motor, cognitive, social, communication and adaptive**.',
      { ul: [
        '**Toddlers and young children:** any trouble reaching **milestones** for their age?',
        '**Older children and adolescents:** any trouble with **school**, communicating, relating to others, **self-care** or household activities?'
      ] },
      'If yes, **suspect developmental delay or disorder**, then make two checks.',
      { table: { head: ['Check', 'Look for', 'If present'], rows: [
        ['**Physical causes**', '**Nutritional deficiency, including iodine**; anaemia; malnutrition; infection, including **ear infection** and HIV/AIDS', 'Manage with **IMCI** or other guidelines, then go on'],
        ['**Vision**', 'Does not look at your eyes, follow a moving object, grab an object, or recognize familiar people', '**Consult a specialist** for evaluation'],
        ['**Hearing**', 'Does not turn to a voice from behind, react to loud noise, or (infant) make many different sounds', '**Consult a specialist** for evaluation']
      ] } },
      'All of these children then go to **Protocol 1**.',
      { title: 'Do not forget', tip: 'In a child with a developmental delay or disorder, also assess for **epilepsy** (EPI).' }
    ], check: [
      { q: 'Name the five developmental domains.', a: 'Motor, cognitive, social, communication and adaptive.' },
      { q: 'Which nutritional deficiency is named, and which infection of childhood?', a: 'Iodine deficiency, and ear infection.' }
    ] },

    { id: 'adhd', title: 'Step 2: inattention and hyperactivity', body: [
      'Ask about being **overactive**, unable to stay still, **easily distracted** or unable to finish tasks, and restless.',
      '**Consider ADHD only if all four are true:**',
      { ol: [
        'Symptoms in **multiple settings**',
        'Present for **at least 6 months**',
        '**Inappropriate for the developmental level**',
        '**Considerable difficulty** with daily functioning'
      ] },
      { ul: [
        '**Not all true:** ADHD is unlikely. Consider **problems with behaviour**, Protocol 2.',
        '**All true:** consider ADHD, and rule out physical conditions that look like it.'
      ] },
      { table: { head: ['Can resemble ADHD', 'Examples'], rows: [
        ['**Thyroid disease**', ''],
        ['**Infectious illness**', 'Acute or chronic, including HIV/AIDS'],
        ['**Uncontrolled pain**', 'Ear infection, sickle cell disease']
      ] } },
      'Treat any physical condition. Then go to **Protocol 3**.'
    ], check: [
      { q: 'A boy is restless at home but calm and attentive at school. Does he meet the guide\'s threshold for ADHD?', a: 'No. Symptoms must be present in multiple settings. Consider problems with behaviour (Protocol 2).' },
      { q: 'Which three groups of physical conditions can resemble ADHD?', a: 'Thyroid disease, infectious illness, and uncontrolled pain.' }
    ] },

    { id: 'conduct', title: 'Step 3: conduct disorder', body: [
      'Look for **repeated aggressive, disobedient or defiant behaviour**: arguing, defying rules, extreme irritability, severe tantrums, **not getting along with others**, provoking others, **fighting or bullying, cruelty to animals or people, destroying property, fire-setting, stealing, repeated lying, truancy, running away**.',
      '**Consider conduct disorder only if all four are true:**',
      { ol: [
        'Present in **different settings** (home, school, other social settings)',
        'Present for **at least 6 months**',
        '**More severe than ordinary childish mischief** or adolescent rebelliousness',
        '**Considerable difficulty** with daily functioning'
      ] },
      'All true: **Protocol 4**. If not: problems with behaviour, **Protocol 2**.',
      '**What is ordinary for the age**',
      { table: { head: ['Age', 'Expected behaviour'], rows: [
        ['**18 months to 5 years**', 'Refusing, breaking rules, arguing, whining, saying untrue things, blaming others, being physically aggressive. **Brief tantrums**: see below'],
        ['**6 to 12**', 'Avoiding or delaying instructions, complaining, arguing, **occasionally** losing temper'],
        ['**13 to 18**', 'Testing rules, calling them unfair, **occasionally** rude, dismissive or defiant']
      ] } },
      { title: 'An ordinary tantrum', tip: 'Usually **under 5 minutes** and never more than **25 minutes**. Fewer than **3 times a week**. No self-injury and no frequent physical aggression. The child can usually **calm down alone** afterwards.' }
    ], check: [
      { q: 'How long and how often are developmentally typical tantrums?', a: 'Usually less than 5 minutes, not longer than 25 minutes, and less than 3 times a week.' },
      { q: 'What minimum duration do ADHD and conduct disorder share?', a: 'At least 6 months, in both cases across different settings.' }
    ] },

    { id: 'emotional', title: 'Step 4: emotional disorders', body: [
      'These are **prolonged, disabling distress** with sadness, fear, anxiety or irritability.',
      '**Ask if the child is often** irritable or sad, has lost interest, worries a lot, scares easily, complains of **headaches, stomach aches or sickness**, is often tearful, or avoids situations such as separation, new people or closed spaces.',
      { ul: [
        '**No considerable difficulty with functioning:** problems with emotions, **Protocol 5**.',
        '**Considerable difficulty:** consider an **emotional disorder**. Rule out physical conditions, then **Protocol 6**.'
      ] },
      '**Physical conditions to rule out:** thyroid disease, infection including HIV/AIDS, **anaemia, obesity, malnutrition, asthma**, and **medicine side-effects** (corticosteroids, inhaled asthma medicines).',
      '**Fears that are ordinary for the age**',
      { table: { head: ['Age', 'Expected fears'], rows: [
        ['**9 months to 2 years**', '**Strangers**, separation from the caregiver'],
        ['**2 to 5**', 'Storms, fire, water, **darkness**, nightmares, animals'],
        ['**6 to 12**', 'Monsters, ghosts, germs, disasters, illness, being badly injured. **School and performing** in front of others'],
        ['**13 to 18**', '**Rejection by peers**, performing, illness, medical procedures, catastrophes such as war']
      ] } }
    ], check: [
      { q: 'What single question separates "problems with emotions" from an emotional disorder?', a: 'Whether there is considerable difficulty with daily functioning.' },
      { q: 'A 3-year-old is afraid of the dark and of dogs, and functions well. Is this a disorder?', a: 'No. Fear of darkness and animals is expected at ages 2 to 5.' }
    ] },

    { id: 'depression', title: 'Step 4 continued: depression in adolescents', body: [
      'In every adolescent with a mood problem, check for **moderate to severe depression**.',
      { ol: [
        '**Core:** irritable, down or sad mood, **or** loss of interest or enjoyment',
        '**Several additional symptoms**, most days for the **last 2 weeks**',
        '**Considerable difficulty** with daily functioning'
      ] },
      '**Additional symptoms:** sleep change; appetite or weight change; worthlessness or excessive guilt; fatigue; poor concentration; **indecisiveness**; agitation or restlessness; slowed talking or moving; **hopelessness**; suicidal thoughts or acts.',
      { ul: [
        '**No core symptom:** go on to step 5.',
        '**Core symptom, but no considerable difficulty** with functioning: problems with emotions, **Protocol 5**.',
        '**All met:** consider depression. Rule out **past mania** and a **normal reaction to recent major loss** (see DEP), then **Protocol 6**.'
      ] },
      { tip: '**Delusions or hallucinations** can occur in depression. Treatment then has to be adapted: **consult a specialist**.' },
      { title: 'Different from adults', tip: 'In adolescents the core mood can be **irritable**, not only sad.' }
    ], check: [
      { q: 'Which core mood symptom is added for adolescents, compared with the adult module?', a: 'Irritable mood.' },
      { q: 'What two things must be ruled out before Protocol 6 for depression?', a: 'A history of manic episodes, and a normal reaction to a recent major loss.' }
    ] },

    { id: 'context', title: 'Steps 5 to 7: other conditions, home, school', body: [
      { title: 'Safety first', tip: 'If there is an **imminent risk of suicide**, assess and manage it before continuing (Self-harm and suicide, SUI).' },
      '**Step 5. Other MNS conditions.** Use the Master Chart. Do not forget **substance use**, and **epilepsy** in a child with a developmental disorder.',
      '**Step 6. Home.** Three questions.',
      { ol: [
        'Is the problem a reaction to, or made worse by, a **distressing or frightening situation**? Look for maltreatment, violence and severe stressors, such as illness or death in the family, money problems or bullying.',
        'Does a **carer** have an MNS condition, above all **depression or substance use**? If yes, assess and manage it, and give carer support.',
        'Does the child get enough **play, talk and social contact** at home? If not, advise on stimulation and parenting. Consider more support, including child protection services.'
      ] },
      '**Step 7. School.**',
      { ul: [
        '**Not in school:** give information on educational services. Explain why staying in school matters.',
        '**In school:** ask about being **bullied**, being unable to take part or learn, and **refusing to attend**. If any is present, contact teachers **after getting consent**.',
        '**Has been absent:** find out why, and help the child return **as soon as possible**.'
      ] }
    ], check: [
      { q: 'Which two conditions in a carer do you look for especially?', a: 'Depression and disorders due to substance use.' },
      { q: 'What must you have before you contact the teacher?', a: 'Consent from the child or adolescent and the carer.' }
    ] },

    { id: 'maltreatment', title: 'Red flags for maltreatment', body: [
      { table: { head: ['Type', 'What you may see'], rows: [
        ['**Physical abuse**', 'Bruises, burns, strangulation marks, or marks of a belt or other object. Any serious or unusual injury with **no explanation, or one that does not fit**'],
        ['**Sexual abuse**', 'Unexplained genital or anal injury or symptoms, sexually transmitted infection, pregnancy, **sexualized behaviour** or sexual knowledge beyond the child\'s age'],
        ['**Neglect**', 'Excessively dirty, unsuitable clothing, malnutrition, very poor dental health'],
        ['**Emotional abuse, and any other form**', 'A **sudden or marked change** with no better explanation: severe distress or fear, self-harm, withdrawal, aggression, running away, seeking affection from any adult, new soiling, wetting or thumb sucking']
      ] } },
      '**In the carer:** stays unresponsive when the child is hurt or scared, is hostile or rejecting, makes threats such as abandonment, or uses harsh discipline.',
      '**What to do**',
      { ul: [
        '**The child\'s safety is the first priority.**',
        'Refer to **child protection services** if necessary. Contact legal and community resources **as appropriate and as mandated**.',
        'Tell the child that **all children need to be protected from abuse**.',
        'Say where to get help for any ongoing abuse.',
        'Explore and manage stressors, add support and psychosocial interventions, refer to a specialist, and follow up.'
      ] },
      { tip: 'Ask the child directly only when it is developmentally appropriate and **safe**. Never in front of a carer who may have committed the maltreatment.' },
      { title: 'At follow-up', tip: 'If maltreatment was found, check for **ongoing exposure and risk** again.' }
    ], check: [
      { q: 'What is the first priority when maltreatment is suspected?', a: 'The safety of the child or adolescent.' },
      { q: 'When should you not ask a child directly about abuse?', a: 'When it is not safe or not developmentally appropriate, for example in the presence of a carer who may have done it.' }
    ] },

    { id: 'protocols', title: 'The six protocols', body: [
      '**All six** share guidance on well-being, contact with **teachers**, and links to community resources. The table shows what differs.',
      { table: { head: ['Protocol', 'What stands out', 'Medicine'], rows: [
        ['**1. Developmental delay or disorder**', 'Developmental psychoeducation, carer support, community-based rehabilitation, **offer training in parent skills**, **refer to a specialist**. Review every **3 months** or more often', '**None**'],
        ['**2. Problems with behaviour**', 'Guidance on improving behaviour, reduce stressors, offer follow-up', 'Not part of the protocol'],
        ['**3. ADHD**', 'Psychoeducation, improving behaviour, carer support, reduce stressors, consider training in parent skills and **behavioural interventions**. Review every **3 months** or more often', '**Methylphenidate**, by specialist referral, only if all conditions are met'],
        ['**4. Conduct disorder**', 'Same as ADHD. Review every **3 months** or more often', '**None**'],
        ['**5. Problems with emotions**', 'Psychoeducation and parenting advice, reduce stressors', 'Not part of the protocol'],
        ['**6. Emotional disorder or depression**', 'Psychoeducation for emotional problems, carer support, reduce stressors, consider training in parent skills. Review **once a month** or more often. Consider referral for **behavioural intervention or interpersonal therapy**', '**Never first line.** Fluoxetine only in adolescent depression, with a specialist']
      ] } },
      { title: 'Two updates to Protocol 6', note: 'The 2016 protocol bars medicine **under 12 years**. The 2023 guideline bars antidepressants **at 12 and below** (CAMH4.2), and is clear that **anxiety disorders get no medicine** at any age under 18 (CAMH4.1).' }
    ], check: [
      { q: 'Which protocols say outright "do not offer pharmacological treatment"?', a: 'Protocol 1 (developmental) and Protocol 4 (conduct disorder).' },
      { q: 'How does the review interval differ between Protocol 6 and Protocols 1, 3 and 4?', a: 'Protocol 6: at least once a month. Protocols 1, 3 and 4: at least every three months.' }
    ] },

    { id: 'wellbeing', title: 'Well-being and improving behaviour', body: [
      '**For every child, even with no disorder**',
      { ul: [
        '**Carers:** spend enjoyable time together, play, listen with respect, protect from bullying and violence, and **prepare the child for big changes** (puberty, starting school, a new sibling).',
        '**Sleep:** regular bedtime, and **no screens in the bedroom**.',
        '**Food:** three meals a day and some snacks.',
        '**Activity:** **60 minutes or more a day** at ages 5 to 17.',
        '**Social life:** school, community, trusted friends and family. No drugs, alcohol or nicotine.'
      ] },
      '**For any carer who struggles with behaviour, even with no disorder**',
      { dodont: { 'do': [
        'Give loving attention **every day**, and give adolescents chances to talk.',
        'Be **consistent**. Keep instructions clear, simple and short.',
        'Give small daily tasks at the child\'s level, and **praise at once**.',
        '**Reward good behaviour** when you see it.',
        'Avoid severe confrontations and **difficult situations you can foresee**.',
        'Respond only to the **most important** problem behaviours.',
        'Keep punishment **mild and rare** compared with praise, such as withholding a fun activity.',
        '**Wait until you are calm** before you discuss it.',
        '**Adolescents:** encourage sport, drawing or other hobbies, and give **practical help**, such as with homework or life skills.'
      ], dont: [
        'No threats and **no physical punishment**.',
        'No yelling, criticism or name-calling.',
        'No reward when behaviour is a problem.'
      ] } },
      { title: 'Why no physical punishment', tip: 'It harms the bond between child and carer, **works less well** than other methods, and can make behaviour worse.' }
    ], check: [
      { q: 'How much daily physical activity does the guide advise at ages 5 to 17?', a: '60 minutes or more.' },
      { q: 'Give the guide\'s example of mild punishment.', a: 'Withholding rewards or fun activities.' }
    ] },

    { id: 'psychoed', title: 'Psychoeducation', body: [
      '**For every child with a disorder and the carers**',
      { ul: [
        'Explain the difficulty, and help them find **strengths and resources**.',
        'Praise their efforts. Raising a child with a disorder is rewarding **and very challenging**.',
        'Nobody is to **blame** for having a disorder. Be kind, and show love.',
        'Protect human rights and dignity. Keep expectations **realistic**.',
        'Suggest contact with **other carers** in the same situation.'
      ] },
      '**Developmental disorders**',
      { ul: [
        'Learn what the child is good at, what stresses them, and **how they communicate**.',
        'Teach through **everyday activities and play**. Break tasks into **small steps** and reward each one.',
        'Keep a **predictable routine**. Do not leave the child alone for hours. Limit screens.',
        '**Mainstream school** for as long as possible, even part-time.',
        '**Balanced discipline:** reward good behaviour, distract from what they should not do.',
        '**Avoid institutionalization.** Support access to health care, school, work and community life.'
      ] },
      '**Emotional problems, and depression in adolescents**',
      { ul: [
        'They are common, and **not weakness or laziness**.',
        'Hopeless and worthless thoughts usually improve as the disorder improves.',
        'Any thought of **self-harm or suicide:** tell a trusted person and **come back at once**.',
        'Keep up or restart pleasant and social activities, sleep routine and exercise. Deal with family conflict and school problems.',
        'Consider training in **breathing exercises and progressive muscle relaxation**.'
      ] },
      { title: 'For excessive fears', tip: '**Acknowledge** the fear. Practise the feared situation in **small steps**, one at a time. **Praise bravery** or give small rewards. Make a **coping plan** for when it happens.' }
    ], check: [
      { q: 'A girl fears being apart from her mother. What does small-step practice look like?', a: 'She plays alone for gradually longer periods while the mother stays nearby.' },
      { q: 'What does the guide say about schooling in developmental disorders?', a: 'Keep the child in school as long as possible, in mainstream schools, even if only part-time.' }
    ] },

    { id: 'carers', title: 'Carers, teachers and brief therapies', body: [
      '**Carer support**',
      { ul: [
        'Assess how the child\'s disorder affects the carer. Support their own personal, social and mental health needs.',
        'Arrange **respite care**, especially for a child with a developmental disorder.',
        'Help the family solve problems.'
      ] },
      '**With teachers, after consent**',
      { ul: [
        'Explain that the disorder **affects learning and behaviour**, and that the teacher can help.',
        'Ask about stress at school. If there is bullying, advise on how to **stop it**.',
        'Seat the student **at the front**. Give **extra time**.',
        '**Divide long assignments** into smaller pieces, one at a time.',
        'Add praise and rewards. **No threats, physical punishment or excessive criticism.**',
        'For major difficulty: a **volunteer** for one-on-one attention, or a **peer** partner.',
        'After an absence: return in **gradual steps**, excused from quizzes and exams during that time.'
      ] },
      '**Brief psychological treatments:** parent skills training, interpersonal therapy and behavioural therapy. The guide names them but gives **no step-by-step protocols**.'
    ], check: [
      { q: 'Name three simple classroom changes.', a: 'Any three: front seat, extra time, smaller assignments, more praise and rewards, a volunteer or peer partner, chances to use strengths.' },
      { q: 'How is a long-absent student brought back?', a: 'With a gradually increasing schedule, excused from quizzes and exams during reintegration.' }
    ] },

    { id: 'interventions23', title: 'New in 2023: psychosocial interventions', body: [
      '**Offer** means a strong recommendation. **Consider** means a conditional one.',
      { table: { head: ['Child', 'Intervention', 'Strength'], rows: [
        ['**Autism**', '**Social skills training** and developmental behavioural approaches (CAMH3.1)', '**Offer**'],
        ['**Autism with anxiety**', '**CBT** (CAMH3.2)', '**Offer**'],
        ['**Autism**', 'Structured physical exercise (CAMH3.7)', 'Consider'],
        ['**ADHD**', '**Organizational skills training** (CAMH3.3)', '**Offer**'],
        ['**ADHD**', 'Social skills training and cognitive interventions (CAMH3.3)', 'Consider'],
        ['**ADHD**', 'Structured physical exercise (CAMH3.8)', 'Consider'],
        ['**Disorders of intellectual development**', '**Beginning-to-read** interventions (CAMH3.4)', '**Offer**'],
        ['**Cerebral palsy**', '**Structured physical exercise** and activity (CAMH3.11)', '**Offer**'],
        ['**Speech disorders, stuttering**', 'Early communication interventions with direct instruction (CAMH3.5)', 'Consider'],
        ['**Neurodevelopmental disabilities**', 'Cognitive learning techniques for communication and social skills (CAMH3.6)', 'Consider'],
        ['**Learning disorders**', 'Specialized instructional techniques (CAMH3.9)', 'Consider'],
        ['**Coordination disorders**', 'Task-oriented instruction (CAMH3.10)', 'Consider']
      ] } },
      '**Prevention and promotion**',
      { ul: [
        '**A parent has a mental health condition:** offer the child **CBT, psychoeducation and family-focused** approaches, to prevent depression and anxiety (CAMH2.2, strong).',
        '**All children:** consider **universal programmes** that build emotional regulation, often delivered in school (CAMH2.1, conditional).'
      ] },
      '**Making them work**',
      { ul: [
        '**Adjust the sessions:** written and visual information, concrete and structured steps, short breaks, and a carer in the room.',
        '**Plan for transitions**, such as puberty and starting or changing school. Support the family too.',
        'Make sure the child has **full access to health and social care**, including mental health services.',
        'Give information that fits the child\'s level, and support the child and family to decide.',
        '**Social skills training.** Autism: if it is taught one to one, still give chances to **practise with peers**. ADHD: taught in groups, usually 8 to 12 weeks, 50 to 90 minutes a session.'
      ] },
      '**Who can deliver them?**',
      { table: { head: ['Intervention', 'Who, in the studies'], rows: [
        ['Beginning-to-read (CAMH3.4)', 'Special education teachers, or **teacher assistants**, in school'],
        ['Speech and stuttering (CAMH3.5)', '**Speech and language therapists**; for stuttering, working with the parents'],
        ['Cognitive techniques (CAMH3.6)', 'Clinicians and trained specialists, often with carers taking part'],
        ['Learning disorders (CAMH3.9)', 'Special education teachers, and possibly teacher assistants **under supervision**'],
        ['Coordination disorders (CAMH3.10)', 'Likely to need a **specialist**']
      ] } },
      { title: 'When a parent has a mental health condition', tip: 'Being singled out can feel **intrusive or shameful**. Engage the family with sensitivity, and build on its **strengths**. **Booster sessions** may help the effect last (CAMH2.2).' },
      { title: 'One recommendation, two strengths', note: '**CAMH3.3** is split. Organizational skills training is **strong**. Social skills training and cognitive interventions are **conditional**.' },
      { title: 'PTSD in a young person', note: 'It is in the stress section, not CAMH. **STR2 (strong):** individual or group CBT with a trauma focus, or EMDR. See chapter 10.' }
    ], check: [
      { q: 'Which psychosocial intervention for ADHD carries a strong recommendation?', a: 'Organizational skills training (part of CAMH3.3).' },
      { q: 'In which condition is structured exercise strongly recommended?', a: 'Cerebral palsy (CAMH3.11). In autism and ADHD it is conditional.' }
    ] },

    { id: 'medicines', title: 'Medicines', body: [
      'There are **only two** medicines in this module. Neither is started without a **specialist**.',
      { table: { head: ['', 'Methylphenidate', 'Fluoxetine'], rows: [
        ['**For**', '**ADHD**', '**Moderate to severe depression** in adolescents'],
        ['**Age**', '**6 years and above**', '**13 to 17 years** (2023). 2016: 12 or older'],
        ['**After**', '2023: changes at **school and home** were not enough. 2016 follow-up: **at least 6 months** of psychosocial treatment', 'Psychosocial treatment has failed. 2016 follow-up: **at least 6 months** of it'],
        ['**Dose in mhGAP**', '**None given**', 'Start **10 mg daily**. If no response in **6 weeks**, **20 mg**. Maximum **40 mg** (DEP module)'],
        ['**Monitor**', '**Every 3 months:** height, weight, blood pressure, side-effects, behaviour. Watch for **misuse and diversion**', '**Weekly for the first month, then monthly:** side-effects, mood, **suicidal thoughts**'],
        ['**Call the specialist for**', 'Poor weight or height gain, raised blood pressure, agitation, anxiety, severe insomnia', 'New or worse **suicidal thoughts**, self-harm, agitation, irritability, anxiety, insomnia'],
        ['**Cautions**', 'Substantial **weight loss** has been reported (2023)', 'Caution with **seizures** in the past. Avoid with **warfarin**. **Bleeding** with aspirin or other NSAIDs. See chapter 3'],
        ['**How long**', 'Ask the specialist about continuing **after 1 year**', '**9 to 12 months** after symptoms resolve. Discuss the risks and benefits of stopping with the adolescent and carer, then taper over **at least 4 weeks**']
      ] } },
      'Record the prescription and how the medicine is given for both.',
      { title: 'Updated 2023: methylphenidate (CAMH1)', note: 'Conditional, low certainty. It **may be considered** from age 6 when **all** are true: impairment **persists in at least one domain** after changes at school and home; a **careful assessment** was done; child and carers are **informed and supported to decide**; and a **specialist** prescribes or is consulted. Use it only within a plan that addresses **psychosocial risks**, with close monitoring. Combine it with **brief parent behavioural therapy** when possible. The specialist reassesses **at least once a year**. Evidence is limited beyond **12 weeks**.' },
      { title: 'Updated 2023: antidepressants', note: '**12 and below:** antidepressants not recommended for depression (CAMH4.2). **13 to 17, moderate to severe, psychosocial treatment alone failed:** offer specialist referral or consultation, to assess and to explore fluoxetine **combined with psychological treatment** (CAMH4.3). **Anxiety disorders:** no medicine (CAMH4.1). All three are strong, with low certainty. The two "no" recommendations rest on harm outweighing benefit: SSRIs carry a higher risk of **suicide and suicide attempts**. When fluoxetine is used, the plan must also address **psychosocial risks**, the adolescent and carers share the decision, and a specialist reassesses **at least once a year**.' },
      { title: '2023: how good is the evidence?', note: 'In adolescents with depression, the benefit of antidepressants over placebo was **small and not clinically significant**. Those at risk of suicide were often **left out of the trials**, so the effect in them is not known. Watch closely for suicidal thoughts and acts (CAMH4.3).' },
      { dodont: { 'do': ['Tell the adolescent to **keep taking it** when they feel better.', 'Taper **slowly**, and watch for recurrence.'], dont: ['No other SSRI and **no TCA**.', 'No medicine for **developmental** or **conduct** disorders.', 'Never stop fluoxetine **suddenly**.'] } },
      { title: 'From other chapters', tip: '**Epilepsy with a behavioural disorder:** avoid **phenobarbital** if possible (chapter 5). **Adolescent psychosis or mania:** antipsychotics or lithium only under **specialist supervision** (chapter 4). **Fluphenazine depot:** not for children or adolescents.' }
    ], check: [
      { q: 'What is measured every three months in a child on methylphenidate?', a: 'Height, weight and blood pressure, with side-effects and changes in behaviour.' },
      { q: 'How often is an adolescent on fluoxetine seen in the first month?', a: 'Weekly, then every month.' },
      { q: 'What does mhGAP give as the dose of methylphenidate?', a: 'None. It is prescribed by, or in consultation with, a specialist.' }
    ] },

    { id: 'followup', title: 'Follow-up', body: [
      '**1. Is the child improving?** Reassess symptoms, behaviour and functioning at every visit.',
      { table: { head: ['Improving', 'Not improving'], rows: [
        ['Continue the plan until symptoms **remit**, with more psychoeducation and parenting advice', 'More psychoeducation and parenting advice'],
        ['**On medicine:** consider reducing it gradually, **with a specialist**', '**Review and revise** the plan with the child and carers'],
        ['**Not on medicine:** see them less often once well and functioning', 'Regular follow-up. **No improvement in 6 months:** add interventions, see them more often, **refer**']
      ] } },
      '**If there is still no improvement**',
      { table: { head: ['Condition', 'Next step', 'Medicine'], rows: [
        ['**Developmental**', 'Refer. Also refer for deterioration, **danger to the child**, or affected physical health', '**No**'],
        ['**ADHD**', 'Refer or consult if **6 or older**, after at least 6 months of psychosocial treatment', 'Methylphenidate'],
        ['**Conduct disorder**', 'Refer. Also refer for **predicted danger** to the adolescent', '**No**'],
        ['**Emotional disorder**', 'Refer after at least 6 months of psychosocial treatment', '**No**'],
        ['**Depression in an adolescent**', 'Refer or consult after at least 6 months of psychosocial treatment', 'Fluoxetine, at **13 to 17** (2023)']
      ] } },
      '**2. At every visit**',
      { ul: [
        'Under 5: monitor **development**.',
        'New problems of mood, behaviour or learning. In adolescents: for worsening mood, go back to **assessment step 4**. For **suicidal thoughts**, go to **SUI**.',
        'Stressors at home, school or work, including **violence or maltreatment**.',
        'Family and social life, **carers\' needs**, and **school attendance**.',
        'Adherence to psychosocial interventions. If on medicine: adherence, side-effects and dose.'
      ] },
      '**3. Monitor the medicine**, if there is one. See the section above.',
      { tip: 'See the **adolescent alone** for part of each follow-up visit, and explain confidentiality again.' },
      { title: '2023 and the 6 months', note: 'CAMH1 and CAMH4.3 do not name a **6-month** wait. They ask whether environmental changes (ADHD) or psychosocial interventions (depression) have been tried and have not been enough.' }
    ], check: [
      { q: 'After how long without improvement do you refer?', a: '6 months, or sooner if there is deterioration or danger.' },
      { q: 'A 15-year-old has had an anxiety disorder for a year, with 7 months of psychosocial treatment and no gain. What next?', a: 'Refer to a specialist. Do not start medicine.' }
    ] },

    { id: 'updates', title: 'What changed in 2023', body: [
      { table: { head: ['Topic', '2016 guide', '2023 guideline'], rows: [
        ['Antidepressants and age', 'None **under 12**; fluoxetine possible at 12 or older', 'None **at 12 and below** (CAMH4.2: strong, low). 13 to 17 with a specialist (CAMH4.3: strong, low)'],
        ['Fluoxetine: how', 'Consult a specialist if psychological treatment fails', 'Explored **in combination** with psychological treatment'],
        ['Anxiety disorders', 'Do not start medicine; Protocol 6 is shared with depression', '**No medicine**, stated outright (CAMH4.1: strong, low)'],
        ['Methylphenidate', 'From 6 years if other treatment fails, by referral', 'Four conditions, with **shared decision-making** and yearly review (CAMH1: conditional, low)'],
        ['Neurodevelopmental conditions', 'Parent skills training and general guidance', '**Eleven** specific psychosocial or exercise recommendations (CAMH3.1 to 3.11)'],
        ['Prevention', 'General well-being advice', 'School programmes, and support for children of parents with mental health conditions (CAMH2)']
      ] } },
      { title: 'Caregiver skills training', tip: 'The 2023 question behind CAMH3 **left out** caregiver skills training on purpose. It was not withdrawn. The anxiety and depression sections still name it as important.' }
    ], check: [
      { q: 'A boy is exactly 12 and depressed. Which edition allowed fluoxetine to be explored, and which does not?', a: '2016 allowed it at 12 or older. 2023 recommends against antidepressants at 12 and below.' },
      { q: 'Which CAMH recommendation is an update of an older one, not new?', a: 'CAMH1, on methylphenidate for ADHD.' }
    ] },

    { id: 'beyond', title: 'Beyond mhGAP', body: [
      'These panels add detail from other books for comparison. They are **not part of the WHO guidance**. Where they differ from mhGAP, know which source you are quoting.',
      { beyond: { src: 'DSM-5-TR', title: 'Neurodevelopmental criteria in brief', from: 'From the DSM-5-TR Study Companion, chapter 1', items: [
        '**ADHD:** **six** symptoms in a domain under age 17, **five** from 17. At least 6 months, several symptoms **before age 12**, in two or more settings.',
        '**Autism spectrum disorder:** **all three** social communication deficits, and **at least two of four** restricted, repetitive features.',
        '**Intellectual developmental disorder:** deficits in intellectual **and** adaptive functioning, with onset in the developmental period. Severity follows **adaptive functioning, not IQ**.',
        '**Global developmental delay** is for children **under 5** who cannot be tested.'
      ] } },
      { beyond: { src: 'DSM-5-TR', title: 'Disruptive behaviour: three look-alikes', from: 'From the DSM-5-TR Study Companion, chapters 4 and 15', items: [
        '**Conduct disorder:** at least **3 of 15** behaviours in 12 months, one in the past 6. Onset before **age 10** is the childhood-onset type.',
        '**Oppositional defiant disorder:** at least **4 of 8** symptoms for 6 months. Milder than conduct disorder: serious aggression, destruction, theft and deceit are not part of it. **Both can be diagnosed** if both are met. mhGAP has no separate entry for it.',
        '**Disruptive mood dysregulation disorder:** outbursts **three or more times a week**, irritable in between, for 12 months. Onset before 10.'
      ] } },
      { beyond: { src: 'Kaplan', title: 'Methylphenidate: the dose mhGAP leaves out', from: 'From Kaplan Study, chapters 2 and 21', items: [
        'Immediate release: start **5 to 10 mg**, two or three times a day. Usual range **5 to 60 mg a day**, up to 1 mg/kg.',
        'Before starting, ask about **syncope and sudden death in the family**.',
        'Continuous use can slow growth by a few centimetres.',
        'Contraindicated within **14 days of an MAOI**. The US label has a boxed warning for misuse.',
        'Kaplan calls stimulants **first line** for ADHD. mhGAP puts psychosocial treatment first and uses methylphenidate conditionally.'
      ] } },
      { beyond: { src: 'Kaplan', title: 'Anxiety: where the sources disagree', from: 'From Kaplan Study, chapter 2', items: [
        'Kaplan names **SSRIs as first-choice medicine** in childhood anxiety. WHO recommends **no medicine** (CAMH4.1).',
        'In the CAMS trial, response was about **81%** with sertraline plus CBT, **60%** with CBT, **55%** with sertraline and **24%** with placebo.',
        'WHO weighed suicide risk, more people stopping treatment because of adverse effects, and limited monitoring in **non-specialist settings**.',
        'On the ward or in an exam, **say which source you are using**.'
      ] } },
      { beyond: { src: 'Stahl', title: 'How ADHD medicines work', from: 'From the Stahl Study Companion, chapter 11', items: [
        '**Methylphenidate** blocks the **dopamine and noradrenaline transporters** (DAT and NET).',
        '**Amphetamine** also enters the terminal and, at high doses, reverses DAT.',
        '**Atomoxetine** is a selective noradrenaline reuptake inhibitor with no abuse potential. It is not in mhGAP.',
        'Slow, long-acting forms raise tonic signalling with **less potential for abuse** than fast ones.'
      ] } }
    ], check: [
      { q: 'What is the DSM-5-TR age limit for onset of ADHD symptoms?', a: 'Several symptoms must be present before age 12.' },
      { q: 'How do Kaplan and WHO differ on medicine for childhood anxiety?', a: 'Kaplan names SSRIs as the first-choice medicine. WHO recommends against medicine (CAMH4.1, strong).' }
    ] }
  ]
});

MG.add('cmh', 'highyield', [
  { h: 'The three groups', items: [
    'Developmental: **intellectual disability and autism**. **Steady** course.',
    'Behavioural: **ADHD and conduct disorder**. Impairment in **multiple settings**.',
    'Emotional: **anxiety, depression, fear, somatic symptoms**.'
  ] },
  { h: 'Seven steps', items: [
    'Development, attention, conduct, emotions, **other MNS conditions**, **home**, **school**.',
    'Five domains: **motor, cognitive, social, communication, adaptive**.',
    'Developmental delay: check **nutrition, infection, vision, hearing** and **epilepsy**.',
    'Adolescents: always **offer time alone**.'
  ] },
  { h: 'Thresholds', items: [
    'ADHD and conduct disorder: **6 months**, **multiple settings**, considerable difficulty.',
    'Adolescent depression: several symptoms, most days, **2 weeks**. Core mood can be **irritable**.',
    'Ordinary tantrum: under **5 minutes**, never over **25 minutes**, under **3 a week**.',
    'Emotional problem or disorder: decided by **daily functioning**.'
  ] },
  { h: 'Protocols', items: [
    '1 developmental, 2 behaviour problems, 3 **ADHD**, 4 **conduct**, 5 emotional problems, 6 **emotional disorder or depression**.',
    'No medicine at all: **developmental** and **conduct** disorders.',
    'Review every **3 months** (1, 3, 4), or **monthly** (6).',
    'No improvement in **6 months**: refer.'
  ] },
  { h: 'Medicines', items: [
    'Methylphenidate: ADHD, **6 years and above**, **specialist**. Not first line.',
    'Every 3 months: **height, weight, blood pressure**. Watch for **misuse**.',
    'Fluoxetine: depression, **13 to 17**, specialist, **with psychological treatment**.',
    'Fluoxetine dose: **10 mg**, then **20 mg** at 6 weeks, maximum **40 mg**.',
    'See **weekly** for the first month, then monthly. Continue **9 to 12 months after symptoms resolve**, taper over **4 weeks** or more.'
  ] },
  { h: '2023: do not', items: [
    'Anxiety disorders: **no medicine** (CAMH4.1).',
    'Depression at **12 and below**: **no antidepressants** (CAMH4.2).',
    'From 2016, still taught: no **SSRI other than fluoxetine**, and no **TCA**.'
  ] },
  { h: '2023: offer (strong)', items: [
    'Autism: **social skills training**. With anxiety: **CBT**.',
    'ADHD: **organizational skills training**.',
    'Intellectual development: **beginning-to-read** interventions.',
    'Cerebral palsy: **structured physical exercise**.',
    'Parent with a mental health condition: **CBT, psychoeducation, family-focused** care for the child.'
  ] },
  { h: 'Maltreatment', items: [
    'First priority: **safety**.',
    'Injury with **no explanation or one that does not fit**.',
    'Do not ask in front of a **carer who may have done it**.'
  ] }
]);

MG.add('cmh', 'helper', {
  source: 'mhGAP Intervention Guide 2.0, Child and adolescent mental and behavioural disorders (pages 72 to 92), in the app\'s own words, with 2023 guideline notes',
  stages: [['assess', 'Assess', 'a1'], ['manage', 'Manage', 'm1'], ['follow', 'Follow-up', 'f1']],
  nodes: {
    a1: { short: 'Developmental difficulty', q: 'Step 1. Is there difficulty in any developmental domain?', list: ['Motor, cognitive, social, communication, adaptive', 'Young child: milestones for age', 'Older child or adolescent: school, communicating and relating to others, self-care, household activities'], hint: 'Offer an adolescent time alone, and explain confidentiality.', opts: [['Yes', 'a1b'], ['No', 'a2']] },
    a1b: { short: 'Nutrition or infection', q: 'Suspect developmental delay or disorder. Are there signs of any of these?', list: ['Nutritional deficiency, including iodine', 'Anaemia', 'Malnutrition', 'Acute or chronic infection, including ear infection and HIV/AIDS'], opts: [['Yes', 'rImci'], ['No', 'a1c']] },
    rImci: { title: 'Manage the physical condition', items: ['Use **IMCI** or other available guidelines.', 'Then check vision and hearing.'], next: [['Check vision and hearing', 'a1c']] },
    a1c: { short: 'Vision or hearing', q: 'Does the child fail any vision or hearing check?', list: ['Vision: look at your eyes, follow a moving object, grab an object, recognize familiar people', 'Hearing: turn to a voice from behind, react to loud noise, make many different sounds (infant)'], opts: [['Yes', 'rSens'], ['No', 'rDev']] },
    rSens: { title: 'Consult a specialist, then Protocol 1', tone: 'warn', items: ['**Consult a specialist** to evaluate vision or hearing.', 'Use **Protocol 1**: developmental delay or disorder.', 'Continue the assessment.'], links: [['The six protocols', '#/m/cmh/guide/protocols']], next: [['Go to step 2', 'a2']] },
    rDev: { title: 'Protocol 1: developmental delay or disorder', items: ['Continue the assessment. Children often have more than one condition.'], links: [['The six protocols', '#/m/cmh/guide/protocols']], next: [['Go to step 2', 'a2']] },
    a2: { short: 'Inattention or overactivity', q: 'Step 2. Is there a problem with attention or activity?', list: ['Overactive', 'Unable to stay still for long', 'Easily distracted, or has difficulty completing tasks', 'Moves restlessly'], opts: [['Yes', 'a2b'], ['No', 'a3']] },
    a2b: { short: 'All four ADHD conditions', q: 'Are ALL of these true?', list: ['Present in multiple settings', 'Lasted at least 6 months', 'Inappropriate for the developmental level', 'Considerable difficulty with daily functioning'], opts: [['Yes, all', 'a2c'], ['No', 'rBeh']] },
    rBeh: { title: 'ADHD is unlikely: Protocol 2', items: ['Consider **problems with behaviour**.', 'Continue the assessment.'], links: [['The six protocols', '#/m/cmh/guide/protocols']], next: [['Go to step 3', 'a3']] },
    a2c: { short: 'Physical look-alike', q: 'Is there a physical condition that can resemble ADHD?', list: ['Thyroid disease', 'Acute or chronic infection, including HIV/AIDS', 'Uncontrolled pain, for example from an ear infection or sickle cell disease'], opts: [['Yes', 'rAdhdP'], ['No', 'rAdhd']] },
    rAdhdP: { title: 'Treat the physical condition, then Protocol 3', items: ['Treat it, then use **Protocol 3** for ADHD.', 'Continue the assessment.'], next: [['Go to step 3', 'a3']] },
    rAdhd: { title: 'Consider ADHD: Protocol 3', items: ['Continue the assessment. Conduct and emotional problems often occur too.'], links: [['The six protocols', '#/m/cmh/guide/protocols']], next: [['Go to step 3', 'a3']] },
    a3: { short: 'Aggressive or defiant', q: 'Step 3. Is there repeated aggressive, disobedient or defiant behaviour?', list: ['Arguing, defying rules, provoking others', 'Trouble getting along with others', 'Extreme irritability, frequent and severe tantrums', 'Excessive fighting or bullying, cruelty to animals or people', 'Destroying property, fire-setting', 'Stealing, repeated lying, truancy, running away'], hint: 'Compare with what is ordinary for the age.', opts: [['Yes', 'a3b'], ['No', 'a4']] },
    a3b: { short: 'All four conduct conditions', q: 'Are ALL of these true?', list: ['Present in different settings', 'Present for at least 6 months', 'More severe than ordinary mischief or rebelliousness', 'Considerable difficulty with daily functioning'], opts: [['Yes, all', 'rCd'], ['No', 'rBeh3']] },
    rCd: { title: 'Consider conduct disorder: Protocol 4', items: ['**No medicine** for conduct disorder.', 'Continue the assessment.'], links: [['The six protocols', '#/m/cmh/guide/protocols']], next: [['Go to step 4', 'a4']] },
    rBeh3: { title: 'Consider problems with behaviour: Protocol 2', items: ['Give guidance on improving behaviour.', 'Continue the assessment.'], links: [['Improving behaviour', '#/m/cmh/guide/wellbeing']], next: [['Go to step 4', 'a4']] },
    a4: { short: 'Emotional symptoms', q: 'Step 4. Does the child or adolescent often have any of these?', list: ['Irritable, easily annoyed, down or sad; unhappy or tearful', 'Lost interest or enjoyment', 'Many worries or many fears', 'Headaches, stomach aches or sickness', 'Avoids situations such as separation, new people or closed spaces'], hint: 'Compare with the fears that are ordinary for the age.', opts: [['Yes', 'a4b'], ['No', 'a5']] },
    a4b: { short: 'Difficulty functioning', q: 'Is there considerable difficulty with daily functioning?', list: ['Personal, family, social, educational, occupational or other areas'], opts: [['Yes', 'a4c'], ['No', 'rEmo']] },
    rEmo: { title: 'Consider problems with emotions: Protocol 5', items: ['Psychoeducation, less stress, and support at home and school.', 'Continue the assessment.'], links: [['Psychoeducation', '#/m/cmh/guide/psychoed']], next: [['Go to step 5', 'a5']] },
    a4c: { short: 'Physical look-alike', q: 'Consider an emotional disorder. Are there signs of a physical condition that resembles or worsens it?', list: ['Thyroid disease', 'Infection, including HIV/AIDS', 'Anaemia, malnutrition, obesity, asthma', 'Side-effects of medicine, such as corticosteroids or inhaled asthma medicines'], opts: [['Yes', 'rEmoP'], ['No', 'rEmoD']] },
    rEmoP: { title: 'Manage the physical condition', items: ['Treat it, and reassess the emotional symptoms.', 'Continue the assessment.'], next: [['Adolescent: check for depression', 'a4d'], ['Child: go to step 5', 'a5']] },
    rEmoD: { title: 'Consider an emotional disorder: Protocol 6', items: ['Psychosocial interventions. **Medicine is never first line.**', 'Continue the assessment.'], note: 'No medicine for anxiety disorders (CAMH4.1).', links: [['CAMH4.1', '#/recs/CAMH4.1']], next: [['Adolescent: check for depression', 'a4d'], ['Child: go to step 5', 'a5']] },
    a4d: { short: 'Low or irritable mood', q: 'Does the adolescent have a mood problem, or loss of interest or enjoyment?', list: ['Irritable, down or sad'], opts: [['Yes', 'a4e'], ['No', 'a5']] },
    a4e: { short: 'Depression criteria', q: 'Are BOTH of these true?', list: ['Several additional symptoms, most days for the last 2 weeks: sleep, appetite or weight, worthlessness or guilt, fatigue, concentration, indecisiveness, agitation, slowing, hopelessness, suicidal thoughts or acts', 'Considerable difficulty with daily functioning'], opts: [['Yes, both', 'rDep'], ['No', 'rEmo']] },
    rDep: { title: 'Consider depression: Protocol 6', tone: 'warn', items: ['First rule out **past mania** and a **normal reaction to a recent major loss**.', '**Delusions or hallucinations?** Consult a specialist.', 'Continue the assessment. Check suicide risk next.'], links: [['Depression module', '#/m/dep/guide']], next: [['Go to step 5', 'a5']] },
    a5: { short: 'Imminent suicide risk', q: 'Step 5. Is there an imminent risk of suicide?', opts: [['Yes', 'rSui'], ['No', 'a5b']] },
    rSui: { title: 'Manage the suicide risk first', tone: 'stop', items: ['Assess and manage imminent risk before continuing. Use the **Self-harm and suicide module (SUI)**.', 'Come back to this step once the immediate risk is managed.'], links: [['Self-harm and suicide', '#/m/sui/helper']], next: [['Continue: other conditions', 'a5b']] },
    a5b: { short: 'Other MNS conditions', q: 'Are there other MNS conditions?', list: ['Disorders due to substance use', 'Epilepsy, above all in a child with a developmental disorder', 'Any other in the Master Chart'], opts: [['Yes', 'rMns'], ['No', 'a6']] },
    rMns: { title: 'Assess and manage those too', items: ['Use the module for each condition, along with this one.'], links: [['Master Chart lookup', '#/chart'], ['Epilepsy', '#/m/epi/guide']], next: [['Go to step 6', 'a6']] },
    a6: { short: 'Maltreatment or stressors', q: 'Step 6. Is the problem a reaction to, or made worse by, a distressing or frightening situation?', list: ['Signs of maltreatment, or exposure to violence', 'Recent or ongoing severe stressors, such as illness or death in the family, difficult living or money circumstances, or being bullied or harmed'], hint: 'Ask the child directly only when it is appropriate and safe. Not in front of a carer who may have committed the maltreatment.', opts: [['Yes', 'rSafe'], ['No', 'a6b']] },
    rSafe: { title: 'Safety is the first priority', tone: 'stop', items: ['Refer to **child protection services** if necessary. Contact legal and community resources **as mandated**.', 'Tell the child that all children need to be protected from abuse, and where to get help.', 'Explore and manage stressors. Add support, including specialist referral.', 'Arrange follow-up.'], links: [['Red flags for maltreatment', '#/m/cmh/guide/maltreatment']], next: [['Continue: the carers', 'a6b']] },
    a6b: { short: 'Carer has an MNS condition', q: 'Does a carer have an MNS condition that could affect care of the child?', list: ['Especially depression', 'Especially disorders due to substance use'], opts: [['Yes', 'rCarer'], ['No', 'a6c']] },
    rCarer: { title: 'Help the carer too', items: ['Assess and manage the carer\'s condition.', 'Give **carer support**.', 'Carer depression can worsen the child\'s disorder.'], note: 'Offer the child CBT, psychoeducation and family-focused approaches to prevent depression and anxiety (CAMH2.2, strong).', links: [['Carer support', '#/m/cmh/guide/carers'], ['CAMH2.2', '#/recs/CAMH2.2']], next: [['Continue: play at home', 'a6c']] },
    a6c: { short: 'Enough play and contact', q: 'Does the child get enough play, talk and social contact at home?', list: ['With whom does the child spend most time?', 'How, and how often, do you play and communicate with the child?'], opts: [['Yes', 'a7'], ['No', 'rPlay']] },
    rPlay: { title: 'Advise on stimulation and parenting', items: ['Give advice that fits the child\'s age.', 'Consider more support, including child protection services where available.'], links: [['Well-being', '#/m/cmh/guide/wellbeing']], next: [['Go to step 7', 'a7']] },
    a7: { short: 'In school', q: 'Step 7. Is the child or adolescent in school?', opts: [['Yes', 'a7b'], ['No', 'rNoSch']] },
    rNoSch: { title: 'Help the child into school', items: ['Give information on **educational services**.', 'Explain to the carer why school matters.'], next: [['Go to management', 'm1']] },
    a7b: { short: 'Problem at school', q: 'Is any of these happening?', list: ['Being bullied, picked on or made fun of', 'Not able to participate and learn', 'Not wanting to attend, or refusing'], opts: [['Yes', 'rSch'], ['No', 'rEnd']] },
    rSch: { title: 'Work with the school', items: ['**After consent**, contact teachers and other staff.', 'If the child has been absent, find out why and help them **return as soon as possible**.'], links: [['With teachers', '#/m/cmh/guide/carers']], next: [['Go to management', 'm1']] },
    rEnd: { title: 'Assessment complete', items: ['Use the protocol for **each** condition that you found.'], next: [['Go to management', 'm1']] },

    m1: { short: 'Condition', q: 'Which condition are you managing?', hint: 'Every protocol includes well-being advice, work with teachers and links to community resources.', opts: [['Developmental delay or disorder', 'mP1'], ['Problems with behaviour', 'mP2'], ['ADHD', 'mP3'], ['Conduct disorder', 'mP4'], ['Problems with emotions', 'mP5'], ['Emotional disorder', 'mP6'], ['Depression in an adolescent', 'mDep']] },
    mP1: { title: 'Protocol 1: developmental', items: ['Psychoeducation and guidance on developmental disorders. **Carer support**.', '**Offer parent skills training** when available. Community-based rehabilitation.', '**Refer to a specialist** for assessment, advice on the plan and family planning.', '**No medicine.** Follow up every **3 months**, or more often.'], note: 'Autism: social skills training (CAMH3.1), and CBT for anxiety (CAMH3.2). Intellectual development: beginning-to-read interventions (CAMH3.4). Cerebral palsy: structured exercise (CAMH3.11). All strong.', links: [['2023 interventions', '#/m/cmh/guide/interventions23'], ['Psychoeducation', '#/m/cmh/guide/psychoed']], next: [['Go to follow-up', 'f1']] },
    mP2: { title: 'Protocol 2: problems with behaviour', items: ['Guidance on **improving behaviour**.', 'Manage stressors. Strengthen social supports.', 'Offer follow-up.'], links: [['Improving behaviour', '#/m/cmh/guide/wellbeing']], next: [['Go to follow-up', 'f1']] },
    mP3: { title: 'Protocol 3: ADHD', items: ['Psychoeducation, and guidance on **improving behaviour**. Carer support.', 'Manage stressors. Work with the **school**.', 'Consider **parent skills training** and **behavioural interventions**.', 'Follow up every **3 months**, or more often.'], note: 'Offer organizational skills training (strong). Consider social skills training and cognitive interventions (CAMH3.3) and structured exercise (CAMH3.8).', links: [['CAMH3.3', '#/recs/CAMH3.3']], next: [['Is methylphenidate an option?', 'mMph'], ['Go to follow-up', 'f1']] },
    mMph: { short: 'All conditions for methylphenidate', q: 'Are ALL of these true?', list: ['Psychosocial treatment has been tried and was not enough', 'Diagnosis of ADHD, and at least 6 years old', 'Impairment persists in at least one domain after changes at school and home', 'Careful assessment done', 'Child and carers informed, and supported to decide'], opts: [['Yes, all', 'mMphY'], ['No', 'mMphN']] },
    mMphY: { title: 'Refer to a specialist for methylphenidate', tone: 'warn', items: ['Prescribed **by, or in consultation with, a specialist**.', 'Continue the psychosocial plan alongside it.', 'Every **3 months**: height, weight, blood pressure, side-effects, behaviour.'], note: 'Conditional, low certainty (CAMH1). Specialist review at least once a year.', links: [['Medicines', '#/m/cmh/guide/medicines'], ['CAMH1', '#/recs/CAMH1']], next: [['Go to follow-up', 'f1']] },
    mMphN: { title: 'No methylphenidate now', tone: 'stop', items: ['Complete the missing step.', 'Under 6 years: psychosocial interventions only.', 'No improvement in **6 months**: refer to a specialist all the same.'], next: [['Go to follow-up', 'f1']] },
    mP4: { title: 'Protocol 4: conduct disorder', items: ['Psychoeducation and guidance on **improving behaviour**. Carer support.', 'Manage stressors. Work with the school.', 'Consider **parent skills training** and **behavioural interventions**.', '**No medicine.** Follow up every **3 months**, or more often.'], links: [['Improving behaviour', '#/m/cmh/guide/wellbeing']], next: [['Go to follow-up', 'f1']] },
    mP5: { title: 'Protocol 5: problems with emotions', items: ['Psychoeducation and parenting advice.', 'Manage stressors. Strengthen social supports.', 'Work with the school.'], links: [['Psychoeducation', '#/m/cmh/guide/psychoed']], next: [['Go to follow-up', 'f1']] },
    mP6: { title: 'Protocol 6: emotional disorder', items: ['**Medicine is not first line**, and never at 12 or below.', 'Psychoeducation for emotional problems. Carer support.', 'Manage stressors. Work with the school.', 'Consider parent skills training, and referral for **behavioural intervention or interpersonal therapy**.', 'Follow up **monthly**, or more often.'], note: 'Anxiety disorders: no medicine (CAMH4.1, strong). CBT and caregiver skills training remain important.', links: [['Psychoeducation', '#/m/cmh/guide/psychoed'], ['CAMH4.1', '#/recs/CAMH4.1']], next: [['Go to follow-up', 'f1']] },
    mDep: { title: 'Protocol 6: depression in an adolescent', items: ['**Psychosocial interventions first.** Medicine is never first line.', 'Psychoeducation, carer support, less stress, work with the school.', 'Consider referral for **behavioural intervention or interpersonal therapy**.', 'Follow up **monthly**, or more often.'], links: [['Psychoeducation', '#/m/cmh/guide/psychoed']], next: [['Psychosocial treatment has not worked', 'mFlu'], ['Go to follow-up', 'f1']] },
    mFlu: { short: 'Age', q: 'How old is the young person?', opts: [['12 or below', 'mFluN'], ['13 to 17', 'mFluY']] },
    mFluN: { title: 'No antidepressant', tone: 'stop', items: ['Refer to a specialist for further assessment.', 'Continue psychosocial interventions, including CBT where available.'], note: 'CAMH4.2 (strong). The 2016 guide allowed fluoxetine to be explored from age 12.', links: [['CAMH4.2', '#/recs/CAMH4.2']], next: [['Go to follow-up', 'f1']] },
    mFluY: { title: 'Refer to, or consult, a specialist', tone: 'warn', items: ['For moderate to severe depression: fuller assessment, and to explore **fluoxetine with psychological treatment**.', 'No other SSRI, and **no TCA**.', 'If prescribed: see them **weekly for the first month**, then monthly. Watch for **suicidal thoughts**.'], note: 'CAMH4.3 (strong, low certainty).', links: [['Medicines', '#/m/cmh/guide/medicines'], ['CAMH4.3', '#/recs/CAMH4.3']], next: [['Go to follow-up', 'f1']] },

    f1: { short: 'Improving', q: 'Is the child or adolescent improving?', list: ['Symptoms, behaviour and functioning'], hint: 'If maltreatment was found, assess ongoing exposure and risk. See an adolescent alone for part of the visit.', opts: [['Yes', 'f2'], ['No', 'f3']] },
    f2: { short: 'On medicine', q: 'Is the child or adolescent on medicine?', opts: [['Yes', 'fMed'], ['No', 'fNoMed']] },
    fMed: { title: 'Improving, on medicine', items: ['Continue the plan until symptoms remit, with more psychoeducation and parenting advice.', 'Consider **reducing the dose gradually, with a specialist**.', 'Fluoxetine: continue **9 to 12 months** after symptoms resolve. Then **discuss the risks and benefits of stopping** with the adolescent and carer, and taper over **at least 4 weeks**.'], next: [['Routine checks', 'fRout']] },
    fNoMed: { title: 'Improving, not on medicine', items: ['Continue the plan until symptoms remit, with more psychoeducation and parenting advice.', '**See them less often** once symptoms settle and daily life goes well.'], next: [['Routine checks', 'fRout']] },
    f3: { short: 'No improvement for 6 months', q: 'Has there been no improvement in symptoms or functioning for 6 months?', hint: 'Refer sooner for deterioration, danger to the child, or affected physical health.', opts: [['Yes', 'f4'], ['Not yet 6 months', 'fRev']] },
    fRev: { title: 'Review and revise the plan', items: ['More psychoeducation and parenting advice.', 'Review psychosocial interventions, and **involve the child and carers** in decisions.', 'Offer regular follow-up.'], next: [['Routine checks', 'fRout']] },
    f4: { short: 'Condition', q: 'Add interventions, see them more often, and refer. Which condition is it?', opts: [['Developmental', 'fNo'], ['ADHD', 'fAdhd'], ['Conduct disorder', 'fNo'], ['Emotional disorder', 'fNo'], ['Depression', 'mFlu']] },
    fNo: { title: 'Refer to a specialist. No medicine', tone: 'warn', items: ['Ask for further assessment and advice on the plan.', '**Do not start medicine.**'], next: [['Routine checks', 'fRout']] },
    fAdhd: { title: 'ADHD: refer to a specialist', tone: 'warn', items: ['Refer for further assessment and management, **at any age**.', '**6 years or older**, with at least 6 months of psychosocial treatment: ask about **methylphenidate**.'], next: [['Is methylphenidate an option?', 'mMph'], ['Routine checks', 'fRout']] },
    fRout: { title: 'At every visit', items: ['Under 5: **development**.', 'New problems of mood, behaviour or learning. Worsening mood: back to **step 4**. **Suicidal thoughts: go to SUI.**', 'Stressors, including **violence or maltreatment**. Carers\' needs.', '**School attendance**, family and social life.', 'Adherence to psychosocial interventions, and to any medicine.'], links: [['Self-harm and suicide', '#/m/sui/helper']], next: [['Worsening mood: step 4', 'a4'], ['Monitor fluoxetine', 'fFlu'], ['Monitor methylphenidate', 'fMph']] },
    fFlu: { title: 'Monitoring fluoxetine', items: ['**Weekly for the first month**, then **monthly**.', 'Side-effects, mood and other symptoms.', '**Consult a specialist** for new or worse suicidal thoughts, self-harm, agitation, irritability, anxiety or insomnia.', 'Do not stop suddenly.'], links: [['Medicines', '#/m/cmh/guide/medicines']] },
    fMph: { title: 'Monitoring methylphenidate', items: ['**Every 3 months:** height, weight, blood pressure, side-effects, behaviour.', 'Watch for **misuse and diversion**.', '**Consult a specialist** for poor growth, raised blood pressure, agitation, anxiety or severe insomnia.', '**After 1 year:** consult a specialist about continuing.'], links: [['Medicines', '#/m/cmh/guide/medicines']] }
  }
});

MG.add('cmh', 'cards', {
  core: [
    { id: 'k01', tag: 'Overview', q: 'Name the three groups of disorders in this module, with examples.', a: 'Developmental (intellectual disability, autism spectrum disorders), behavioural (ADHD, conduct disorders), and emotional (anxiety, depression, fear, somatic symptoms).' },
    { id: 'k02', tag: 'Protocols', q: 'List the six protocols in order.', a: '1 developmental delay or disorder, 2 problems with behaviour, 3 ADHD, 4 conduct disorder, 5 problems with emotions, 6 emotional disorder or depression.' },
    { id: 'k03', tag: 'Protocols', q: 'What do all six protocols share?', a: 'Guidance on child and adolescent well-being, liaison with teachers, and links to community resources.' },
    { id: 'k04', tag: 'Protocols', q: 'In which protocol is parent skills training offered, not only considered?', a: 'Protocol 1, developmental delay or disorder. It is considered in ADHD, conduct disorder and emotional disorder.' },
    { id: 'k05', tag: 'Well-being', q: 'What does the guide advise on sleep, food and activity?', a: 'Regular bedtimes with no screens in the bedroom, three meals a day with some snacks, and 60 minutes or more of physical activity a day at ages 5 to 17.' },
    { id: 'k06', tag: 'Behaviour', q: 'How should a carer give instructions?', a: 'Clear, simple and short, with consistent rules about what is and is not allowed.' },
    { id: 'k07', tag: 'Behaviour', q: 'Give three reasons why physical punishment is ruled out.', a: 'It can harm the bond between child and carer, it works less well than other methods, and it can make behaviour worse.' },
    { id: 'k08', tag: 'Developmental', q: 'How do you teach a complex task to a child with a developmental disorder?', a: 'Break it into simple steps, teach one step at a time in everyday activities, and reward each step.' },
    { id: 'k09', tag: 'Developmental', q: 'What does the guide say about institutions and school in developmental disorders?', a: 'Avoid institutionalization. Keep the child in mainstream school as long as possible, even part-time.' },
    { id: 'k10', tag: 'Emotional', q: 'How do you help a child with excessive fears?', a: 'Acknowledge the fear, practise facing it one small step at a time, praise bravery, and make a coping plan.' },
    { id: 'k11', tag: 'School', q: 'Name four classroom changes that help.', a: 'Any four: front seat, extra time, long work in small pieces, more praise and rewards, chances to use strengths, a volunteer or a peer partner.' },
    { id: 'k12', tag: 'Carers', q: 'What is respite care, and who needs it most?', a: 'Trustworthy carers take over for a short time so that the main carer can rest. It matters most when the child has a developmental disorder.' },
    { id: 'k13', tag: 'Follow-up', q: 'What is the review interval in Protocols 1, 3, 4 and in Protocol 6?', a: 'At least every three months in Protocols 1, 3 and 4. At least once a month in Protocol 6.' },
    { id: 'k14', tag: 'Follow-up', q: 'What do you do if there is no improvement in 6 months?', a: 'Add interventions if available, see the child more often, and refer to a specialist.' },
    { id: 'k15', tag: 'Maltreatment', q: 'What do you do when you suspect maltreatment?', a: 'Put safety first. Refer to child protection services if necessary, contact legal and community resources as mandated, reassure the child, say where to get help, manage stressors, and follow up.' },
    { id: 'k16', tag: 'Problem or disorder', q: 'What separates a "problem" from a "disorder" in this module?', a: 'Mainly persistence, severity and considerable difficulty with daily functioning. For ADHD and conduct disorder that also means different settings for at least 6 months.' }
  ],
  recs: [
    { id: 'r01', tag: 'CAMH1', q: 'What does the 2023 guideline say about methylphenidate?', a: 'It may be considered for ADHD from 6 years, if impairment persists after environmental changes, a careful assessment was done, the family is informed and supported to decide, and a specialist prescribes or is consulted.', why: 'Conditional, low certainty.' },
    { id: 'r02', tag: 'CAMH2.1', q: 'Which programmes should be considered for all children?', a: 'Universally delivered interventions that improve emotional regulation: curriculum-based, family-based, exercise-based, or social and personal skills development.', why: 'Conditional, very low certainty.' },
    { id: 'r03', tag: 'CAMH2.2', q: 'What should be offered to children whose parents have mental health conditions?', a: 'CBT, psychoeducation and family-focused approaches, to prevent depression and anxiety.', why: 'Strong, low certainty.' },
    { id: 'r04', tag: 'CAMH3.1, 3.2', q: 'What two psychosocial interventions are strongly recommended in autism?', a: 'Social skills training with developmental behavioural approaches, and CBT for those who also have anxiety.', why: 'Low certainty for the first and moderate for the second.' },
    { id: 'r05', tag: 'CAMH3.3', q: 'Which part of CAMH3.3 for ADHD is strong, and which is conditional?', a: 'Strong: organizational skills training. Conditional: social skills training and cognitive interventions.', why: 'Moderate certainty.' },
    { id: 'r06', tag: 'CAMH3.4', q: 'What should be offered to children with disorders of intellectual development to improve communication and academic performance?', a: 'Beginning-to-read interventions.', why: 'Strong, moderate certainty. Teacher assistants can deliver them, not only specialists.' },
    { id: 'r07', tag: 'CAMH3.7, 3.8, 3.11', q: 'Compare structured physical exercise in autism, ADHD and cerebral palsy.', a: 'Conditional in autism and in ADHD. Strong in cerebral palsy.', why: 'Certainty is low in autism and cerebral palsy, and very low in ADHD.' },
    { id: 'r08', tag: 'CAMH3.5, 3.9, 3.10', q: 'Match the intervention: speech disorders, learning disorders, coordination disorders.', a: 'Early communication interventions with direct instruction; specialized instructional techniques; task-oriented instruction.', why: 'All conditional, very low certainty.' },
    { id: 'r09', tag: 'CAMH4.1', q: 'What is recommended for medicine in children and adolescents with anxiety disorders?', a: 'It is not recommended.', why: 'Strong, low certainty. The harms were judged to outweigh the benefits.' },
    { id: 'r10', tag: 'CAMH4.2', q: 'At what ages are antidepressants not recommended for depression?', a: '12 years and below.', why: 'Strong, low certainty.' },
    { id: 'r11', tag: 'CAMH4.3', q: 'When, and how, may fluoxetine be explored in adolescents?', a: 'At 13 to 17 years, in moderate to severe depression, when psychosocial interventions alone have failed. A specialist is involved, and it is combined with psychological treatment.', why: 'Strong, low certainty. The strong part is to offer specialist referral or consultation.' },
    { id: 'r12', tag: 'CAMH4.3', q: 'How large was the benefit of antidepressants over placebo in adolescents with depression, and who was often left out of the trials?', a: 'Small and not clinically significant. Adolescents at risk of suicide were often excluded.' }
  ],
  dx: [
    { id: 'd01', tag: 'Steps', q: 'List the seven assessment steps.', a: 'Developmental, inattention or hyperactivity, conduct, emotional (with depression in adolescents), other MNS conditions, home, school.' },
    { id: 'd02', tag: 'Development', q: 'Name the five developmental domains.', a: 'Motor, cognitive, social, communication and adaptive.' },
    { id: 'd03', tag: 'Development', q: 'What do you check in every child with suspected developmental delay?', a: 'Nutrition (including iodine), anaemia, infection (including ear infection and HIV/AIDS), vision, hearing, and epilepsy.' },
    { id: 'd04', tag: 'Hearing', q: 'Which signs suggest a hearing problem?', a: 'Does not turn to someone speaking behind them, does not react to loud noise, and, in an infant, does not make many different sounds.' },
    { id: 'd05', tag: 'ADHD', q: 'What four conditions must all be true to consider ADHD?', a: 'Multiple settings, at least 6 months, inappropriate for the developmental level, and considerable difficulty with daily functioning.' },
    { id: 'd06', tag: 'ADHD', q: 'Which physical conditions can resemble ADHD?', a: 'Thyroid disease, acute or chronic infection including HIV/AIDS, and uncontrolled pain such as ear infection or sickle cell disease.' },
    { id: 'd07', tag: 'Conduct', q: 'What makes defiant behaviour a possible conduct disorder?', a: 'Different settings, at least 6 months, more severe than ordinary mischief or rebelliousness, and considerable difficulty with functioning.' },
    { id: 'd08', tag: 'Tantrums', q: 'Describe a developmentally typical tantrum.', a: 'Usually under 5 minutes and not over 25, fewer than 3 a week, no self-injury or frequent physical aggression, and the child can calm down afterwards.' },
    { id: 'd09', tag: 'Fears', q: 'Match the ordinary fears to the ages: 9 months to 2 years, 2 to 5, 6 to 12, 13 to 18.', a: 'Strangers and separation; storms, darkness and animals; monsters, germs, injury and school; rejection by peers, performing and catastrophes.' },
    { id: 'd10', tag: 'Emotional', q: 'Which physical conditions can resemble or worsen an emotional disorder?', a: 'Thyroid disease, infection, anaemia, obesity, malnutrition, asthma, and side-effects of corticosteroids or inhaled asthma medicines.' },
    { id: 'd11', tag: 'Depression', q: 'What are the three parts of the check for depression in an adolescent?', a: 'Irritable, down or sad mood or loss of interest; several additional symptoms most days for the last 2 weeks; and considerable difficulty with functioning.' },
    { id: 'd12', tag: 'Home', q: 'What three questions make up the home assessment?', a: 'Is there a distressing or frightening situation? Does a carer have an MNS condition? Does the child get enough play and social contact?' },
    { id: 'd13', tag: 'Maltreatment', q: 'Which carer behaviours are red flags?', a: 'Persistent unresponsiveness, hostility or rejection, inappropriate threats such as abandonment, and harsh discipline.' },
    { id: 'd14', tag: 'Adolescents', q: 'What do you always offer an adolescent, and what do you explain?', a: 'Time alone without the carer. Explain confidentiality, and when adults would be told.' }
  ],
  pharm: [
    { id: 'p01', tag: 'Overview', q: 'What are the only two medicines in this module?', a: 'Methylphenidate for ADHD, and fluoxetine for depression in adolescents. Both need a specialist.' },
    { id: 'p02', tag: 'Methylphenidate', q: 'From what age may methylphenidate be considered?', a: '6 years.' },
    { id: 'p03', tag: 'Methylphenidate', q: 'What is monitored on methylphenidate, and how often?', a: 'Every three months: height, weight, blood pressure, side-effects and behaviour. Also the potential for misuse and diversion.' },
    { id: 'p04', tag: 'Methylphenidate', q: 'Which side-effects on methylphenidate need a specialist?', a: 'Poor gain in weight or height, raised blood pressure, agitation, anxiety and severe insomnia.' },
    { id: 'p05', tag: 'Methylphenidate', q: 'What happens after one year on methylphenidate?', a: 'Consult a specialist about continuing. The 2023 guideline also asks for specialist reassessment at least once a year.' },
    { id: 'p06', tag: 'Fluoxetine', q: 'What is the adolescent dose of fluoxetine in the 2016 guide?', a: 'Start 10 mg daily. Increase to 20 mg if there is no response in 6 weeks. Maximum 40 mg.', why: 'From the Depression module, Table 1.' },
    { id: 'p07', tag: 'Fluoxetine', q: 'How often do you review an adolescent who starts fluoxetine?', a: 'Weekly for the first month, then every month.' },
    { id: 'p08', tag: 'Fluoxetine', q: 'Which adverse events on fluoxetine need a specialist?', a: 'New or worse suicidal thoughts, self-harm, agitation, irritability, anxiety or insomnia.' },
    { id: 'p09', tag: 'Fluoxetine', q: 'How long is fluoxetine continued in an adolescent, and how is it stopped?', a: 'For 9 to 12 months after symptoms resolve, then tapered over at least 4 weeks with close monitoring.', why: 'The 2023 minimum of 6 months after remission (DEP2) is written for adults.' },
    { id: 'p10', tag: 'Avoid', q: 'In which two groups does the guide rule out medicine completely?', a: 'Developmental disorders and conduct disorder.' },
    { id: 'p11', tag: 'Avoid', q: 'Which antidepressants are never used in this module?', a: 'TCAs, and any SSRI other than fluoxetine.' },
    { id: 'p12', tag: 'Epilepsy', q: 'A child has epilepsy and a behavioural disorder. Which antiseizure medicine do you avoid?', a: 'Phenobarbital, if possible.', why: 'From the Epilepsy module (chapter 5).' }
  ],
  cases: [
    { id: 'c01', tag: 'Tantrums', q: 'A 3-year-old boy cries and throws himself on the floor about twice a week when he is refused sweets. Each episode lasts 3 minutes and he settles by himself. His mother asks whether this is a disorder. What is the best answer?', choices: ['It is conduct disorder, because tantrums are on the list', 'It is typical for his age, and advice on behaviour can help', 'He needs referral, because any physical outburst is a red flag', 'He should be assessed for ADHD at 6 years'], answer: 1, why: 'Under 5 minutes, fewer than 3 a week, no injury, and he calms himself. Guidance on improving behaviour can be given even with no disorder.' },
    { id: 'c02', tag: 'ADHD', q: 'A 7-year-old girl has been restless and distractible for 8 months, at home and in class, and is failing. She has had ear pain and discharge for weeks. What do you do first about the possible ADHD?', choices: ['Refer her for methylphenidate, as she is over 6', 'Conclude that ADHD is excluded', 'Treat the ear infection, then use Protocol 3', 'Wait until symptoms have lasted 12 months before you act'], answer: 2, why: 'Uncontrolled pain, such as from an ear infection, can resemble ADHD. Treat it, then go to Protocol 3. The guide needs 6 months, not 12.' },
    { id: 'c03', tag: 'ADHD', q: 'A 5-year-old boy has clear ADHD symptoms in all settings for a year. His parents ask for methylphenidate. What do you advise?', choices: ['Psychosocial interventions only, as he is under 6', 'Methylphenidate at half the usual dose for his age', 'Fluoxetine, because it is safer in young children', 'No help until he is 6, and then a specialist referral'], answer: 0, why: 'Methylphenidate may be considered only from 6 years (CAMH1). Carer support, guidance on behaviour, work with the school and parent skills training can start now.' },
    { id: 'c04', tag: 'Conduct', q: 'A 14-year-old boy has fought, stolen and skipped school for 10 months, at home and at school. His father asks for "something to calm him". What does the guide say?', choices: ['Low-dose risperidone for up to 6 weeks', 'Methylphenidate, if a specialist agrees', 'Fluoxetine, since irritability may mean that he is depressed', 'Psychosocial interventions, and no medicine'], answer: 3, why: 'This fits conduct disorder, Protocol 4: psychoeducation, guidance on behaviour, carer support, school, parent skills training and behavioural interventions. No medicine. Still check for depression at step 4.' },
    { id: 'c05', tag: 'Developmental', q: 'A 2-year-old does not speak and does not turn when called from behind. He plays, walks and makes eye contact. What is the next step?', choices: ['Diagnose autism and begin Protocol 1', 'Consult a specialist to evaluate his hearing', 'Reassure the parents that late talking runs in families', 'Give iodine supplements and review him in 6 months'], answer: 1, why: 'Not turning to a voice from behind suggests a hearing problem. The guide asks for specialist evaluation, along with Protocol 1 for the delay.' },
    { id: 'c06', tag: 'Anxiety', q: 'A 16-year-old girl has had an anxiety disorder for a year. Seven months of psychosocial treatment have not helped. A relative suggests an SSRI. What fits mhGAP?', choices: ['Start fluoxetine 10 mg, with weekly review', 'Start diazepam for 2 weeks while she waits for CBT to begin', 'Refer to a specialist, without starting medicine', 'Start amitriptyline at night'], answer: 2, why: 'CAMH4.1 (2023, strong): no medicine for anxiety disorders in children and adolescents. The 2016 follow-up also says to refer and not to start medicine.' },
    { id: 'c07', tag: 'Depression', q: 'A 12-year-old boy has moderate depression. Psychosocial treatment has not worked. Which statement is correct under the 2023 guideline?', choices: ['Fluoxetine may be explored, because he is 12', 'Any SSRI may be used if a specialist agrees', 'Antidepressants are not recommended at his age', 'Amitriptyline is preferred, as it helps sleep too'], answer: 2, why: 'CAMH4.2: not at 12 years and below. The 2016 guide allowed fluoxetine to be explored at 12 or older.' },
    { id: 'c08', tag: 'Depression', q: 'A 15-year-old with severe depression has not improved with psychosocial treatment. What does the 2023 guideline recommend?', choices: ['Start fluoxetine alone at the health centre, with review in 3 months', 'Offer specialist referral or consultation, to explore fluoxetine with psychological treatment', 'Switch to amitriptyline, starting with a low dose at bedtime', 'Continue the same psychosocial plan for another year'], answer: 1, why: 'CAMH4.3 (strong). It covers ages 13 to 17 with moderate to severe depression, and the medicine is combined with psychological treatment.' },
    { id: 'c09', tag: 'Fluoxetine', q: 'A 16-year-old started fluoxetine 10 days ago on specialist advice. She is now agitated, cannot sleep and has new thoughts of suicide. What do you do?', choices: ['Assess the suicide risk now and consult the specialist', 'Double the dose, because it is not yet working', 'Reassure her that this passes, and see her in a month', 'Change to a TCA'], answer: 0, why: 'New suicidal thoughts, agitation and insomnia are the adverse events that need a specialist. Imminent risk is managed first (SUI).' },
    { id: 'c10', tag: 'Maltreatment', q: 'A 6-year-old has several bruises in the shape of a belt. Her stepfather says that she fell, and he answers every question for her. What is the best next step?', choices: ['Ask her in front of him what happened', 'Accept the explanation and book a visit in 1 month', 'Advise him on mild punishment, and close the case', 'Secure her safety and speak with her without him present'], answer: 3, why: 'The explanation does not fit the injury. Safety comes first. Do not ask in front of a carer who may be responsible. Refer to child protection services as needed and as mandated.' },
    { id: 'c11', tag: 'Home', q: 'An 8-year-old has become withdrawn. His mother has been low, tearful and without energy for 2 months. What does the guide ask you to do for her?', choices: ['Refer the child only, since the mother is not your patient', 'Tell her to hide her mood from him', 'Assess and manage her condition, and give carer support', 'Arrange for him to live with relatives until she is better'], answer: 2, why: 'Carer depression can worsen a child\'s disorder. The 2023 guideline also strongly recommends CBT, psychoeducation and family-focused approaches for children in this situation (CAMH2.2).' },
    { id: 'c12', tag: 'Monitoring', q: 'A 9-year-old has taken methylphenidate for 3 months. Which set of checks does the guide ask for now?', choices: ['Full blood count, liver function and ECG', 'Height, weight and blood pressure', 'Serum level of the medicine and thyroid function', 'Fasting glucose and lipids'], answer: 1, why: 'Every three months: height, weight, blood pressure, reported side-effects and changes in behaviour. Also watch for misuse and diversion.' },
    { id: 'c13', tag: 'Autism', q: 'A 13-year-old with autism speaks well and has severe worry about school. Which treatment for the anxiety carries a strong recommendation in 2023?', choices: ['Sertraline', 'Structured physical exercise three times a week', 'Beginning-to-read interventions', 'Cognitive behavioural therapy'], answer: 3, why: 'CAMH3.2 (strong, moderate certainty). Adapt it: more written and visual information, short breaks, and a carer in sessions. Medicine is not recommended for anxiety (CAMH4.1).' },
    { id: 'c14', tag: 'ADHD', q: 'A 10-year-old boy with ADHD keeps losing his homework and never finishes tasks. His parents want help without medicine. Which intervention carries a strong 2023 recommendation for ADHD?', choices: ['Social skills training', 'Structured physical exercise', 'Organizational skills training', 'Beginning-to-read interventions'], answer: 2, why: 'CAMH3.3 is split: organizational skills training is strong, while social skills training and cognitive interventions are conditional. Exercise in ADHD is conditional (CAMH3.8). Beginning-to-read work is for disorders of intellectual development (CAMH3.4).' },
    { id: 'c15', tag: 'Depression', q: 'For 3 weeks a 15-year-old boy has been irritable most days. He has quit basketball, sleeps badly, feels worthless, cannot concentrate and is failing at school. He says that he is not sad. He has had no mania and no recent loss, and is physically well. What do you consider?', choices: ['Moderate to severe depression', 'Ordinary teenage behaviour, as he denies sadness', 'Conduct disorder, because of the irritability', 'ADHD, because his grades have dropped'], answer: 0, why: 'In adolescents the core mood can be irritable, not only sad. He also has lost interest, has several other symptoms for more than 2 weeks, and is not functioning. Ask about suicide, then use Protocol 6.' },
    { id: 'c16', tag: 'School', q: 'An 11-year-old girl has missed 3 weeks of school because classmates bully her. She wants to go back but is afraid. What is the best plan?', choices: ['Keep her at home until the fear is gone', 'Send her back full time tomorrow, with all missed exams', 'Advise a change of school without asking her teachers', 'With consent, work with her teachers to stop the bullying, and plan a stepwise return'], answer: 3, why: 'Teachers are contacted after consent, and advised on stopping the bullying. The child returns as soon as possible, in gradual steps and with no tests to sit at first.' }
  ]
});
