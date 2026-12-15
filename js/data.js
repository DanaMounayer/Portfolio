/*
  All portfolio content lives here, so updating the site means editing this file only.

  PROJECTS
    featured: true  -> shown as a large case study at the top of "Work"
    wide: true      -> card spans the full row
    image           -> optional cover picture; imageFit "cover" (photos) or "contain" (charts). Without one the card shows a drawn cover.
    parts           -> optional sub-projects shown inside the card: { name, meta, text, highlight, links: [{ label, href }], github }
    result          -> the headline number shown beside a featured project
    categories      -> used by the filter buttons (ids from CATEGORIES)

  CERTIFICATES
    group   -> one of the ids in CERT_GROUPS
    image   -> optional preview, e.g. "images/certs/ibm-python.webp" (click opens it large)
    verify  -> optional link to the issuer's verification page (e.g. coursera.org/verify/...)
    featured: true -> sorted to the front
    pair: true -> with two "images", show them as a straight, offset pair instead of a fanned stack
*/

window.CATEGORIES = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & ML" },
  { id: "data", label: "Data" },
  { id: "web", label: "Web & Software" },
  { id: "systems", label: "Systems & Networks" }
];

window.PROJECTS = [
  {
    name: "Badira (بادرة)",
    image: "images/experience/startsmart-final-2026.webp", imageFit: "cover", imageAlt: "The Badira team with finalists at the StartSmart final",
    wide: true,
    meta: "2026 · with Jwdee Alamam",
    short: "Early awareness of preeclampsia risk, built around Risk × Reliability × Time: how likely a complication is, how far to trust that estimate, and when it applies. Badira grew from a competition app into my senior project, with an NLP layer built in my NLP course.",
    title: "Badira (بادرة): early awareness of preeclampsia risk",
    course: "StartSmart Saudi · Senior Project · CS4083 NLP · with Jwdee Alamam",
    categories: ["ai", "web", "data"],
    summary:
      "Badira raises early awareness of preeclampsia among Saudi and Arab women. It began as a bilingual app that reached the StartSmart Saudi final, continues as my senior project, and gained BADIRA Voice, an NLP layer that turns clinical notes into a structured risk profile.",
    tech: ["Healthcare AI", "Risk Framework", "NLP", "Arabic / English", "Web App"],
    tagCount: 3,
    link: null,
    photos: [{ src: "images/experience/startsmart-final-2026.webp", caption: "Finalists and organisers at the StartSmart final stage" }],
    photosLabel: "Photo from the final",
    parts: [
      {
        name: "StartSmart app",
        meta: "StartSmart Saudi · Sep–Nov 2026",
        text: "Bilingual Arabic/English web app showing risk, data reliability and pregnancy-stage timing as three separate readings instead of one opaque score. Pitched at the final stage and received a Certificate of Appreciation.",
        highlight: "Finalist · pitched at the final stage",
        links: [
          { label: "Try the prototype", href: "https://badira-ai.netlify.app/" }
        ],
        github: "https://github.com/DanaMounayer/Start-Smart-Badira"
      },
      {
        name: "Senior project",
        meta: "Effat University · 2026",
        text: "A self-adaptive framework that profiles clinical datasets to choose models for predicting pregnancy complications (preeclampsia first, then preterm birth and gestational diabetes), with calibrated, explainable, reliability-aware estimates. Supervised by Dr. Naila Marir. Exhibited at the Effat AI Clinic for Industry in December 2026.",
        highlight: "Risk × Reliability × Time",
        links: []
      },
      {
        name: "BADIRA Voice",
        meta: "NLP · CS4083 · Fall 2026",
        text: "The NLP layer: extracts preeclampsia risk factors from clinical notes into a Woman Profile, a Missing Information list and a Clinical Summary. Rule-based and weakly supervised strategies compared on 2,357 MTSamples notes.",
        highlight: "95.3% status accuracy · 0.988 missing-info recall",
        links: [
          { label: "Try the prototype", href: "https://badiravoice.netlify.app" }
        ],
        github: "https://github.com/DanaMounayer/CS4083-Natural-Language-Processing/tree/main/project"
      }
    ]
  },
  {
    name: "LABEEB",
    image: "images/papers/labeeb.webp", imageFit: "contain", imageAlt: "Chart from the LABEEB project",
    highlight: "Small model first, larger model when unsure",
    meta: "Deep Learning · 2026",
    short: "Adaptive tiny deep learning that predicts desalination freshwater output, escalating to a larger LSTM only when uncertain.",
    title: "LABEEB: adaptive tiny deep learning for smart water desalination",
    course: "Deep Learning · CS4085 · Fall 2026 · with Jwdee Alamam",
    categories: ["ai"],
    summary:
      "Predicts permeate flow in reverse-osmosis desalination from a short window of sensor readings. A small LSTM distilled from a larger MC Dropout LSTM answers when confident and escalates when uncertainty is high, and a rule-based scheduler picks a computing node from battery level, renewable energy, workload and capacity. Uses NREL's experimental reverse-osmosis dataset. Exhibited at the Effat AI Clinic for Industry in December 2026.",
    tech: ["PyTorch", "LSTM", "MC Dropout", "Knowledge Distillation", "TinyDL", "Matplotlib"],
    tagCount: 6,
    link: "https://github.com/DanaMounayer/CS4085-Deep-learning/tree/main/project"
  },
  {
    summary:
      "Trained and compared eight classifiers across three clinical datasets, stress-tested under class imbalance, label noise and feature drift. Random Forest was the most robust, with 84.7% accuracy and AUC 0.951.",
    name: "Preeclampsia Risk Prediction",
    image: "images/papers/preeclampsia.webp", imageFit: "contain", imageAlt: "Model comparison chart from the preeclampsia project",
    highlight: "AUC 0.951 · 84.7% accuracy",
    meta: "Machine Learning · 2026",
    short: "Eight classifiers stress-tested under imbalance, label noise and drift. Random Forest reached AUC 0.951.",
    title: "Early prediction of preeclampsia from multi-source maternal health data",
    course: "Machine Learning · Spring 2026",
    categories: ["ai", "data"],
    problem:
      "Preeclampsia is easier to manage when it is caught early, but clinical datasets are small, imbalanced and inconsistent with each other.",
    approach:
      "Trained and compared eight classifiers, including Random Forest, XGBoost and Gradient Boosting, across three independent clinical datasets. I deliberately stressed them with class imbalance (handled with SMOTE), label noise and feature drift, then improved them with tuning, feature selection and a soft-voting ensemble.",
    outcome:
      "Random Forest was the most robust model overall. Blood sugar, systolic blood pressure and hemoglobin came out as the strongest predictors.",
    result: { value: "0.951", label: "AUC, with 84.7% test accuracy" },
    tech: ["Python", "scikit-learn", "XGBoost", "SMOTE", "Pandas", "Matplotlib"],
    tagCount: 4,
    link: "https://github.com/DanaMounayer/CS4082-Machine-Learning/tree/main/project"
  },
  {
    summary:
      "A PySpark and Kafka pipeline that simulates three hospitals and trains with federated learning, so no patient data leaves a hospital. 84.85% accuracy on clean data, losing at most 3 points under noise, label poisoning and missing values.",
    name: "Resilient Heart-Disease Pipeline",
    image: "images/papers/heart-disease.webp", imageFit: "contain", imageAlt: "Accuracy under adversarial conditions",
    highlight: "84.85% accuracy · federated",
    meta: "Big Data Analytics · 2026",
    short: "PySpark + Kafka pipeline across three simulated hospitals with federated learning. 84.85% accuracy, robust under attack.",
    title: "Resilient heart-disease prediction pipeline on big data",
    course: "Big Data Analytics · Spring 2026",
    categories: ["ai", "data"],
    problem:
      "Hospital data is spread across sites, privacy-sensitive and often dirty, so a model trained in one clean place rarely survives the real world.",
    approach:
      "Built a PySpark pipeline that simulates several hospitals as separate data partitions. Kafka streams records in real time, and federated learning trains across hospitals without centralising patient data. I then attacked it with missing values, noise, label flipping and inconsistent records.",
    outcome:
      "84.85% accuracy on clean data, and the pipeline degraded gracefully under attack: the worst case, 5% label poisoning, still reached 81.9%. Federated training converged in five rounds.",
    result: { value: "84.85%", label: "accuracy on clean data, never dropping more than 3 points under attack" },
    tech: ["PySpark", "Spark MLlib", "Kafka", "Federated Learning", "Pandas", "NumPy"],
    link: "https://github.com/DanaMounayer/CS4074-Big-Data-Analytics/tree/main/project"
  },
  {
    summary:
      "Transfer learning on MobileNetV2 to sort waste into plastic, paper, glass, metal and general trash in real time, trained on TrashNet plus real-world photos.",
    name: "AI Smart Recycling Bin",
    image: "images/papers/recycling-bin.webp", imageFit: "contain", imageAlt: "Figure from the recycling bin paper",
    highlight: "5 waste classes · real time",
    meta: "Artificial Intelligence · 2025",
    short: "MobileNetV2 sorts waste into five classes in real time, trained on TrashNet plus real-world photos.",
    title: "AI-powered recycling bin that sorts waste with MobileNetV2",
    course: "Artificial Intelligence · Fall 2025",
    categories: ["ai"],
    problem:
      "Manual waste sorting is slow and error-prone, and mis-sorted items contaminate whole recycling batches.",
    approach:
      "Used transfer learning on MobileNetV2 to classify waste into plastic, paper, glass, metal and general trash in real time. Trained on TrashNet and added real-world photos so the model generalises beyond studio images.",
    outcome:
      "78.24% accuracy, up from 57% for a CNN trained from scratch, at about 138 images per second: fast enough for a real-time bin. Written up as a research paper with Raghad Shamma.",
    result: { value: "5", label: "waste classes sorted in real time" },
    tech: ["Python", "Computer Vision", "Transfer Learning", "CNNs"],
    link: "https://github.com/DanaMounayer/CS3081-Artificial-Intelligence-Project"
  },
  {
    name: "Wearable Seizure Monitoring",
    highlight: "Alerts in under 5 seconds",
    meta: "Software Engineering · 2026",
    short: "Wearable EEG, heart-rate and motion sensors feed real-time seizure detection with caregiver alerts.",
    title: "Smart wearable system for seizure monitoring and emergency response",
    course: "Software Engineering · CS3151",
    categories: ["ai", "web"],
    summary:
      "Designed a mobile app connected to wearable sensors (EEG, heart rate, motion) for real-time, AI-based seizure detection and alerts, with a layered, modular architecture using MVC and Observer patterns, targeting alerts in under 5 seconds and 99% reliability.",
    tech: ["Mobile App", "Wearable Sensors", "MVC", "Observer Pattern", "Real-time Alerts"],
    link: null
  },
  {
    name: "Campus Network Design",
    highlight: "Segmented campus WAN",
    meta: "Computer Networks · 2025",
    short: "Campus network in Cisco Packet Tracer with subnetting, department segmentation and a working WAN.",
    title: "University network design and simulation",
    course: "Computer Networks · Spring 2025",
    categories: ["systems"],
    summary:
      "Designed a campus-level topology in Cisco Packet Tracer with routers, switches, subnetting and department-based segmentation, plus servers linking the LANs into a working campus WAN.",
    tech: ["Cisco Packet Tracer", "Subnetting", "Routing"],
    link: null
  },
  {
    name: "On The Go",
    highlight: "8 drive-thrus · live site",
    meta: "Web Development · 2024",
    short: "Jeddah drive-thru guide with menus, prices, ratings, reviews, search and favourites.",
    title: "On The Go: drive-thru guide for Jeddah",
    course: "Web Application Development · CS2111 · Fall 2024 · with Jwdee Alamam",
    categories: ["web"],
    summary:
      "A guide to Jeddah's drive-thrus with full menus and prices, ratings and reviews. Visitors can search by dish, filter by category, save favourites, post reviews with star ratings and send messages through a validated contact form.",
    tech: ["HTML", "CSS", "JavaScript", "PHP"],
    tagCount: 4,
    link: "https://github.com/DanaMounayer/CS2111-Web-Development-Project",
    demo: "https://danamounayer.github.io/CS2111-Web-Development-Project/"
  }
];

