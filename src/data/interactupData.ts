export const MEDIA_ASSETS = {
  hero: '/src/assets/images/hero_interactup_nexus_1797671851080.jpg',
  summit: '/src/assets/images/event_youth_summit_1797671851970.jpg',
  hackathon: '/src/assets/images/event_innovation_hackathon_1797671851125.jpg',
  forum: '/src/assets/images/event_leadership_forum_1797671850755.jpg',
  leaders: '/src/assets/images/community_emerging_leaders_1797671851845.jpg',
  studio: '/src/assets/images/community_builders_studio_1797671852386.jpg',
} as const;

export type InitiativeGroup =
  | 'All'
  | 'Speaking & Expression'
  | 'Leadership & Career'
  | 'Innovation & Startups'
  | 'Real-World Impact'
  | 'Community & Global';

export const INITIATIVE_GROUPS: InitiativeGroup[] = [
  'All',
  'Speaking & Expression',
  'Leadership & Career',
  'Innovation & Startups',
  'Real-World Impact',
  'Community & Global',
];

export interface InitiativeItem {
  id: string;
  index: string;
  name: string;
  group: Exclude<InitiativeGroup, 'All'>;
  accent: 'violet' | 'blue' | 'cyan';
  tagline: string;
  purpose: string;
  whoItServes: string;
  experience: string;
  activities: string[];
  profiles: string[];
  goals: string[];
  frequencies: string[];
}

