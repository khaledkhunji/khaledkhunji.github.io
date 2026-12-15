export type Logo = { name: string; src?: string; group: "studied" | "programme" | "founded" | "role" | "client" };

export type Milestone = {
  slug: string;
  chapter: string;
  category: "Academic" | "Leadership" | "Entrepreneurship" | "Competitions" | "Professional";
  title: string;
  role?: string;
  org: string;
  when?: string;
  image: string;
  lede: string;
  body: string[];
  highlights: { label: string; text: string }[];
  logos?: Logo[];
  clients?: Logo[];
  gallery?: string[];
  video?: { src: string; poster: string };
  facts?: { big: string; text: string }[];
  cardLogos?: string[];
  heroLogo?: string;
  heroImage?: string;
};

export const person = {
  first: "Khaled",
  last: "Khunji",
  full: "Khaled Muneer Khunji",
  arabic: "خالد منير خنجي",
  location: "Kingdom of Bahrain",
  portrait: "/assets/photo/work-4.jpg",
  scholarship: "Ministry of Education scholarship holder",
  school: "Al Hekma International School",
  schoolGpa: "95.6",
  degree: "BSc Economics and Management",
  university: "London School of Economics and Political Science (LSE), academic direction from BIBF",
  studyAt: "Bahrain Institute of Banking and Finance (BIBF)",
  years: "2023 to 2027",
  summary:
    "Economics and Management student, Ministry of Education scholarship holder and founder of Advantage. My journey combines academic development, leadership positions, investment competitions and the practical experience of building and running a business.",
  interests: ["Finance", "Investment", "Financial analysis", "Credit", "Business strategy", "Consulting", "Entrepreneurship"],
  email: "khaledmuneer2@gmail.com",
  phone: "+973 39902277",
  phoneHref: "tel:+97339902277",
  whatsapp: "https://wa.me/97339902277",
  instagram: "https://www.instagram.com/kkhunji/",
  advantageInstagram: "https://www.instagram.com/advantage.bh/",
};

export const stats = [
  { n: 95.6, dec: 1, label: "School GPA, graduated with honors" },
  { n: 8, dec: 0, label: "Professionals in the Advantage team" },
  { n: 2, dec: 0, label: "TradeQuest seasons with Bahrain Bourse" },
  { n: 2, dec: 0, label: "INJAZ Young Entrepreneurs Competitions" },
];

export const clients: Logo[] = [
  { name: "Aston Martin", group: "client" },
  { name: "Zayani Motors", src: "/assets/logos/zayani.png", group: "client" },
  { name: "Noon Autos", src: "/assets/logos/noon.png", group: "client" },
  { name: "Asghar Ali Perfumes", src: "/assets/logos/asgharperfumes.png", group: "client" },
  { name: "Royal Bahrain Concours", src: "/assets/logos/concours.png", group: "client" },
  { name: "BBA Bahrain", group: "client" },
  { name: "MG", src: "/assets/logos/mg.png", group: "client" },
  { name: "British University of Bahrain", src: "/assets/logos/bub.png", group: "client" },
  { name: "Malaeb", src: "/assets/logos/malaeb.png", group: "client" },
  { name: "Muharraq Nights", src: "/assets/logos/muharraq.png", group: "client" },
];

export const affiliations: Logo[] = [
  { name: "Al Hekma International School", src: "/assets/logos/alhekma.png", group: "studied" },
  { name: "University of London", src: "/assets/logos/uol.png", group: "studied" },
  { name: "London School of Economics", src: "/assets/logos/lse.png", group: "studied" },
  { name: "Bahrain Institute of Banking and Finance", src: "/assets/logos/bibf.png", group: "studied" },
  { name: "INJAZ Bahrain", src: "/assets/logos/injaz.png", group: "programme" },
  { name: "Bahrain Bourse, TradeQuest", src: "/assets/logos/bourse.png", group: "programme" },
  { name: "Bahrain Chamber", src: "/assets/logos/chamber.png", group: "programme" },
  { name: "Rotary, RYLA", src: "/assets/logos/rotary.png", group: "programme" },
  { name: "Startup Weekend", group: "programme" },
  { name: "Advantage", src: "/assets/logos/advantage-full.png", group: "founded" },
];