/* Research papers. "stat" is the headline result shown on the tile; "image" is a figure from the paper; "file" is the PDF in /papers. */
window.PAPERS = [
  {
    course: "Natural Language Processing · CS4083", term: "Fall 2026",
    title: "BADIRA Voice: extracting preeclampsia risk factors from general clinical notes",
    finding: "Rule-based and weakly supervised extraction on MTSamples notes reached 95.3% status accuracy against human labels and caught 98.8% of missing information.",
    authors: "with Jwdee Alamam",
    stat: { value: "95.3%", label: "status accuracy" },
    image: "images/papers/badira-voice.webp", file: "papers/badira-voice-clinical-nlp.pdf"
  },
  {
    course: "Deep Learning · CS4085", term: "Fall 2026",
    title: "LABEEB: adaptive tiny deep learning for smart water desalination",
    finding: "A 15.8× smaller distilled LSTM answers first and calls the larger MC Dropout LSTM only when unsure: within 4.4% of the large model's error, 47% faster and with 74% fewer MACs.",
    authors: "with Jwdee Alamam",
    stat: { value: "47%", label: "faster, 74% fewer MACs" },
    image: "images/papers/labeeb.webp", file: "papers/labeeb-adaptive-tiny-deep-learning.pdf"
  },
  {
    course: "Machine Learning · CS4082", term: "Spring 2026",
    title: "Early prediction of preeclampsia using multi-source maternal health data",
    finding: "Eight classifiers stress-tested under imbalance, label noise and drift. Random Forest reached 84.7% accuracy and AUC 0.951.",
    authors: "with Sedra Al Jundi and Jwdee Alamam",
    stat: { value: "0.951", label: "AUC, Random Forest" },
    image: "images/papers/preeclampsia.webp", file: "papers/early-prediction-of-preeclampsia.pdf"
  },
  {
    course: "Big Data Analytics · CS4074", term: "Spring 2026",
    title: "Resilient AI pipeline for heart-disease prediction under adversarial big-data conditions",
    finding: "A PySpark and Kafka pipeline across three simulated hospitals: 84.85% accuracy, losing at most 3 points under attack, with federated learning converging in five rounds.",
    authors: "with Sara Imran",
    stat: { value: "84.85%", label: "accuracy under attack" },
    image: "images/papers/heart-disease.webp", file: "papers/resilient-heart-disease-pipeline.pdf"
  },
  {
    course: "Data Science · CS3072", term: "Spring 2026",
    title: "Data-driven analysis of EEG signals for epileptic seizure detection",
    finding: "EEG recordings reframed as seizure vs. non-seizure classification. Random Forest detected seizures with 97.4% accuracy.",
    authors: "with Jwdee Alamam",
    stat: { value: "97.4%", label: "seizure detection" },
    image: "images/papers/eeg-seizure.webp", file: "papers/eeg-seizure-detection.pdf"
  },
  {
    course: "Artificial Intelligence · CS3081", term: "Fall 2025",
    title: "AI-powered recycling bin: waste sorting with MobileNetV2",
    finding: "MobileNetV2 transfer learning on TrashNet plus real-world photos sorts waste into five classes, reaching 78.24% accuracy at about 138 images per second.",
    authors: "with Raghad Shamma",
    stat: { value: "78.24%", label: "accuracy at 138 img/s" },
    image: "images/papers/recycling-bin.webp", file: "papers/ai-recycling-bin-mobilenetv2.pdf"
  }
];

