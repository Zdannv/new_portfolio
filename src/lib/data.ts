// All portfolio content lives here. Pages and sections only render it.

export const PROFILE = {
  name: "Muhammad Zaidan Zhafiz Satrianto",
  short: "Zaidan",
  handle: "zdann",
  role: "Full-Stack Developer · Product Owner",
  location: "Surabaya, Indonesia",
  school: "Informatics Engineering, PENS",
  email: "zaidanzhafifsatrianto@gmail.com",
  github: "https://github.com/Zdannv",
  linkedin: "https://www.linkedin.com/in/muhammad-zaidan-zhafiz-satrianto-a42a95389/",
  instagram: "https://instagram.com/zdann_v",
  summary:
    "I build web and mobile products from idea to launch: games people play every day, apps that teach a language, tools that help people pick a career, and the businesses around them. I lead teams, turn what users need into working software, and teach what I learn.",
};

export const NAV_LINKS = [
  { name: "Levels", href: "/#levels", key: "1" },
  { name: "Quests", href: "/#quests", key: "2" },
  { name: "Skills", href: "/#skills", key: "3" },
  { name: "Trophies", href: "/#trophies", key: "4" },
  { name: "Save", href: "/#save", key: "5" },
];

export type Category = "web" | "mobile" | "ai" | "game" | "business";

export const CATEGORY_LABEL: Record<Category, string> = {
  web: "Web",
  mobile: "Mobile",
  ai: "AI & Data",
  game: "Games",
  business: "Business",
};

