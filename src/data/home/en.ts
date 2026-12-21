import type { HomeContent } from './es';

/** English copy of the home page. Keep it in step with the approved text in `es.ts`. */
export const en: HomeContent = {
  meta: {
    title: 'César Moreno · Agents, websites and product',
    description:
      'I design and build websites and apps. I create AI agents and connect them to your company’s systems. Product engineer, 13 years building software.',
  },
  a11y: {
    skip: 'Skip to the case studies',
    intro: 'Introduction',
    mainNav: 'Main',
    menuNav: 'Sections',
    portrait: 'Portrait of César Moreno',
  },
  nav: {
    agents: 'Agents',
    webs: 'Websites',
    projects: 'Projects',
    method: 'How I work',
    contact: 'Contact',
    menu: 'Menu',
    closeMenu: 'Close menu',
    menuAgents: 'AI agents',
    menuWebs: 'Selected websites',
    menuProjects: 'Personal projects',
    switchShort: 'ES',
    switchLong: 'Español',
    switchLabel: 'ES · Ver esta página en español',
  },
  hero: {
    discipline: 'AI Engineering',
    role: 'Product engineer',
    since: '13 years building software',
    title: ['I care about', 'what happens', 'after the click.'],
    intro:
      'I design and build websites and apps. I create AI agents and connect them to your company’s systems. For one shop, I linked Telegram to the cash register. My agent matches payments to orders so sales knows which ones to check.',
    agentsCta: 'See agents',
    websCta: 'See sites',
  },
  agents: {
    tag: 'AI agents',
    heading: 'The work I delegate to my agents',
    lead: 'How I connected a shop’s cash register to Telegram, automated the 3D modeling for an order and organized code review with AI agents.',
    group: 'Automation case studies',
    tabs: { sales: 'Sales', workshop: '3D workshop', development: 'Development' },
    sales: {
      tag: 'Sales and payments · Gift shop',
      title: 'How much was collected, and what still needs checking?',
      body: 'I connected an AI agent to Telegram and a shop’s cash register. It reads the receipt, looks for duplicates and suggests which order the payment belongs to. Only when the team confirms does the agent record it and the register update the balance.',
      cta: 'See how a payment is recorded',
      proofTag: '22 orders from November 2026',
      scope:
        'We compare the amount collected for the same orders on two dates. The difference does not measure the agent’s effect.',
      caption:
        'Status of the same 22 orders on two dates and percentage of the net amount collected',
      columns: ['Status', 'Nov 30', 'Dec 20'],
      rows: [
        ['Paid in full', '13', '17'],
        ['Deposit paid', '4', '2'],
        ['No payment recorded', '5', '3'],
      ],
      total: ['Net amount collected', '69%', '89%'],
      insight:
        '<b>5 orders to check.</b> As of December 20, 3 still had no payment recorded and 2 had a deposit.',
      bridgeTag: 'Separate simulation · Sales',
      bridge: 'How many more sales would justify following up on quotes?',
      bridgeCta: 'Try it with sample figures',
    },
    workshop: {
      tag: '3D modeling · Batch production',
      title: '22 custom keychains from a single list',
      viewsGroup: 'Keychain views',
      result: '27 min 54 s less',
      estimate:
        'Estimate for the same 44 pieces when going from 7 to 3 print plates. Both options use about 127 g of material.',
      body: [
        'One name appeared twice. To deliver both keychains, I asked my agent for one model per row. It fitted the letters to the graduation cap and used their outline to cut the recess in the base.',
        'I tested the fit and approved <span class="studio-measure">0.15 mm</span> of clearance per side. The agent generated 22 bases and 22 raised names.',
      ],
      cta: 'See the fit and the print times',
      bridge: 'This is how an order gets personalized online.',
      bridgeCta: 'See the Vinacer design',
    },
    development: {
      tag: 'Development · A real task',
      title: 'From a Linear task to tested code',
      body: 'I pick a task in Linear. My agents read the thread and propose a plan. Once I approve it, one of them codes the change and runs the tests. Another reviews the code. This time it found a bug the tests did not cover.',
      cta: 'See what the review found',
      proofTag: 'New test · Before and after',
      result: 'The team was not being alerted when a permissions error stopped the operation.',
      why: 'After the review, we added a test that reproduces the bug and checks whether the alert is raised.',
      group: 'Compare the test before and after the fix',
      before: {
        label: 'Before the fix',
        signal: '<b>11 of 12</b> tests passed',
        body: 'The operation was blocked. The team should have been alerted so they could investigate.',
      },
      after: {
        label: 'After the fix',
        signal: '<b>12 of 12</b> tests passed',
        body: 'The operation stayed blocked and the test confirmed that the alert was raised.',
      },
      bridge: 'I also consult my agents during meetings.',
      bridgeCta: 'Meet Scribe',
    },
  },
  studio: {
    enlarge: 'Enlarge',
    heading: '3D keychains',
    fitHeading: 'The fit',
    zoom: '2× · Double the size',
    close: 'Close image',
    canvas: 'Image of the model',
    group: 'Images of the model',
    zoomHelp: 'Move around the image to see the details. Press 2× to return to the initial size.',
    views: {
      keychain: {
        label: 'Keychain',
        alt: 'Black graduation cap with the name Valentina in raised white letters and a silver ring.',
        caption: '3D render · Sample name.',
        detail: 'The agent cut the recess from the letters. The ring illustrates the assembly.',
      },
      series: {
        label: 'Series',
        alt: 'Three graduation caps of the same width with the names Daniel, Valentina and Maximiliano in different sizes.',
        caption: '3D render · Sample names.',
        detail:
          'The agent fits each name to the width of the cap. All three bases measure 70\u00a0mm.',
      },
      relief: {
        label: 'Relief',
        alt: 'Close-up of the white letters rising from the black base.',
        caption: '3D render · 1.2\u00a0mm relief.',
        detail:
          'One millimeter of each letter sits inside the base. The remaining 1.2\u00a0mm form the relief.',
      },
      base: {
        label: 'Base',
        alt: 'Black graduation cap base with a recess that follows the outline of the name Valentina.',
        caption: '',
        detail: 'The base is 3 mm high. The recess is 1 mm deep.',
      },
      lift: {
        label: 'Apart',
        alt: 'The name Valentina as a single white piece, floating above the recess in the base.',
        caption: '',
        detail: 'The name prints as a single piece. I lifted it here to show the recess.',
      },
      fit: {
        label: 'Fitted',
        alt: 'White letters fitted into the black graduation cap. The name rises above the base.',
        caption: '',
        detail: 'The letters are 2.2 mm high. Once fitted, they rise 1.2 mm.',
      },
    },
  },
  cases: {
    close: 'Close case study',
    sales: {
      heading: 'Sales and payments',
      tag: 'Telegram · Sales and payment records',
      summary: 'A receipt may be the deposit for an order that already exists.',
      body: 'I created an agent that checks the cash register from Telegram. That way the team can tell a new sale from a payment for an earlier one.',
      evidence: [
        [
          'It reads and cross-checks',
          'The agent extracts the amount and the transaction number from the receipt. It checks whether it was already recorded and compares the payment with the open orders.',
        ],
        [
          'A person confirms',
          'If the amount differs from the message, the agent asks for clarification. It shows the entry it proposes and waits for confirmation before recording it.',
        ],
        [
          'The register works out what is due',
          'The team can check the balance of each order and separate deposits from sales with no payment recorded.',
        ],
      ],
      balanceTag: 'The same 22 orders from November 2026',
      balanceGroup: 'Check the register on a given date',
      november: {
        label: 'November 30',
        summary: '69% of the net amount collected',
        body: '13 orders settled. Of the 9 outstanding, 4 had a deposit and 5 still had no payment recorded.',
      },
      december: {
        label: 'December 20',
        summary: '89% of the net amount collected',
        body: '17 orders settled. Of the 5 outstanding, 2 had a deposit and 3 still had no payment recorded.',
      },
      after:
        'Before contacting the customer, sales can check whether a payment was never recorded or a balance is still due.',
      note: 'Rounded figures from historical records. Cancellations are excluded and adjustments are included. The difference between dates does not mean the agent brought in additional payments.',
    },
    workshop: {
      heading: '3D workshop',
      tag: 'From model to print',
      summary: 'I tested one keychain first.',
      body: 'I left 0.15 mm of clearance per side so the letters would slide into the base. Once I had checked the fit, the agent generated the 22 bases and the 22 raised names.',
      fitTag: '3D model · Sample name',
      fitGroup: 'See how the letters fit',
      compare: 'Then I compared two ways of arranging the same pieces on the print plates.',
      caption: 'Estimates for the 44 pieces <span class="time-format">(h:min:s)</span>',
      columns: ['Plates', 'Printing', 'Material'],
      rows: [
        ['7', '5:30:40', '126.99 g'],
        ['3', '5:02:46', '126.93 g'],
      ],
      result: '27 min 54 s less estimated printing.',
      layout:
        'The compact arrangement fits 11 bases on each of the first two plates and all 22 names on the third. If letters come loose on that plate, there are more pieces to check at once.',
      note: 'The software estimates printing time only. Fit tests, assembly and reprints are counted separately. Two names came out wrong and needed another print.',
    },
    development: {
      heading: 'Development with agents',
      tag: 'From request to test · Anonymous case',
      summary:
        'The system stopped the operation but never sent the team the alert they needed to investigate.',
      evidence: [
        [
          '01 · I select a task in Linear',
          'My agents read the request and the conversation, locate the affected code and propose what to change and how to test it. I review that plan before giving the go-ahead.',
        ],
        [
          '02 · One agent codes and tests',
          'Two full suites passed for this change: 162 service tests and 1,048 run with Vitest. The independent review was still pending.',
        ],
        [
          '03 · Another agent reviews the code',
          'It discovered that a permissions error could stop the process without any alert. Before moving on, we reproduced the error in a new test and checked whether the system raised the alert.',
        ],
        [
          '04 · I verify the fix',
          'Of the 12 tests in the specific group, one failed before the fix. Afterwards all 12 passed. The operation stayed blocked and the system raised the expected alert.',
        ],
      ],
      note: 'The results come from separate runs. The decision to release stays with the team.',
    },
  },
  calculator: {
    heading: 'Following up on quotes',
    close: 'Close calculator',
    tag: 'Proposal · Hypothetical figures',
    summary: 'How many additional sales would cover the cost of following up?',
    body: 'The agent would match quotes in the sales system (CRM) with orders and inventory. It would rule out purchases already closed and check whether we can deliver on time. With that list, the salesperson would decide whom to call.',
    instructions:
      'Margin is what is left of a sale after paying its variable costs. In the monthly cost, include the tool and the team’s time. Use whole numbers in a single currency. No data is sent.',
    margin: 'Margin per sale',
    cost: 'Monthly cost',
    extra: 'Additional sales per month',
    reset: 'Reset the example',
    measure: 'How I would verify the additional sales',
    measureBody: [
      'I would randomly split customers with eligible quotes into two comparable groups. One would keep the usual follow-up and the other would also use the agent’s suggestions.',
      'Over the same period I would compare paid orders per customer and margin, minus returns and the cost of following up. I would also look at repeated contacts and opt-outs. I would only count the difference attributable to the change.',
    ],
    messages: {
      invalid: 'Check the values in the example.',
      invalidField: 'Use a whole number from 0 to {max} in “{field}”.',
      noCost: 'The monthly cost is zero.',
      noMargin: 'With no margin, sales do not cover the cost.',
      one: '1 additional sale covers the cost.',
      many: '{n} additional sales cover the cost.',
      sum: 'In this example: {extra} × {margin} − {cost} = {net}. {balance}',
      surplus: 'That would leave {n} in your favor.',
      shortfall: 'You would be {n} short of covering the cost.',
      even: 'Break-even point.',
    },
  },
  webs: {
    tag: 'Design and development',
    heading: 'Selected websites',
    lead: 'How I connected what the buyer sees with the way each business works.',
    open: 'See website screenshots',
    items: {
      ubero: {
        name: 'Ubero',
        status: 'Live',
        openLabel: 'See website screenshots of Ubero',
        coverAlt: 'Crop fields and the Ubero logo.',
        body: 'I organized the catalog so buyers can compare cocoa beans, powder and butter. I built an editor so Ubero can update its range on its own.',
        cta: 'Compare the filters',
      },
      daless: {
        name: 'D’Aless Med',
        status: 'Live',
        openLabel: 'See website screenshots of D’Aless Med',
        coverAlt: 'A stethoscope and the D’Aless Med logo.',
        body: 'I migrated 104 products to a panel run by the sales team. When they publish a change, the site sends each old link to the product page, or to the catalog if sales has hidden it.',
        cta: 'See what happens to an old link',
      },
      vinacer: {
        name: 'Vinacer',
        status: 'In progress',
        openLabel: 'See website screenshots of Vinacer, in progress',
        coverAlt: 'A woman holds two gift boxes next to the Vinacer logo.',
        body: 'One wrong name can mean remaking a gift. I am designing the shop so you can check every piece: Marco on the stand and Martín on the keychain.',
        cta: 'See the name on each piece',
      },
    },
  },
  gallery: {
    close: 'Close images',
    section: 'Section',
    format: 'Format',
    mobile: 'Mobile',
    desktop: 'Desktop',
    works: {
      ubero: {
        title: 'Ubero',
        proof: 'Compare the filters',
        shots: [
          {
            label: 'Home',
            text: 'Buyers who know what they need can request a quote. Those who want to compare foods can go to the catalog.',
          },
          {
            label: 'Catalog',
            text: 'When buyers choose cocoa, they see all three options together: beans, powder and butter.',
          },
        ],
      },
      daless: {
        title: 'D’Aless Med',
        proof: 'See the catalog migration',
        shots: [
          {
            label: 'Home',
            text: 'The home page leads to the catalog or starts an inquiry. The team can update it from the panel.',
          },
          {
            label: 'Catalog',
            text: '67 published products. The first page shows 12 and lets you load the rest.',
          },
          {
            label: 'Filters',
            text: 'Of 67 products, 16 are imported. Choosing “Equipos médicos” (medical equipment) as well leaves 6 to compare.',
          },
        ],
      },
      vinacer: {
        title: 'Vinacer · In progress',
        proof: 'See one or two names',
        shots: [
          {
            label: 'Shop',
            text: 'The Desk Pack includes a phone stand and a keychain. Buyers choose which name goes on each piece.',
          },
          {
            label: 'Personalize',
            text: 'The checkbox shares the name “Marco”. The summary shows how each piece will look before it is added to the order.',
          },
        ],
      },
    },
  },
  webDetail: {
    close: 'Close project details',
    ubero: {
      tag: 'Catalog · Live',
      summary: 'What changes when you choose another food?',
      body: 'Buyers can compare the options within one family without going through the whole catalog.',
      group: 'Compare catalog filters',
      cocoa: {
        label: 'Cocoa',
        caption: 'Cocoa beans, cocoa powder and cocoa butter.',
        alt: 'Ubero screenshot with the cocoa filter selected and all three products together.',
      },
      coffee: {
        label: 'Coffee',
        caption: 'Unroasted coffee.',
        alt: 'Ubero screenshot with the coffee filter selected and a single product.',
      },
      note: 'Screenshots of the public catalog. The editor I built to keep the range up to date is for internal use.',
    },
    daless: {
      tag: 'D’Aless Med · 104 products migrated',
      summary: 'Sales decides what to publish. The site updates the links.',
      body: [
        'I migrated the catalog from WooCommerce to Sanity. I connected the sales panel to the site’s publishing process so the team can withdraw or restore a product without asking for a code change.',
        'Where each link leads depends on the product’s status:',
      ],
      group: 'Product in the panel',
      visible: {
        label: '67 visible',
        summary: 'Old link → current product page',
        body: 'People reach the product they saved, even if its address has changed. From the product page they can request a quote.',
      },
      hidden: {
        label: '37 hidden',
        summary: 'Old link → catalog',
        body: 'If sales hides the product page, the link leads to the catalog to look for an alternative. Once it is published again, that link goes back to the product page.',
      },
      filters:
        'With the filters, buyers can go from 67 products to 16 imported ones and then to 6 imported medical devices.',
      cta: 'Enlarge the filtered catalog',
      note: 'I tested all 104 links with and without a trailing slash before the domain change. On the live site I checked a sample of links, the catalog and the filters. How many inquiries turn into sales is still to be measured.',
    },
    vinacer: {
      tag: 'Personalization · In progress',
      summary: 'One name for both gifts?',
      body: 'In the design, you can type the name once for the whole gift. If each piece is for someone different, you clear the checkbox and choose another name for the keychain.',
      group: 'Compare the names in the order',
      one: {
        label: 'One name',
        alt: 'Checkbox selected to put Marco on both the stand and the keychain.',
        caption: 'Stand: Marco · Keychain: Marco',
      },
      two: {
        label: 'Two names',
        alt: 'Checkbox cleared. The first field contains Marco and the second, Martín.',
        caption: 'Stand: Marco · Keychain: Martín',
      },
    },
  },
  projects: {
    label: 'Personal projects',
    scribe: {
      question: 'Can we turn on payments?',
      body: [
        'I created Scribe to prepare for my meetings and consult my AI agents while I keep listening.',
        'While Hex transcribes live on my Mac, I ask them to find out what happened when a customer tried to pay again after losing the connection.',
        'I check the sources before answering and, when we finish, I confirm what I committed to.',
      ],
      cta: 'See what I asked',
      meeting: 'Fictional meeting',
      stages: 'Moment of the meeting',
      before: {
        label: 'Before',
        voice: 'My agent · Before joining',
        said: 'A normal purchase passed the test. We still need to know what happens if the connection drops during payment.',
        mine: 'What I want to clear up',
        reply: 'Can we turn on payments without risking a duplicate order?',
        outcome:
          '<b>My criterion:</b> one purchase must create a single order, even after a retry.',
      },
      live: {
        label: 'Live',
        voice: 'Team · 10:15',
        said: '“César, can we turn on payments in the shop yet?”',
        mine: 'I consult two agents',
        reply:
          'One finds the 10:12 test. Another checks the shop’s log: <em>one charge and two orders.</em>',
        outcome: '<b>I answer:</b> “Not yet. We could ship two orders for a single purchase.”',
      },
      after: {
        label: 'After',
        voice: 'What the meeting agreed',
        said: 'We keep payments off until the duplicate order is fixed.',
        mine: 'What I committed to',
        reply: '“I’ll fix it and repeat the test with the connection interrupted.”',
        outcome:
          '<b>I confirm the note.</b> It is on me to prove that a retry creates a single order.',
      },
    },
    scribeProof: {
      heading: 'Scribe · Live',
      close: 'Close the Scribe query',
      tag: 'Fictional meeting · 10:15',
      summary: '“What happened when the connection dropped during payment?”',
      body: 'While the team talks, I can consult other AI agents. This is the information I would check before answering.',
      evidence: [
        [
          'One agent looks for the latest test',
          '10:12 · On retry, purchase C-87 created one charge and two orders ready to ship.',
        ],
        [
          'Another checks the shop’s log',
          'It finds a single charge, P-87, and two instructions to prepare the shipment: E-202 before the drop and E-203 after the retry.',
        ],
        [
          'My decision',
          'I hold off on turning on payments. First I fix the bug and check that repeating the operation creates a single order.',
        ],
      ],
      log: 'See the log for purchase C-87',
      entries: [
        ['10:11:05', 'Charge accepted · P-87'],
        ['10:11:06', 'Prepare shipment · E-202'],
        ['10:11:07', 'Connection drops'],
        ['10:12:01', 'Payment retried · P-87'],
        ['10:12:02', 'Prepare shipment · E-203'],
      ],
      logNote:
        'The log shows two instructions. The test confirms that two orders were left ready to ship. The team can still stop them from going out.',
      note: 'Scribe separates the team’s audio from my microphone. Hex transcribes on my Mac. I consult the agents. The data in this meeting is fictional.',
      cta: 'See what the meeting agreed',
    },
    statusline: {
      question: 'Which version am I working on?',
      body: [
        'I created a status bar for Claude Code that shows me the project and the branch, the version I am editing. I can also see how many lines of code I added and removed.',
        'While I code, I can see which AI model I am using, how much of each quota I have used and when it renews.',
      ],
      cta: 'See the original bar',
      github: 'View on GitHub',
      session: 'Reading a fictional Claude Code session',
      sessionTag: 'Sample session',
      repo: 'tienda',
      branch: 'pagos',
      meta: 'Opus model <span>·</span> 42 min session',
      reads: [
        ['Context', '30%'],
        ['5 h quota', '90%'],
        ['Weekly quota', '40%'],
      ],
      key: 'The conversation and the files take up 30% of the context. I have used 90% of the 5\u00a0h quota. It renews at 17:00.',
      consequence:
        '<b>I’m about to improve the search.</b> I’m still on the payments branch, “pagos”. Before editing, I switch branches to keep the two jobs separate.',
    },
    statuslineProof: {
      close: 'Close the Claude status bar',
      tag: 'Real output from the tool · Fictional data',
      summary: 'This is how it looks at the bottom of Claude Code.',
      group: 'Bar format',
      zoom: 'Enlarged by section',
      full: {
        label: 'Full',
        alt: 'Two lines. Opus, tienda, pagos branch, plus 24 and minus 6. Context at 30%, 60k, 42 minutes. Usage at 90% and 40% with their renewal dates.',
        caption:
          'Two lines. The five-hour quota renews at 17:00. The weekly one, on December 23 at 09:00.',
      },
      compact: {
        label: 'Compact',
        alt: 'One line. Opus, tienda, pagos branch, plus 24 and minus 6. Context at 30%, 60k, 42 minutes. Quotas at 90% and 40%.',
        caption: 'One line. It keeps the percentages and leaves out the bars and renewal times.',
      },
      evidence: [
        [
          'Opus · tienda · pagos · +24 / −6',
          'Opus is the model, “tienda” (shop) is the project and “pagos” (payments) is my branch, the version I am working on. This session added 24 lines of code and removed 6.',
        ],
        [
          'Context 30% · 60k · 42 min',
          'The conversation and the files take up 30% of what Claude can read at once. “60k” means it received 60,000 units of text, called tokens. The session has been running for 42 minutes.',
        ],
        [
          'Usage quotas · 90% and 40%',
          'I have used 90% of my five-hour limit and 40% of the weekly one. Each quota renews on its own schedule.',
        ],
      ],
      note: 'I also customized the agent panel to see which model each one uses, how long it has been working and whether it finished or failed.',
    },
  },
  method: {
    tag: 'About me · How I work',
    heading: 'What would have to change to make it worthwhile?',
    lead: 'I’m a systems engineer. I specialize in product engineering and AI Engineering.',
    body: [
      'Before I code, I follow a real case with the team. In sales it might be a quote: where it stalled, whether it became an order and how much margin it left.',
      'We decide whether to change the process, build a website or develop an AI agent. I design the solution and build the integrations. I also use development agents to write and test the code. I review the changes and take them to production.',
      'Then I compare the results with where we started and go back to the team to decide what to adjust.',
    ],
    exampleTag: 'A sales hypothesis',
    example:
      'If we follow up on pending quotes, does the margin from the additional sales cover the cost of doing it?',
    exampleCta: 'Try the calculation',
  },
  contact: {
    tag: 'Contact',
    heading: 'Let’s connect on <span>LinkedIn.</span>',
    body: 'I share what I learn about product and AI there. You can also message me to tell me about your project.',
    linkedin: 'See my LinkedIn',
    webHeading: 'Let’s talk about your website.',
    webBody: 'Tell me what you would like people to be able to do there. One sentence is enough.',
    webNote: 'Write it here and send it on LinkedIn.',
    fromScratch: 'Start from scratch',
    improve: 'Improve my website',
    top: 'Back to top',
  },
  message: {
    heading: 'Let’s talk about your website',
    close: 'Close the message',
    tag: 'Message for LinkedIn',
    note: 'This page does not store or send what you write. You copy it and send it to me on LinkedIn.',
    copy: 'Copy message',
    required: 'Write a sentence before continuing.',
    failed:
      '<strong>It could not be copied.</strong> Your message is selected: copy it by hand and open LinkedIn.',
    openLinkedin: 'Open LinkedIn',
    copied: 'Message copied.',
    copiedBody: 'Open LinkedIn and paste it into a message.',
    copiedNote: 'Nothing has been sent yet. I get it once you send it on LinkedIn.',
    edit: 'Edit the message',
    modes: {
      new: {
        subject: 'Start from scratch',
        question: 'What do you want people to be able to do on your website?',
        placeholder: 'I want my students to choose a class and see if there is a spot left.',
        greeting: 'Hi César. I want to create a website from scratch.',
      },
      change: {
        subject: 'Improve my website',
        question: 'What is getting in the way on your website today?',
        placeholder:
          'Customers land on discontinued products from old links. I want them to find an alternative and be able to ask us.',
        greeting: 'Hi César. I want to improve my website.',
      },
    },
  },
};
