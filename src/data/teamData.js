/**
 * =============================================================================
 * CBNCC TEAM DATA
 * =============================================================================
 * 
 * HOW TO ADD OR EDIT A MEMBER:
 * Simply copy the template below and paste it into the respective team array.
 * 
 * TEMPLATE:
 * {
 *   name: "Full Name",
 *   role: "Designation / Position",
 *   course: "B.Tech CSE",           // e.g., B.Tech CSE, BCA, B.Tech ME
 *   year: "2024-28",                // Academic Session / Batch
 *   photo: "/tech team/photo.png",  // Path inside the public/ folder
 *   github: "https://github.com/username",      // or "#" if not available
 *   linkedin: "https://linkedin.com/in/username",// or "#" if not available
 *   bio: "A short one-line description of their work or passion.",
 *   quote: "Their favorite quote or motto."
 * }
 * 
 * Note: You can also use 'degree' instead of 'course', 'batch' instead of 'year',
 * and 'image' instead of 'photo'. The system supports both!
 * =============================================================================
 */

// -----------------------------------------------------------------------------
// CORE COUNCIL
// -----------------------------------------------------------------------------
export const coreCouncil = [
  {
    id: 1,
    name: "Rajdeep Ray",
    role: "President",
    course: "B.Tech in CSE",
    year: "2024-28",
    photo: "/core team/Rajdeep.webp",
    github: "https://github.com/Rajdeepray17/",
    linkedin: "https://linkedin.com/in/rajdeepray17/",
    //bio: "Leading the vision, culture, and high-impact initiatives of CBNCC.",
    quote: "Vision without execution is just hallucination."
  },
  {
    id: 2,
    name: "Tahreem Israr Khan",
    role: "Secretary",
    course: "B.Tech in CSE",
    year: "2024-28",
    photo: "/core team/Tahreem.webp",
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/in/tahreem-israr-khan-503a2632b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    //bio: "Orchestrating executive club operations, documentation, and coordination.",
    quote: "Organization is the foundation of true innovation."
  },
  {
    id: 3,
    name: "Shlok Kumar",
    role: "Vice President",
    course: "B.Tech in CSE",
    year: "2024-28",
    photo: "/core team/Shlok.webp",
    github: "https://github.com/shlolk",
    linkedin: "https://www.linkedin.com/in/shlok-kumar-34378532a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    // bio: "Driving cross-functional execution and operational excellence.",
    quote: "Leadership is about action and empowerment, not position."
  },
  {
    id: 4,
    name: "Bhaskar Singh",
    role: "Community Manager & Social Media Lead",
    course: "B.Tech in CSE",
    year: "2024-28",
    photo: "/core team/Bhaskar.webp",
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/in/bhaskar-singh-1b4164327?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    //bio: "Cultivating an inclusive, vibrant, and highly collaborative student network.",
    quote: "Community is our greatest accelerator."
  },
  {
    id: 5,
    name: "Bushra Maheen",
    role: "Tech Lead",
    course: "B.Tech in CSE",
    year: "2024-28",
    photo: "/core team/bushra.webp",
    github: "https://github.com/bushxcz",
    linkedin: "https://www.linkedin.com/in/bushra-maheen-3x01a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    //bio: "Architecting web systems, core technical infrastructure, and engineering culture.",
    quote: "Clean architecture and elegant logic solve complex real-world problems."
  },
  {
    id: 6,
    name: "Rishav Gupta",
    role: "Event and Outreach Lead",
    course: "B.Tech in ME",
    year: "2024-28",
    photo: "/core team/_Rishav Gupta.webp",
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/in/rishav-gupta-36983732b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    //bio: "Bridging the club with industry leaders, partners, and orchestrating flagship events.",
    quote: "Every event is an opportunity to spark curiosity and inspire."
  },
  {
    id: 7,
    name: "Harshita Kumari",
    role: "Visuals Lead",
    course: "B.Tech in CSE",
    year: "2024-28",
    photo: "/core team/Harshita.webp",
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/in/harshita-kumari-52659a32b?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    //bio: "Defining brand identity, visual language, and artistic direction for CBNCC.",
    quote: "Great design speaks intuitively before words ever do."
  },
  {
    id: 8,
    name: "Riya Ghosh",
    role: "Design Lead",
    course: "BCA",
    year: "2024-27",
    photo: "/design team/Riya Ghosh.webp",
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/in/riya-ghosh-ab7155354?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    //bio: "Creative head overseeing brand consistency, visual direction, and creative output.",
    quote: "Aesthetics and purpose must walk hand in hand."
  }
];