export const INITIATIVES: InitiativeItem[] = [
  {
    id: 'core-student-community',
    index: '01',
    name: 'Core Student Community',
    group: 'Community & Global',
    accent: 'violet',
    tagline: 'Foundational peer ecosystem across academic streams',
    purpose:
      'Brings together students from diverse disciplines to build real-world confidence through speaking practice, mock interviews, and peer-led learning.',
    whoItServes: 'Undergraduate, postgraduate, and school students discovering their voice.',
    experience:
      'A welcoming starting room where academic background never limits participation—focused on collaborative confidence and practical readiness.',
    activities: ['Mock interviews', 'National speaking competitions', 'Peer-to-peer learning circles'],
    profiles: ['student'],
    goals: ['speaking', 'confidence', 'network'],
    frequencies: ['weekly', 'casual'],
  },
  {
    id: 'interactup-professionals',
    index: '02',
    name: 'InteractUp Professionals',
    group: 'Leadership & Career',
    accent: 'blue',
    tagline: 'Early-career networking and leadership exchange',
    purpose:
      'Connects graduates, working professionals, and aspiring leaders around career growth, mentorship conversations, and cross-industry perspective.',
    whoItServes: 'Early-career professionals, final-year students, and returning mentors.',
    experience:
      'Focused conversations exploring career transitions, leadership habits, and mutual growth without stiff corporate posturing.',
    activities: ['Cross-industry networking', 'Career reflection sessions', 'Mentor-mentee dialogues'],
    profiles: ['professional', 'student'],
    goals: ['career', 'network', 'leadership'],
    frequencies: ['biweekly', 'weekly'],
  },
  {
    id: 'fluency-weekend-sessions',
    index: '03',
    name: 'Fluency & Weekend Sessions',
    group: 'Speaking & Expression',
    accent: 'cyan',
    tagline: 'Structured weekend practice to conquer stage hesitation',
    purpose:
      'Helps participants articulate ideas clearly, think smoothly on their feet, and build consistent spoken-English and presentation fluency.',
    whoItServes: 'Students and professionals seeking regular, judgment-free speaking reps.',
    experience:
      'Energetic weekend formats combining impromptu prompts, structured debates, and supportive peer feedback loops.',
    activities: ['Impromptu speaking rounds', 'Guided debate rooms', 'Clarity and pacing drills'],
    profiles: ['student', 'professional'],
    goals: ['speaking', 'confidence'],
    frequencies: ['weekly'],
  },
  {
    id: 'mind-nutrients',
    index: '04',
    name: 'Mind Nutrients',
    group: 'Innovation & Startups',
    accent: 'violet',
    tagline: 'Timed peer-teaching sessions on complex modern topics',
    purpose:
      'Invite-only hard-skill learning rooms where builders study contemporary domains and teach concepts concisely under structured timers.',
    whoItServes: 'Curious builders, researchers, and analytical learners.',
    experience:
      'Sharp intellectual exchange across AI workflows, policy and law, healthcare technology, and financial valuation—building rapid structuring skills.',
    activities: ['Timed concept explainers', 'AI & policy deep dives', 'Peer-taught briefings'],
    profiles: ['student', 'founder', 'professional'],
    goals: ['innovation', 'career', 'leadership'],
    frequencies: ['weekly', 'biweekly'],
  },
  {
    id: 'live-projects',
    index: '05',
    name: 'Live Projects',
    group: 'Real-World Impact',
    accent: 'blue',
    tagline: 'Applied Pan-India audits, research, and corporate briefs',
    purpose:
      'Bridges classroom learning with practical field execution through real-world audit, youth research, and campus activation frameworks.',
    whoItServes: 'Execution-minded students, campus teams, and aspiring analysts.',
    experience:
      'Hands-on exposure to structured field guidelines, observation rigor, team coordination, and national-scale execution habits.',
    activities: ['Mystery, stock & fixed asset audits', 'Youth & market research', 'Campus activations'],
    profiles: ['student', 'professional'],
    goals: ['career', 'impact', 'leadership'],
    frequencies: ['intensive', 'biweekly'],
  },
  {
    id: 'inspiretalk',
    index: '06',
    name: 'InspireTalk',
    group: 'Leadership & Career',
    accent: 'cyan',
    tagline: 'Candid leadership conversations with builders and leaders',
    purpose:
      'Speaker series bringing industry practitioners, founders, and senior leaders into honest dialogue with emerging youth talent.',
    whoItServes: 'Anyone hungry for grounded execution stories and real career lessons.',
    experience:
      'Moves past rehearsed keynote slogans into practical decision-making frameworks, trade-offs, and direct Q&A.',
    activities: ['Founder & VP dialogues', 'Live audience Q&A', 'Strategic career playbooks'],
    profiles: ['student', 'professional', 'founder'],
    goals: ['leadership', 'career', 'network'],
    frequencies: ['casual', 'biweekly'],
  },
  {
    id: 'theatre-group',
    index: '07',
    name: 'Theatre Group',
    group: 'Speaking & Expression',
    accent: 'violet',
    tagline: 'Stage presence, expressive storytelling, and scriptwriting',
    purpose:
      'Cultivates vocal projection, emotional authenticity, and collaborative performance craft that elevates every kind of public communication.',
    whoItServes: 'Storytellers, performers, writers, and shy speakers building presence.',
    experience:
      'Playful rehearsal studios combining improvisation, script exploration, and expressive stage movement.',
    activities: ['Improvisation labs', 'Scriptwriting circles', 'Vocal projection & stage work'],
    profiles: ['student', 'creative'],
    goals: ['speaking', 'confidence', 'network'],
    frequencies: ['weekly', 'biweekly'],
  },
  {
    id: 'linkedin-personal-branding',
    index: '08',
    name: 'LinkedIn Personal Branding',
    group: 'Leadership & Career',
    accent: 'blue',
    tagline: 'Turning lived projects into credible digital presence',
    purpose:
      'Helps students and young professionals articulate their skills, reflections, and work history with clarity and authenticity online.',
    whoItServes: 'Job seekers, campus leaders, creators, and aspiring founders.',
    experience:
      'Practical workshops covering profile positioning, narrative clarity, portfolio framing, and consistent professional storytelling.',
    activities: ['Headline & bio positioning', 'Storytelling content reviews', 'Portfolio articulation'],
    profiles: ['student', 'professional', 'founder'],
    goals: ['career', 'speaking', 'network'],
    frequencies: ['biweekly', 'casual'],
  },
  {
    id: 'blueprint-syndicate',
    index: '09',
    name: 'Blueprint Syndicate',
    group: 'Innovation & Startups',
    accent: 'cyan',
    tagline: 'Collaborative innovation studio for designing live models',
    purpose:
      'Gathers ambitious builders to map business models, test hypotheses, prototype concepts, and pressure-test ideas together.',
    whoItServes: 'Product thinkers, strategists, designers, and early innovators.',
    experience:
      'Studio-style critique rooms where raw sparks evolve into structured, testable frameworks and sharper execution plans.',
    activities: ['Business model mapping', 'Concept prototyping', 'Structured idea critiques'],
    profiles: ['founder', 'student', 'creative'],
    goals: ['innovation', 'leadership', 'career'],
    frequencies: ['intensive', 'weekly'],
  },
  {
    id: 'start-up-group',
    index: '10',
    name: 'Start-Up Group',
    group: 'Innovation & Startups',
    accent: 'violet',
    tagline: 'Peer community for young founders and venture builders',
    purpose:
      'Supports emerging entrepreneurs through ideation sprints, peer accountability, validation habits, and startup culture exchange.',
    whoItServes: 'Student founders, early operators, and aspiring entrepreneurs.',
    experience:
      'A practical builder circle anchored around turning raw ideas into tested experiments with honest feedback.',
    activities: ['Innovation & venture sprints', 'Problem-validation clinics', 'Peer founder circles'],
    profiles: ['founder', 'student', 'professional'],
    goals: ['innovation', 'network', 'leadership'],
    frequencies: ['intensive', 'weekly'],
  },
  {
    id: 'connect-circle',
    index: '11',
    name: 'Connect Circle',
    group: 'Community & Global',
    accent: 'blue',
    tagline: 'Warm peer circles for belonging, wellness, and friendship',
    purpose:
      'Offers low-pressure social mixers and caring conversations helping members build authentic friendships and navigate stress or social anxiety.',
    whoItServes: 'Students and young adults seeking genuine community warmth.',
    experience:
      'Human-first gatherings built around listening, bonding games, and gentle confidence instead of competitive pressure.',
    activities: ['Interactive bonding games', 'Peer wellness check-ins', 'Small-group mixers'],
    profiles: ['student', 'creative', 'professional'],
    goals: ['confidence', 'network', 'impact'],
    frequencies: ['casual', 'biweekly'],
  },
  {
    id: 'interactup-social',
    index: '12',
    name: 'InteractUp Social',
    group: 'Real-World Impact',
    accent: 'cyan',
    tagline: 'Grassroots civic action and community welfare drives',
    purpose:
      'Extends the energy of the online community into local neighborhoods and schools through educational support and meaningful service.',
    whoItServes: 'Volunteers, campus organizers, and socially conscious youth.',
    experience:
      'Grounded field initiatives connecting empathy with practical coordination and visible local contribution.',
    activities: ['School outreach drives', 'Civic awareness campaigns', 'Volunteer leadership'],
    profiles: ['student', 'creative', 'professional'],
    goals: ['impact', 'leadership', 'network'],
    frequencies: ['biweekly', 'casual'],
  },
  {
    id: 'interactup-international',
    index: '13',
    name: 'InteractUp International',
    group: 'Community & Global',
    accent: 'violet',
    tagline: 'Cross-border youth dialogue and global cohorts',
    purpose:
      'Connects young voices across borders and time zones through monthly international meets, youth conferences, and speaking exchanges.',
    whoItServes: 'Globally curious students, delegates, and cross-cultural communicators.',
    experience:
      'Broadens local perspectives into global fluency—exchanging stories, debate styles, and ideas with international peers.',
    activities: ['Monthly international meets', 'Cross-border speaking cohorts', 'Global youth conferences'],
    profiles: ['student', 'professional', 'founder'],
    goals: ['network', 'speaking', 'impact'],
    frequencies: ['biweekly', 'casual'],
  },
];

