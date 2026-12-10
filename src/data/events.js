// Central event data source.
//
// `image` points to the official event posters in /public/events/
// `gallery` holds image paths for the event photo showcase.

// Per-event gallery images from their respective folders
const HACK8ON_GALLERY = [
  '/events/hack8on gallery/hack8on.webp',
  '/events/hack8on gallery/hack8on2.webp',
  '/events/hack8on gallery/hack8on3.webp',
  '/events/hack8on gallery/hack8on4.jpg',
]

const DEVSPARK_GALLERY = [
  "/events/Devspark/Devspark'.webp",
  '/events/Devspark/Devspark2.webp',
  '/events/Devspark/Devspark3.webp',
  '/events/Devspark/Devspark4.webp',
]

const CLUB_INDUCTION_GALLERY = [
  '/events/club-induction/induction.webp',
  '/events/club-induction/induction2.webp',
  '/events/club-induction/induction3.webp',
  '/events/club-induction/induction4.webp',
]

const RANCHI_HACKS_GALLERY = [
  '/events/Ranchi-hacks/Ranchi.webp',
  '/events/Ranchi-hacks/Ranchihacks.jpg',
  '/events/Ranchi-hacks/Ranchihacks1.webp',
  '/events/Ranchi-hacks/ranchihacks2.webp',
]

const GOOGLE_LABS_GALLERY = [
  '/events/GoogleLabs/Googlelabs1.webp',
  '/events/GoogleLabs/Googlelabs2.webp',
  '/events/GoogleLabs/Googlelabs3.webp',
]

const APL_GALLERY = [
  '/events/APL/apl1.webp',
  '/events/APL/apl2.jpg',
  '/events/APL/apl3.jpg',
  '/events/APL/apl4.webp',
  '/events/APL/apl5.jpg',
]

const SIH_GALLERY = [
  '/events/sih 2025/sih2025.png',
  '/events/SIH-internal.png',
]

const SIH_2026_GALLERY = [
  '/events/sih-2026/sih-2026-1.png',
  '/events/sih-2026/sih-2026-2.png',
  '/events/sih-2026/sih-2026-3.png',
  '/events/sih-2026/sih-2026-4.png',
  '/events/sih-2026/sih-2026-5.png',
]

const PROMPT_A_THON_GALLERY = [
  '/events/Prompt-a-thon2026/prompt-a-thon-26-1.webp',
  '/events/Prompt-a-thon2026/prompt-a-thon-26-2.webp',
  '/events/Prompt-a-thon2026/prompt-a-thon-26-3.webp',
  '/events/Prompt-a-thon2026/prompt-a-thon-26-4.webp',
];

const BGMI_2026_GALLERY = [
  '/events/bgmi-xplore-x3-2026/bgmi-132351.jpg',
  '/events/bgmi-xplore-x3-2026/bgmi-123600.jpg',
  '/events/bgmi-xplore-x3-2026/bgmi-122959.jpg',
  '/events/bgmi-xplore-x3-2026/bgmi-132518.jpg',
  '/events/bgmi-xplore-x3-2026/bgmi-145903.jpg',
]

const FREE_FIRE_2026_GALLERY = [
  '/events/free-fire-xplore-x3-2026/ff-1.webp',
  '/events/free-fire-xplore-x3-2026/ff-2.webp',
  '/events/free-fire-xplore-x3-2026/ff-3.webp',
  '/events/free-fire-xplore-x3-2026/ff-4.webp',
]