export type Shot = {
  src: string;
  alt: string;
  /** desktop = browser frame, mobile = phone frame, plain = no frame */
  frame: "desktop" | "mobile" | "plain";
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  year: string;
  role: string;
  team: string;
  status: string;
  categories: Category[];
  featured?: boolean;
  accent: string;
  accent2: string;
  /** dark text on accent? */
  inkOnAccent?: boolean;
  summary: string;
  problem: string;
  features: { title: string; body: string }[];
  metrics: { value: string; label: string }[];
  stack: string[];
  story?: string;
  cover?: Shot;
  phone?: Shot;
  gallery: Shot[];
  links: { live?: string; github?: string; playStore?: string };
  /** label shown on the main button of the live link */
  liveLabel?: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "love-quest",
    title: "Love Quest",
    tagline: "A couple game you customise and play together, sold as a digital gift.",
    year: "2026",
    role: "Founder · Solo full-stack developer",
    team: "Solo, with 5 AI agents",
    status: "Live",
    categories: ["web", "game", "business"],
    featured: true,
    accent: "#FF4D8D",
    accent2: "#B46CFF",
    summary:
      "Love Quest turns a couple's own story into a mobile web game. The buyer fills in names, photos, messages, quizzes and a secret letter through a CMS; their partner opens one link and plays, no install needed. Their faces become the game characters, every level ends with a personal message, and a shared streak brings them back every day.",
    problem:
      "Gifts get forgotten: flowers wilt, chocolate runs out, and long-distance couples have few things they can do together. Couple apps are generic, English-only and sold as subscriptions. I wanted something as personal as a custom gift that gets played every day like an app.",
    features: [
      { title: "120 levels for two", body: "21 game types, including sumo, cooking, penalty shoot-outs, racing, memory and quizzes, played from two phones in real time or against a bot." },
      { title: "Your faces are the characters", body: "The couple's photos become the heroes, rivals and targets inside every mini-game." },
      { title: "A CMS made for phones", body: "Buyers change names, songs, photos, per-level messages, quizzes and themes whenever they like." },
      { title: "Shared streaks", body: "A daily streak with web-push reminders. Offline play still counts toward it." },
      { title: "Sales on autopilot", body: "Midtrans checkout (QRIS, e-wallet, virtual account) creates the account instantly. Telegram alerts and a weekly report arrive automatically." },
      { title: "Music made in the browser", body: "Copyright-free soundtracks synthesised live with the Web Audio API, plus a 3D pet the couple raises together." },
    ],
    metrics: [
      { value: "50+", label: "orders" },
      { value: "120", label: "levels for two" },
      { value: "21", label: "mini-game types" },
      { value: "0", label: "installs needed" },
    ],
    stack: ["JavaScript", "PWA + Service Worker", "Supabase", "Edge Functions", "Realtime multiplayer", "Web Push", "Three.js", "Web Audio", "Midtrans", "Cloudflare Workers"],
    story:
      "Before writing code I checked the gap: personal like a custom gift, played daily like an app, one-time payment, in Bahasa Indonesia. Then I built it alone by directing a team of AI agents (architect, backend, UI/UX, QA and content) with Claude Code. I later shared the whole playbook in a webinar, “From Developer to Founder”.",
    cover: { src: "/work/love-quest/cover.webp", alt: "Love Quest landing page", frame: "desktop" },
    phone: { src: "/work/love-quest/mobile-map.webp", alt: "Love Quest level map on a phone", frame: "mobile" },
    gallery: [
      { src: "/work/love-quest/games.webp", alt: "Grid of the mini-games in Love Quest", frame: "desktop" },
      { src: "/work/love-quest/mobile-hero.webp", alt: "Love Quest on a phone", frame: "mobile" },
      { src: "/work/love-quest/mobile-map.webp", alt: "Daily challenges and level map", frame: "mobile" },
      { src: "/work/love-quest/mobile-howto.webp", alt: "How-to-play card for a duel game", frame: "mobile" },
      { src: "/work/love-quest/features.webp", alt: "Love Quest feature cards", frame: "desktop" },
    ],
    links: { live: "https://lovequest.id", github: "https://github.com/Zdannv/love-quest" },
    liveLabel: "Play the demo",
  },
  {
    slug: "adibasa",
    title: "ADIBASA",
    tagline: "A gamified app for learning Javanese. National winner, government-funded.",
    year: "2024 – now",
    role: "Team Leader & Product Owner",
    team: "5 people",
    status: "On Play Store",
    categories: ["mobile", "ai", "game"],
    featured: true,
    accent: "#A3C24A",
    accent2: "#F2B33D",
    inkOnAccent: true,
    summary:
      "ADIBASA is a gamified Android app for learning Indonesian regional languages, starting with practical Javanese for students who are new to Surabaya. Learners climb a map of short lessons, keep streaks, compete on leaderboards and practise real conversations with an AI chatbot across Javanese speech levels.",
    problem:
      "Fewer young people speak their regional language, and newcomers to Surabaya struggle with everyday Javanese. Textbooks don't stick. A daily game loop does.",
    features: [
      { title: "Lesson map with spaced repetition", body: "Units unlock along an illustrated map, and reviews are scheduled so vocabulary sticks." },
      { title: "AI conversation partner", body: "A Gemini-powered chatbot, orchestrated through FastAPI, for practising Ngoko and Krama in context." },
      { title: "Streaks, stars & leaderboards", body: "Daily streaks and rankings keep learners coming back." },
      { title: "Admin web app", body: "A Next.js dashboard for managing lessons and content." },
    ],
    metrics: [
      { value: "5,000+", label: "Play Store downloads" },
      { value: "Top 5", label: "BudayaGO! 2025, 1,000+ teams" },
      { value: "Rp116.7M", label: "development grant" },
      { value: "5", label: "person team led" },
    ],
    stack: ["Flutter", "Dart", "Firebase", "FastAPI", "Gemini API", "Next.js", "Clean Architecture"],
    story:
      "I owned the product vision and roadmap, the user-centred UI/UX design, the front-end build and the promotional content, while leading a five-person team. ADIBASA was named Joint Winner (Top 5) in the student category of BudayaGO! 2025 by Indonesia's Ministry of Culture, then received a Rp116.7 million product-development grant, continued under BRIN–LPDP, with me as the grant recipient.",
    cover: { src: "/adibasa1.png", alt: "Four ADIBASA screens: profile, map, lesson path and leaderboard", frame: "plain" },
    gallery: [
      { src: "/adibasa2.png", alt: "ADIBASA lesson screens", frame: "plain" },
      { src: "/budayago3.jpg", alt: "Team ADIBASA at the BudayaGO! 2025 grand final", frame: "plain" },
      { src: "/budayago1.jpg", alt: "BudayaGO! 2025 certificate", frame: "plain" },
    ],
    links: { playStore: "https://play.google.com/store/apps/details?id=com.adibasa.app" },
  },
  {
    slug: "navika",
    title: "Navika",
    tagline: "An AI-powered career journey: find a profession, get a roadmap, level up daily.",
    year: "2026",
    role: "Full-Stack Developer (solo build)",
    team: "Solo, for Sub1 Studio",
    status: "Early access",
    categories: ["web", "ai"],
    featured: true,
    accent: "#7C3AED",
    accent2: "#3B82F6",
    summary:
      "Navika helps students, schools and professionals find the right profession, build a personal roadmap and take a small step toward it every day. It is built “database first, AI second”: a curated career knowledge base drives the roadmaps, and AI only fills the gaps.",
    problem:
      "Most career tests stop at a label (“you are an Investigative type”) and leave you there. Navika keeps going: which profession, which skills you're missing, and what to do this week.",
    features: [
      { title: "Career DNA", body: "A six-step profile of industry interests, activities, strengths and work style, grounded in RIASEC interest types mapped from O*NET." },
      { title: "Explore 300+ professions", body: "Search, filter and compare careers with match scores, gap analysis for hard skills, soft skills and tools, and salary and career-path insights." },
      { title: "Personal roadmap", body: "Stages, milestones and activities generated from the knowledge base, not made up by an LLM." },
      { title: "Quests & XP", body: "Daily quests, XP and milestone tracking turn a career plan into a game." },
      { title: "Career knowledge graph", body: "Professions, skills, education, certifications, industries and salaries linked into one graph." },
      { title: "Secure by default", body: "Supabase Auth with row-level security and a JWT-verified FastAPI backend." },
    ],
    metrics: [
      { value: "300+", label: "professions" },
      { value: "5,000+", label: "skills & activities" },
      { value: "6", label: "step Career DNA" },
      { value: "Nov 2026", label: "usability tested" },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "FastAPI", "Supabase", "Row-level security", "PostHog"],
    story:
      "I refactored an earlier one-shot “CareerPath AI” generator into a stateful journey app: locked down security (removed leaked keys, added JWT verification and row-level security), rebuilt the schema as migrations, imported the full knowledge base, and then iterated on what usability testing in November 2026 showed.",
    cover: { src: "/work/navika/cover.webp", alt: "Navika landing page", frame: "desktop" },
    phone: { src: "/work/navika/mobile-detail.webp", alt: "Navika profession detail on a phone", frame: "mobile" },
    gallery: [
      { src: "/work/navika/career-dna.webp", alt: "Career DNA step 1: industry interests", frame: "desktop" },
      { src: "/work/navika/mobile-detail.webp", alt: "Profession detail page on mobile", frame: "mobile" },
      { src: "/work/navika/mobile-path.webp", alt: "Choosing a career path on mobile", frame: "mobile" },
      { src: "/work/navika/knowledge-graph.webp", alt: "Navika career knowledge graph illustration", frame: "plain" },
      { src: "/work/navika/dashboard.webp", alt: "Navika dashboard section", frame: "plain" },
    ],
    links: { live: "https://career-path-two-alpha.vercel.app", github: "https://github.com/Zdannv/career-path" },
  },
  {
    slug: "batik-firda",
    title: "Batik Firda × MotifLab",
    tagline: "A Pekalongan batik store with AR try-on and a design-your-own batik studio.",
    year: "2026",
    role: "Full-Stack Developer · built MotifLab",
    team: "Small team",
    status: "Live",
    categories: ["web", "ai", "business"],
    featured: true,
    accent: "#2E3FD9",
    accent2: "#D4A82C",
    summary:
      "Batik Firda sells handmade batik from Pekalongan. Alongside the storefront and admin panel, I built MotifLab: customers design their own batik shirt within traditional rules, try shirts on in a live AR mirror and find their size, while learning the culture behind each motif.",
    problem:
      "People rarely buy batik online because they can't see how it looks on them, and custom batik risks breaking the pakem, the traditional rules of each motif. MotifLab solves both without leaving the browser.",
    features: [
      { title: "AR live mirror", body: "In-browser pose tracking (MediaPipe Pose Landmarker) prints the batik onto the wearer's own top, on phones and desktops." },
      { title: "Procedural 3D shirt", body: "A Three.js shirt generated from the official size chart: about 6k triangles and no model files." },
      { title: "Pakem-only Bespoke Canvas", body: "Curated motifs grouped by tradition, with traditional dye palettes, enforced again on the server." },
      { title: "AI cultural guardrail", body: "Groq first, Gemini as fallback, curated rules last: every design is checked against batik pakem." },
      { title: "Artisan blueprint & heritage card", body: "A 1:1 line-art PDF for the artisan (jsPDF), plus a public heritage page with QR hangtags and a production timeline." },
      { title: "Pojok Belajar", body: "A canting simulator, a hand-drawn vs. stamped vs. printed comparison, and a motif quiz." },
    ],
    metrics: [
      { value: "AR", label: "live try-on in the browser" },
      { value: "3D", label: "procedural shirt" },
      { value: "3-tier", label: "AI cultural guardrail" },
      { value: "1:1", label: "artisan blueprint PDF" },
    ],
    stack: ["Next.js", "TypeScript", "Prisma", "Supabase", "Three.js", "MediaPipe", "Groq", "Gemini", "jsPDF", "Tailwind CSS"],
    cover: { src: "/work/batik-firda/motiflab.webp", alt: "MotifLab hero with a 3D batik shirt", frame: "desktop" },
    phone: { src: "/work/batik-firda/mobile.webp", alt: "Batik Firda on a phone", frame: "mobile" },
    gallery: [
      { src: "/work/batik-firda/studio.webp", alt: "Bespoke Canvas studio with motif picker and 3D preview", frame: "desktop" },
      { src: "/work/batik-firda/cover.webp", alt: "Batik Firda storefront", frame: "desktop" },
      { src: "/work/batik-firda/mobile.webp", alt: "Batik Firda storefront on mobile", frame: "mobile" },
      { src: "/work/batik-firda/learn.webp", alt: "Pojok Belajar: made by hand, here's how", frame: "desktop" },
    ],
    links: { live: "https://batikfirda.com/motiflab" },
    liveLabel: "Try MotifLab",
  },
  {
    slug: "cleanova",
    title: "Cleanova",
    tagline: "A jewelry-care brand I run: the storefront plus Cleanova Circle, its learning community.",
    year: "2025 – now",
    role: "Founder · Solo full-stack developer",
    team: "Solo",
    status: "Live",
    categories: ["web", "business"],
    featured: true,
    accent: "#A898FF",
    accent2: "#3A2470",
    inkOnAccent: true,
    summary:
      "Cleanova makes plant-based jewelry cleaner. I built the brand site and Cleanova Circle, a members' platform with video courses, articles and discussions, plus tools such as Cek Kilau (a 30-second condition check), Lemari Perhiasan (a jewelry wardrobe with care reminders) and Galeri Kilau (a before-and-after gallery).",
    problem:
      "A cleaning product is only as good as how people use it. Cleanova Circle teaches customers to care for their pieces and gives them a reason to come back after they buy.",
    features: [
      { title: "Video courses that remember", body: "Resume playback, progress tracking, bookmarks and notes. Content is protected by row-level security and signed URLs." },
      { title: "Community", body: "Nested discussions, and trending videos ranked by real engagement." },
      { title: "Cek Kilau & Lemari Perhiasan", body: "Check a piece's condition in about 30 seconds and get care reminders for each item." },
      { title: "Docs-to-web CMS", body: "Upload a .docx and it becomes a Markdown article, with a live preview editor and a mobile-first dashboard." },
      { title: "Automations", body: "NextAuth sign-in, and welcome emails through Nodemailer." },
    ],
    metrics: [
      { value: "5,000+", label: "products sold" },
      { value: "3", label: "member tools" },
      { value: "1", label: "person, design to deploy" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "Supabase", "NextAuth.js", "Nodemailer", "Vercel"],
    cover: { src: "/work/cleanova/cover.webp", alt: "Cleanova brand site hero", frame: "desktop" },
    phone: { src: "/work/cleanova/mobile.webp", alt: "Cleanova on a phone", frame: "mobile" },
    gallery: [
      { src: "/work/cleanova/circle.webp", alt: "Cleanova Circle: Cek Kilau, Lemari Perhiasan and Galeri Kilau", frame: "desktop" },
      { src: "/work/cleanova/community.webp", alt: "Cleanova community section", frame: "desktop" },
      { src: "/work/cleanova/mobile.webp", alt: "Cleanova on mobile", frame: "mobile" },
      { src: "/cleanovac1.png", alt: "Cleanova Circle video learning portal", frame: "desktop" },
      { src: "/cleanovac2.png", alt: "Cleanova Circle screen", frame: "desktop" },
      { src: "/cleanovac3.png", alt: "Cleanova Circle screen", frame: "desktop" },
    ],
    links: { live: "https://cleanova.id", github: "https://github.com/Zdannv/Cleanova-Circle" },
  },
  {
    slug: "tonepal",
    title: "TonePal",
    tagline: "An AI coach that hears your Mandarin tones and shows you how to fix them.",
    year: "2026",
    role: "ML Engineer & Developer",
    team: "Solo",
    status: "Prototype",
    categories: ["ai", "web"],
    featured: true,
    accent: "#E2572B",
    accent2: "#F2C14E",
    summary:
      "TonePal listens to a learner say a Mandarin word, recognises which of the five tones each syllable was spoken with, and draws their pitch against the target tone shape. Every mistake gets a specific tip, such as “your tone 3 rose like tone 2: dip lower first”.",
    problem:
      "Tones are the hardest part of Mandarin for speakers of non-tonal languages like Indonesian. Learners often can't hear their own mistakes, and a teacher can't correct every student individually.",
    features: [
      { title: "TonePalNet", body: "A 0.53M-parameter model: a 2D CNN over the spectrogram and a 1D CNN over pitch, fused by a BiGRU with attention. It is exported to ONNX (2 MB) and runs in milliseconds on a CPU." },
      { title: "Live pitch tracking", body: "Your pitch is drawn as you speak, relative to your own calibrated voice." },
      { title: "Per-syllable verdicts", body: "Green, “almost” or red, with probabilities for all five tones and a tip for that exact confusion." },
      { title: "51 lesson items", body: "The four tones, everyday words, tone sandhi, campus words and short phrases. Keyboard-first and phone-ready." },
    ],
    metrics: [
      { value: "85%", label: "tone accuracy, unseen speakers" },
      { value: "96k+", label: "training syllables" },
      { value: "0.53M", label: "parameters" },
      { value: "2 MB", label: "ONNX model" },
    ],
    stack: ["Python", "PyTorch", "ONNX Runtime", "FastAPI", "Praat (parselmouth)", "scikit-learn", "ffmpeg", "JavaScript"],
    story:
      "Trained on AISHELL-3 (102 native speakers), synthetic Kokoro voices and Lingua Libre recordings, with speaker-disjoint test sets and an ablation for every design choice, from the pitch branch to speaker calibration.",
    cover: { src: "/work/tonepal/cover.webp", alt: "TonePal practising 中国 (zhōng guó)", frame: "desktop" },
    gallery: [
      { src: "/work/tonepal/training.webp", alt: "Training curves", frame: "plain" },
      { src: "/work/tonepal/confusion.webp", alt: "Confusion matrix on AISHELL-3", frame: "plain" },
      { src: "/work/tonepal/ablation.webp", alt: "Ablation results", frame: "plain" },
    ],
    links: {},
  },
  {
    slug: "career-recommender",
    title: "IT Career Recommender",
    tagline: "My final-year project: a hybrid recommender that matches students to 35 IT professions.",
    year: "2026",
    role: "Researcher & Full-Stack Developer",
    team: "Final-year project",
    status: "Research",
    categories: ["web", "ai"],
    accent: "#8B5CF6",
    accent2: "#22D3EE",
    summary:
      "A recommendation system that suggests IT professions by combining knowledge-based filtering with Tahani fuzzy queries, content-based filtering on skills, and a k-nearest-neighbour model learned from about 6,500 real Indonesian IT job postings across 35 professions.",
    problem:
      "Interest tests alone (such as RIASEC) are weak predictors of a good IT career fit, and skill matching alone ignores what a student actually wants. The hybrid weighs both and explains itself.",
    features: [
      { title: "Hybrid scoring engine", body: "Fuzzy knowledge-based filtering (education, RIASEC interests, IT field, experience, salary) blended with cosine skill similarity and kNN over real job postings." },
      { title: "Explainable top 5", body: "Every recommendation shows why: a score breakdown, an interest radar and a skill-gap analysis." },
      { title: "Roadmap simulator", body: "Missing skills are ordered into three stages, with a “what if I learn this?” simulation of score and rank." },
      { title: "Researcher dashboard", body: "Hit Rate@K, Precision@K, SUS, Cronbach's α and CSV export for the study." },
    ],
    metrics: [
      { value: "35", label: "IT professions" },
      { value: "6,500", label: "real job postings" },
      { value: "98.6%", label: "Hit@3, simulated personas" },
      { value: "74", label: "automated tests" },
    ],
    stack: ["Python", "FastAPI", "React", "Vite", "TypeScript", "SQLite", "Supabase Postgres", "pytest", "Vercel"],
    story:
      "Every design decision is measured: ablations of each filter, sensitivity to the blend weight, baselines (RIASEC only, random, Jaccard), bootstrap confidence intervals, McNemar and Wilcoxon tests, and expert validation of the knowledge base.",
    cover: { src: "/work/career-recommender/results.webp", alt: "Top-5 profession recommendations", frame: "desktop" },
    gallery: [
      { src: "/work/career-recommender/cover.webp", alt: "Landing page", frame: "desktop" },
      { src: "/work/career-recommender/questionnaire.webp", alt: "Questionnaire", frame: "desktop" },
    ],
    links: { github: "https://github.com/Zdannv/project-akhir" },
  },
  {
    slug: "kndi-task-manager",
    title: "KNDI Task Manager",
    tagline: "An internal task portal with AI face-recognition attendance, built on microservices.",
    year: "2026",
    role: "Full-Stack Developer (internship)",
    team: "2-person engineering team",
    status: "Internal",
    categories: ["web", "ai"],
    accent: "#38BDF8",
    accent2: "#0EA5E9",
    inkOnAccent: true,
    summary:
      "A web-based task management system for PT Kyodo News Digital Indonesia that streamlines client-assigned projects and tasks, with daily employee logtime tracking, centralised data for managers, and automatic attendance from a custom Python face-recognition service.",
    problem:
      "Client work, logtime and attendance lived in separate tools. The team needed one portal, and attendance that didn't depend on manual check-ins.",
    features: [
      { title: "Projects & tasks", body: "Track client-assigned projects and tasks from brief to delivery." },
      { title: "Daily logtime", body: "Employees log hours per task; managers see the totals." },
      { title: "Face-recognition attendance", body: "A Python service recognises employees and feeds attendance straight into the app." },
      { title: "Microservices on Docker", body: "The core web app and the face-recognition service run as separate, independent containers." },
    ],
    metrics: [
      { value: "2", label: "systems shipped in 5 months" },
      { value: "100%", label: "strict TypeScript front end" },
    ],
    stack: ["TypeScript", "Docker", "Microservices", "Python", "Face recognition"],
    cover: { src: "/TM7.png", alt: "KNDI Task Manager dashboard", frame: "desktop" },
    gallery: [
      { src: "/TM1.png", alt: "Task Manager screen", frame: "desktop" },
      { src: "/TM2.png", alt: "Task Manager screen", frame: "desktop" },
      { src: "/TM3.png", alt: "Task Manager screen", frame: "desktop" },
      { src: "/TM4.png", alt: "Task Manager screen", frame: "desktop" },
      { src: "/TM5.png", alt: "Task Manager screen", frame: "desktop" },
      { src: "/TM8.png", alt: "Task Manager screen", frame: "desktop" },
    ],
    links: { github: "https://github.com/Zdannv/KNDI_TASK-MANAGER" },
  },
  {
    slug: "kndi-elearning",
    title: "KNDI Japanese E-Learning",
    tagline: "An in-house Japanese course platform with a flexible quiz builder.",
    year: "2026",
    role: "Full-Stack Developer (internship)",
    team: "2-person engineering team",
    status: "Internal",
    categories: ["web"],
    accent: "#F43F5E",
    accent2: "#FB7185",
    summary:
      "An internal e-learning platform for corporate Japanese training that replaced restrictive public learning tools. Instructors from the communicator division build interactive assessments themselves.",
    problem:
      "Public quiz tools limited what instructors could ask and kept company data outside the company.",
    features: [
      { title: "Quiz builder", body: "Multiple choice, image questions, audio comprehension, matching cards and fill-in-the-blank." },
      { title: "Made for instructors", body: "Non-developers create and manage assessments on their own." },
      { title: "Progress for learners", body: "Courses and results in one place for every employee." },
    ],
    metrics: [{ value: "5", label: "question formats" }],
    stack: ["TypeScript", "Full-stack web", "Quiz engine"],
    cover: { src: "/E-Learning4.png", alt: "KNDI E-Learning quiz builder", frame: "desktop" },
    gallery: [
      { src: "/E-Learning1.png", alt: "E-Learning screen", frame: "desktop" },
      { src: "/E-Learning2.png", alt: "E-Learning screen", frame: "desktop" },
      { src: "/E-Learning3.png", alt: "E-Learning screen", frame: "desktop" },
      { src: "/E-Learning5.png", alt: "E-Learning screen", frame: "desktop" },
      { src: "/E-Learning6.png", alt: "E-Learning screen", frame: "desktop" },
    ],
    links: { github: "https://github.com/Zdannv/KNDI_E-Learning" },
  },
  {
    slug: "streetware",
    title: "StreetWare",
    tagline: "An e-government app for reporting damaged roads in Surabaya.",
    year: "2024",
    role: "Product Owner & Mobile Developer",
    team: "Team project",
    status: "Shipped",
    categories: ["mobile"],
    accent: "#F59E0B",
    accent2: "#EF4444",
    inkOnAccent: true,
    summary:
      "A Flutter and Supabase app that lets citizens report damaged roads and public facilities with geolocation and photo evidence. Government officials verify reports and update their status from inside the app.",
    problem: "Damaged roads get reported through scattered channels, and citizens never hear back.",
    features: [
      { title: "Geolocated reports", body: "Pin the exact spot and attach photo evidence." },
      { title: "Real-time status", body: "Notifications as a report is verified and fixed." },
      { title: "Role-based access", body: "Officials verify and update reports directly in the app." },
    ],
    metrics: [],
    stack: ["Flutter", "Dart", "Supabase", "Maps"],
    cover: { src: "/streetwarecover.png", alt: "StreetWare app", frame: "plain" },
    gallery: [
      { src: "/streetware1.png", alt: "StreetWare reporting", frame: "plain" },
      { src: "/streetware2.png", alt: "StreetWare screens", frame: "plain" },
    ],
    links: {},
  },
  {
    slug: "vehicare",
    title: "VehiCare",
    tagline: "Vehicle care with GPS-based maintenance reminders.",
    year: "2024",
    role: "Product Owner",
    team: "Team project",
    status: "Shipped",
    categories: ["mobile"],
    accent: "#10B981",
    accent2: "#06B6D4",
    inkOnAccent: true,
    summary:
      "An Android app that tracks how far you drive with GPS to schedule maintenance reminders automatically, finds nearby workshops, and shares tips to keep a vehicle running longer.",
    problem: "Most people only service their vehicle after something breaks.",
    features: [
      { title: "Autonomous reminders", body: "Mileage from GPS decides when the next service is due." },
      { title: "Workshop finder", body: "Nearby workshops on a map." },
      { title: "Care tips", body: "Short guides to extend your vehicle's life." },
    ],
    metrics: [],
    stack: ["Flutter", "GPS", "Maps"],
    cover: { src: "/vehicare1.png", alt: "VehiCare app", frame: "plain" },
    gallery: [{ src: "/vehicare2.png", alt: "VehiCare workshop map", frame: "plain" }],
    links: { github: "https://github.com/Zdannv/vehicare" },
  },
  {
    slug: "ml-lab",
    title: "ML Algorithms Lab",
    tagline: "Eight classic machine-learning algorithms, from scratch, in one interactive demo.",
    year: "2026",
    role: "Student",
    team: "Coursework",
    status: "Coursework",
    categories: ["ai"],
    accent: "#C8FF2E",
    accent2: "#3DD6FF",
    inkOnAccent: true,
    summary:
      "Find-S, Bayes and HMAP, conditional probability, Naive Bayes, an ID3 decision tree, kNN with validation, clustering, and a neural network that reads seven-segment digits. Each one is implemented from scratch and packaged into one menu that pauses at every step, with a “try your own data” mode at the end.",
    problem: "Algorithms make sense when you can watch every step, so the demo shows its working.",
    features: [
      { title: "Step-by-step", body: "Each program pauses at every stage: entropy and gain per node, priors and likelihoods, hypothesis updates." },
      { title: "Try your own data", body: "Type new inputs and watch the model decide." },
      { title: "One-click demo", body: "A single launcher sets up Python and runs a self-check before presenting." },
    ],
    metrics: [{ value: "8", label: "algorithms" }],
    stack: ["Python", "NumPy", "Excel", "Java"],
    gallery: [],
    links: {},
  },
];

