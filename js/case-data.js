/* One entry per case study. To add a project: put its screens in assets/projects/<folder>,
   add an entry here and put data-case="its-id" on its card in index.html.
   chapters: shots = the screens shown while that chapter scrolls by, in order.
             A shot is a name, or [name, spot] where spot lights up [left, top, width, height] in %.
             For websites (device 'laptop') a shot is [page, at]: how far down the page to glide, 0 to 1.
   flows:    the groups that unfold at the end. */
window.CASES = {
  'ata-al-baijan': {
    title: 'ATA Al-Baijan',
    tag: 'E-commerce Mobile App · Saudi market',
    device: 'phone',                    // 'phone' or 'laptop'
    base: 'assets/projects/ata/',
    links: {                            // paste a link to show its button, leave '' to hide it
      behance: '',                      // this project's case study on Behance
      googlePlay: '',
      appStore: '',
      website: ''
    },
    meta: [['Role', 'UI/UX Designer'], ['Timeline', 'Nov 2024 – Jan 2025'], ['Platform', 'Mobile · Arabic']],
    chapters: [
      { label: 'Overview', heading: 'Tyres, ordered from the phone.',
        text: 'A mobile store for Al-Baijan Agencies in Saudi Arabia: browse tyres, pay and follow the order, all in Arabic.',
        shots: ['splash', 'home'] },
      { label: 'Problem', heading: 'Where the journey broke.',
        text: 'UX research and business analysis pointed to three friction points:',
        list: ['Checking whether a product is available', 'Seeing what happens to an order', 'Limited ways to pay'],
        shots: ['home'] },
      { label: 'Getting in', heading: 'An account that feels safe.',
        text: 'Sign in with a national ID or iqama number, confirm the phone with a code, then use biometrics next time.',
        shots: ['login', 'phone-check', 'biometric'] },
      { label: 'Find', heading: 'Know it is available before you want it.',
        text: 'Search and browse by vehicle type. A product that is out of stock is marked right on its card.',
        shots: ['search', ['categories', [6, 41, 41, 22]], 'product'] },
      { label: 'Pay', heading: 'A checkout in clear steps.',
        text: 'Review the cart, pick the nearest branch and the address, then pay by bank transfer and attach the receipt.',
        shots: ['review', 'branches', 'address', ['payment', [5, 59.5, 90, 14]], 'success'] },
      { label: 'Track', heading: 'No more “where is my order?”',
        text: 'Every order shows its stage, with a dated timeline from the warehouse to the door.',
        shots: ['orders', ['track', [5, 45, 90, 33]], 'delivered'] }
    ],
    flows: [
      { name: 'Sign in', screens: ['splash', 'login', 'signup', 'phone-check', 'forgot', 'otp', 'reset', 'biometric'] },
      { name: 'Shop', screens: ['home', 'search', 'categories', 'favorites', 'notifications', 'notifications-empty'] },
      { name: 'Product', screens: ['product-long', 'product-farm', 'product-dove', 'product-255', 'reviews', 'reviews-filter', 'rate'] },
      { name: 'Checkout', screens: ['cart', 'cart-remove', 'review', 'branches', 'address', 'address-new', 'payment', 'success'] },
      { name: 'Orders', screens: ['orders', 'orders-done', 'track', 'delivered', 'order-pending', 'order-cancel'] },
      { name: 'Account', screens: ['account', 'profile', 'profile-edit', 'profile-saved'] }
    ]
  },

  'ata-dashboard': {
    title: 'Al-Baijan Admin',
    tag: 'Dashboard · Saudi market',
    device: 'laptop',
    shape: 'wide',                      // 16:9 app screens, shown whole
    base: 'assets/projects/ata-dashboard/',
    url: 'ATA Al-Baijan',
    links: { behance: '', website: '' },
    meta: [['Role', 'UI/UX Designer'], ['Platform', 'Web dashboard'], ['Language', 'Arabic · RTL']],
    flowsTitle: 'Every screen, by flow.',
    chapters: [
      { label: 'Overview', heading: 'The other side of the store.',
        text: 'The admin dashboard behind the ATA Al-Baijan app: the team manages products, orders and customers in Arabic.',
        shots: ['login'] },
      { label: 'Catalogue', heading: 'Products and categories in order.',
        text: 'Empty screens point to the first step, and deleting always asks for confirmation.',
        shots: [['products-empty', [38, 32, 20, 37]], 'products', 'category-add', 'product-delete'] },
      { label: 'Payments', heading: 'Check, then approve or reject.',
        text: 'Each payment request shows the customer, product, amount and account, with a clear decision step.',
        shots: ['payments', ['payment-approve', [38, 35, 24, 31]], 'payment-reject'] },
      { label: 'Orders', heading: 'Follow every shipment.',
        text: 'Shipping requests and cancelled orders have their own tables, with the status of each one.',
        shots: ['shipping', 'cancelled', 'cancelled-notify'] },
      { label: 'Reach', heading: 'Talk to the customers.',
        text: 'Send a notification with an image to chosen accounts, and manage bank details and ads.',
        shots: [['notifications', [63.5, 54, 16, 16]], 'profile-bank', 'profile-ads'] }
    ],
    flows: [
      { name: 'Catalogue', screens: ['products', 'products-empty', 'product-delete', 'categories', 'categories-empty', 'category-add', 'category-delete'] },
      { name: 'Payments', screens: ['payments', 'payments-empty', 'payment-approve', 'payment-reject'] },
      { name: 'Orders', screens: ['shipping', 'shipping-empty', 'cancelled', 'cancelled-empty', 'cancelled-notify'] },
      { name: 'Account', screens: ['login', 'notifications', 'profile', 'profile-bank', 'profile-ads', 'account-add'] }
    ]
  },

  'zero': {
    title: 'Zero',
    tag: 'Services marketplace · Coming soon',
    device: 'phone',
    base: 'assets/projects/zero/',
    links: { behance: '', googlePlay: '', appStore: '', website: '' },
    meta: [['Role', 'UI/UX Designer'], ['Platform', 'Mobile · Arabic'], ['Status', 'Coming soon']],
    chapters: [
      { label: 'Overview', heading: 'Small services, real income.',
        text: 'An Arabic app for buying and selling small services, so people can earn extra from the skills they already have.',
        shots: ['splash', 'welcome', 'journey'] },
      { label: 'Two sides', heading: 'Hire, or get hired.',
        text: 'One account for both: search for an expert by posting a request, or publish a service of your own.',
        shots: ['signup', ['role', [3, 70.5, 94, 17]]] },
      { label: 'Discover', heading: 'Find the right person fast.',
        text: 'Categories, filters and ratings lead to a service page with clear packages and prices.',
        shots: ['home', 'search', 'service', 'packages'] },
      { label: 'Order', heading: 'Pay, then follow every step.',
        text: 'Pick a package and a payment method. The money is held until the buyer confirms delivery.',
        shots: ['payment', 'ordered', ['order', [3, 69.5, 94, 20]]] },
      { label: 'Publish', heading: 'A service live in four steps.',
        text: 'Basics, packages, images, then publish. The team reviews it before buyers see it.',
        shots: ['add-1', 'add-2', 'submitted'] },
      { label: 'Wallet', heading: 'Money moves inside the app.',
        text: 'Deposit, withdraw and send to another user, with a verification code before a transfer.',
        shots: ['account', 'withdraw', 'transfer-amount', ['transfer-sms', [2, 65, 96, 19]], 'transfer-done'] },
      { label: 'Trust', heading: 'A badge that has to be earned.',
        text: 'Identity verification with an ID and a selfie, and a status screen while the team reviews it.',
        shots: ['verify', 'upload', 'verify-review', 'verified'] },
      { label: 'Help', heading: 'Stuck? Ask Zero.',
        text: 'An in-app assistant narrows the problem down with quick choices before handing over to a person.',
        shots: ['support', 'assistant'] }
    ],
    flows: [
      { name: 'Sign in', screens: ['splash', 'welcome', 'journey', 'login', 'loading', 'signup', 'forgot', 'otp', 'reset'] },
      { name: 'Discover', screens: ['home', 'home-full', 'home-notif', 'role', 'search', 'service', 'packages', 'profile'] },
      { name: 'Requests', screens: ['need', 'review-sheet', 'request', 'my-request', 'offer', 'offer-sent'] },
      { name: 'Orders', screens: ['payment', 'ordered', 'order', 'incoming', 'sold', 'active', 'completed', 'cancelled', 'rate', 'reviews', 'reviews-filter'] },
      { name: 'My services', screens: ['add-1', 'add-2', 'add-3', 'add-full', 'submitted', 'published', 'drafts', 'pending'] },
      { name: 'Wallet', screens: ['account', 'deposit', 'withdraw', 'transfer', 'transfer-amount', 'transfer-sms', 'transfer-email', 'transfer-done'] },
      { name: 'Trust', screens: ['verify', 'upload', 'upload-done', 'verify-review', 'verified', 'security', 'settings', 'settings-edit'] },
      { name: 'Help', screens: ['messages', 'messages-empty', 'assistant', 'assistant-2', 'support', 'notifications'] }
    ]
  },

  'codexa': {
    title: 'Codexa',
    tag: 'Website · Software company',
    device: 'laptop',
    base: 'assets/projects/codexa/',
    url: 'Codexa',                      // shown in the browser bar
    links: { behance: '', website: '' },
    meta: [['Role', 'UI/UX Designer'], ['Platform', 'Website'], ['Language', 'Arabic · RTL']],
    flowsTitle: 'Every page.',
    chapters: [
      { label: 'Overview', heading: 'A brand people remember.',
        text: 'A website for Codexa, a software company that takes a business from the first idea to launch.',
        shots: [['home', 0]] },
      { label: 'Work first', heading: 'Show the work before the talk.',
        text: 'Right after the hero, projects get a full stage each, with the services, year and scope beside them.',
        shots: [['home', .072], ['home', .155], ['home', .235]] },
      { label: 'Services', heading: 'Not a list, a journey.',
        text: 'Web, mobile apps, identity, marketing, video and photography, opened one at a time.',
        shots: [['home', .4]] },
      { label: 'Process', heading: 'Five steps, five moods.',
        text: 'Understanding, strategy, design, development and growth. Each step takes the whole screen in its own colour.',
        shots: [['home', .527], ['home', .607], ['home', .699], ['home', .768], ['home', .848]] },
      { label: 'Proof', heading: 'Every client has a story.',
        text: 'A client page walks through the overview, the results, the strategy and the identity behind the work.',
        shots: [['clients', 0], ['client', 0], ['client', .2], ['client', .45]] },
      { label: 'Contact', heading: 'The form is a sentence.',
        text: 'Instead of a stack of fields, the visitor completes one sentence: name, idea and email.',
        shots: [['contact', [19, 15, 63, 19]]] }
    ],
    flows: [
      { name: 'Main', screens: ['home', 'about', 'contact'] },
      { name: 'Work', screens: ['work', 'project'] },
      { name: 'Clients', screens: ['clients', 'client'] }
    ]
  },

  'aca-egypt': {
    title: 'ACA Egypt',
    tag: 'Website · Consulting firm',
    device: 'laptop',
    base: 'assets/projects/aca/',
    url: 'ACA Egypt',
    links: { behance: '', website: '' },
    meta: [['Role', 'UI/UX Designer'], ['Platform', 'Desktop + Mobile'], ['Language', 'English']],
    flowsTitle: 'Every page, both sizes.',
    chapters: [
      { label: 'Overview', heading: 'Trust, at first sight.',
        text: 'A website for ACA Egypt, an independent firm established in 2014 for audit, assurance, tax and advisory services.',
        shots: [['home', 0]] },
      { label: 'About', heading: 'Say who they are, plainly.',
        text: 'One large paragraph states what the firm does and who it serves, with nothing competing for attention.',
        shots: [['home', 0.149]] },
      { label: 'Services', heading: 'Four services, one clear list.',
        text: 'Each service opens from the list into its own page with an overview and imagery.',
        shots: [['home', 0.212], ['service', 0], ['service', 0.14]] },
      { label: 'Expertise', heading: 'Proof, sector by sector.',
        text: 'Listed companies, capital markets, investment funds and industry, each with its own entry.',
        shots: [['home', 0.32], ['home', 0.39], ['home', 0.462], ['experience', 0]] },
      { label: 'People', heading: 'Faces behind the expertise.',
        text: 'Partners and professionals are introduced on the home page, a team page and a profile for each person.',
        shots: [['home', 0.612], ['team', 0], ['member', 0]] },
      { label: 'Careers', heading: 'A door for new talent.',
        text: 'Why join, who you will work with, the open roles, and an application form for each one.',
        shots: [['careers', 0], ['careers', 0.14], ['careers', 0.31], ['apply', 0]] },
      { label: 'Contact', heading: 'Ask, and know what happens next.',
        text: 'The consultation page explains the three steps beside the form: submit, review, get in touch.',
        shots: [['consultation', [4, 19, 35, 20]]] }
    ],
    flows: [
      { name: 'Desktop', screens: ['home', 'service', 'experience', 'team', 'member', 'careers', 'apply', 'blog', 'article', 'consultation', '404'] },
      { name: 'Mobile', shape: 'phone', screens: ['home-m', 'service-m', 'experience-m', 'team-m', 'member-m', 'careers-m', 'apply-m', 'blog-m', 'article-m', 'consultation-m', '404-m'] }
    ]
  },

  'mam': {
    title: 'MAM',
    tag: 'Website · Architecture & design consultancy',
    device: 'laptop',
    base: 'assets/projects/mam/',
    url: 'mamdconsultant.com',
    links: { behance: '', website: 'https://www.mamdconsultant.com/' },
    meta: [['Role', 'UI/UX Designer'], ['Platform', 'Website'], ['Language', 'English']],
    flowsTitle: 'Every page.',
    chapters: [
      { label: 'Overview', heading: 'Shaping places, building possibilities.',
        text: 'A website for MAM, an architecture and design consultancy. A dark, monochrome layout lets the buildings carry the page.',
        shots: [['home', 0], ['home', .11]] },
      { label: 'Selected work', heading: 'One building at a time.',
        text: 'The home page presents featured projects in a staggered rhythm, each with its own number and space.',
        shots: [['home', .18], ['home', .29], ['home', .42]] },
      { label: 'Projects', heading: 'An archive that breathes.',
        text: 'Projects sit in an uneven grid of large and small frames, with filters above it.',
        shots: [['projects', [3, 9.5, 94, 2.2]], ['projects', .13], ['projects', .4]] },
      { label: 'Detail', heading: 'Facts first, then the story.',
        text: 'Each project opens with a full-width image and its key facts, then moves through visuals and a quote.',
        shots: [['project', [29, 12.6, 44, 5]], ['project', .12], ['project', .3], ['project', .7]] },
      { label: 'Process', heading: 'From context to landmark.',
        text: 'Three stages explain how the studio works: reading the context, iterating, then building.',
        shots: [['process', 0], ['process', .17], ['process', .45], ['process', .76]] },
      { label: 'Join and contact', heading: 'A clear way in.',
        text: 'Visitors can browse open roles and apply, or start a project from the contact page.',
        shots: [['careers', 0], ['careers-list', 0], ['careers-apply', 0], ['contact', [3, 62.5, 94, 11]]] }
    ],
    flows: [
      { name: 'Main', screens: ['home', 'menu', 'process', 'contact'] },
      { name: 'Work', screens: ['projects', 'project'] },
      { name: 'Careers', screens: ['careers', 'careers-list', 'careers-role', 'careers-apply', 'careers-done'] }
    ]
  },

  'ala-ki': {
    title: 'ALA KI',
    tag: 'AI Web App · Coming soon',
    device: 'laptop',
    shape: 'app',                       // app screens: shown whole, not as a long page
    base: 'assets/projects/alaki/',
    url: 'ALA KI',
    links: { behance: '', website: '' },
    meta: [['Role', 'UI/UX Designer'], ['Platform', 'Web app'], ['Languages', 'English · German · Arabic']],
    flowsTitle: 'Every key screen.',
    chapters: [
      { label: 'Overview', heading: 'Start with one question.',
        text: 'An AI assistant where a customer describes an idea and gets a prototype to click through.',
        shots: ['home', 'chat'] },
      { label: 'Build', heading: 'Approve, then watch it happen.',
        text: 'Nothing is built without approval, and each stage of the build is shown inside the chat.',
        shots: [['approve', [38.5, 28, 42, 35]], ['progress', [38.5, 35, 42.5, 35]], 'ready'] },
      { label: 'Preview', heading: 'Try it, share it, change it.',
        text: 'The prototype opens beside the conversation with a share link and room to ask for changes.',
        shots: [['preview', [20, 24, 27, 15]], 'asleep'] },
      { label: 'Voice', heading: 'Or just say it.',
        text: 'A voice call with an avatar, while the conversation is written down next to it.',
        shots: ['voice', 'avatar'] },
      { label: 'Proposal', heading: 'From prototype to project.',
        text: 'The assistant drafts a proposal, and nothing is sent until the customer confirms it.',
        shots: [['proposal', [36.5, 26, 47, 32]], 'confirm'] },
      { label: 'Staff', heading: 'The other side of the chat.',
        text: 'Sales follow leads and transcripts. Admins manage knowledge, users and running costs.',
        shots: ['leads', 'lead', 'knowledge', 'usage'] }
    ],
    flows: [
      { name: 'Chat', screens: ['home', 'chat', 'streaming', 'account', 'limits'] },
      { name: 'Build', screens: ['approve', 'progress', 'failed', 'ready', 'preview', 'asleep'] },
      { name: 'Voice & proposal', screens: ['voice', 'avatar', 'proposal', 'confirm'] },
      { name: 'Sign in', screens: ['login', 'staff-login', 'code'] },
      { name: 'Dashboard', screens: ['leads', 'lead', 'transcript', 'customers', 'knowledge', 'usage', 'users', 'switches'] }
    ]
  },

  'question-bank': {
    title: 'Question Bank',
    tag: 'Education · Coming soon',
    device: 'laptop',
    shape: 'qb',
    base: 'assets/projects/question-bank/',
    url: 'Question Bank',
    links: { behance: '', website: '' },
    meta: [['Role', 'UI/UX Designer'], ['Platform', 'Web app'], ['Status', 'In progress']],
    flowsTitle: 'Screens so far.',
    chapters: [
      { label: 'Overview', heading: 'Turn questions into progress.',
        text: 'A platform where students build their own tests and learn from every answer.',
        shots: ['generate', 'tutor'] },
      { label: 'Tutor mode', heading: 'Learn as you answer.',
        text: 'Each answer shows right or wrong straight away, with an explanation. Questions can be flagged or saved.',
        shots: ['correct', ['incorrect', [12, 39, 58, 41]], 'paused'] },
      { label: 'Exam mode', heading: 'Focus until you submit.',
        text: 'No feedback during the exam, a timer that warns when time is low, and a confirmation before submitting.',
        shots: ['exam-start', 'exam-selected', ['exam-timer', [74, 23, 17, 15]], 'exam-submit'] },
      { label: 'Review', heading: 'Go back over every question.',
        text: 'After the test, correct, incorrect and unanswered questions are marked clearly.',
        shots: [['review-wrong', [74, 22, 17, 30]], 'review-right', 'review-skipped'] },
      { label: 'Progress', heading: 'Nothing gets lost.',
        text: 'Test history, search, favourites and flagged questions bring students back to what needs work.',
        shots: ['history', 'search', 'favourites', 'flagged'] }
    ],
    flows: [
      { name: 'Tutor', screens: ['tutor', 'correct', 'incorrect', 'flagged-q', 'fav-q', 'low-time', 'paused', 'pause-confirm', 'unanswered', 'last', 'end-confirm', 'ended'] },
      { name: 'Exam & review', screens: ['exam-start', 'exam-selected', 'exam-flagged', 'exam-timer', 'exam-submit', 'review-wrong', 'review-right', 'review-skipped'] },
      { name: 'Library', screens: ['generate', 'history', 'previous', 'search', 'results', 'favourites', 'flagged'] },
      { name: 'Account', screens: ['settings', 'menu', 'logout'] }
    ]
  }
};
