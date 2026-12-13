import { z } from "zod";
import { ProjectSchema, type ProjectInput } from "./schema";

/**
 * Every project that has been part of my public portfolio or GitHub history.
 * Featured projects are the six builds shown in the interactive world.
 * `archive: true` marks smaller coursework / learning builds so they remain
 * visible in the full inventory without competing with the flagship work.
 */
const rawProjects: ProjectInput[] = [
  {
    id: "karla-aac",
    title: "Karla AAC",
    tagline: "A communication lifeline for a child with cerebral palsy.",
    description:
      "A cross-platform augmentative and alternative communication app built during my internship at Karla Bionic. The landscape-first interface uses large, forgiving touch targets, picture-based communication boards, and a parent dashboard with real-time activity monitoring and push notifications. Every iteration was tested with the child and guardian.",
    role: "Mobile Developer Intern",
    challenge:
      "Designing for limited fine-motor control while keeping Firebase real-time sync and parent notifications dependable in the field.",
    impact:
      "Customised for one child with Level 3 cerebral palsy and their family; delivered as a production-ready AAC workflow.",
    problem:
      "A child with Level 3 cerebral palsy had no dependable way to express daily needs, and ordinary AAC grids with small targets did not fit limited fine-motor control.",
    solution:
      "A landscape-first React Native app with oversized picture boards, voice output, and a guardian dashboard backed by Firebase real-time sync and push notifications.",
    results:
      "A production-ready AAC workflow tailored to one child and family, tested at every iteration with both the guardian and the child.",
    gallery: ["/case-art/karla-aac-1.svg", "/case-art/karla-aac-2.svg"],
    stack: [
      "React Native",
      "Expo Router",
      "Firebase Auth",
      "Firestore",
      "EAS",
      "Accessible UI",
    ],
    category: "Mobile App",
    year: 2025,
    liveUrl: "",
    repoUrl: "https://github.com/Youngstg/AplikasiAAC",
    thumbnail: "/thumbs/karla-aac.webp",
    featured: true,
    status: "no-demo",
  },
  {
    id: "sibi-recognition",
    title: "SIBI Recognition",
    tagline: "Teaching a video transformer to read Indonesian Sign Language.",
    description:
      "My undergraduate thesis: fine-tuning VideoMAE and ViViT on 1,000 SIBI gesture videos collected with students at SLB PKK Bandar Lampung. The best configuration, ViT-B/16 with dense sampling and two-stage training, reached 97.18% accuracy under 5-fold stratified cross-validation. The repository contains training, evaluation, inference, and the experiment matrix.",
    role: "End-to-end AI Engineer · Thesis",
    challenge:
      "Collecting a balanced video dataset across communication differences, then keeping transformer training stable on a small, highly varied corpus.",
    impact:
      "97.18% accuracy across 10 gesture classes with reproducible experiments spanning backbones, sampling, augmentation, and training schedules.",
    problem:
      "Indonesian Sign Language recognition had to work from a small, varied video corpus collected with students, not studio-perfect footage.",
    solution:
      "A reproducible VideoMAE and ViViT training pipeline with dense sampling, two-stage fine-tuning, and stratified cross-validation across 1,000 collected clips.",
    results:
      "97.18% accuracy across ten gesture classes, with an experiment matrix that records which choices actually moved the number.",
    gallery: [
      "/case-art/sibi-recognition-1.svg",
      "/case-art/sibi-recognition-2.svg",
    ],
    stack: [
      "Python",
      "PyTorch",
      "VideoMAE",
      "ViViT",
      "OpenCV",
      "Hugging Face",
    ],
    category: "AI & ML",
    year: 2026,
    liveUrl:
      "https://huggingface.co/spaces/Luckystg/SIBI_Recognition_VideoMAE-demo",
    repoUrl: "https://github.com/Youngstg/SIBI-Classification-VideoMAE",
    thumbnail: "/thumbs/sibi-recognition.webp",
    featured: true,
    status: "online",
    embeddable: false,
    links: [
      {
        label: "Thesis report",
        url: "https://github.com/Youngstg/Laporan-TA-",
      },
      {
        label: "Hugging Face demo",
        url: "https://huggingface.co/spaces/Luckystg/SIBI_Recognition_VideoMAE-demo",
      },
    ],
  },
  {
    id: "kosmatch",
    title: "KosMatch",
    tagline: "Compare the real cost of student housing, not the advertised rent.",
    description:
      "A decision-support web app for choosing a boarding house near campus. KosMatch compares true monthly cost, travel time, required facilities, and house rules, using PostGIS for geospatial queries and a transparent weighted-scoring model. The interface is intentionally local-first: preferences stay in the browser until the user chooses to share them.",
    role: "Solo Full-Stack Developer",
    challenge:
      "Mapping dynamic address coordinates from external map APIs and shaping a comparison workflow that stays understandable when every option has different trade-offs.",
    impact:
      "Turns scattered listing data into an objective, side-by-side shortlist with transparent scoring.",
    problem:
      "Student housing listings hide the true monthly cost behind different contracts, facilities, and distances from campus.",
    solution:
      "A PostGIS-backed comparison app with transparent weighted scoring, local-first preferences, and a map-led shortlist flow.",
    results:
      "Every option becomes a side-by-side monthly cost, commute estimate, and facility fit instead of an advertised headline price.",
    gallery: ["/case-art/kosmatch-1.svg", "/case-art/kosmatch-2.svg"],
    stack: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "PostGIS",
      "Map API",
      "Tailwind CSS",
    ],
    category: "Web App",
    year: 2026,
    liveUrl: "https://kosmatch.us.ci",
    repoUrl: "https://github.com/Youngstg/KosMatch",
    thumbnail: "/thumbs/kosmatch.webp",
    featured: true,
    status: "online",
    embeddable: false,
  },
  {
    id: "carecircle",
    title: "CareCircle",
    tagline: "A private command centre for family caregiving.",
    description:
      "A coordination space for families caring for elderly relatives: shared care tasks, medication schedules, health logs, and a vault for important medical documents, with role-based access. Built solo with Next.js, Prisma, MySQL, and a self-hosted MinIO object store on a personal VPS.",
    role: "Solo Full-Stack Developer",
    challenge:
      "Integrating self-hosted MinIO on a VPS so confidential family medical records stay isolated, permissioned, and reliably available inside a Next.js application.",
    impact:
      "One calm, shared place for the daily care tasks and documents that otherwise live across chat threads and paper notes.",
    problem:
      "Family care tasks, medication schedules, and medical documents were scattered across chat threads and paper notes.",
    solution:
      "A role-based Next.js workspace with shared care tasks, health logs, and an isolated MinIO document vault on a private VPS.",
    results:
      "One shared place for the daily care routine, with confidential records kept permissioned and off third-party storage.",
    gallery: ["/case-art/carecircle-1.svg", "/case-art/carecircle-2.svg"],
    stack: [
      "Next.js",
      "TypeScript",
      "MySQL",
      "Prisma",
      "MinIO",
      "VPS",
      "Role-based access",
    ],
    category: "Web App",
    year: 2026,
    liveUrl: "https://carecircle.us.ci",
    repoUrl: "https://github.com/Youngstg/CareCircle",
    thumbnail: "/thumbs/carecircle.webp",
    featured: true,
    status: "online",
    embeddable: false,
  },
  {
    id: "cutesnaps",
    title: "CuteSnaps",
    tagline: "A Y2K photobooth for two, straight from the browser.",
    description:
      "A browser photobooth where two people can take photos together in real time over WebRTC. CuteSnaps combines face-tracked AR props built with MediaPipe Face Mesh, a Canvas-based photo composer, Y2K frame templates, and a small Flask/OpenCV pipeline for server-side finishing.",
    role: "Solo Developer",
    challenge:
      "Compositing photos into aesthetic frame templates without distorting their aspect ratios, while keeping private duo rooms isolated and reliable over WebRTC.",
    impact:
      "A playful real-time photo experience that runs entirely in the browser, with no app install.",
    problem:
      "A photobooth should feel like a shared physical booth, but browser photos usually mean sending private frames to a server.",
    solution:
      "A peer-to-peer WebRTC room with MediaPipe face props, a canvas composer, and Y2K frames finished by a small Flask and OpenCV service.",
    results:
      "Two people can take and keep a composed photobooth strip without installing an app or exposing a live feed to strangers.",
    gallery: ["/case-art/cutesnaps-1.svg", "/case-art/cutesnaps-2.svg"],
    stack: [
      "WebRTC",
      "MediaPipe",
      "Canvas API",
      "Flask",
      "OpenCV",
      "JavaScript",
    ],
    category: "Web App",
    year: 2026,
    liveUrl: "https://cutesnaps.us.ci",
    repoUrl: "https://github.com/Youngstg/Photobooth",
    thumbnail: "/thumbs/cutesnaps.webp",
    featured: true,
    status: "online",
    embeddable: true,
  },
  {
    id: "km-itera",
    title: "KM ITERA Website",
    tagline: "The digital front door for KM ITERA.",
    description:
      "A Laravel-based institutional portal for KM ITERA: an interactive landing page with entrance motion, an organisation directory, event broadcasts, and a context-aware chatbot. I worked across the Blade frontend, REST API integration, and the chatbot interface.",
    role: "Frontend Developer & Chatbot Integrator",
    challenge:
      "Building modern interactive components inside Laravel Blade and resolving production data-fetching bugs without slowing down the public site.",
    impact:
      "Modernised the campus portal's presentation and made governance information easier to find for students and the public.",
    problem:
      "The organisation portal was hard to navigate and its public information was buried under outdated presentation.",
    solution:
      "Interactive Laravel Blade components backed by REST APIs, a searchable directory, event broadcasts, and a context-aware chatbot.",
    results:
      "A clearer front door for students and the public, with governance information and events in one discoverable place.",
    gallery: ["/case-art/km-itera-1.svg", "/case-art/km-itera-2.svg"],
    stack: ["Laravel", "Blade", "Tailwind CSS", "MySQL", "REST API", "Chatbot"],
    category: "Web App",
    year: 2025,
    liveUrl: "https://www.km-itera.com",
    repoUrl: "",
    thumbnail: "/thumbs/km-itera.webp",
    featured: true,
    status: "online",
    embeddable: true,
  },
  {
    id: "digo",
    title: "DIGO Chatbot",
    tagline: "A Gemini-powered sales assistant that hands off to humans.",
    description:
      "An AI sales and customer-service assistant for digital agencies. DIGO combines a React 19 storefront, a NestJS service, and Google Gemini with retrieval-augmented context so answers stay grounded in the agency's offer. Conversations can be handed to a human through the built-in lead form.",
    role: "Full-Stack Developer",
    challenge:
      "Keeping the assistant useful without letting it invent prices or promises; the answer flow needed clear grounding and an obvious human hand-off.",
    impact:
      "A 24/7 first-response layer that captures intent and routes qualified conversations to the team.",
    stack: ["NestJS", "React 19", "Google Gemini", "RAG", "TypeScript", "AI assistant"],
    category: "AI & ML",
    year: 2026,
    liveUrl: "https://digo.us.ci",
    repoUrl: "https://github.com/Youngstg/Digo-Chatbot",
    thumbnail: "/thumbs/digo.webp",
    featured: false,
    status: "online",
    embeddable: true,
  },
  {
    id: "allaround",
    title: "AllAround",
    tagline: "Twenty-plus browser tools in one pastel workshop.",
    description:
      "A browser-based toolbox with a soft pastel interface: compress and merge PDFs, change an image background, count words, generate QR codes, and more than twenty everyday utilities. Everything runs client-side where possible, so files do not need to leave the device.",
    role: "Solo Developer",
    challenge:
      "Making a large set of unrelated utilities feel like one coherent product instead of a folder of mini-apps.",
    impact:
      "A single, fast destination for small productivity tasks with no installation and no account required.",
    stack: ["Next.js", "TypeScript", "PDF tooling", "Canvas", "Web APIs", "Tailwind CSS"],
    category: "Web App",
    year: 2026,
    liveUrl: "https://allaround-woad.vercel.app",
    repoUrl: "https://github.com/Youngstg/Allaround",
    thumbnail: "/thumbs/allaround.webp",
    featured: false,
    status: "online",
    embeddable: true,
  },
  {
    id: "unfolia",
    title: "Unfolia",
    tagline: "See who left, who stayed, and what changed.",
    description:
      "A Flask web app that turns an Instagram data export into a readable follower history. Unfolia highlights accounts that stopped following, accounts that never followed back, and changes over time through simple charts and a searchable table.",
    role: "Solo Developer",
    challenge:
      "Reconciling exports taken at different times and presenting noisy social data without overstating what the numbers can prove.",
    impact:
      "A private, local-first way to understand follower changes without handing credentials to a third-party service.",
    stack: ["Python", "Flask", "Instagram data export", "JavaScript", "Data visualisation"],
    category: "Web App",
    year: 2026,
    liveUrl: "https://unfolia.l.cd",
    repoUrl: "https://github.com/Youngstg/UnfollowerChecker",
    thumbnail: "/thumbs/unfolia.webp",
    featured: false,
    status: "online",
    embeddable: true,
  },
  {
    id: "eda-breast-cancer",
    title: "EDA — Breast Cancer Classification",
    tagline: "A careful, end-to-end look at a breast-cancer dataset.",
    description:
      "An academic data-science project covering exploratory analysis and predictive modelling on a public breast-cancer dataset. The notebook works through feature correlation, distribution plots, outlier detection, model comparison, and evaluation metrics, with the reasoning documented alongside the code.",
    role: "Data Analyst & ML Student",
    challenge:
      "Resisting the temptation to optimise a single accuracy number and instead documenting leakage risks, class balance, and the limits of the dataset.",
    impact:
      "A reproducible notebook that shows the full analytical process, not just a final score.",
    stack: ["Python", "Jupyter", "pandas", "Seaborn", "scikit-learn", "Matplotlib"],
    category: "Data Science",
    year: 2026,
    liveUrl: "",
    repoUrl: "https://github.com/Youngstg/EDA-Breast-Cancer",
    thumbnail: "/thumbs/eda-breast-cancer.webp",
    featured: false,
    status: "no-demo",
    links: [
      { label: "Read the notebook", url: "/notebooks/eda-breast-cancer.html" },
      {
        label: "Open in Colab",
        url: "https://colab.research.google.com/github/Youngstg/EDA-Breast-Cancer/blob/main/EDA_Breast_Cancer_Portfolio.ipynb",
      },
    ],
  },
  {
    id: "gerakin",
    title: "GERAKIN",
    tagline: "A camera-powered game that gets kids moving.",
    description:
      "A computer-vision game that encourages physical exercise through real-time motion detection. The camera watches body movement and turns exercise into a playable loop, designed for children. GERAKIN took third place in an internal campus prototype competition.",
    role: "Computer Vision Developer · Team Project",
    challenge:
      "Making motion detection forgiving enough to be fun on ordinary webcams while still responding clearly to the player.",
    impact:
      "3rd place in the campus prototype competition; validated the idea that movement-based play can be built with accessible tools.",
    stack: ["OpenCV", "Computer Vision", "Image Processing", "Machine Learning", "Python"],
    category: "Computer Vision",
    year: 2024,
    liveUrl: "",
    repoUrl: "",
    thumbnail: "/thumbs/gerakin.webp",
    featured: false,
    status: "no-demo",
  },
  {
    id: "hand-sign-game",
    title: "Hand Sign Learning Game",
    tagline: "A sign-language learning game made with a deaf school.",
    description:
      "An educational mobile game designed to help deaf children learn sign language through short, playful practice loops. Developed in collaboration with SD PKK Bandar Lampung, the project explored how a game could support classroom learning rather than replace it.",
    role: "Mobile Developer · Team Project",
    challenge:
      "Co-designing the learning loop with teachers and students so the game stayed understandable and respectful of deaf communication.",
    impact:
      "Used as an educational learning medium with partner school students and teachers.",
    stack: ["Mobile Development", "Educational Technology", "Game Design"],
    category: "Game",
    year: 2024,
    liveUrl: "",
    repoUrl: "",
    thumbnail: "/thumbs/hand-sign-game.webp",
    featured: false,
    status: "no-demo",
  },
  {
    id: "cafe-pos",
    title: "CoffeeOS ERP",
    tagline: "An offline-first coffee-shop ERP in one Android app.",
    description:
      "A multi-role Android ERP for coffee shops: cashier, kitchen display, inventory, supplier purchase orders, owner approvals, and shift reconciliation. Built with Kotlin, Jetpack Compose, Room, and Firebase, with an offline-first sync queue and a fake-PDF receipt printer abstraction ready for ESC/POS hardware.",
    role: "Solo Developer",
    challenge:
      "Modelling stock deductions, recipe bills of materials, and offline transactions without double-counting when connectivity returns.",
    impact:
      "A complete MVP-0 to MVP-4 codebase spanning the full daily operation of a small coffee shop.",
    stack: ["Kotlin", "Jetpack Compose", "Firebase", "Room", "Offline-first", "ERP"],
    category: "Mobile App",
    year: 2026,
    liveUrl: "",
    repoUrl: "https://github.com/Youngstg/CAFE_POS",
    thumbnail: "/thumbs/cafe-pos.webp",
    featured: false,
    status: "no-demo",
  },
  {
    id: "facefit",
    title: "FaceFit Blink Challenge",
    tagline: "Build a face with your blinks.",
    description:
      "A browser game that uses MediaPipe Face Mesh to drop eyebrows, eyes, a nose, and a mouth from the top of the screen. The player blinks at the right moment to stop each piece in place and assemble a complete face in real time. Built as a computer-vision game jam project.",
    role: "Computer Vision Developer · Team Project",
    challenge:
      "Making blink detection feel responsive without false positives from normal blinking, and keeping the falling pieces aligned to each player's face.",
    impact:
      "A playful real-time face-tracking experience with a working demo video.",
    stack: ["Python", "MediaPipe", "OpenCV", "Computer Vision", "Game"],
    category: "Computer Vision",
    year: 2025,
    liveUrl: "",
    repoUrl: "https://github.com/Youngstg/FaceFit-Blink-Challenge",
    thumbnail: "/thumbs/facefit.webp",
    featured: false,
    status: "no-demo",
    links: [{ label: "Watch demo", url: "https://youtu.be/Rknhn4dBFUc" }],
  },
  {
    id: "pcd-banana",
    title: "Banana Ripeness Classifier",
    tagline: "Computer-vision sorting for banana ripeness.",
    description:
      "A Flask and OpenCV image-classification experiment that estimates banana ripeness from a photo. The original Vercel deployment is no longer online, but the Python pipeline, model logic, and app source remain available.",
    role: "Computer Vision Developer",
    challenge:
      "Keeping classification stable across lighting, backgrounds, and the natural colour gradient between ripeness stages.",
    impact:
      "A compact end-to-end demo of image preprocessing, feature extraction, and web inference.",
    stack: ["Python", "OpenCV", "Flask", "Image Classification", "Vercel"],
    category: "Computer Vision",
    year: 2025,
    liveUrl: "https://klasifikasikematanganpisang.vercel.app",
    repoUrl: "https://github.com/Youngstg/PCD",
    thumbnail: "/thumbs/pcd-banana.webp",
    featured: false,
    status: "offline",
  },
  {
    id: "3dweb",
    title: "3D Web Study",
    tagline: "A scroll-driven 3D web experiment.",
    description:
      "A small CSS and JavaScript study exploring depth, gradient light, and scroll-driven motion in the browser. The original Vercel deployment has been retired; the source is kept as a record of the experiment.",
    role: "Frontend Developer",
    challenge:
      "Creating a convincing sense of depth without a 3D engine, using only transforms, gradients, and timing.",
    impact:
      "A lightweight visual prototype that informed later interactive portfolio work.",
    stack: ["HTML", "CSS", "JavaScript", "3D transforms"],
    category: "Web App",
    year: 2025,
    liveUrl: "https://3-dweb-hazel.vercel.app",
    repoUrl: "https://github.com/Youngstg/3DWEB",
    thumbnail: "/thumbs/3dweb.webp",
    featured: false,
    status: "offline",
  },
  {
    id: "pomodoro",
    title: "Pomodoro Web",
    tagline: "A focused little Pomodoro timer.",
    description:
      "A minimal browser Pomodoro timer built to make focused work feel calm. The app handles work and break intervals, a clear countdown, and a lightweight interface that stays out of the way.",
    role: "Solo Developer",
    challenge:
      "Making timer state feel reliable across tab switches while keeping the interface nearly silent visually.",
    impact:
      "A small, useful tool that is still deployed and used as a daily focus aid.",
    stack: ["JavaScript", "HTML", "CSS", "Web App"],
    category: "Web App",
    year: 2025,
    liveUrl: "https://pomodoro-web-iota.vercel.app",
    repoUrl: "https://github.com/Youngstg/POMODORO_WEB",
    thumbnail: "/thumbs/pomodoro.webp",
    featured: false,
    status: "online",
    embeddable: true,
  },
  {
    id: "bus-ticketing",
    title: "Bus Ticketing Online",
    tagline: "A bus ticket booking flow built as a web application.",
    description:
      "An online bus ticketing project modelling route search, seat selection, and a booking confirmation flow. The repository documents the application structure and the web stack used to prototype the experience. The public demo is not deployed.",
    role: "Full-Stack Developer",
    challenge:
      "Modelling seat availability and booking state so that two users cannot accidentally reserve the same seat.",
    impact:
      "A complete practice build in transactional web flows and database-backed booking logic.",
    stack: ["Python", "Web App", "Booking flow", "Database"],
    category: "Web App",
    year: 2025,
    liveUrl: "",
    repoUrl: "https://github.com/Youngstg/ticketing_bus_online",
    thumbnail: "/thumbs/bus-ticketing.webp",
    featured: false,
    status: "no-demo",
  },
  {
    id: "hoax-detection",
    title: "Hoax Detection",
    tagline: "An Indonesian news hoax detector with an evidence trail.",
    description:
      "An end-to-end hoax-detection demo for Indonesian online news. A scheduler ingests RSS articles, stores them in Firestore, sends the text through an IndoBERT model, and returns a confidence score in a React interface. The project documents the full pipeline from ingestion to prediction.",
    role: "AI & Full-Stack Developer",
    challenge:
      "Building a reliable ingestion pipeline for changing RSS sources and communicating model confidence without implying certainty.",
    impact:
      "A working proof of concept for AI-assisted news verification with a visible source trail.",
    stack: ["React", "Vite", "FastAPI", "IndoBERT", "Firestore", "RSS"],
    category: "AI & ML",
    year: 2026,
    liveUrl: "",
    repoUrl: "https://github.com/Youngstg/HoaxDetection",
    thumbnail: "/thumbs/hoax-detection.webp",
    featured: false,
    status: "no-demo",
    links: [
      {
        label: "Earlier prototype",
        url: "https://github.com/Youngstg/Hoax_Detection",
      },
    ],
  },
  {
    id: "smartfit",
    title: "SmartFit BMI Classifier",
    tagline: "Classifying BMI with a from-scratch KNN pipeline.",
    description:
      "A machine-learning coursework project that trains a K-Nearest Neighbours classifier on a dummy BMI dataset and compares its predictions against a baseline. The repository includes the dataset, the Python classifier, and the exploratory work.",
    role: "Machine Learning Student",
    challenge:
      "Understanding how distance metrics, feature scaling, and neighbour count change a simple classifier's behaviour.",
    impact:
      "A clear, inspectable baseline for a medical-adjacent classification task.",
    stack: ["Python", "KNN", "pandas", "scikit-learn", "Data analysis"],
    category: "Data Science",
    year: 2024,
    liveUrl: "",
    repoUrl: "https://github.com/Youngstg/SmartFit",
    thumbnail: "/thumbs/smartfit.webp",
    featured: false,
    status: "no-demo",
    archive: true,
  },
  {
    id: "cendikiawan",
    title: "Cendikiawan",
    tagline: "A Flutter to-do app for student routines.",
    description:
      "An early Flutter project exploring local state, list interactions, and cross-platform UI. The repository contains the complete Flutter scaffold and screens, kept as a record of learning mobile development with Dart.",
    role: "Mobile Developer · Learning Project",
    challenge:
      "Getting comfortable with Flutter's widget tree and state lifecycle while building a genuinely usable small app.",
    impact:
      "A working cross-platform to-do prototype and a foundation for later React Native work.",
    stack: ["Flutter", "Dart", "Material Design", "Mobile"],
    category: "Mobile App",
    year: 2025,
    liveUrl: "",
    repoUrl: "https://github.com/Youngstg/CENDIKIAWAN",
    thumbnail: "/thumbs/cendikiawan.webp",
    featured: false,
    status: "no-demo",
    archive: true,
  },
  {
    id: "facecontrol",
    title: "Face Control App",
    tagline: "An Expo experiment in face-driven interaction.",
    description:
      "A React Native and Expo prototype exploring camera-based face controls for mobile interaction. The repository is a learning build used to test Expo Router, device APIs, and lightweight computer-vision integration on mobile.",
    role: "Mobile Developer · Learning Project",
    challenge:
      "Handling camera permissions and frame processing on mobile without blocking the UI thread.",
    impact:
      "A mobile testbed that informed later accessibility and computer-vision projects.",
    stack: ["React Native", "Expo", "TypeScript", "Camera API"],
    category: "Mobile App",
    year: 2025,
    liveUrl: "",
    repoUrl: "https://github.com/Youngstg/FaceControlApp",
    thumbnail: "/thumbs/facecontrol.webp",
    featured: false,
    status: "no-demo",
    archive: true,
  },
  {
    id: "anime-highlight",
    title: "Anime Highlight",
    tagline: "A React catalogue for finding standout anime moments.",
    description:
      "A Create React App prototype for browsing and highlighting anime scenes. It explores component composition, filtering, and a playful card layout. The source is kept as an early React study.",
    role: "Frontend Developer · Learning Project",
    challenge:
      "Keeping a visual, image-heavy catalogue fast and navigable with only the core React toolset.",
    impact:
      "A hands-on React and CSS foundation that later fed into larger frontend builds.",
    stack: ["React", "JavaScript", "CSS", "Create React App"],
    category: "Web App",
    year: 2025,
    liveUrl: "",
    repoUrl: "https://github.com/Youngstg/anime-highlight",
    thumbnail: "/thumbs/anime-highlight.webp",
    featured: false,
    status: "no-demo",
    archive: true,
  },
  {
    id: "xgboost-diabetes",
    title: "XGBoost vs MLP — Diabetes",
    tagline: "Two models, one clinical classification question.",
    description:
      "A comparative machine-learning study on a diabetes dataset. The notebook trains XGBoost and a Multi-Layer Perceptron, then compares accuracy, precision, recall, F1-score, confusion matrices, and ROC behaviour to decide which model is more suitable for a clinical decision-support context.",
    role: "Machine Learning Student",
    challenge:
      "Comparing a tree ensemble and a neural network fairly when class balance and feature scaling affect them differently.",
    impact:
      "A documented model comparison with a clear recommendation and reproducible notebook.",
    stack: ["Python", "XGBoost", "scikit-learn", "pandas", "Matplotlib", "Jupyter"],
    category: "Data Science",
    year: 2025,
    liveUrl: "",
    repoUrl: "https://github.com/Youngstg/XGBoost-vs-MLP-Diabetic-Dataset-",
    thumbnail: "/thumbs/xgboost-diabetes.webp",
    featured: false,
    status: "no-demo",
    archive: true,
  },
  {
    id: "video-generator",
    title: "Video Generator Studio",
    tagline: "A code-driven film studio for motion graphics.",
    description:
      "A production workspace for code-to-video work. It combines a large library of visual styles rendered with Canvas2D and WebGL, a Remotion timeline, Gemini TTS narration, procedural foley, and a −14 LUFS audio master. The repository packages reusable skills for coding agents.",
    role: "Solo Developer · Tooling",
    challenge:
      "Coordinating visual, audio, and timeline tooling into one repeatable pipeline that a coding agent can operate.",
    impact:
      "A reusable studio for generating polished motion-graphics videos from code and structured prompts.",
    stack: ["Remotion", "React", "TypeScript", "WebGL", "Canvas", "Gemini TTS", "FFmpeg"],
    category: "Tools",
    year: 2026,
    liveUrl: "",
    repoUrl: "https://github.com/Youngstg/Video-Generator-CN",
    thumbnail: "/thumbs/video-generator.webp",
    featured: false,
    status: "no-demo",
  },
  {
    id: "tubes-music-mood",
    title: "Music Mood Lab",
    tagline: "Exploring music mood with the MIREX dataset.",
    description:
      "A multimedia analytics notebook project built around a MIREX-style mood dataset. Audio clips, lyrics, and MIDI files are organised into mood clusters for feature exploration and classification experiments.",
    role: "Data Science Student",
    challenge:
      "Working across three media formats with inconsistent naming and sparse labels while keeping the analysis reproducible.",
    impact:
      "A structured exploration of audio, lyric, and symbolic features for mood classification.",
    stack: ["Python", "Jupyter", "Audio features", "Machine Learning", "MIREX"],
    category: "Data Science",
    year: 2025,
    liveUrl: "",
    repoUrl: "https://github.com/Youngstg/TUBES",
    thumbnail: "/thumbs/tubes-music-mood.webp",
    featured: false,
    status: "no-demo",
    archive: true,
  },
  {
    id: "multimedia-lab",
    title: "Multimedia Lab",
    tagline: "A sandbox for multimodal experiments.",
    description:
      "A collection of notebook experiments in image, audio, and multimodal processing. The lab contains early explorations that later informed the SIBI recognition, FaceFit, and other computer-vision projects.",
    role: "Computer Vision Student",
    challenge:
      "Testing many small pipelines without letting the experiments become an unreproducible notebook dump.",
    impact:
      "A documented playground that became the seed for several larger portfolio projects.",
    stack: ["Jupyter", "Python", "OpenCV", "MediaPipe", "NumPy"],
    category: "Data Science",
    year: 2025,
    liveUrl: "",
    repoUrl: "https://github.com/Youngstg/Multimedia_Github",
    thumbnail: "/thumbs/multimedia-lab.webp",
    featured: false,
    status: "no-demo",
    archive: true,
    links: [
      {
        label: "Multimodal test notebook",
        url: "https://github.com/Youngstg/Test_Multimodal",
      },
    ],
  },
  {
    id: "coursework-archive",
    title: "Coursework Archive",
    tagline: "The lab notebooks and small builds behind the larger work.",
    description:
      "A living archive of coursework and practice repositories: web programming exercises, OpenCV tests, object-oriented practice, microcontroller labs, organisation materials, an early portfolio, and utility experiments. They are kept public for a complete record of the learning process — not every build needs to be a flagship.",
    role: "Student · Builder",
    challenge:
      "Keeping years of small exercises organised enough to be useful while focusing most energy on the projects that solve real problems.",
    impact:
      "A transparent trail of the fundamentals behind the larger portfolio pieces.",
    stack: ["HTML", "CSS", "JavaScript", "Python", "C++", "Arduino", "Git"],
    category: "Coursework",
    year: 2025,
    liveUrl: "",
    repoUrl: "",
    thumbnail: "/thumbs/coursework-archive.webp",
    featured: false,
    status: "no-demo",
    archive: true,
    links: [
      {
        label: "UTS Web Programming (live)",
        url: "https://uts-pemrograman-web-122140179.vercel.app",
      },
      {
        label: "Web Programming ITERA",
        url: "https://github.com/Youngstg/pemrograman_web_itera_122140179",
      },
      { label: "Tugas 2", url: "https://github.com/Youngstg/tugas2" },
      { label: "Pemweb basics", url: "https://github.com/Youngstg/pemweb" },
      { label: "OpenCV test", url: "https://github.com/Youngstg/OpenCVTest" },
      { label: "PBO practice", url: "https://github.com/Youngstg/prak-pbo" },
      {
        label: "LED RGB controller",
        url: "https://github.com/Youngstg/LED_RGB_Controller",
      },
      {
        label: "Potentiometer + servo",
        url: "https://github.com/Youngstg/Potentiometer_SERVO",
      },
      { label: "KADER materials", url: "https://github.com/Youngstg/KADER" },
      {
        label: "Portfolio 2023",
        url: "https://github.com/Youngstg/PORTOFOLIO",
      },
      {
        label: "Sebentar Paham Tools",
        url: "https://github.com/Youngstg/sebentar-paham-tools",
      },
    ],
  },
];

export const projects = z.array(ProjectSchema).parse(rawProjects);

export const featuredProjects = projects.filter((project) => project.featured);

export const projectCategories = Array.from(
  new Set(projects.map((project) => project.category)),
).sort();

export const allStacks = Array.from(
  new Set(projects.flatMap((project) => project.stack)),
).sort((a, b) => a.localeCompare(b));

export function getProjectById(id: string) {
  return projects.find((project) => project.id === id);
}