export interface LiveProjectTrack {
  id: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  howItWorks: string[];
  skillsBuilt: string[];
  audience: string;
}

export const LIVE_PROJECTS: LiveProjectTrack[] = [
  {
    id: 'mystery-audit',
    index: '01',
    title: 'Mystery Audit',
    category: 'Field Evaluation',
    summary:
      'Structured first-hand customer experience assessments capturing service quality, ambience, and protocol adherence across retail and service touchpoints.',
    howItWorks: [
      'Brief orientation covering neutral observation checklists',
      'Discreet on-ground visit following standardized guidelines',
      'Objective qualitative and quantitative report submission',
    ],
    skillsBuilt: ['Observation discipline', 'Structured reporting', 'Critical objectivity'],
    audience: 'Companies evaluating real-world customer touchpoints nationwide',
  },
  {
    id: 'fixed-asset-audit',
    index: '02',
    title: 'Fixed Asset Audit',
    category: 'Operational Verification',
    summary:
      'Systematic verification and reconciliation of physical organisational assets against ledger records across distributed locations.',
    howItWorks: [
      'Asset register familiarization and tagging framework review',
      'Physical count and condition verification on location',
      'Structured discrepancy logging for review teams',
    ],
    skillsBuilt: ['Operational accuracy', 'Data reconciliation', 'Field accountability'],
    audience: 'Multi-location enterprises seeking coordinated campus-backed teams',
  },
  {
    id: 'stock-audit',
    index: '03',
    title: 'Stock Audit',
    category: 'Inventory Assurance',
    summary:
      'Coordinated physical inventory counting and variance checks supporting transparent supply-chain and retail operations.',
    howItWorks: [
      'Pre-audit count plan and SKU categorization alignment',
      'Team-based cycle counting under supervisor sign-off',
      'Timely compilation of variance observations',
    ],
    skillsBuilt: ['Time-bound execution', 'Spreadsheet fluency', 'Team coordination'],
    audience: 'Retail, logistics, and FMCG operations across regional clusters',
  },
  {
    id: 'pan-india-research',
    index: '04',
    title: 'Pan-India Market & Youth Research',
    category: 'Insights & Field Studies',
    summary:
      'Qualitative and survey-based research frameworks capturing genuine student and young-adult behaviors, perceptions, and emerging trends.',
    howItWorks: [
      'Research instrument design and ethical sampling plan',
      'Distributed peer-led survey and interview gathering',
      'Synthesis of themes into clear visual insight decks',
    ],
    skillsBuilt: ['Survey design', 'Qualitative synthesis', 'Insight storytelling'],
    audience: 'Brands, research teams, and institutions seeking youth perspective',
  },
  {
    id: 'campus-activation',
    index: '05',
    title: 'Campus Activation & Youth Awareness',
    category: 'Community Execution',
    summary:
      'On-campus engagement campaigns, awareness booths, and interactive activations executed cleanly through student-led regional networks.',
    howItWorks: [
      'Campaign message localization for campus audiences',
      'Coordinated on-ground activations and peer word-of-mouth',
      'Documentation of session learnings and reach notes',
    ],
    skillsBuilt: ['Event execution', 'Stakeholder communication', 'Campaign leadership'],
    audience: 'Organisations building authentic awareness across campuses',
  },
  {
    id: 'corporate-competitions',
    index: '06',
    title: 'Corporate Collaborations & Competitions',
    category: 'Case & Innovation Challenges',
    summary:
      'Co-designed business case challenges, innovation sprints, and talent-discovery competitions connecting real prompts with ambitious student minds.',
    howItWorks: [
      'Framing an open-ended problem brief aligned to real goals',
      'Multi-round submission, evaluation, and critique cadence',
      'Final showcase room connecting teams and decision-makers',
    ],
    skillsBuilt: ['Strategic framing', 'Pitch clarity', 'Cross-functional teamwork'],
    audience: 'Corporate teams seeking fresh ideas and authentic youth engagement',
  },
];