export type Quest = {
  slug: string;
  type: "Main quest" | "Founder" | "Side quest" | "Guild";
  role: string;
  org: string;
  period: string;
  summary: string;
  loot: string[];
  images?: { src: string; alt: string }[];
  projects?: string[];
};

export const QUESTS: Quest[] = [
  {
    slug: "kndi-internship",
    type: "Main quest",
    role: "Full-Stack Developer Intern",
    org: "PT Kyodo News Digital Indonesia",
    period: "Jan – Jun 2026",
    summary:
      "Built and deployed two internal systems in five months as part of a two-person engineering team, leading the front end and deployment.",
    loot: [
      "Task Management portal: Docker-based microservices with daily logtime tracking and a Python face-recognition service for automatic attendance.",
      "Japanese E-Learning platform: replaced public tools with an in-house quiz builder (multiple choice, image, audio, matching, fill-in-the-blank).",
      "Enforced strict TypeScript across the front end and reported progress to management every week.",
    ],
    projects: ["kndi-task-manager", "kndi-elearning"],
  },
  {
    slug: "indie-founder",
    type: "Founder",
    role: "Founder & Solo Developer",
    org: "Love Quest · Cleanova",
    period: "2025 – now",
    summary:
      "Running two digital businesses on my own, from validating the idea to payments, automation and promotion.",
    loot: [
      "Love Quest: 50+ orders of a customisable couple game, with checkout, account creation and sales reports fully automated.",
      "Cleanova: 5,000+ jewelry-care products sold, plus Cleanova Circle, a learning community I designed and built.",
    ],
    projects: ["love-quest", "cleanova"],
  },
  {
    slug: "adibasa-lead",
    type: "Main quest",
    role: "Team Leader & Product Owner",
    org: "ADIBASA",
    period: "2024 – now",
    summary:
      "Leading a five-person team building a gamified app for learning regional languages, now funded by the Ministry of Culture and BRIN–LPDP.",
    loot: [
      "Owned the product vision, roadmap, UI/UX design, front-end build and promotional content.",
      "Joint Winner (Top 5) of BudayaGO! 2025 and recipient of a Rp116.7M development grant.",
    ],
    projects: ["adibasa"],
    images: [
      { src: "/budayago3.jpg", alt: "Team ADIBASA at BudayaGO! 2025" },
      { src: "/budayago2.png", alt: "Grand final presentation" },
    ],
  },
  {
    slug: "webinar-founder",
    type: "Side quest",
    role: "Speaker",
    org: "Entrepreneurship webinar: “From Developer to Founder”",
    period: "2026",
    summary:
      "Shared how I built and sell Love Quest alone: finding a real problem, checking competitors, building with a team of AI agents, and automating sales and promotion.",
    loot: [
      "22-slide case study covering market gaps, business models, AI agent teams in Claude Code and free-tier infrastructure.",
    ],
    projects: ["love-quest"],
  },
  {
    slug: "efortech-dv",
    type: "Side quest",
    role: "Data Visualization Trainer",
    org: "PT Efortech Solusi Integrasi",
    period: "2024 – 2026",
    summary:
      "Trained government staff, including the Kediri City Regional Development Planning Agency (BAPPEDA), to build information-system dashboards in Tableau.",
    loot: ["Delivered hands-on Tableau training for dashboard development.", "Certified as a trainer (certificate ESI-2024/XII/01-003)."],
    images: [
      { src: "/trainer.jpg", alt: "Training at BAPPEDA Kediri" },
      { src: "/efortech.jpg", alt: "Efortech trainer certificate" },
    ],
  },
  {
    slug: "pens-osc",
    type: "Guild",
    role: "Vice President",
    org: "Open Source Community PENS",
    period: "2023 – now",
    summary: "Leading events that promote open-source technology, and teaching Linux, networking and cybersecurity to new members.",
    loot: [
      "Organised and led open-source events.",
      "Taught networking, Linux and cybersecurity to new members.",
      "Represented the community to new students during Pekan Komunitas.",
    ],
    images: [
      { src: "/team-photo.jpg", alt: "With the OSC team" },
      { src: "/perwakilanosc.png", alt: "Certificate of appreciation from PENS OSC" },
    ],
  },
  {
    slug: "hipmi-pens",
    type: "Guild",
    role: "Vice Head of Division 1",
    org: "HIPMI PT PENS (Student Entrepreneurs Association)",
    period: "2025 – now",
    summary: "Wrote the membership SOPs and set up a leadership training programme for members.",
    loot: ["Membership SOPs: recruitment, database and validation.", "A cadre development and leadership training programme."],
  },
  {
    slug: "ieee-sb-pens",
    type: "Guild",
    role: "Vice Head, Membership & Development",
    org: "IEEE Student Branch PENS",
    period: "2025 – now",
    summary: "Running internal webinars and IEEE events that keep members connected and engaged.",
    loot: ["Internal webinars and IEEE events.", "Keeping members connected to each other."],
    images: [{ src: "/ieee.jpg", alt: "IEEE SB PENS active membership letter" }],
  },
  {
    slug: "osjur-pens",
    type: "Guild",
    role: "Liaison Officer",
    org: "Informatics & Data Science Orientation, PENS",
    period: "2023",
    summary: "The main point of contact between the orientation committee and lecturers, coordinating schedules and logistics.",
    loot: ["Coordinated schedules, communication and logistics with faculty."],
    images: [{ src: "/LO.png", alt: "Liaison officer certificate" }],
  },
  {
    slug: "student-company",
    type: "Guild",
    role: "Vice President",
    org: "Student Company, SMA Negeri 1 Waru",
    period: "2020 – 2023",
    summary: "Launched a food and beverage business during COVID-19 that returned 150% on investment.",
    loot: ["150% return on investment.", "3rd place, JA Titan Business Competition."],
  },
];