/* Skills are drawn as a small neural network: each group is one layer. */
window.SKILLS = [
  { layer: "Input", group: "Languages", items: ["Python", "C++", "Java", "JavaScript", "SQL", "PHP"] },
  { layer: "Hidden", group: "Machine learning & data", items: ["scikit-learn", "XGBoost", "Feature engineering", "Ensembles", "PySpark", "Hadoop & HDFS", "Kafka", "Pandas & NumPy"] },
  { layer: "Hidden", group: "Deep learning, NLP & generative AI", items: ["PyTorch", "TensorFlow", "Keras", "Transfer learning", "LSTMs", "NLTK & spaCy", "Hugging Face", "LangChain & RAG", "LLM fine-tuning"] },
  { layer: "Output", group: "Building & tools", items: ["HTML & CSS", "Bootstrap", "Git & GitHub", "Jupyter & Colab", "Claude Code", "Packet Tracer"] }
];

/* Coursework, in the order it was taken. "now: true" marks the current semester. */
window.SEMESTERS = [
  { term: "Fall 2023", courses: ["Principles of Computing"] },
  { term: "Spring 2024", courses: ["Database Systems", "Advanced Programming"] },
  { term: "Fall 2024", courses: ["Object Oriented Programming", "Web Application Development", "Computer Architecture & Organization"] },
  { term: "Spring 2025", courses: ["Computer Networks", "Data Structures & Algorithms"] },
  { term: "Fall 2025", courses: ["Operating Systems", "Algorithm Analysis", "Programming Languages", "Artificial Intelligence"] },
  { term: "Spring 2026", courses: ["Software Engineering", "Machine Learning", "Data Science", "Big Data Analytics"] },
  { term: "Fall 2026", now: true, courses: ["Deep Learning", "Natural Language Processing"] }
];

