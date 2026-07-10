/**
 * ─── MISSION DATA ────────────────────────────────────────────────────────
 * Everything the site shows about a project lives in this one file.
 * To edit a project (or add a new one), change the fields below — the
 * cards, featured panels and the full-screen mission file all update.
 * ─────────────────────────────────────────────────────────────────────────
 */

export type Mission = {
  id: string;
  title: string;
  client: string;
  category: string;
  pun: string;
  copy: string;
  stats: { v: string; l: string }[];
  visual: "build" | "reel" | "grid" | "case" | "wave" | "hire" | "web";
  status: "LIVE" | "IN ORBIT" | "COMPLETED";
  link?: string;
  detail: {
    overview: string;
    objective: string;
    flightPath: { phase: string; copy: string }[];
    deliverables: string[];
    results: { v: string; l: string }[];
    data: { label: string; value: string }[];
    crew: string[];
  };
};

export const CATEGORIES = [
  "All",
  "Reels & Content",
  "Performance",
  "Gen-AI Ads",
  "AI Films",
  "3D Web",
];

export const MISSIONS: Mission[] = [
  {
    id: "MSN-01",
    title: "IPG Estates — Cinematic Real Estate",
    client: "IPG · ipgestate.com",
    category: "Reels & Content",
    pun: "We sell the dream before the cement dries.",
    copy: "Raw construction sites turned into cinematic CGI 3D walk-throughs that pull qualified villa buyers — one interior reel alone crossed 94.7K organic views.",
    stats: [
      { v: "94.7K", l: "interior reel views" },
      { v: "83", l: "posts shipped" },
      { v: "1,159", l: "organic followers" },
    ],
    visual: "build",
    status: "IN ORBIT",
    detail: {
      overview:
        "IPG Estates had premium villas to sell and nothing but raw construction sites to show. We built a cinematic content engine that turned unfinished concrete into desire — CGI 3D walk-throughs, interior films and short-form reels that let buyers feel the finished home years before handover.",
      objective:
        "Generate qualified villa-buyer leads from organic social content alone — no film sets, no staging, no waiting for construction to finish.",
      flightPath: [
        { phase: "Scout", copy: "Audited the market, mapped what villa buyers actually watch and save." },
        { phase: "Render", copy: "Modelled interiors and exteriors in CGI, graded for a cinematic monochrome-friendly look." },
        { phase: "Script", copy: "Wrote hook-first reel scripts around lifestyle moments, not floor plans." },
        { phase: "Ship", copy: "Published on a strict cadence — 83 posts — and doubled down on the formats that pulled." },
      ],
      deliverables: [
        "CGI 3D walk-through films",
        "Short-form reels (hook-first)",
        "Interior lifestyle renders",
        "Content calendar & cadence system",
      ],
      results: [
        { v: "94.7K", l: "organic views on one interior reel" },
        { v: "83", l: "posts shipped on cadence" },
        { v: "1,159", l: "organic followers from zero" },
        { v: "100%", l: "organic — no paid boost" },
      ],
      data: [
        { label: "Client", value: "IPG Estates" },
        { label: "Company", value: "IPG Group · ipgestate.com" },
        { label: "Industry", value: "Real Estate · Luxury Villas" },
        { label: "Market", value: "India" },
        { label: "Year", value: "2025 — ongoing" },
        { label: "Engagement", value: "Content retainer" },
      ],
      crew: ["Strategy & Scripting", "CGI & 3D Rendering", "Edit & Grade", "Social Distribution"],
    },
  },
  {
    id: "MSN-02",
    title: "The 6M Machine",
    client: "Short-form campaign · Media",
    category: "Reels & Content",
    pun: "The algorithm didn't do this. Our content did.",
    copy: "A standing-start short-form system built on scripting, design and cadence — not ad spend or bought followers. One of the most-watched accounts in its market.",
    stats: [
      { v: "6M+", l: "views in 60 days" },
      { v: "280K", l: "top reel views" },
      { v: "0", l: "rupees of ad spend" },
    ],
    visual: "reel",
    status: "IN ORBIT",
    detail: {
      overview:
        "A brand-new account, zero followers, zero budget for ads — and a market that scrolls fast. We engineered a short-form system where every reel is built like a product: hook, retention curve, payoff. Sixty days later it was one of the most-watched accounts in its niche.",
      objective:
        "Prove that scripting, design and cadence — not spend — can take an account from standing start to market-leading reach in two months.",
      flightPath: [
        { phase: "Thesis", copy: "Defined one content thesis and three repeatable formats before posting anything." },
        { phase: "Lab", copy: "Tested hooks in batches; killed losers within 48 hours, no sentiment." },
        { phase: "Cadence", copy: "Locked a daily publishing rhythm the algorithm could rely on." },
        { phase: "Compound", copy: "Recut winners into new angles — every hit became three more." },
      ],
      deliverables: [
        "Content thesis & format system",
        "Daily reels (scripted + designed)",
        "Hook-testing framework",
        "Analytics & iteration loop",
      ],
      results: [
        { v: "6M+", l: "views in 60 days" },
        { v: "280K", l: "single best reel" },
        { v: "200K+", l: "two more reels past" },
        { v: "₹0", l: "spent on ads" },
      ],
      data: [
        { label: "Client", value: "Confidential (media)" },
        { label: "Company", value: "Media & Entertainment" },
        { label: "Industry", value: "Short-form Content" },
        { label: "Market", value: "India" },
        { label: "Year", value: "2025" },
        { label: "Engagement", value: "60-day sprint → retainer" },
      ],
      crew: ["Content Strategy", "Scriptwriting", "Design & Edit", "Growth Analytics"],
    },
  },
  {
    id: "MSN-03",
    title: "Factory Workforce Launch",
    client: "Manufacturing · Recruitment",
    category: "Performance",
    pun: "We don't just fill feeds. We filled a factory.",
    copy: "An entire workforce hired before the factory opened — GM to weavers to cooks — through short-form video and hyper-targeted ads. No agencies, no headhunter fees.",
    stats: [
      { v: "30+", l: "roles filled" },
      { v: "0", l: "recruiters used" },
      { v: "170K+", l: "campaign views" },
    ],
    visual: "hire",
    status: "COMPLETED",
    detail: {
      overview:
        "A manufacturer was months from opening and needed an entire workforce — general manager, factory manager, weavers, fitters, knotters, electricians, drivers, cooks, an accountant. Traditional recruiter fees would have burned the launch budget. We hired the whole floor with content and targeting instead.",
      objective:
        "Fill every role before opening day using short-form video and hyper-targeted ads — zero recruitment agencies, zero headhunter fees.",
      flightPath: [
        { phase: "Map", copy: "Profiled every role and where those candidates actually spend screen time." },
        { phase: "Film", copy: "Shot authentic shop-floor videos — real work, real pay clarity, no stock-photo gloss." },
        { phase: "Target", copy: "Ran hyper-local ad sets tuned per role, radius and language." },
        { phase: "Funnel", copy: "Routed applicants to WhatsApp screening for same-day shortlists." },
      ],
      deliverables: [
        "Role-by-role hiring campaign",
        "Short-form recruitment videos",
        "Hyper-local targeted ad sets",
        "WhatsApp screening funnel",
      ],
      results: [
        { v: "30+", l: "roles filled pre-opening" },
        { v: "0", l: "recruiters or agencies" },
        { v: "170K+", l: "campaign views" },
        { v: "588", l: "organic followers gained" },
      ],
      data: [
        { label: "Client", value: "Confidential (manufacturer)" },
        { label: "Company", value: "Textile Manufacturing" },
        { label: "Industry", value: "Manufacturing · HR" },
        { label: "Market", value: "India" },
        { label: "Year", value: "2025" },
        { label: "Engagement", value: "Campaign (completed)" },
      ],
      crew: ["Campaign Strategy", "Video Production", "Performance Ads", "Funnel Ops"],
    },
  },
  {
    id: "MSN-04",
    title: "Gen-AI Ad Lab",
    client: "Cosmetics · Jewellery · FMCG",
    category: "Gen-AI Ads",
    pun: "No film crew was harmed in the making of these ads.",
    copy: "Studio-grade ad creatives synthesized in days — bilingual AR+EN sets, winners identified within 48 hours, at a fraction of production cost.",
    stats: [
      { v: "40+", l: "variants per 5 days" },
      { v: "~70%", l: "lower creative cost" },
      { v: "48h", l: "winner turnaround" },
    ],
    visual: "grid",
    status: "LIVE",
    detail: {
      overview:
        "Cosmetics, jewellery and FMCG brands burn budgets on shoots — studios, models, day-rates, reshoots. Our Gen-AI Ad Lab replaces the pipeline: we synthesize studio-grade ad creatives in days, in both Arabic and English, and let performance data pick the winners within 48 hours.",
      objective:
        "Cut creative production cost by more than half while multiplying the number of testable ad variants per week.",
      flightPath: [
        { phase: "Brand-train", copy: "Locked each brand's look — product fidelity, lighting, tone — into the generation pipeline." },
        { phase: "Batch", copy: "Generated 40+ on-brand variants per five-day cycle, AR + EN sets in parallel." },
        { phase: "Test", copy: "Launched everything; the market voted with clicks, not opinions." },
        { phase: "Scale", copy: "Winners scaled within 48 hours; losers deleted without ceremony." },
      ],
      deliverables: [
        "Gen-AI creative pipeline per brand",
        "40+ ad variants / 5-day cycle",
        "Bilingual AR + EN ad sets",
        "48h test-and-scale loop",
      ],
      results: [
        { v: "40+", l: "variants every 5 days" },
        { v: "~70%", l: "lower creative cost" },
        { v: "48h", l: "from launch to winner" },
        { v: "2×", l: "languages per batch (AR+EN)" },
      ],
      data: [
        { label: "Client", value: "Multiple (beauty, jewellery, FMCG)" },
        { label: "Company", value: "Consumer Brands" },
        { label: "Industry", value: "E-commerce · D2C" },
        { label: "Market", value: "GCC + India" },
        { label: "Year", value: "2025 — ongoing" },
        { label: "Engagement", value: "Creative retainer" },
      ],
      crew: ["AI Creative Direction", "Prompt Engineering", "Performance Media", "Brand QA"],
    },
  },
  {
    id: "MSN-05",
    title: "“Cold Static” — AI Crime Series",
    client: "Original · Entertainment",
    category: "AI Films",
    pun: "Bingeable. Criminally so.",
    copy: "Full Gen-AI filmmaking for an episodic crime series — casting, cinematography and edit, all synthesized. Plot twists included at no extra charge.",
    stats: [
      { v: "EP.04", l: "episodes and counting" },
      { v: "100%", l: "synthesized production" },
      { v: "0", l: "location permits" },
    ],
    visual: "case",
    status: "LIVE",
    detail: {
      overview:
        "“Cold Static” is our proof that AI filmmaking is ready for episodic storytelling. Every frame is synthesized — the cast, the rain-slicked streets, the interrogation rooms — directed like a real production with shot lists, continuity and a grade that holds across episodes.",
      objective:
        "Produce a bingeable episodic crime series entirely with Gen-AI — cinema-grade look, television cadence, zero physical production.",
      flightPath: [
        { phase: "Writers' room", copy: "Season arc, episode beats and character bibles before a single frame." },
        { phase: "Cast & world", copy: "Designed consistent AI actors and locations that survive across episodes." },
        { phase: "Principal synthesis", copy: "Generated coverage like a director — masters, closeups, inserts." },
        { phase: "Post", copy: "Edit, sound design and a unified grade to broadcast standard." },
      ],
      deliverables: [
        "Episodic scripts & season arc",
        "Consistent AI cast & locations",
        "Full episode production",
        "Sound design & grade",
      ],
      results: [
        { v: "4", l: "episodes produced" },
        { v: "100%", l: "synthesized — no sets" },
        { v: "0", l: "location permits needed" },
        { v: "1", l: "disciplined pipeline, reusable" },
      ],
      data: [
        { label: "Client", value: "Visionary X Original" },
        { label: "Company", value: "In-house IP" },
        { label: "Industry", value: "Entertainment · Streaming" },
        { label: "Market", value: "Global" },
        { label: "Year", value: "2025 — in production" },
        { label: "Engagement", value: "Original series" },
      ],
      crew: ["Showrunning & Writing", "AI Cinematography", "Edit & Sound", "Color & Finishing"],
    },
  },
  {
    id: "MSN-06",
    title: "AI Music Videos",
    client: "Artists · Labels",
    category: "AI Films",
    pun: "Visuals that drop harder than the beat.",
    copy: "Music videos generated frame by frame to match the track's energy — surreal worlds, impossible cameras, zero location permits.",
    stats: [
      { v: "24fps", l: "of pure synthesis" },
      { v: "∞", l: "impossible cameras" },
      { v: "1:1", l: "beat-matched cuts" },
    ],
    visual: "wave",
    status: "LIVE",
    detail: {
      overview:
        "Music videos used to be a budget question. Now they're an imagination question. We generate videos frame by frame to the track's energy — worlds that don't exist, camera moves no rig could fly, cuts locked to the beat grid.",
      objective:
        "Give artists and labels cinema-scale music videos at independent-artist budgets, with total creative freedom.",
      flightPath: [
        { phase: "Listen", copy: "Broke the track into energy sections — verse worlds, chorus explosions, bridge shifts." },
        { phase: "World-build", copy: "Designed a visual universe per section, on one coherent art direction." },
        { phase: "Synthesize", copy: "Generated beat-matched sequences with impossible camera choreography." },
        { phase: "Cut", copy: "Edited on the beat grid; graded to the artist's identity." },
      ],
      deliverables: [
        "Full-length AI music videos",
        "Beat-mapped edit",
        "Visual universe & art direction",
        "Platform cutdowns (Reels/Shorts)",
      ],
      results: [
        { v: "100%", l: "generated frame by frame" },
        { v: "0", l: "location permits" },
        { v: "1:1", l: "cuts locked to the beat" },
        { v: "days", l: "not months, to deliver" },
      ],
      data: [
        { label: "Client", value: "Independent artists & labels" },
        { label: "Company", value: "Music Industry" },
        { label: "Industry", value: "Music · Entertainment" },
        { label: "Market", value: "India + Global" },
        { label: "Year", value: "2025 — ongoing" },
        { label: "Engagement", value: "Per-video production" },
      ],
      crew: ["Creative Direction", "AI Generation", "Beat-grid Edit", "Grade & Delivery"],
    },
  },
  {
    id: "MSN-07",
    title: "Visionary X — 3D Immersive Site",
    client: "In-house · You're orbiting it",
    category: "3D Web",
    pun: "Cinematic sites that convert like a machine.",
    copy: "Our own 3D immersive website — photoreal moon, custom space cursor, scroll-driven storytelling and real-time lead capture. Visit it live right now.",
    stats: [
      { v: "3D", l: "WebGL hero" },
      { v: "60fps", l: "scroll experience" },
      { v: "24h", l: "lead response time" },
    ],
    visual: "web",
    status: "LIVE",
    link: "https://visionaryx.mohammedriyazs0506.workers.dev/",
    detail: {
      overview:
        "Our own site is the portfolio piece: a photoreal WebGL moon carrying the brand badge, a custom space cursor that inverts over light surfaces, scroll-driven section choreography, and a lead form that delivers to the inbox in real time. It's live — go orbit it.",
      objective:
        "Prove the '3D & Immersive Web' service on ourselves: a cinematic site that still loads fast, reads clearly, and converts visitors into booked growth calls.",
      flightPath: [
        { phase: "Narrative", copy: "Structured the whole page as one scroll story — hero to booking in six beats." },
        { phase: "Scene", copy: "Built the photoreal moon with NASA-based textures and the real brand badge." },
        { phase: "Choreograph", copy: "Gave every section its own scroll behavior — pins, decks, counters, glides." },
        { phase: "Convert", copy: "Wired real-time lead capture with a friction-free, plain-language form." },
      ],
      deliverables: [
        "3D WebGL hero (photoreal moon)",
        "Custom space cursor & preloader",
        "Scroll-choreographed sections",
        "Real-time lead capture form",
      ],
      results: [
        { v: "60fps", l: "scroll performance" },
        { v: "3D", l: "hero, zero stock assets" },
        { v: "24h", l: "lead response promise" },
        { v: "LIVE", l: "deployed on the edge" },
      ],
      data: [
        { label: "Client", value: "Visionary X" },
        { label: "Company", value: "Visionary X · by IPG" },
        { label: "Industry", value: "Agency · In-house" },
        { label: "Market", value: "India + GCC" },
        { label: "Year", value: "2026" },
        { label: "Engagement", value: "In-house build" },
      ],
      crew: ["3D & WebGL", "UI/UX & Motion", "Copy & Brand", "Deployment (Edge)"],
    },
  },
];