const events = [
  {
    id: 'free-fire-xplore-x3-2026',
    name: 'Free Fire Tournament — Xplore X3 2026',
    category: 'Esports Tournament',
    date: '26–27 November 2026',
    venue: 'Netaji Subhas University, Jamshedpur',
    organizer: 'Netaji Subhas University and CBNCC',
    tags: ['Free Fire', 'Esports', 'Xplore X3', 'Campus Event'],
    shortDescription:
      'A two-day Free Fire esports championship at XPLORE X3 bringing together 1,000+ participants from universities, colleges, and schools.',
    description:
      "As part of XPLORE X3, Netaji Subhas University's two-day Free Fire esports championship brought together 1,000+ participants from various universities, colleges, and schools. The event provided an exciting competitive platform for gaming enthusiasts to showcase their gaming skills, strategic thinking, teamwork, and competitive spirit, celebrating the growing esports culture among students.",
    color: '#FF7043',
    image: '/events/Free-Fire-Xplore-X3-2026.webp',
    gallery: FREE_FIRE_2026_GALLERY,
    achievements: [
      { label: 'Champions', value: 'THE INFERNOS' },
      { label: 'Runners-up', value: 'MVP' },
    ],
  },
  {
    id: 'bgmi-tournament-xplore-x3-2026',
    name: 'BGMI Tournament — Xplore X3 2026',
    category: 'Esports Tournament',
    date: '27 November 2026',
    venue: 'Netaji Subhas University Campus',
    organizer: 'Netaji Subhas University and CBNCC',
    tags: ['BGMI', 'Esports', 'Xplore X3', 'Campus Event'],
    shortDescription: 'A BGMI esports tournament at the NSU campus as part of Xplore X3 2026.',
    description:
      'The BGMI Tournament was scheduled for 27 November 2026 at the Netaji Subhas University campus as part of Xplore X3 2026.',
    color: '#FFD54F',
    image: '/events/BGMI-Xplore-X3-2026.png',
    gallery: BGMI_2026_GALLERY,
    achievements: [
      { label: 'Winner', value: 'Team BABA' },
      { label: 'Runner-up', value: '1NOnly?' },
    ],
  },
  {
    id: 'smart-india-internal-hackathon-2026',
    name: 'Smart India Internal Hackathon 2026',
    category: 'Hackathon',
    date: '12 September 2026',
    venue: 'Netaji Subhas University, Jamshedpur, Jharkhand',
    organizer:
      "CBNCC Club, under the School of Information Technology, Netaji Subhas University, with guidance from the Institution's Innovation Council (IIC) and the College SIH SPOC.",
    tags: ['SIH 2026', 'Innovation', 'Problem Solving', 'Teamwork'],
    description:
      'The Smart India Internal Hackathon 2026 brought together 198 students across 33 teams to develop innovative solutions to real-world challenges. Held at Netaji Subhas University, the five-hour event encouraged multidisciplinary collaboration through brainstorming, coding, designing, and presentations. Participants worked on Smart India Hackathon 2026 problem statements, refined their ideas with mentor guidance, and presented solutions to a nine-member faculty jury. Projects were evaluated on innovation, technical complexity, feasibility, usability, sustainability, and potential impact. Following the internal selection round, 15 teams qualified for the next phase, with Zenith winning and AtharvaX finishing as runner-up.',
    color: '#FFD54F',
    image: '/events/SIH-internal-2026.jpg',
    gallery: SIH_2026_GALLERY,
    stats: [
      { label: 'Participants', value: '198' },
      { label: 'Participating Teams', value: '33' },
      { label: 'Qualified Teams', value: '15' },
    ],
    highlights: [
      {
        title: 'Real-World Problem Solving',
        description: 'Students tackled SIH 2026 problem statements, developing innovative technology-driven solutions to practical challenges.',
      },
      {
        title: 'Collaboration & Mentorship',
        description: 'Multidisciplinary teams collaborated through brainstorming, coding, and design while refining their ideas with guidance from mentors.',
      },
      {
        title: 'Expert Evaluation & National-Level Selection',
        description: 'A nine-member faculty jury evaluated the proposed solutions, with 15 teams earning qualification for the next phase of SIH 2026.',
      },
    ],
    achievements: [
      { label: 'Winner', value: 'Team Zenith' },
      { label: 'Runner-up', value: 'Team AtharvaX' },
      { label: 'Qualified for Next Phase', value: '15 Teams' },
    ],
    keyOutcomes: null,
  },
  {
    id: 'prompt-a-thon-2026',
    name: 'Prompt A-Thon 2026',
    category: 'AI Development Challenge',
    date: '27 November 2026',
    venue: 'Netaji Subhas University',
    organizer: 'CBNCC as part of XPLORE X3 2K26',
    tags: ['AI', 'Prompt Engineering', 'Vibe Coding', 'Competition'],
    description:
      'Prompt A-Thon was an AI-powered landing page development competition held as part of XPLORE X3 2K26, the annual fest of Netaji Subhas University. The event challenged participants to use AI tools, prompting and vibe-coding platforms to transform randomly assigned product ideas into creative, visually appealing and functional landing pages. Participants showcased their creativity, design thinking and technical skills while competing to build an impressive product landing page.',
    color: '#FFD54F',
    image: '/events/Prompt-a-thon2026/prompt-a-thon26-cover.jpeg',
    gallery: PROMPT_A_THON_GALLERY,
    stats: [
      { label: 'Total Participants', value: '35' },
    ],
    highlights: [
      {
        title: 'AI-Powered Development Challenge',
        description: 'Participants used AI tools and prompting techniques to create product landing pages.',
      },
      {
        title: 'Creative Web Design',
        description: 'The challenge focused on visual aesthetics, originality, functionality and user experience.',
      },
      {
        title: 'Product-Based Competition',
        description: 'Participants received randomly assigned product themes and developed landing pages around them.',
      },
    ],
    achievements: [
      { label: 'Winner', value: 'I. Harshavi & Team' },
      { label: 'Runner-up', value: 'Saharsh Kumar & Team' },
    ],
    keyOutcomes: null,
  },
  {
    id: 'agentic-premier-league-ranchi-2026',
    name: 'Agentic Premier League — Ranchi Edition 2026',
    category: 'AI Development Challenge',
    date: '17 May 2026',
    venue: 'Level 7 Cafe, Ranchi',
    organizer: 'In partnership with CBNCC',
    tags: ['AI', 'Agentic AI', 'Development', 'Competition'],
    description:
      'Agentic Premier League — Ranchi Edition 2026 was a unique one-day, cricket-themed AI development challenge that brought together artificial intelligence, creativity, and competitive problem-solving. The challenge gave teams an unconventional development brief: build an IPL-inspired Akinator from scratch using AI. Four NSU teams—Team Zenith, Three Musketeers, Kryptonian Trio, and Cipher Hound—qualified for the event and represented the university on the competitive stage. Teams combined technical implementation with creative thinking to develop their solutions under the challenge format.',
    color: '#FFD54F',
    image: '/events/APL.webp',
    gallery: APL_GALLERY,
    stats: [
      { label: 'NSU Teams', value: '4' },
      { label: 'Format', value: '1 Day' },
    ],
    highlights: [
      {
        title: 'Cricket-Themed AI Challenge',
        description: 'Teams built an IPL-inspired Akinator from scratch using AI.',
      },
      {
        title: 'Four NSU Teams Qualified',
        description: 'Team Zenith, Three Musketeers, Kryptonian Trio, and Cipher Hound represented NSU.',
      },
      {
        title: 'Technical Meets Creative',
        description: 'Teams combined implementation skill with creative thinking under a tight brief.',
      },
    ],
    achievements: [
      { label: 'Runner-up', value: 'Team Zenith' },
    ],
    keyOutcomes: null,
  },
  {
    id: 'ranchi-hacks-2026',
    name: 'Ranchi Hacks 2026',
    category: 'National Hackathon',
    date: '17–18 January 2026',
    venue: 'Sarala Birla University, Ranchi',
    organizer: 'GDG Ranchi in partnership with CBNCC',
    tags: ['Hackathon', 'AI/ML', 'Innovation', 'Technology'],
    description:
      'Ranchi Hacks 2026 was a 24-hour national-level hackathon organized by GDG Ranchi in partnership with CBNCC, bringing together student innovators for an intense sprint of development, creativity, and problem-solving. The event provided teams with a competitive environment to turn their ideas into working technology-driven solutions. NSU had a strong presence at the hackathon, with 32 teams participating. The event also saw NSU representation beyond participation, with Rajdeep and Bhaskar contributing as members of the GDG Ranchi Organizing Team.',
    color: '#FFD54F',
    image: '/events/Ranchi-Hacks.webp',
    gallery: RANCHI_HACKS_GALLERY,
    stats: [
      { label: 'NSU Teams', value: '32' },
      { label: 'Duration', value: '24 Hrs' },
      { label: 'Top 30 Finalists', value: '2' },
    ],
    highlights: [
      {
        title: '32 NSU Teams Competed',
        description: 'A strong university turnout for a national-level, 24-hour hackathon.',
      },
      {
        title: 'Two Teams in the Top 30',
        description: 'Team Zenith and Team Impossible Mission Force advanced to the Top 30 Finalists.',
      },
      {
        title: 'On the Organizing Team',
        description: 'Rajdeep and Bhaskar contributed as members of the GDG Ranchi Organizing Team.',
      },
    ],
    achievements: [
      { label: 'Top 30 Finalist — 7th Position', value: 'Team Zenith' },
      { label: 'Top 30 Finalist — 10th Position', value: 'Team Impossible Mission Force' },
    ],
    keyOutcomes: null,
  },
  {
    id: 'google-ai-labs-ranchi',
    name: 'Google AI Labs Ranchi',
    category: 'AI Technology Event',
    date: '20 December 2025',
    venue: 'Amity University Ranchi',
    organizer: 'Hack2Skill in collaboration with GDG Ranchi and Startup Jharkhand, in partnership with CBNCC',
    tags: ['AI', 'Agentic AI', 'Gemini', 'AI Development'],
    description:
      'Google AI Labs Ranchi brought students closer to the rapidly evolving world of Artificial Intelligence and modern AI development. Organized by Hack2Skill in collaboration with GDG Ranchi and Startup Jharkhand, with CBNCC as a partner, the event explored some of the technologies shaping the future of intelligent systems. The sessions covered emerging AI models, Google Gemini, Agentic AI, AI-powered development, and the changing possibilities of intelligent applications. CBNCC ensured a strong NSU presence, with 54 students attending the event at Amity University Ranchi.',
    color: '#FFD54F',
    image: '/events/Google-Ai-Labs.webp',
    gallery: GOOGLE_LABS_GALLERY,
    stats: [
      { label: 'NSU Students', value: '54' },
    ],
    highlights: [
      {
        title: 'Gemini & Agentic AI',
        description: 'Sessions covered emerging AI models, Google Gemini, and Agentic AI.',
      },
      {
        title: 'Strong NSU Presence',
        description: '54 students attended the event at Amity University Ranchi.',
      },
      {
        title: 'Multi-Community Collaboration',
        description: 'Organized by Hack2Skill with GDG Ranchi, Startup Jharkhand, and CBNCC as partner.',
      },
    ],
    achievements: null,
    keyOutcomes: [
      '54 NSU students attended sessions on Gemini and Agentic AI',
      'Exposure to the wider Hack2Skill and Startup Jharkhand developer ecosystem',
      'Hands-on look at modern AI-powered application development',
    ],
  },
  {
    id: 'xplore-x2',
    name: 'Xplore X2',
    category: 'Technical Competition',
    date: '18–19 December 2025',
    venue: 'Netaji Subhas University',
    organizer: 'CBNCC as part of Xplore X2',
    tags: ['Coding', 'AI', 'Problem Solving', 'Competition'],
    description:
      "Xplore X2 is Netaji Subhas University's annual three-day fest featuring cultural, sports, techno-management, and competitive events. As part of the fest, CBNCC organized two technical competitions—Hash Code and Prompt-a-thon—on 18 and 19 December 2025. The competitions brought together 35 participants representing 18 different schools and colleges, creating a competitive environment focused on coding, AI, creativity, and technical problem-solving. Prompt-a-thon challenged participants to explore AI and creative problem-solving, while Hash Code focused on coding and logical thinking.",
    color: '#FFD54F',
    image: '/events/XploreX2.webp',
    gallery: ['/events/XploreX2.webp'],
    stats: [
      { label: 'Participants', value: '35' },
      { label: 'Institutions', value: '18' },
      { label: 'Competitions', value: '2' },
    ],
    highlights: [
      {
        title: 'Two Technical Competitions',
        description: 'Hash Code tested coding and logical thinking; Prompt-a-thon tested AI and creative problem-solving.',
      },
      {
        title: '18 Institutions Represented',
        description: '35 participants came together from 18 different schools and colleges.',
      },
      {
        title: 'Part of Xplore X2',
        description: "Held as part of NSU's annual three-day fest of cultural, sports, and techno-management events.",
      },
    ],
    achievements: [
      { label: 'Prompt-a-thon Winner', value: 'Prayog Priyanshu, RVS College' },
      { label: 'Hash Code Winner', value: 'Adarsh Saheb Singh, RVS College' },
    ],
    keyOutcomes: null,
  },
  {
    id: 'club-induction-2025',
    name: 'Club Induction 2025',
    category: 'Club Induction',
    date: '6 & 10 November 2025',
    venue: 'Shaheed Bhagat Singh Auditorium, Netaji Subhas University',
    organizer: 'CBNCC',
    tags: ['Community', 'Induction', 'Networking', 'Technical Sessions'],
    description:
      'CBNCC Club Induction 2025 was a two-day welcome and induction programme organized for the incoming 2025 batch at Netaji Subhas University. The programme was conducted across two days, with Day 1 welcoming BCA and Diploma students and Day 2 dedicated to B.Tech and MCA students. The induction introduced freshers to CBNCC, its community, activities, and the opportunities available through the developer ecosystem. Along with introducing the club, the programme featured an interactive technical quiz and sessions by CBNCC members covering LinkedIn and GitHub, helping students take their first steps towards building a professional online presence.',
    color: '#FFD54F',
    image: '/events/Club-induction.webp',
    gallery: CLUB_INDUCTION_GALLERY,
    stats: [
      { label: 'Days', value: '2' },
      { label: 'WhatsApp Members', value: '800+' },
    ],
    highlights: [
      {
        title: 'Two-Day Programme',
        description: 'Day 1 welcomed BCA and Diploma students; Day 2 welcomed B.Tech and MCA students.',
      },
      {
        title: 'LinkedIn & GitHub Sessions',
        description: 'CBNCC members led sessions on building a professional online presence.',
      },
      {
        title: 'Interactive Technical Quiz',
        description: 'A quiz introduced freshers to the club in an engaging format.',
      },
    ],
    achievements: null,
    keyOutcomes: [
      'CBNCC officially crossed 800+ members on WhatsApp',
      'Freshers introduced to the community, activities, and developer ecosystem',
      'Sessions on LinkedIn and GitHub helped students build a professional presence',
    ],
  },
  {
    id: 'devfest-ranchi-2025',
    name: 'DevFest Ranchi 2025',
    category: 'Developer Conference',
    date: '11 October 2025',
    venue: 'G. P. Birla Auditorium, BIT Mesra',
    organizer: 'GDG Ranchi in partnership with CBNCC',
    tags: ['Developer Conference', 'Technology', 'Networking', 'Community'],
    description:
      'DevFest Ranchi 2025 was a large-scale developer conference organized by GDG Ranchi in partnership with CBNCC, bringing together 1,700+ developers, students, and technology enthusiasts at the G. P. Birla Auditorium, BIT Mesra. The event created a vibrant environment for learning, networking, and connecting with the wider developer ecosystem. The conference featured technical sessions, keynotes, activities, and community experiences covering various areas of technology and development. CBNCC played a significant role in bringing the NSU community to the event, with 105 students and 2 faculty members travelling to the conference in university buses—the highest participation among the participating communities.',
    color: '#FFD54F',
    image: '/events/Devfest2025.webp',
    gallery: ['/events/Devfest2025.webp'],
    stats: [
      { label: 'Attendees', value: '1,700+' },
      { label: 'NSU Students', value: '105' },
      { label: 'Faculty', value: '2' },
    ],
    highlights: [
      {
        title: 'Highest Community Turnout',
        description: 'NSU recorded the highest participation among all participating communities.',
      },
      {
        title: '1,700+ Developers',
        description: 'A large-scale gathering of developers, students, and technology enthusiasts.',
      },
      {
        title: 'Community Partner',
        description: 'Rajdeep Ray represented CBNCC as the Community Partner for the conference.',
      },
    ],
    achievements: null,
    keyOutcomes: [
      '105 students and 2 faculty members travelled to the conference in university buses',
      'Highest participation among all participating communities',
      'CBNCC represented as Community Partner by Rajdeep Ray',
    ],
  },
  {
    id: 'sih-internal-hackathon-2025',
    name: 'SIH Internal Hackathon 2025',
    category: 'Internal Hackathon',
    date: '29 September 2025',
    venue: 'Netaji Subhas University',
    organizer: 'CBNCC',
    tags: ['Hackathon', 'SIH', 'Innovation', 'Problem Solving'],
    description:
      'SIH Internal Hackathon 2025 was an internal hackathon conducted by CBNCC for students of Netaji Subhas University, providing teams with a platform to work on problem statements from the Smart India Hackathon. The event encouraged students to move beyond ideas and explore practical, technology-driven approaches to real-world challenges. With 10 teams participating, students worked through problem understanding, ideation, solution development, and presentation. The hackathon served as an internal platform for identifying promising ideas and encouraging students to participate in the larger Smart India Hackathon ecosystem.',
    color: '#FFD54F',
    image: '/events/SIH-internal.png',
    gallery: SIH_GALLERY,
    stats: [
      { label: 'Teams', value: '10' },
    ],
    highlights: [
      {
        title: 'Built Around SIH Problem Statements',
        description: 'Teams worked on real problem statements from the Smart India Hackathon.',
      },
      {
        title: 'Full Development Cycle',
        description: 'Students moved through problem understanding, ideation, development, and presentation.',
      },
      {
        title: 'A Pipeline to SIH',
        description: 'Served as an internal platform for students headed into the larger SIH ecosystem.',
      },
    ],
    achievements: [
      { label: 'Winner', value: 'Team Ordinary' },
    ],
    keyOutcomes: null,
  },
  {
    id: 'devspark-2025',
    name: 'DevSpark 2025',
    category: 'Workshop',
    date: '19 September 2025',
    venue: 'Ranchi',
    organizer: 'CBNCC in collaboration with GDG Ranchi',
    tags: ['Web Development', 'Cloud Computing', 'Workshop', 'Developer Community'],
    description:
      'DevSpark 2025 was a hands-on technical workshop focused on Web Development and Cloud Computing, organized as a pre-event experience for DevFest Ranchi 2025. The session was designed to introduce students to essential development concepts while giving them a broader understanding of the GDG community and the opportunities surrounding the DevFest ecosystem. Led by Samyak Jain, Backend and AI Systems Developer, the workshop combined technical learning with interactive activities and quizzes to keep participants engaged throughout the session. Participants also received free swags and exclusive DevFest Ranchi passes.',
    color: '#FFD54F',
    image: '/events/DevSpark-2025.webp',
    gallery: DEVSPARK_GALLERY,
    stats: [
      { label: 'Participants', value: '103' },
      { label: 'Focus Areas', value: '2' },
    ],
    highlights: [
      {
        title: 'Led by an Industry Speaker',
        description: 'Samyak Jain, Backend and AI Systems Developer, led the technical session.',
      },
      {
        title: 'Web Dev & Cloud Computing',
        description: 'A hands-on introduction to essential modern development concepts.',
      },
      {
        title: 'Pre-Event to DevFest Ranchi',
        description: 'Connected students to the wider GDG community ahead of DevFest Ranchi 2025.',
      },
      {
        title: 'Swags & DevFest Passes',
        description: 'Every participant received free swag and an exclusive DevFest Ranchi pass.',
      },
    ],
    achievements: null,
    keyOutcomes: [
      '103 students introduced to Web Development and Cloud Computing fundamentals',
      'Interactive activities and quizzes kept participants engaged throughout',
      'Direct pipeline of students into the DevFest Ranchi 2025 ecosystem',
    ],
  },
  {
    id: 'hack8on-2025',
    name: 'Hack8on 2025',
    category: 'Hackathon',
    date: '8 August 2025',
    venue: 'Netaji Subhas University',
    organizer: 'CBNCC in collaboration with GDG Ranchi',
    tags: ['Hackathon', 'Innovation', 'Problem Solving', 'Development'],
    description:
      "Hack8on 2025 was an 8-hour intra-university hackathon organized by CBNCC in collaboration with GDG Ranchi, marking the beginning of CBNCC's hackathon journey and the first-ever hackathon at Netaji Subhas University. The event brought together 53 teams of three members each, giving students an opportunity to experience the fast-paced environment of competitive development. Participants spent eight intensive hours working on ideas, developing solutions, and solving problems as teams. The event also featured Mr. Deshbandhu Mishra, Solution Architect at HP, who brought valuable industry perspective to the experience.",
    color: '#FFD54F',
    image: '/events/Hack8on.webp',
    gallery: HACK8ON_GALLERY,
    stats: [
      { label: 'Teams', value: '53' },
      { label: 'Team Size', value: '3' },
      { label: 'Duration', value: '8 Hrs' },
    ],
    highlights: [
      {
        title: 'A First for NSU',
        description: 'Marked the first-ever hackathon held at Netaji Subhas University.',
      },
      {
        title: '53 Teams, 8 Hours',
        description: 'Students competed in three-member teams through an intensive single-day build sprint.',
      },
      {
        title: 'Industry Perspective',
        description: 'Mr. Deshbandhu Mishra, Solution Architect at HP, shared insights from the industry.',
      },
    ],
    achievements: [
      { label: 'Winner', value: 'Team Code Crushers' },
      { label: 'Runner-up', value: 'Team Care Circuit' },
    ],
    keyOutcomes: null,
  },
]

export default events