export interface IndiaHub {
  id: string;
  city: string;
  region: string;
  x: number;
  y: number;
  focus: string;
}

export const INDIA_HUBS: IndiaHub[] = [
  { id: 'delhi', city: 'New Delhi NCR', region: 'North Hub', x: 41, y: 27, focus: 'University Immersion & National Coordination' },
  { id: 'jaipur', city: 'Jaipur', region: 'North-West', x: 32, y: 34, focus: 'Campus Activation & Youth Debates' },
  { id: 'ahmedabad', city: 'Ahmedabad', region: 'West', x: 23, y: 45, focus: 'Entrepreneurship & Case Sprints' },
  { id: 'mumbai', city: 'Mumbai', region: 'West Hub', x: 26, y: 58, focus: 'Corporate Briefs & Brand Storytelling' },
  { id: 'pune', city: 'Pune', region: 'West', x: 31, y: 61, focus: 'Student Circles & Design Sprints' },
  { id: 'hyderabad', city: 'Hyderabad', region: 'South-Central', x: 44, y: 64, focus: 'Research & Innovation Labs' },
  { id: 'bengaluru', city: 'Bengaluru', region: 'South Hub', x: 39, y: 76, focus: 'Startup Group & Product Thinking' },
  { id: 'chennai', city: 'Chennai', region: 'South-East', x: 49, y: 78, focus: 'Academic Chapters & Policy Debates' },
  { id: 'kolkata', city: 'Kolkata', region: 'East Hub', x: 67, y: 48, focus: 'Theatre, Expression & Cultural Circles' },
  { id: 'guwahati', city: 'Guwahati', region: 'North-East', x: 82, y: 36, focus: 'Regional Outreach & Community Drives' },
];