export type Trophy = {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  body: string;
  tier: "gold" | "silver" | "bronze";
  images?: { src: string; alt: string }[];
  big?: boolean;
};

export const TROPHIES: Trophy[] = [
  {
    id: "budayago",
    title: "Joint Winner (Top 5), BudayaGO! 2025",
    subtitle: "Ministry of Culture of the Republic of Indonesia",
    date: "Dec 2025",
    body: "ADIBASA was selected from more than 1,000 teams nationwide and presented at the grand final in Jakarta. I led the team as product owner.",
    tier: "gold",
    big: true,
    images: [
      { src: "/budayago3.jpg", alt: "Team ADIBASA with the BudayaGO! flag" },
      { src: "/budayago1.jpg", alt: "BudayaGO! 2025 certificate" },
      { src: "/budayago2.png", alt: "Grand final presentation" },
    ],
  },
  {
    id: "grant",
    title: "Product development grant",
    subtitle: "Ministry of Culture, continued under BRIN–LPDP",
    date: "Active",
    body: "Funding to develop ADIBASA further, paid in three stages and awarded to me as team leader and grant recipient.",
    tier: "gold",
  },
  {
    id: "ja-titan",
    title: "3rd Winner, JA Titan Business Competition",
    subtitle: "Prestasi Junior Indonesia",
    date: "High school",
    body: "Ran a virtual company in a simulated market against schools across Indonesia: decisions, financial planning and teamwork.",
    tier: "bronze",
    images: [{ src: "/JA_Titan.jpg", alt: "JA Titan certificate" }],
  },
  {
    id: "duta-pelajar",
    title: "Top 5 Finalist, Duta Pelajar Putra",
    subtitle: "JawaPos SMA Awards, East Java",
    date: "2023",
    body: "A province-wide student ambassador competition on leadership, public speaking and character.",
    tier: "silver",
  },
  {
    id: "ctf",
    title: "National CTF competitor",
    subtitle: "Gemastik (representing PENS), Technofair, DTS TSA Cyber Champion",
    date: "2024",
    body: "Forensics and reverse-engineering challenges in national capture-the-flag competitions.",
    tier: "silver",
  },
  {
    id: "design",
    title: "UX design competitor",
    subtitle: "Gemastik 2025 UX Design · Fasilkom UI/UX Competition 2024",
    date: "2024 – 2025",
    body: "User-experience design competitions at national level.",
    tier: "bronze",
  },
];

