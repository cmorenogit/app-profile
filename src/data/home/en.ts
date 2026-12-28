import type { HomeContent } from './es';

/** English copy of the home page. Keep it in step with the approved text in `es.ts`. */
export const en: HomeContent = {
  meta: {
    title: 'César Moreno · Product engineer: AI agents and websites',
    description:
      'I build AI agents and websites. 13 years building software. See how I design and test them, and how I decide what to automate.',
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
    method: 'About me',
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
    title: ['I build', 'AI agents', 'and websites.'],
    intro:
      'Before I write code, I talk to the people who’ll use the product. When I add AI, I decide what an agent can do on its own and when it needs to ask for approval.',
    agentsCta: 'See agents',
    websCta: 'See sites',
  },
  agents: {
    tag: 'AI agents',
    heading: 'How do AI agents work together?',
    lead:
      'I’ve learned when to have agents work in parallel and when to ask one to review another’s work.',
    group: 'How I work with AI agents',
    tabs: {
      build: 'Build software',
      development: 'Test changes',
      meetings: 'Prepare for meetings',
    },
    build: {
      tag: 'Programming',
      title: 'Working on several tasks at once',
      body:
        'When two tasks are independent, I split them between agents. One can build a new feature while the other fixes a bug.',
      proofTag: 'Independent review',
      result: 'One agent writes the code. <b>Another reviews the result.</b>',
      why:
        'I ask the second agent to check the change against the original request. If it spots any differences, I decide what to adjust.',
    },
    development: {
      tag: 'Software testing',
      title: 'Testing a task from start to finish',
      body:
        'I ask one agent to go through the site as a visitor would. Another checks how the system responds if the visitor gets stuck.',
      proofTag: 'A real example',
      result:
        'The system blocked the action <b>without alerting the person who needed to investigate.</b>',
      why:
        'The tests had passed. A second agent spotted the problem during code review. After the fix, I verified that the system still blocked the action and now raised the alert.',
      note: {
        label: 'How I verified the fix',
        body: [
          'The new test reproduced the permissions error. I ran it against the original version first to make sure it could catch the bug.',
          'The test failed because the alert was missing. After the fix, the same test passed.',
        ],
      },
    },
    meetings: {
      tag: 'Project updates',
      title: 'What’s changed since the last meeting',
      body:
        'One agent finds the decisions from the last meeting. Another checks progress. I compare the two to see what’s still open.',
      proofTag: 'What I bring to the meeting',
      result: 'A summary of progress and <b>decisions still to be made.</b>',
      why:
        'If a task has stalled, I can use the meeting to find out what’s holding it up and who can help.',
      scribe: 'See how I use Scribe',
    },
    more: 'More uses in sales and 3D design',
    playground: 'Try the AI Playground',
    sales: {
      tag: 'Gift shop',
      title: 'Keeping track of what customers still owe',
      body:
        'A gift shop received payment receipts through Telegram. When someone paid in installments, the shop had to match each payment to the right order.',
      proofTag: 'How I solved it',
      scope:
        'I connected Telegram to the shop’s sales system. The agent reads the receipt and suggests a matching order. Once the payment is recorded, the system updates the balance.',
      insight: 'The agent records a payment <b>only after the shop confirms it.</b>',
    },
    workshop: {
      tag: 'My 3D printing workshop',
      title: 'From a list of names to personalized keychains',
      viewsGroup: 'Keychain views',
      body: [
        'I wanted to design one keychain and personalize the whole order without editing each piece by hand.',
        'Once I’d tested the design, I gave the agent the list of names. It generated all 22 models for 3D printing.',
      ],
    },
  },
  studio: {
    enlarge: 'Enlarge',
    heading: '3D keychains',
    zoom: '2× · Double the size',
    close: 'Close image',
    canvas: 'Image of the model',
    group: 'Images of the model',
    zoomHelp:
      'Move around the image to see the details. Press 2× to return to the initial size.',
    views: {
      keychain: {
        label: 'Keychain',
        alt:
          'Black graduation cap with the name Valentina in raised white letters and a silver ring.',
        caption: '3D render · Sample name.',
        detail: 'A rendering of the finished keychain with a sample name and ring.',
      },
      series: {
        label: 'Series',
        alt:
          'Three graduation caps of the same width with the names Daniel, Valentina and Maximiliano in different sizes.',
        caption: '3D render · Sample names.',
        detail: 'The design adapts to names of different lengths.',
      },
      relief: {
        label: 'Relief',
        alt: 'Close-up of the white letters rising from the black base.',
        caption: '3D rendering · Lettering detail.',
        detail: 'A closer look at the raised lettering.',
      },
    },
  },
  webs: {
    tag: 'Design and development',
    heading: 'Selected websites',
    open: 'View screenshots',
    items: {
      ubero: {
        name: 'Ubero',
        status: 'Live',
        openLabel: 'View screenshots of the Ubero website',
        coverAlt: 'Crop fields and the Ubero logo.',
        body:
          'I designed and built a food catalog where buyers can compare products and request quotes.',
      },
      daless: {
        name: 'D’Aless Med',
        status: 'Live',
        openLabel: 'View screenshots of the D’Aless Med website',
        coverAlt: 'A stethoscope and the D’Aless Med logo.',
        body: 'I built a medical supplies catalog the sales team can update themselves.',
      },
      vinacer: {
        name: 'Vinacer',
        status: 'In progress',
        openLabel: 'View screenshots of the Vinacer website, in progress',
        coverAlt: 'The Vinacer logo on a pink background.',
        body:
          'I’m building a gift shop where shoppers will be able to personalize each item with a different name.',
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
        shots: [
          {
            label: 'Home',
            text: 'Ubero’s home page with a link to request a quote.',
          },
          {
            label: 'Catalog',
            text: 'Ubero’s food catalog.',
          },
        ],
      },
      daless: {
        title: 'D’Aless Med',
        shots: [
          {
            label: 'Home',
            text: 'D’Aless Med’s home page.',
          },
          {
            label: 'Catalog',
            text: 'Medical supplies catalog.',
          },
        ],
      },
      vinacer: {
        title: 'Vinacer · In progress',
        shots: [
          {
            label: 'Shop',
            text: 'Vinacer’s gift store, in development.',
          },
          {
            label: 'Personalize',
            text: 'Gift personalization, in development.',
          },
        ],
      },
    },
  },
  projects: {
    label: 'Personal projects',
    scribe: {
      question: 'Staying focused without losing track of commitments',
      body: [
        'Sometimes I agree to do something in a meeting and the discussion moves on before I can write it down.',
        'I built Scribe so I can look back at what was just said and check what I’ve agreed to do when the meeting ends.',
      ],
      meeting: 'My meeting assistant',
      stages: 'Moment of the meeting',
      before: {
        label: 'Before',
        said: 'Scribe pulls together project updates and open items from the last meeting.',
      },
      live: {
        label: 'During',
        said: 'I can ask an agent to check a project detail while I keep listening.',
      },
      after: {
        label: 'After',
        said: 'I review Scribe’s summary and check which tasks I agreed to take on.',
      },
    },
    statusline: {
      question: 'Claude Code usage limits at a glance',
      body: [
        'Before I start a long task, I want to know how close I am to my Claude Code usage limit.',
        'I built an open-source status bar that shows how much I’ve used and when my limits reset, right where I write code.',
      ],
      cta: 'See it in Claude Code',
      github: 'View on GitHub',
      session: 'Reading a fictional Claude Code session',
      sessionTag: 'Sample session',
      repo: 'tienda',
      branch: 'pagos',
      meta: 'Opus model <span>·</span> 42 min session',
      reads: [['Conversation', '30%'], ['5 h quota', '90%'], ['Weekly quota', '40%']],
    },
    statuslineProof: {
      close: 'Close the Claude status bar',
      tag: 'Real output from the tool · Fictional data',
      summary: 'The Claude Code status bar in two sizes.',
      group: 'Bar format',
      zoom: 'Enlarged by section',
      full: {
        label: 'Full',
        alt:
          'Two lines. Opus, tienda, pagos branch, plus 24 and minus 6. Context at 30%, 60k, 42 minutes. Usage at 90% and 40% with their renewal dates.',
        caption: 'The full view shows when each limit resets.',
      },
      compact: {
        label: 'Compact',
        alt:
          'One line. Opus, tienda, pagos branch, plus 24 and minus 6. Context at 30%, 60k, 42 minutes. Quotas at 90% and 40%.',
        caption: 'The compact view fits on one line.',
      },
    },
  },
  method: {
    tag: 'About me',
    heading: 'César Moreno',
    lead: 'I’m a systems engineer specializing in product engineering and AI engineering.',
    body: [
      'I work at Apprecio as Principal Engineer · AI Systems & Product.',
      'I like to follow up with the people who use what I build. I ask what’s easier now and where they still get stuck. Those conversations help me decide what to improve next.',
    ],
  },
  contact: {
    tag: 'Contact',
    heading: 'Let’s connect on <span>LinkedIn.</span>',
    body:
      'If you’re thinking about adding AI to your product, tell me what you’d like to simplify and how you do it today.',
    linkedin: 'See my LinkedIn',
    webHeading: 'Let’s talk about your website.',
    webBody: 'What would you like people to be able to do on your site?',
    webNote: 'Draft your message here, then send it on LinkedIn.',
    fromScratch: 'Start from scratch',
    improve: 'Improve my website',
    top: 'Back to top',
  },
  message: {
    heading: 'Let’s talk about your website',
    close: 'Close the message',
    tag: 'Message for LinkedIn',
    note:
      'This page doesn’t save or send your message. Copy it and send it to me on LinkedIn.',
    copy: 'Copy message',
    required: 'Write a sentence before continuing.',
    failed:
      '<strong>Couldn’t copy the message.</strong> Copy the selected text and open LinkedIn.',
    openLinkedin: 'Open LinkedIn',
    copied: 'Message copied.',
    copiedBody: 'Your message hasn’t been sent yet.',
    copiedNote:
      'Open my LinkedIn profile, paste the text into a message to me and select Send.',
    edit: 'Edit the message',
    modes: {
      new: {
        subject: 'Start from scratch',
        question: 'What should visitors be able to do on your site?',
        placeholder: 'Describe your idea in a sentence.',
        greeting: 'Hi César. I want to create a website from scratch.',
      },
      change: {
        subject: 'Improve my website',
        question: 'What do visitors find hard to do on your site?',
        placeholder: 'Tell me what you’d like to improve.',
        greeting: 'Hi César. I want to improve my website.',
      },
    },
  },
};