export const SPEAKER_TOPICS: { category: string; prompt: string; tip: string }[] = [
  {
    category: 'Leadership',
    prompt: 'Is quiet leadership more effective than loud charisma in a crisis?',
    tip: 'Open with a clear stance in 5 seconds, offer one vivid contrast, and finish with a crisp takeaway.',
  },
  {
    category: 'Tech & Society',
    prompt: 'If social media disappeared tomorrow, what skill would become most valuable?',
    tip: 'Paint a concrete first scene before naming the skill—let the listener picture it.',
  },
  {
    category: 'Gen-Z & Work',
    prompt: 'Should colleges grade curiosity and failure instead of only final answers?',
    tip: 'Pause briefly after asking your rhetorical question to create vocal weight.',
  },
  {
    category: 'Entrepreneurship',
    prompt: 'Convince a skeptical room to care about solving a boring everyday problem.',
    tip: 'Anchor your pitch in a moment everyone has personally experienced this week.',
  },
  {
    category: 'Communication',
    prompt: 'What makes someone unforgettable within the first thirty seconds of meeting them?',
    tip: 'Aim for steady pacing—avoid rushing the final sentence when the timer drops below 8 seconds.',
  },
  {
    category: 'Global Voice',
    prompt: 'How can one student chapter spark a conversation that crosses national borders?',
    tip: 'Use a simple three-part rhythm: local story, shared human question, open invitation.',
  },
  {
    category: 'Creativity',
    prompt: 'Why does constraint often produce better ideas than unlimited freedom?',
    tip: 'Give one short example from music, design, or coding to anchor the idea fast.',
  },
  {
    category: 'Community',
    prompt: 'What is the difference between having an audience and building a community?',
    tip: 'End cleanly on a memorable contrast line instead of trailing off with “so yeah”.',
  },
];

export interface StreakTier {
  level: string;
  minSessions: number;
  maxSessions: number;
  label: string;
  description: string;
}

export const STREAK_TIERS: StreakTier[] = [
  {
    level: 'Tier 01',
    minSessions: 0,
    maxSessions: 2,
    label: 'First Voice',
    description: 'Stepping onto the floor, testing your perspective, and breaking initial hesitation.',
  },
  {
    level: 'Tier 02',
    minSessions: 3,
    maxSessions: 6,
    label: 'Consistent Speaker',
    description: 'Building weekly speaking momentum, sharper framing, and active peer dialogue.',
  },
  {
    level: 'Tier 03',
    minSessions: 7,
    maxSessions: 11,
    label: 'Circle Catalyst',
    description: 'Helping quieter voices participate while balancing projects and reflection.',
  },
  {
    level: 'Tier 04',
    minSessions: 12,
    maxSessions: 99,
    label: 'Ecosystem Steward (Simulated)',
    description: 'Demonstrating sustained commitment across sessions, collaboration, and mentorship.',
  },
];

export interface CommitteeMember {
  name: string;
  initials: string;
  role: string;
  note: string;
}

// Publicly listed directory entries from interactup.in — zero fabricated surnames, photos, or credentials
export const CORE_COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    name: 'Megha',
    initials: 'M',
    role: 'President',
    note: 'Listed in the public National Core Committee directory on interactup.in.',
  },
  {
    name: 'Nayna',
    initials: 'N',
    role: 'General Secretary',
    note: 'Listed in the public National Core Committee directory on interactup.in.',
  },
  {
    name: 'Farahan',
    initials: 'F',
    role: 'Core Member',
    note: 'Listed in the public National Core Committee directory on interactup.in.',
  },
  {
    name: 'Nishita',
    initials: 'N',
    role: 'Core Member',
    note: 'Listed in the public National Core Committee directory on interactup.in.',
  },
];

export const ECOSYSTEM_PILLARS = [
  {
    id: 'voice',
    index: '01',
    title: 'Find Your Voice',
    detail: 'Fluency & Weekend Sessions, The Great Debate, Theatre Group, and the 30-Second Speaker Booth.',
  },
  {
    id: 'craft',
    index: '02',
    title: 'Build Real Craft',
    detail: 'Mind Nutrients, Blueprint Syndicate, Start-Up Group, and LinkedIn Personal Branding.',
  },
  {
    id: 'field',
    index: '03',
    title: 'Execute in the Field',
    detail: 'Mystery audits, stock and asset audits, Pan-India youth research, and campus activations.',
  },
  {
    id: 'world',
    index: '04',
    title: 'Connect Globally',
    detail: 'Connect Circle, InteractUp Social, InspireTalk, and InteractUp International cohorts.',
  },
];