window.CERT_GROUPS = [
  { id: "all", label: "All" },
  { id: "ai", label: "Technical courses" },
  { id: "competitions", label: "Competitions" },
  { id: "honors", label: "Academic honors" },
  { id: "volunteer", label: "Volunteering & community" }
];

window.CERTIFICATES = [
  /* Add your certificates here, for example:
  { group: "ai", title: "Python for Data Science, AI & Development", kind: "Course", issuer: "IBM",
    date: "Nov 2025", verify: "https://coursera.org/verify/XXXX", image: "images/certs/ibm-python.webp", featured: true },
  */
  { group: "ai", title: "IBM AI Engineering", kind: "Professional certificate", issuer: "IBM",
    date: "Oct 2026", verify: "https://coursera.org/verify/professional-cert/K5LST09LIFC3", image: "images/certs/ibm-ai-engineering.webp", featured: true },
  { group: "ai", title: "Neural Networks and Deep Learning", kind: "Course", issuer: "DeepLearning.AI",
    date: "Sep 2026", verify: "https://coursera.org/verify/EW4U8N12C9PZ", image: "images/certs/deeplearning-ai-nn-dl.webp", featured: true },
  { group: "ai", title: "Linear Algebra for Machine Learning and Data Science", kind: "Course", issuer: "DeepLearning.AI",
    date: "Apr 2026", verify: "https://coursera.org/verify/BGSEVDZQZMV5", image: "images/certs/deeplearning-ai-linear-algebra.webp" },
  { group: "ai", title: "Introduction to Containers with Docker, Kubernetes & OpenShift", kind: "Course", issuer: "IBM",
    date: "Apr 2026", verify: "https://coursera.org/verify/1SNXJ60GPA6Z", image: "images/certs/ibm-docker-kubernetes.webp" },
  { group: "ai", title: "Introduction to DevOps", kind: "Course", issuer: "IBM",
    date: "Apr 2026", image: "images/certs/ibm-devops.webp" },
  { group: "ai", title: "Anthropic Academy", kind: "4 certificates", issuer: "Anthropic",
    date: "Apr 2026",
    note: "Claude 101, Claude Code 101, Claude Code in Action, Introduction to Claude Cowork",
    images: [
      { src: "images/certs/anthropic-claude-101.webp", caption: "Claude 101" },
      { src: "images/certs/anthropic-claude-code-101.webp", caption: "Claude Code 101" },
      { src: "images/certs/anthropic-claude-code-in-action.webp", caption: "Claude Code in Action" },
      { src: "images/certs/anthropic-intro-claude-cowork.webp", caption: "Introduction to Claude Cowork" }
    ] },
  { group: "ai", title: "User-facing trends 2025 (ترندات واجهة المستخدم)", kind: "Course · 1 hour", issuer: "NMKKN (نمكّن)",
    date: "Oct 2025", image: "images/certs/nmkkn-ui-trends-2025.webp" },
  { group: "ai", title: "Foundations: Data, Data, Everywhere", kind: "Course", issuer: "Google",
    date: "Sep 2025", verify: "https://coursera.org/verify/W9M9321IR47V", image: "images/certs/google-data-everywhere.webp" },
  { group: "competitions", title: "Effat AI Clinic for Industry: Project Exhibition", kind: "Exhibition · 2 projects", issuer: "Effat Center for AI, Effat University", date: "Dec 2026", featured: true, pair: true,
    note: "Exhibited two projects to industry guests: Badira (trustworthy survival intelligence for women's health) and LABEEB (adaptive tiny deep learning for water desalination).",
    images: [
      { src: "images/certs/effat-ai-clinic-badira-2026.webp", caption: "Certificate of Participation: BADIRA, Profile-Guided Trustworthy Survival Intelligence for Women's Health" },
      { src: "images/certs/effat-ai-clinic-labeeb-2026.webp", caption: "Certificate of Participation: LABEEB, Adaptive Tiny Deep Learning for Smart Water Desalination" }
    ] },
  { group: "competitions", title: "StartSmart Saudi University Challenge: finalist", kind: "Competition · final stage", issuer: "Community Jameel Saudi & Start Smart Saudi", date: "Nov 2026", featured: true,
    note: "Pitched Badira at the final stage and received a Certificate of Appreciation.",
image: "images/certs/startsmart-badira-2026.webp?v=2" },
  { group: "competitions", title: "Best Poster: 23rd International Learning and Technology Conference", kind: "Award · Best Poster", issuer: "Effat University & IEEE Western Saudi Arabia Section", date: "Apr 2026", featured: true,
    note: "Won Best Poster for \"Wearable Seizure Monitoring Software for Intelligent Alerting and Reporting\".",
    image: "images/certs/iltc-2026-best-poster.webp" },
  { group: "honors", title: "President's List 2025–2026", kind: "Academic honor", issuer: "Effat University", date: "Sep 2026", image: "images/certs/presidents-list-2025-2026.webp?v=2", featured: true },
  { group: "honors", title: "Dean's List 2024–2025", kind: "Academic honor", issuer: "Effat University", date: "Oct 2025", image: "images/certs/deans-list-2024-2025.webp?v=4" },
  { group: "honors", title: "Dean's List 2023–2024", kind: "Academic honor", issuer: "Effat University", date: "Oct 2024", image: "images/certs/deans-list-2023-2024.webp" },
  { group: "volunteer", title: "Summer camp assistant: Certificate of Appreciation", kind: "240 hours", issuer: "Manara Sports Academy",
    date: "Aug 2026", image: "images/certs/msa-summer-camp-2026.webp" },
  { group: "volunteer", title: "Iftar meal distribution 2025", kind: "Volunteer · 4 hours", issuer: "Joy of Youth",
    date: "Mar 2025", image: "images/certs/joy-of-youth-iftar-2025.webp" },
  { group: "volunteer", title: "Preparing Ramadan food baskets (أرزاق رمضان)", kind: "Volunteer · 4h 40m", issuer: "Mawakeb Alajer Endowment",
    date: "Mar 2025", image: "images/certs/mawakeb-alajer-arzaq-2025.webp" }
];