export const groupLabel: Record<Logo["group"], string> = {
  studied: "Studied with",
  programme: "Programme",
  founded: "Founded",
  role: "Role",
  client: "Client",
};

export const milestones: Milestone[] = [
  {
    slug: "al-hekma-international-school",
    cardLogos: ["/assets/logos/alhekma.png"],
    chapter: "Where It All Started",
    category: "Academic",
    title: "Al Hekma International School",
    role: "High School Diploma with honors",
    org: "Al Hekma International School of Bahrain",
    when: "May 2023",
    image: "/assets/img/courtyard.jpg",
    lede: "I graduated from Al Hekma International School with a 95.6 GPA and honors, and went on to university as a Ministry of Education scholarship holder.",
    body: [
      "My interest in business, leadership and entrepreneurship began at school. Alongside my studies I joined competitions and business programmes that let me face real-world business challenges early, usually as the one leading the team.",
      "Two INJAZ seasons, two TradeQuest seasons with Bahrain Bourse, the HSBC Tatawwar shortlist and Startup Weekend taught me how companies operate, how financial decisions get made and how much leadership shapes results.",
      "I graduated with a 95.6 GPA, received the Honor Roll medal and was awarded a Ministry of Education scholarship, which is how my university journey began.",
    ],
    facts: [
      { big: "95.6", text: "School GPA" },
      { big: "Honors", text: "Graduated with honors and the Honor Roll medal" },
      { big: "MoE", text: "Ministry of Education scholarship holder" },
    ],
    highlights: [
      { label: "Diploma", text: "American High School Diploma, May 2023" },
      { label: "Recognition", text: "Honor Roll medal; HSBC Tatawwar shortlist, 2021 to 2022" },
    ],
    logos: [{ name: "Al Hekma International School", src: "/assets/logos/alhekma.png", group: "studied" }],
  },
  {
    slug: "economics-and-management",
    cardLogos: ["/assets/logos/lse.png", "/assets/logos/uol.png"],
    chapter: "My Academic Journey",
    category: "Academic",
    title: "BSc Economics and Management",
    role: "University of London, academic direction from LSE",
    org: "Bahrain Institute of Banking and Finance",
    when: "2023 to 2027",
    image: "/assets/img/library.jpg",
    lede: "A University of London degree under the academic direction of the London School of Economics and Political Science, studied in Bahrain on a Ministry of Education scholarship.",
    body: [
      "My academic journey began at the Bahrain Institute of Banking and Finance, where I completed the Foundation Programme before progressing to the BSc Economics and Management degree awarded by the University of London, with academic direction from LSE.",
      "Founded in 1895, LSE is one of the world's most prestigious institutions for economics, management, finance and the social sciences, recognised for its academic excellence, pioneering research and influence on global economic and financial policy. Earning a place on a programme held to its standards is something I am proud of.",
      "The four years, a foundation year followed by a three-year degree, combine rigorous economic theory, quantitative analysis and strategic management. They are building my understanding of global markets, economic policy, financial decision-making and business strategy, and preparing me for a career in finance, consulting and business leadership.",
    ],
    facts: [
      { big: "#2", text: "University in the UK, The Times and Sunday Times Good University Guide 2027" },
      { big: "#1", text: "University in London, Complete University Guide 2027" },
      { big: "#5", text: "Worldwide for Social Sciences and Management, QS World University Rankings by Subject 2026" },
      { big: "2027", text: "Russell Group University of the Year, The Times and Sunday Times" },
    ],
    highlights: [
      { label: "Modules", text: "Microeconomics, Macroeconomics, Industrial Economics, Mathematics, Statistics, Management" },
      { label: "Scholarship", text: "Ministry of Education, Kingdom of Bahrain" },
      { label: "In preparation", text: "CFA Level I" },
    ],
    logos: [
      { name: "University of London", src: "/assets/logos/uol.png", group: "studied" },
      { name: "LSE", src: "/assets/logos/lse.png", group: "studied" },
      { name: "BIBF", src: "/assets/logos/bibf.png", group: "studied" },
    ],
  },
  {
    slug: "advantage",
    heroLogo: "/assets/logos/advantage-white.png",
    heroImage: "/assets/img/advantage-collage.jpg",
    cardLogos: ["/assets/logos/advantage-full.png"],
    chapter: "Leadership & Initiative",
    category: "Entrepreneurship",
    title: "Advantage",
    role: "Founder",
    org: "Creative marketing and media production agency, Bahrain",
    image: "/assets/img/showroom.jpg",
    lede: "Advantage is a Bahrain-based creative marketing and media production agency specialising in strategic marketing, brand development, digital campaigns, commercial production and brand activations.",
    body: [
      "As Founder, I lead the company's strategic direction, business development, financial planning, commercial negotiations, client relationships and operational management.",
      "I built and manage a multidisciplinary team of approximately eight professionals across creative production, strategy and operations, and established the internal operational frameworks, pricing structures, standard operating procedures and project management systems the business runs on.",
      "We have led commercial productions, billboard campaigns, automotive marketing campaigns and influencer collaborations for recognised brands and organisations.",
      "Founding Advantage alongside my degree has let me turn academic knowledge into commercial experience. It shows I can establish a business, generate revenue, secure partnerships, manage a team and deliver measurable results in a competitive market.",
    ],
    facts: [
      { big: "~8", text: "Professionals across creative production, strategy and operations" },
      { big: "13+", text: "Recognised brands and organisations served" },
      { big: "4", text: "Disciplines: commercial production, billboards, automotive campaigns, influencer work" },
    ],
    highlights: [
      { label: "Role", text: "Founder" },
      { label: "Leads", text: "Strategy, business development, financial planning, negotiation, client relationships, operations" },
      { label: "Built", text: "Operational frameworks, pricing structures, SOPs and project management systems" },
    ],
    clients,
    gallery: ["/assets/photo/work-1.jpg", "/assets/photo/work-2.jpg", "/assets/photo/work-3.jpg", "/assets/photo/work-4.jpg"],
    video: { src: "/assets/video/advantage.mp4", poster: "/assets/video/advantage-poster.jpg" },
    logos: [{ name: "Advantage", src: "/assets/logos/advantage-full.png", group: "founded" }],
  },
  {
    slug: "injaz-company-program",
    cardLogos: ["/assets/logos/injaz.png"],
    chapter: "Leadership & Initiative",
    category: "Leadership",
    title: "INJAZ Company Program",
    role: "CEO, then Chief Revenue Officer",
    org: "INJAZ Bahrain",
    when: "2022 and 2024",
    image: "/assets/img/workspace.jpg",
    lede: "Two seasons of building a real student company, first as CEO and then as Chief Revenue Officer, each ending at the INJAZ Young Entrepreneurs Competition.",
    body: [
      "The INJAZ Company Program asks a student team to start, organise and operate an actual company over a full cycle, with mentors from Bahrain's business community.",
      "As CEO I was responsible for direction, team coordination and the decisions that kept the company moving. Returning as Chief Revenue Officer, I owned the commercial side: pricing, sales and turning an idea into revenue.",
    ],
    highlights: [
      { label: "Roles", text: "Chief Executive Officer and Chief Revenue Officer" },
      { label: "Competitions", text: "Young Entrepreneurs Competition, June 2022 and April 2024" },
      { label: "Built", text: "Business planning, team leadership, commercial decision-making" },
    ],
    logos: [{ name: "INJAZ Bahrain", src: "/assets/logos/injaz.png", group: "programme" }],
  },
  {
    slug: "tradequest-bahrain",
    cardLogos: ["/assets/logos/bourse.png"],
    chapter: "Professional Exposure",
    category: "Competitions",
    title: "TradeQuest Bahrain",
    role: "Team Leader and Co-Leader",
    org: "Bahrain Bourse",
    when: "2021 to 2023",
    image: "/assets/img/trading.jpg",
    lede: "Two seasons managing an investment portfolio in Bahrain Bourse's flagship investment challenge, recognised with a plaque each year.",
    body: [
      "TradeQuest gives student teams a realistic capital-markets simulation built on the systems and regulations of Bahrain Bourse and the New York Stock Exchange.",
      "Leading the team meant researching companies, building and defending a portfolio strategy and making decisions under competitive pressure. It is where my interest in equity markets, investment analysis and portfolio management became a direction.",
    ],
    highlights: [
      { label: "Roles", text: "Team Leader, then Co-Leader" },
      { label: "Seasons", text: "2021 to 2022 and 2022 to 2023" },
      { label: "Built", text: "Equity analysis, portfolio management, decisions under pressure" },
    ],
    logos: [{ name: "Bahrain Bourse", src: "/assets/logos/bourse.png", group: "programme" }],
  },
  {
    slug: "student-council-president",
    cardLogos: ["/assets/logos/bibf.png"],
    chapter: "Leadership & Initiative",
    category: "Leadership",
    title: "Student Council President",
    role: "President, foundation year",
    org: "Bahrain Institute of Banking and Finance",
    image: "/assets/img/auditorium.jpg",
    lede: "Elected to represent my fellow students during my foundation year at BIBF.",
    body: [
      "As President I represented the student community, carried student concerns to the institution and organised activities that brought the year group together.",
      "It taught me that leadership is responsibility first: listening, communicating clearly and following through on what you promise.",
    ],
    highlights: [
      { label: "Role", text: "Student Council President" },
      { label: "Built", text: "Representation, communication, organisation" },
    ],
    logos: [{ name: "BIBF", src: "/assets/logos/bibf.png", group: "studied" }],
  },
  {
    slug: "ryla-first-place",
    cardLogos: ["/assets/logos/rotary.png"],
    chapter: "Milestones & Achievements",
    category: "Competitions",
    title: "First place, RYLA startup competition",
    org: "Rotary Youth Leadership Awards, Bahrain",
    when: "March 2022",
    image: "/assets/img/award.jpg",
    lede: "First place in the startup company competition at the Rotary Youth Leadership Awards, organised by the Rotary Clubs of Bahrain.",
    body: [
      "RYLA brings together young leaders for an intensive programme of leadership, collaboration and enterprise.",
      "Our team took first place in the startup company competition, building the concept, the business case and the pitch that won over the judges.",
    ],
    highlights: [
      { label: "Result", text: "First place" },
      { label: "Built", text: "Leadership, collaboration, presenting business ideas" },
    ],
    logos: [{ name: "Rotary", src: "/assets/logos/rotary.png", group: "programme" }],
  },
  {
    slug: "bahrain-chamber-first-place",
    cardLogos: ["/assets/logos/chamber.png"],
    chapter: "Milestones & Achievements",
    category: "Competitions",
    title: "Best Company Idea and Strategy",
    org: "Bahrain Chamber, I-Cash Competition",
    when: "2023",
    image: "/assets/img/award.jpg",
    lede: "First place for Best Company Idea and Strategy in the Bahrain Chamber's I-Cash competition.",
    body: [
      "Being recognised by the Bahrain Chamber of Commerce and Industry, the voice of Bahrain's private sector, was a turning point for me.",
      "The award was for the strength of the idea and, just as importantly, for the strategy behind it: a practical plan for how the business would reach customers and grow.",
    ],
    highlights: [
      { label: "Result", text: "First place, Best Company Idea and Strategy" },
      { label: "Built", text: "Strategic thinking and practical business design" },
    ],
    logos: [{ name: "Bahrain Chamber", src: "/assets/logos/chamber.png", group: "programme" }],
  },
  {
    slug: "startup-weekend",
    cardLogos: [],
    chapter: "Professional Exposure",
    category: "Entrepreneurship",
    title: "Startup Weekend",
    role: "Participant, multiple programmes",
    org: "Techstars Startup Weekend",
    image: "/assets/img/workspace.jpg",
    lede: "Fifty-four hours to form a team, build an idea and pitch it. I came back more than once.",
    body: [
      "Startup Weekend compresses the startup journey into one intense weekend: pitch an idea, form a team with strangers, validate it and present to judges.",
      "Each edition sharpened how I develop ideas, collaborate under time pressure and present a business concept with conviction.",
    ],
    highlights: [{ label: "Built", text: "Idea development, teamwork, pitching" }],
  },
];