export type Item = {
  name: string;
  issuer: string;
  year: string;
  rarity: "legendary" | "epic" | "rare";
  glyph: string;
  note?: string;
  url?: string;
};

export const INVENTORY: Item[] = [
  { name: "Junior Network Administrator", issuer: "BNSP (national certification)", year: "2025", rarity: "legendary", glyph: "NET", note: "Computer network engineering, valid 3 years" },
  { name: "AWS Academy Cloud Foundations", issuer: "Amazon Web Services", year: "2025", rarity: "epic", glyph: "AWS" },
  { name: "Building ML Systems (MLOps)", issuer: "Dicoding Indonesia", year: "2026", rarity: "epic", glyph: "OPS", note: "90 hours; final project: an MLflow + Docker pipeline", url: "https://www.dicoding.com/certificates/MRZMW0OL3PYQ" },
  { name: "Applied ML for Flutter", issuer: "Dicoding Indonesia", year: "2026", rarity: "rare", glyph: "ML" },
  { name: "Fundamentals of Generative AI", issuer: "Dicoding Indonesia", year: "2026", rarity: "rare", glyph: "GEN" },
  { name: "Tableau Trainer", issuer: "PT Efortech Solusi Integrasi", year: "2024", rarity: "epic", glyph: "VIZ" },
  { name: "TOEFL 590", issuer: "English proficiency (≈ CEFR B2)", year: "", rarity: "rare", glyph: "EN" },
  { name: "GPA 3.75 / 4.00", issuer: "D4 Informatics Engineering, PENS", year: "2023 – now", rarity: "legendary", glyph: "GPA" },
];

