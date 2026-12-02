const timeline = ['As soon as possible', 'Within a month', 'In two to three months', 'In three to six months', 'Flexible']

const base = [
  { name: 'name', label: 'Your name', type: 'text', required: true, autoComplete: 'name', placeholder: 'Full name' },
  { name: 'email', label: 'Work email', type: 'email', required: true, autoComplete: 'email', placeholder: 'name@company.com' },
  { name: 'company', label: 'Company', type: 'text', required: false, autoComplete: 'organization', placeholder: 'Company or project name' },
  { name: 'website', label: 'Website', type: 'url', required: true, placeholder: 'example.com' },
]

export const contactFields = [
  { name: 'name', label: 'Your name', type: 'text', required: true, autoComplete: 'name', placeholder: 'Full name' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', placeholder: 'name@company.com' },
  { name: 'phone', label: 'Phone', type: 'tel', required: false, autoComplete: 'tel', placeholder: '+1 555 000 0000' },
  { name: 'topic', label: 'Topic', type: 'select', required: true, placeholder: 'What is this about?', options: ['Search arbitrage', 'Social media marketing', 'Monetisation', 'Digital marketing', 'Growth audit', 'Something else'] },
  { name: 'message', label: 'Message', type: 'textarea', required: true, minLength: 20, maxLength: 1500, placeholder: 'Tell us about your traffic, your goals and any limits we should know about.' },
]

export const quoteGeneral = [
  ...base,
  { name: 'services', label: 'Services of interest', type: 'checkboxes', required: true, options: ['Search arbitrage', 'Social media marketing', 'Monetisation', 'Digital marketing'] },
  { name: 'timeline', label: 'Timeline', type: 'select', required: true, placeholder: 'When do you want to start?', options: timeline },
  { name: 'goals', label: 'Goals', type: 'textarea', required: true, minLength: 20, maxLength: 1500, placeholder: 'What do you want to achieve, and what have you tried already?' },
]

export const quoteSearch = [
  ...base,
  { name: 'traffic', label: 'Current monthly visitors', type: 'select', required: true, placeholder: 'Select a range', options: ['No traffic yet', 'Under 10,000', '10,000 to 100,000', '100,000 to 1 million', 'Over 1 million'] },
  { name: 'monetised', label: 'Are you monetising already?', type: 'select', required: true, placeholder: 'Select one', options: ['Not yet', 'Yes, with display ads', 'Yes, with a search or feed partner', 'Yes, with affiliate offers', 'A mix of these'] },
  { name: 'topics', label: 'Topics or verticals', type: 'textarea', required: true, minLength: 10, maxLength: 800, rows: 3, placeholder: 'Which topics do you want to test?' },
  { name: 'timeline', label: 'Timeline', type: 'select', required: true, placeholder: 'When do you want to start?', options: timeline },
  { name: 'goals', label: 'Goals and limits', type: 'textarea', required: true, minLength: 20, maxLength: 1500, placeholder: 'What does success look like, and what test budget are you comfortable losing in full?' },
]

export const quoteSocial = [
  ...base,
  { name: 'platforms', label: 'Platforms', type: 'checkboxes', required: true, options: ['Facebook and Instagram', 'TikTok', 'YouTube', 'X', 'LinkedIn', 'Pinterest', 'Not sure yet'] },
  { name: 'objective', label: 'Main objective', type: 'select', required: true, placeholder: 'Select one', options: ['Traffic to a monetised page', 'Leads or enquiries', 'Online sales', 'Brand awareness', 'App installs'] },
  { name: 'creative', label: 'Creative support needed', type: 'select', required: true, placeholder: 'Select one', options: ['We have creative ready', 'We need some creative', 'We need all creative'] },
  { name: 'timeline', label: 'Timeline', type: 'select', required: true, placeholder: 'When do you want to start?', options: timeline },
  { name: 'goals', label: 'Goals', type: 'textarea', required: true, minLength: 20, maxLength: 1500, placeholder: 'Tell us about your audience, offer and what you have tried.' },
]

export const quoteMonetisation = [
  ...base,
  { name: 'platform', label: 'What are we monetising?', type: 'select', required: true, placeholder: 'Select one', options: ['Content website', 'Web application', 'Mobile app', 'Game', 'More than one'] },
  { name: 'current', label: 'Current monetisation', type: 'select', required: true, placeholder: 'Select one', options: ['None yet', 'Display ads', 'Affiliate offers', 'Search or feed partner', 'A mix of these'] },
  { name: 'audience', label: 'Main audience location', type: 'text', required: false, placeholder: 'Countries or regions' },
  { name: 'timeline', label: 'Timeline', type: 'select', required: true, placeholder: 'When do you want to start?', options: timeline },
  { name: 'goals', label: 'Goals', type: 'textarea', required: true, minLength: 20, maxLength: 1500, placeholder: 'What would you like to improve, and what is holding it back?' },
]

export const roles = [
  'Performance Marketing Manager',
  'Creative Strategist',
  'Analytics and Tracking Specialist',
  'Partnerships Manager',
  'Front-end Developer',
]

export const applyFields = [
  { name: 'role', label: 'Role', type: 'select', required: true, placeholder: 'Choose a role', options: roles },
  { name: 'fullName', label: 'Full name', type: 'text', required: true, autoComplete: 'name', placeholder: 'Your full name' },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', placeholder: 'you@example.com' },
  { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel', placeholder: '+1 555 000 0000' },
  { name: 'portfolio', label: 'Portfolio or profile link', type: 'url', required: false, placeholder: 'example.com/you' },
  { name: 'years', label: 'Years of relevant experience', type: 'number', required: true, min: 0, max: 60, step: '0.5', placeholder: 'e.g. 3' },
  { name: 'message', label: 'Why you, and why this role?', type: 'textarea', required: true, minLength: 40, maxLength: 2000, placeholder: 'Describe work you are proud of and what you would bring.' },
]