/* Work experience, programs and memberships, newest first.
   "images" is optional: adds a link that opens them in the viewer. */
window.EXPERIENCE = [
  {
    date: "2026–2027",
    role: "Artificial Intelligence Specialization",
    org: "KAUST Academy, King Abdullah University of Science and Technology",
    logo: "images/logos/kaust-academy.webp",
    text: "Accepted into the KAUST Academy AI Specialization for 2026–2027. The online stage covers Introduction to Modern AI, with extra modules in Python and Linear Algebra."
  },
  {
    date: "Nov 2026",
    role: "Member",
    org: "Wadi Jeddah Student Club, Wadi Jeddah Innovation Hub",
    logo: "images/logos/wadi-jeddah.webp",
    text: "A member of the student club of Wadi Jeddah, the innovation hub powered by King Abdulaziz University.",
    images: [
      { src: "images/experience/wadi-jeddah-membership-card.webp", caption: "Wadi Jeddah Student Club membership card" },
      { src: "images/experience/wadi-jeddah-acceptance.webp", caption: "Wadi Jeddah Student Club acceptance" }
    ],
    imagesLabel: "View membership card"
  },
  {
    date: "Summer 2026",
    role: "Summer camp assistant",
    org: "Manara Sports Academy (MSA) Summer Camp",
    logo: "images/logos/msa.webp",
    text: "Gave 240 hours helping supervise and run daily sports and recreational activities for children, and received a Certificate of Appreciation."
  }
];