export type SkillKey = {
  id: string;
  label: string;
  hotkey: string;
  group: "lang" | "web" | "mobile" | "backend" | "ai" | "data" | "sec";
  width?: number;
  projects: string[];
  note: string;
};

export const SKILL_GROUPS: Record<SkillKey["group"], { label: string; color: string }> = {
  lang: { label: "Languages", color: "#C8FF2E" },
  web: { label: "Web", color: "#3DD6FF" },
  mobile: { label: "Mobile", color: "#FFB938" },
  backend: { label: "Backend & DevOps", color: "#FF4D8D" },
  ai: { label: "AI & ML", color: "#A98BFF" },
  data: { label: "Data & Design", color: "#5EEAD4" },
  sec: { label: "Networking & Security", color: "#F87171" },
};

export const SKILL_KEYS: SkillKey[][] = [
  [
    { id: "ts", label: "TypeScript", hotkey: "T", group: "lang", width: 1.5, projects: ["navika", "cleanova", "batik-firda", "kndi-task-manager", "kndi-elearning"], note: "Strict mode by default. I enforced it across the KNDI front end." },
    { id: "js", label: "JavaScript", hotkey: "J", group: "lang", projects: ["love-quest"], note: "Love Quest is vanilla JS: 21 games, a CMS and a PWA without a framework." },
    { id: "py", label: "Python", hotkey: "P", group: "lang", projects: ["tonepal", "career-recommender", "ml-lab", "kndi-task-manager"], note: "From FastAPI services to training speech models." },
    { id: "dart", label: "Dart", hotkey: "D", group: "lang", projects: ["adibasa", "streetware"], note: "All my Flutter apps." },
    { id: "kotlin", label: "Kotlin", hotkey: "K", group: "lang", projects: ["vehicare"], note: "Native Android, alongside Java." },
    { id: "go", label: "Go", hotkey: "G", group: "lang", projects: [], note: "Comfortable reading and writing Go services." },
    { id: "php", label: "PHP", hotkey: "H", group: "lang", projects: [], note: "Laravel and Inertia.js projects." },
  ],
  [
    { id: "react", label: "React", hotkey: "R", group: "web", projects: ["navika", "cleanova", "career-recommender", "batik-firda"], note: "React 18 and 19, server components, optimistic UI." },
    { id: "next", label: "Next.js", hotkey: "N", group: "web", width: 1.5, projects: ["navika", "cleanova", "batik-firda", "adibasa"], note: "My default for full-stack web: App Router and server actions." },
    { id: "tailwind", label: "Tailwind", hotkey: "W", group: "web", projects: ["navika", "cleanova", "batik-firda"], note: "Including this site." },
    { id: "vue", label: "Vue", hotkey: "V", group: "web", projects: [], note: "Vue.js with Laravel + Inertia." },
    { id: "three", label: "Three.js", hotkey: "E", group: "web", projects: ["batik-firda", "love-quest"], note: "A procedural 3D batik shirt and 3D pets." },
    { id: "pwa", label: "PWA", hotkey: "O", group: "web", projects: ["love-quest"], note: "Offline play, web push and install-free sharing." },
  ],
  [
    { id: "flutter", label: "Flutter", hotkey: "F", group: "mobile", width: 1.5, projects: ["adibasa", "streetware", "vehicare"], note: "ADIBASA has 5,000+ downloads on Play Store." },
    { id: "android", label: "Android", hotkey: "A", group: "mobile", projects: ["adibasa", "vehicare", "streetware"], note: "Kotlin and Java for native Android." },
    { id: "supabase", label: "Supabase", hotkey: "S", group: "backend", projects: ["love-quest", "cleanova", "navika", "batik-firda", "streetware"], note: "Auth, row-level security, storage, edge functions and realtime." },
    { id: "fastapi", label: "FastAPI", hotkey: "I", group: "backend", projects: ["navika", "career-recommender", "tonepal", "adibasa"], note: "Python APIs with JWT verification." },
    { id: "docker", label: "Docker", hotkey: "X", group: "backend", projects: ["kndi-task-manager"], note: "Microservices in separate containers." },
    { id: "aws", label: "AWS", hotkey: "C", group: "backend", projects: [], note: "AWS Academy Cloud Foundations graduate." },
  ],
  [
    { id: "pytorch", label: "PyTorch", hotkey: "Y", group: "ai", width: 1.5, projects: ["tonepal"], note: "Trained TonePalNet (CNN + BiGRU) and exported it to ONNX." },
    { id: "llm", label: "LLM APIs", hotkey: "L", group: "ai", projects: ["adibasa", "batik-firda", "navika"], note: "Gemini and Groq, with guardrails and fallbacks." },
    { id: "mlops", label: "MLflow", hotkey: "M", group: "ai", projects: ["ml-lab"], note: "Dicoding MLOps certificate: an end-to-end pipeline." },
    { id: "uiux", label: "UI/UX", hotkey: "U", group: "data", projects: ["adibasa", "love-quest", "navika"], note: "User-centred design, prototyping and usability testing." },
    { id: "tableau", label: "Tableau", hotkey: "B", group: "data", projects: [], note: "I train government staff to build dashboards." },
    { id: "net", label: "Networking", hotkey: "Q", group: "sec", width: 1.5, projects: [], note: "BNSP Junior Network Administrator: subnetting, routing and switching." },
    { id: "ctf", label: "CTF", hotkey: "Z", group: "sec", projects: [], note: "Forensics and reverse engineering in national CTFs." },
  ],
];

