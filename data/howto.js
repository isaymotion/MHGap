/* How to Use: this app's own guide topics and tour steps. Shared topics (menu, Aa, backup, offline, install, updates) come from js/tour.js.
   Format and writing rules: app-howto-tour skill. Test after any change: python scripts/check_howto.py <app>. */
window.HOWTO = {
  prefix: 'mgs:v1:',
  restore: ['last'],   // the tour opens module 1: put the reader's own place back afterwards
  quick: ['around', 'modules', 'review', 'lookup', 'display', 'backup'],
  topics: [
    {
      id: 'modules', title: 'Study a module', summary: 'Study guide, step helper, cards and quiz',
      body: [
        'Tap **Modules** and pick one of the 11 chapters. Each chapter has a row of buttons:',
        { list: ['**Study guide**: the whole module, explained, with questions to check yourself.', '**Step helper**: the assess, manage and follow-up steps as questions you tap through. It is in the clinical chapters.', '**High yield**: the must-know facts.', '**Flashcards** and **Quiz**: test yourself on that chapter.'] },
        'Slide the row sideways to see all the buttons. **Jump to a section** takes you straight to one part of the study guide.',
        'Notes in the text show where the 2023 guideline changed the 2016 Intervention Guide.'
      ],
      tour: [
        { quick: true, home: true, target: ['.tabbar a[href="#/modules"]', { sel: '#sidenav a[href="#/modules"]', text: 'All 11 chapters are here. Click to see the list.' }], title: 'Pick a module', text: 'All 11 chapters are here, from Essential Care and Practice to suicide and dementia.' },
        { quick: true, at: '#/m/dep/guide', target: 'main a[href="#/m/dep/helper"]', title: 'Everything for one module', text: 'Read the study guide, walk through the step helper, then test yourself. Slide this row sideways for more.' },
        { at: '#/m/dep/guide', target: 'main button.mark', title: 'Bookmark a part', text: 'Tap the ribbon beside a heading to find it again under Bookmarks.' },
        { at: '#/m/dep/guide', target: ['.jump summary', '.jumpnav'], title: 'Jump to a section', text: 'Go straight to the part you need instead of scrolling.' },   // after the bookmark step on purpose: that step scrolls the sticky bar into view
        { at: '#/m/dep/helper', target: ['#helper h2', '#helper'], title: 'Practice the steps', text: 'Answer each question to see what the Intervention Guide says to do next. Your answers are not saved.' }
      ]
    },
    {
      id: 'review', title: 'Review a few cards a day', summary: 'Spaced flashcards from every chapter',
      body: [
        { steps: ['Tap **Review**. Cards that are due come first, then new ones.', 'Answer in your head, then tap **Show answer**.', 'Rate yourself **Again**, **Hard**, **Good** or **Easy**.'] },
        'Cards you find hard come back sooner. You can choose 10, 20 or 40 new cards a day at the top of the page.'
      ],
      tour: [
        { quick: true, at: '#/review', target: ['#player .fc', '#player .card', '#player'], title: 'Today’s cards', text: 'Answer in your head, tap Show answer, then rate yourself. Cards you find hard come back sooner.' },
        { at: '#/review', target: ['#player [data-show]', '#player'], title: 'Check your answer', text: 'The answer opens under the question.', act: 'Tap Show answer.', try: true },
        { at: '#/review', target: ['#player .rate', '#player'], title: 'Rate how well you knew it', text: 'Again brings the card back soon. Good and Easy save it for later.' }
      ]
    },
    {
      id: 'lookup', title: 'Look something up', summary: 'Emergencies, first-line choices, recommendations',
      body: [
        { list: ['**Emergency cards**: steps for convulsions, self-harm and other emergencies.', '**First-line helper**: pick a condition and a situation to see what comes first.', '**Recommendations**: the 2023 recommendations. Filter them by module, strength and more.', '**Master Chart lookup**: type what you see to find the right module.', '**Here or refer**: what can be managed in primary care, and when to consult or refer.'] },
        { note: 'This is a study app. Confirm every dose against your hospital’s protocol and current labelling.' }
      ],
      tour: [
        { quick: true, at: '#/emergency', target: '#em-convulsion summary', title: 'Emergency cards', text: 'Tap a card to open its steps. Confirm every dose against your hospital’s protocol.' },
        { quick: true, at: '#/first', target: 'main a[href="#/first/dep"]', title: 'What comes first?', text: 'Pick a condition, then the situation, to see the first choice and what to avoid.' },
        { at: '#/recs', target: 'main select', title: 'Find a recommendation', text: 'Narrow the 2023 recommendations by module, strength or certainty.' },
        { at: '#/chart', target: '#chart-q', title: 'Start from what you see', text: 'Type a presentation, such as voices or convulsion, to find the module to open.' }
      ]
    },
    {
      id: 'exam', title: 'Practice for boards', summary: 'Mixed cases and your mistakes',
      body: [
        'Open **Board-style exam** from Home or the menu. Choose how many cases, timed or untimed, and which chapters. Answers are shown only at the end.',
        'Wrong answers, and cards you rate Again, are collected under **Mistakes**. An item leaves the list when you get it right.'
      ],
      tour: [
        { at: '#/exam', target: 'main h1', title: 'Build your exam', text: 'Choose the number of cases, the timing and the chapters below, then tap Start.' },
        { at: '#/mistakes', target: 'main h1', title: 'Your mistakes', text: 'Items you get wrong are kept here until you get them right.' }
      ]
    },
    {
      id: 'handouts', title: 'Teach the ward', summary: 'One-page handouts for nurses',
      body: ['**Nurse handouts** has 10 single pages to read or print, such as suicide risk on the ward and calming an agitated person.'],
      tour: [{ at: '#/handouts', target: 'main a[href="#/handouts/suicide-risk"]', title: 'Nurse handouts', text: 'Open a page to read it or print it for ward teaching.' }]
    }
  ]
};