export const beyond = [
  {
    title: "Padel",
    quality: "Discipline",
    image: "/assets/photo/padel-4.jpg",
    text: "I play padel actively and want to develop through structured professional training, including international training opportunities.",
  },
  {
    title: "Project 70.3",
    quality: "Resilience",
    image: "/assets/img/triathlon.jpg",
    text: "My goal is to complete an Ironman 70.3. I am building endurance through running, swimming and structured training, starting from 5 km runs.",
  },
  {
    title: "Ideas and technology",
    quality: "Curiosity",
    image: "/assets/photo/work-2.jpg",
    text: "I enjoy exploring new technology, experimenting with digital tools and turning concepts into practical projects.",
  },
];

export const nextRoles = [
  "Wealth management",
  "Private banking",
  "Investment management",
  "Financial advisory",
  "Investment banking",
  "Corporate banking",
  "Asset management",
  "Management consulting",
];

export const capabilities = {
  intro:
    "Beyond my academic background in Economics and Management and my entrepreneurial experience as the Founder of Advantage, I have developed a strong interest and practical understanding of financial markets, equity investments, wealth management and portfolio strategy.",
  financeText:
    "My understanding of finance extends across stock market analysis, investment opportunities, economic trends, risk management and financial decision-making. I am particularly interested in how global economic developments influence financial markets, investment strategies and long-term wealth creation.",
  finance: [
    "Equity markets and stock market analysis",
    "Wealth management and investment strategies",
    "Portfolio diversification and asset allocation",
    "Financial analysis and company valuation",
    "Macroeconomic trends and market research",
    "Risk assessment and financial decision-making",
    "Capital markets and investment opportunities",
  ],
  clientText:
    "One of my strongest professional capabilities is building, maintaining and developing long-term client relationships. Through my entrepreneurial experience, I have learned to understand individual client needs, establish trust, communicate effectively and deliver solutions aligned with their objectives. I focus on relationships beyond individual transactions: lasting partnerships built on trust, reliability, transparency and mutual value.",
  client: [
    "Client relationship development and retention",
    "Commercial negotiation and communication",
    "Stakeholder management",
    "Understanding individual client needs and objectives",
    "Professional networking and relationship building",
    "Trust-based communication and problem-solving",
    "Long-term partnership development",
  ],
  direction:
    "My ambition is to combine my financial knowledge, entrepreneurial experience and interpersonal strengths in wealth management, private banking, investment management and financial advisory. Strong financial expertise, combined with the ability to understand people and maintain meaningful professional relationships, is essential to creating sustainable value for both clients and organisations.",
};