/* Volunteering cards. The first image is the cover; all images open in the viewer. */
window.VOLUNTEERING = [
  {
    org: "Effat University",
    cause: "Graduation ceremony",
    date: "Feb 2026",
    text: "Helped organise the Effat University graduation ceremony 2026 and assisted graduates with their names on the day.",
    images: [
      { src: "images/experience/effat-graduation-2026-ceremony.webp", caption: "The Effat University graduation ceremony 2026" },
      { src: "images/experience/effat-graduation-2026-venue.webp", caption: "The ceremony venue before guests arrived" }
    ]
  },
  {
    org: "Help Center Company",
    cause: "Children",
    date: "Dec 2025",
    text: "Volunteered with the Effat University team at the \u201cLet\u2019s Walk the Walk\u201d marathon, cheering on the young runners along the route.",
    images: [
      { src: "images/experience/help-center-marathon.webp", caption: "High-fiving a young runner at the marathon" },
      { src: "images/experience/help-center-team.webp", caption: "The Effat University volunteer team" }
    ]
  },
  {
    org: "Subha Community",
    cause: "Social services",
    date: "Mar 2025",
    text: "Helped organise and distribute iftar meals to people in need, and took part in outreach to underserved communities.",
    images: [{ src: "images/experience/subha-community.webp", caption: "The Subha Community volunteer team" }]
  },
  {
    org: "Joy of Youth",
    cause: "Ramadan iftar campaign",
    date: "Mar 2025",
    text: "Distributed iftar meals in the 2025 Ramadan campaign.",
    images: [
      { src: "images/experience/joy-of-youth.webp", caption: "Joy of Youth volunteers" },
      { src: "images/certs/joy-of-youth-iftar-2025.webp", caption: "Joy of Youth volunteer certificate" }
    ]
  },
  {
    org: "Mawakeb Alajer Endowment",
    cause: "Ramadan food baskets",
    date: "Mar 2025",
    text: "Prepared Ramadan food baskets (أرزاق رمضان) at the endowment's headquarters.",
    images: [{ src: "images/certs/mawakeb-alajer-arzaq-2025.webp", caption: "Mawakeb Alajer volunteer certificate" }]
  }
];