export const ALL_SKILLS = SKILL_KEYS.flat();

export const TICKER = [
  "BudayaGO! 2025 · Top 5 of 1,000+ teams",
  "Rp116.7M development grant",
  "5,000+ ADIBASA downloads",
  "5,000+ Cleanova products sold",
  "50+ Love Quest orders",
  "GPA 3.75 / 4.00",
  "BNSP certified network admin",
  "Ex-intern @ Kyodo News Digital",
];

export const STATS = [
  { value: 12, suffix: "", label: "levels cleared", hint: "products shipped" },
  { value: 5000, suffix: "+", label: "app downloads", hint: "ADIBASA on Play Store" },
  { value: 5000, suffix: "+", label: "products sold", hint: "Cleanova" },
  { value: 50, suffix: "+", label: "game orders", hint: "Love Quest" },
  { value: 116.7, suffix: "M", prefix: "Rp", label: "grant secured", hint: "Ministry of Culture → BRIN–LPDP", decimals: 1 },
];

export const getProjectBySlug = (slug: string) => PROJECTS.find((p) => p.slug === slug);
export const getQuestBySlug = (slug: string) => QUESTS.find((q) => q.slug === slug);
export const projectIndex = (slug: string) => PROJECTS.findIndex((p) => p.slug === slug);