export const certificates = [
  { file: "01", title: "High School Diploma", issuer: "Al Hekma International School", date: "May 2023" },
  { file: "02", title: "Honor Roll Medal", issuer: "Al Hekma International School", date: "Academic honors" },
  { file: "03", title: "TradeQuest Program Certificate", issuer: "Bahrain Bourse", date: "2021 to 2022" },
  { file: "04", title: "TradeQuest Plaque", issuer: "Bahrain Bourse", date: "2021 to 2022" },
  { file: "05", title: "TradeQuest Plaque", issuer: "Bahrain Bourse", date: "2022 to 2023" },
  { file: "06", title: "Tatawwar Shortlist Recognition", issuer: "HSBC", date: "2021 to 2022" },
  { file: "07", title: "Young Entrepreneurs Competition", issuer: "INJAZ Bahrain", date: "June 2022" },
  { file: "08", title: "Young Entrepreneurs Competition", issuer: "INJAZ Bahrain", date: "April 2024" },
  { file: "09", title: "I-Cash Competition", issuer: "Bahrain Chamber", date: "2023" },
  { file: "10", title: "Rotary Youth Leadership Awards", issuer: "Rotary Clubs of Bahrain", date: "March 2022" },
  { file: "11", title: "Certificate of Appreciation", issuer: "Bahrain Comic Con", date: "2022" },
  { file: "12", title: "First Aid Workshop", issuer: "Bahrain Defence Force, Royal Medical Services", date: "October 2022" },
];