// Alias for backwards compatibility
export const coreMembers = coreCouncil;

// -----------------------------------------------------------------------------
// TEAMS DIRECTORY
// -----------------------------------------------------------------------------
export const teams = [
  {
    name: "Tech Team",
    members: [
      {
        name: "Gourav Choubey",
        role: "Tech Team",
        course: "B.Tech in CSE",
        year: "2025-29",
        photo: "/tech team/Gourav-Choubey.webp",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/gourav-choubey-353826364",
        //bio: "Full-stack engineer passionate about scalable cloud architectures and modern web apps.",
        quote: "Code is the poetry of structured logic."
      },
      {
        name: "Harpreet Singh",
        role: "Tech Team",
        course: "BCA",
        year: "2024-27",
        photo: "/tech team/Harpreet Singh1.webp",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/harpreet-singh-318a26318",
        //bio: "Backend developer specializing in API design, microservices, and database tuning.",
        quote: "Data and performance drive the modern web."
      },
      {
        name: "Vyas Singh",
        role: "Tech Team",
        course: "BCA",
        year: "2025-28",
        photo: "/tech team/vyas.webp",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/vyas-singh-b3ab59394/",
        //bio: "Creative developer crafting responsive, intuitive, and fluid web experiences.",
        quote: "Simple and robust is always better than complex."
      },
      {
        name: "Shaquiba Naaz",
        role: "Tech Team",
        course: "B.Tech in CSE",
        year: "2024-28",
        photo: "/tech team/Shaquiba.webp",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/shaquiba-naaz-9bb884323?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        //bio: "Front-end enthusiast dedicated to interactive animations and pixel-perfect design.",
        quote: "Design is not just how it looks, it is how it works."
      },
      {
        name: "Vaibhav Singh",
        role: "Tech Team",
        course: "B.Tech in CSE",
        year: "2024-28",
        photo: "/tech team/vaibhav.webp",
        github: "https://github.com/",
        linkedin: "https://linkedin.com/in/",
        //bio: "Security researcher and system developer passionate about software integrity.",
        quote: "Security is a continuous mindset, not a static checkpoint."
      }
    ]
  },
  {
    name: "Events & Outreach",
    members: [
      {
        name: "Aniket Modak",
        role: "Outreach Team",
        course: "BCA",
        year: "2025-28",
        photo: "/event and outreach team/Aniket.webp",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/aniket-modak-93069336a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        //bio: "Connecting the club with industry speakers, sponsors, and hackathon networks.",
        quote: "Your network defines your sphere of influence."
      },
      {
        name: "Shruti Kumari",
        role: "Events Team",
        course: "B.Tech in CSE",
        year: "2024-28",
        photo: "/event and outreach team/ShrutiKumari.webp",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/shruti-kumari-2001b1369",
        //bio: "Event manager dedicated to delivering seamless attendee experiences and logistics.",
        quote: "Impact lies in the execution of tiny details."
      },
      {
        name: "Sunanda Tiwari",
        role: "Events Team",
        course: "BCA",
        year: "2025-28",
        photo: "/event and outreach team/sunanda tiwary.png",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/sunanda-tiwary-44398a393?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        //bio: "Logistics coordinator managing stage presence, speaker comfort, and session flow.",
        quote: "Flawless organization unlocks spontaneous creativity."
      },
      {
        name: "Siya Kumari",
        role: "Events Team",
        course: "B.Tech in CSE",
        year: "2024-28",
        photo: "/event and outreach team/Siya.webp",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/siya-kumari-517829329?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        // bio: "Planner for campus hackathons and community workshops.",
        quote: "Precision planning creates unforgettable milestones."
      },
      {
        name: "Nandini Shekhawat",
        role: "Events and Outreach Team",
        course: "B.Tech in ME",
        year: "2025-29",
        photo: "/event and outreach team/Nandini.webp",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/nandini-shekhawat-a8bb1441a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        //bio: "Facilitating inter-club collaborations and student engagement campaigns.",
        quote: "Synergy turns good ideas into grand realities."
      }
    ]
  },
  {
    name: "Design Team",
    members: [
      {
        name: "Khushi Dey",
        role: "Design Team",
        course: "BCA",
        year: "2025-28",
        photo: "/design team/Khushi Dey.webp",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/khushi-dey-318317336?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        //bio: "Illustrator and visual artist creating vibrant club assets and social posters.",
        quote: "Art is emotion captured in pixels."
      },
      {
        name: "Shruti Kumari",
        role: "Design Team",
        course: "BCA",
        year: "2025-28",
        photo: "/design team/shruti-kumari design.png",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/shruti-kumari-890aaa363?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        //bio: "UI/UX designer crafting clean typography, balance, and thoughtful interactions.",
        quote: "Good design is clear, great design is invisible."
      },
      {
        name: "Zikra Nawaz Khan",
        role: "Design Team",
        course: "BCA",
        year: "2025-28",
        photo: "/design team/Zikra Nawaz Khan.png",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/zikra-khan-656846391?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        //bio: "Graphic designer giving a bold visual voice to tech initiatives.",
        quote: "Colors and layout define the narrative."
      }

    ]
  },
  {
    name: "Video Team",
    members: [
      {
        name: "Anushka Gupta",
        role: "Video Team",
        course: "B.Tech in CSE Lateral",
        year: "2025-28",
        photo: "/video team/anushka-gupta.png",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/anushka-gupta-4982232a3?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        //bio: "Video editor crafting cinematic recaps, reels, and promo videos.",
        quote: "Every frame should tell a story worth remembering."
      },
      {
        name: "Jiya Kumari",
        role: "Video Team",
        course: "BCA",
        year: "2024-27",
        photo: "/video team/Jiya Kumari.webp",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/jiya-2505852a8",
        //bio: "Cinematographer capturing high-energy moments from CBNCC events.",
        quote: "Life is what happens while the camera rolls."
      }
    ]
  },
  {
    name: "Social Media",
    members: [
      {
        name: "Nausheen Jafar",
        role: "Media and Coverage",
        course: "BCA",
        year: "2025-28",
        photo: "/social media team/nausheen-jafar.png",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/nausheen-jafar-5429b2432?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        //bio: "Chronicling the club's journey through photography and real-time coverage.",
        quote: "Documenting history as we create it."
      },
      {
        name: "Shubhangi",
        role: "Instagram Manager",
        course: "B.Tech in CSE",
        year: "2025-29",
        photo: "/social media team/Shubhangi.png",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/shubhangi-105a83398?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
        //bio: "Social strategist creating buzz, interactive stories, and audience growth.",
        quote: "Authentic engagement creates lasting connection."
      },
      {
        name: "Gourav Choubey",
        role: "LinkedIn Manager",
        course: "B.Tech in CSE",
        year: "2025-29",
        photo: "/tech team/Gourav-Choubey.webp",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/gourav-choubey-353826364",
        //bio: "Managing professional corporate outreach, thought leadership, and alumni posts.",
        quote: "Professional presence builds enduring reputation."
      },
      {
        name: "Shahzaman Faisal",
        role: "Community Partner",
        course: "B.Tech in CSE",
        year: "2024-28",
        photo: "/social media team/shahzaman.webp",
        github: "https://github.com/",
        linkedin: "https://www.linkedin.com/in/shahzaman-faisal-b937b2287?utm_source=share_via&utm_content=profile&utm_medium=member_android",
        //bio: "Fostering partnerships with developer communities and student clubs.",
        quote: "Great things happen when diverse minds unite."
      }
    ]
  }
];
