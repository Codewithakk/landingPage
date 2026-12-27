/**
 * All homepage copy in one place.
 *
 * Source: the assignment brief (section names, headline, categories, companies, differentiators, HQ).
 * The brief names "Praya Holding – Website Content, Stratify Theme (v8)" as the primary content reference;
 * that document was not supplied with the brief, so descriptive sentences here are written to the brief and
 * should be replaced with the approved copy. No statistics, achievements, certifications or clients are invented:
 * the only figures shown are counts taken from the brief itself (6 categories, 7 companies, 1 headquarters).
 * Contact details and social URLs are placeholders (see CONTACT) until confirmed.
 */

export const NAV = [
  { id: 'about', label: 'About' },
  { id: 'businesses', label: 'Businesses' },
  { id: 'companies', label: 'Companies' },
  { id: 'why', label: 'Why Praya' },
  { id: 'presence', label: 'Headquarters' },
  { id: 'contact', label: 'Contact' },
];

export const HERO = {
  eyebrow: 'Praya Holding · Dubai, United Arab Emirates',
  headline: ['Built on value.', 'Driven by people.'],
  text:
    'Praya Holding is a diversified business group. From our base in Dubai we bring together independent companies across human resources, consulting, media, trading, real estate and technology, each focused on its own market and united by one shared vision.',
  cta: { label: 'Explore Our Businesses', href: '#businesses' },
  secondary: { label: 'Meet the companies', href: '#companies' },
};

export const INTRO = {
  eyebrow: 'The group',
  title: 'One group. Multiple businesses. Shared vision.',
  paragraphs: [
    'Praya Holding is the parent group behind a portfolio of independent businesses. Each company operates in its own industry with its own team and expertise, while the group provides direction, governance and a common set of values.',
    'Our approach is people-led. We believe lasting value is created by the people who build, serve and grow each business, and by the long-term relationships they form with clients and partners.',
  ],
  link: { label: 'Read our story', href: '#why' },
  pillars: [
    { title: 'Parent group', text: 'Strategic direction and shared standards across every company.' },
    { title: 'Independent businesses', text: 'Specialist teams, each focused on its own market.' },
    { title: 'People first', text: 'Value built through people, partnerships and trust.' },
  ],
};

/** Six business categories. `companies` links each category to the companies below. */
export const CATEGORIES = [
  {
    id: 'hr',
    title: 'HR Consultancy & Recruitment',
    text: 'Talent acquisition, recruitment and HR advisory, connecting organisations with the people who move them forward, locally and overseas.',
    icon: 'people',
    companies: ['praya-prime-hr', 'pakkajob'],
  },
  {
    id: 'consulting',
    title: 'Business Consulting',
    text: 'Practical advisory for businesses at every stage, from setting up and structuring to strategy and growth.',
    icon: 'compass',
    companies: ['praya-business-consulting'],
  },
  {
    id: 'media',
    title: 'Media & Advertising',
    text: 'Creative, media and advertising services that help brands tell their story and reach the right audience.',
    icon: 'pulse',
    companies: ['pulse-advertising'],
  },
  {
    id: 'trading',
    title: 'Trading',
    text: 'General trading activity built on reliable sourcing, supply relationships and dependable delivery.',
    icon: 'trade',
    companies: ['praya-prime-trading'],
  },
  {
    id: 'realestate',
    title: 'Real Estate Brokerage',
    text: 'Property brokerage services guiding clients through buying, selling and leasing with care and clarity.',
    icon: 'building',
    companies: ['pristine-prime'],
  },
  {
    id: 'technology',
    title: 'Technology',
    text: 'Technology and artificial-intelligence solutions that help organisations work smarter and serve better.',
    icon: 'chip',
    companies: ['praya-ai'],
  },
];

/** Seven companies. Logos are typographic marks until official logo files are supplied. */
export const COMPANIES = [
  { id: 'praya-prime-hr', name: 'Praya Prime HR Consultancy', short: 'Praya Prime HR', mark: 'PH', category: 'hr' },
  { id: 'praya-business-consulting', name: 'Praya Business Consulting', short: 'Praya Consulting', mark: 'PC', category: 'consulting' },
  { id: 'pulse-advertising', name: 'Pulse Advertising', short: 'Pulse', mark: 'PA', category: 'media' },
  { id: 'praya-prime-trading', name: 'Praya Prime General Trading', short: 'Praya Prime Trading', mark: 'PT', category: 'trading' },
  { id: 'pristine-prime', name: 'Pristine Prime Properties', short: 'Pristine Prime', mark: 'PP', category: 'realestate' },
  { id: 'pakkajob', name: 'PakkaJob Overseas', short: 'PakkaJob', mark: 'PJ', category: 'hr' },
  { id: 'praya-ai', name: 'Praya Ai', short: 'Praya Ai', mark: 'Ai', category: 'technology' },
];

export const WHY = [
  {
    title: 'UAE Advantage',
    text: 'Headquartered in Dubai, the group benefits from the UAE’s position as an international business hub connecting markets across regions.',
  },
  {
    title: 'Progressive Approach',
    text: 'We look ahead, embracing new ideas, new markets and new technology so our businesses keep evolving with the needs of their clients.',
  },
  {
    title: 'Diverse Portfolio',
    text: 'Six business categories and seven companies give the group breadth, resilience and the ability to serve clients across industries.',
  },
  {
    title: 'Trust & Integrity',
    text: 'Every relationship is built on honesty, transparency and doing what we say, the foundation for partnerships that last.',
  },
  {
    title: 'Commitment to Excellence',
    text: 'High standards in every company, every engagement and every detail, measured by the value we create for the people we serve.',
  },
];

export const PRESENCE = {
  eyebrow: 'Headquarters',
  title: 'Headquartered in Dubai, United Arab Emirates.',
  text: 'Our group headquarters is in Dubai, where Praya Holding sets the direction for each of its businesses.',
  city: 'Dubai',
  country: 'United Arab Emirates',
  lat: 25.2048,
  lon: 55.2708,
  timeZone: 'Asia/Dubai',
};

/** Counts taken from the brief itself; no other statistics are shown. */
export const FACTS = [
  { value: 6, label: 'Business categories' },
  { value: 7, label: 'Companies in the group' },
  { value: 1, label: 'Headquarters · Dubai, UAE' },
];

export const CLOSING = {
  title: 'Let’s build value together.',
  text: 'Whether you are looking for a partner, a service from one of our companies or a conversation with the group, we would like to hear from you.',
};

/** Placeholders: replace with confirmed details before publishing. */
export const CONTACT = {
  email: 'info@prayaholding.example',
  address: 'Dubai, United Arab Emirates',
  socials: [
    { label: 'LinkedIn', href: '#', icon: 'linkedin' },
    { label: 'Instagram', href: '#', icon: 'instagram' },
    { label: 'X', href: '#', icon: 'x' },
  ],
};
