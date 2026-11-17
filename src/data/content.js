// ============================================================
//  ALL PORTFOLIO CONTENT LIVES HERE.
//  Edit this file to update text, projects, experience, links.
//  Images/files go in the /public folder (photo.jpg, resume.pdf).
// ============================================================

export const profile = {
  name: 'Churnika Marappa Reddy',
  firstName: 'Churnika',
  shortName: 'CMR',
  roles: ['Data Engineer', 'ML Engineer', 'Software Engineer'],
  tagline: 'I build data pipelines, ML systems and software that people can actually use.',
  location: 'Buffalo, NY',
  status: 'Open to roles',
  email: 'churnika13@gmail.com',
  phone: '+1 716-440-3872',
  photo: 'photo.jpg',
  resume: 'resume.pdf',
  resumeFileName: 'Churnika_Marappa_Reddy_Resume.pdf',
  socials: {
    github: 'https://github.com/churnika67',
    linkedin: 'https://www.linkedin.com/in/churnika',
  },
}

// Site-wide settings
export const site = {
  url: 'https://churnika67.github.io',
  // Contact form delivery (FormSubmit.co, no account needed).
  formEmail: 'churnika13@gmail.com',
  // Visitor analytics (GoatCounter). Leave '' to turn analytics off.
  goatcounter: 'chu',
}

export const intro = {
  lead:
    'I’m a Data Science grad student at the University at Buffalo. I like the whole path: raw data, pipeline, model, API, and the screen someone finally clicks.',
  statement:
    'A data problem isn’t solved until someone can actually use the answer. So I ship the pipeline, the model and the interface, and I test all three.',
}

export const experience = [
  {
    period: 'Oct 2026 – Present',
    org: 'University at Buffalo',
    note: 'Industry client project for Origin Studios',
    role: 'Data Science Research Consultant',
    summary: 'Testing whether Fortnite game placements drive measurable shifts in artist attention and streaming.',
    points: [
      'Screened 17 external data sources on access, cost and compliance, live-tested 10 through direct API calls, and ruled out scraping by checking robots.txt and terms of service.',
      'Ran 4 Python pilots on live Wikipedia data and found an attention lift for 2 of 5 Fortnite placements (+31 and +54 points net of a control artist), catching a confound that would have flipped a result.',
      'Negotiated a data-access agreement into a partner’s analytics warehouse, specifying schema, control-group rules and data-quality requirements.',
    ],
    tags: ['Python', 'REST APIs', 'Experimental design', 'SQL'],
    hue: 255,
  },
  {
    period: 'Aug 2026 – Oct 2026',
    org: 'Product Manager Accelerator',
    note: 'PMA Apply · Remote',
    role: 'Software Engineering Intern',
    summary: 'Backend for an AI resume-matching product.',
    points: [
      'Cut response time on an AI resume-matching API from about 32 s to 1–5 s by removing about 1,450 unused output tokens per call, with zero scoring regression across 9 edge-case tests.',
      'Fixed a concurrency bug that queued requests: 3 concurrent calls now finish in about 1.4 s instead of 90+ s.',
      'Found that CI tests had never run on any pull request because of a misplaced config file, fixed it, and grew the suite to 638 passing tests.',
      'Built the resume-matching API (FastAPI, Pydantic) and a PDF/DOCX parsing pipeline covering 65+ test cases.',
    ],
    tags: ['Python', 'FastAPI', 'Pydantic', 'LLMs', 'Pytest'],
    hue: 290,
  },
  {
    period: 'Mar 2026 – May 2026',
    org: 'University at Buffalo',
    note: 'Generative Handwriting & Document Recognition',
    role: 'Research Assistant',
    summary: 'Few-shot handwriting generation with diffusion models.',
    points: [
      'Extended DiffusionPen into an open-set, few-shot generator that writes words, sentences and full documents in a person’s style from just 4–6 reference crops, with no per-writer retraining.',
      'Built the IAM training pipeline, expanded it to the GNHK dataset, and scaled training across multiple A5000 GPUs with PyTorch DDP and AMP.',
      'Benchmarked on 330 IAM writers, comparing DiffusionPen with Emuru on style fidelity, word quality and document-level synthesis.',
    ],
    tags: ['PyTorch', 'Diffusion', 'DDP', 'Computer vision'],
    hue: 320,
  },
  {
    period: 'Jun 2024 – Aug 2024',
    org: 'Tirumala Tirupati Devasthanam',
    note: 'Tirupati, India',
    role: 'Web Development Intern',
    summary: 'Quality and debugging across enterprise web apps.',
    points: [
      'Debugged frontend, backend and API issues across 4 enterprise web applications, resolving 47 defects with development teams.',
      'Tested UI, API and data-flow behavior and ran regression checks before 3 production releases.',
      'Documented defects, reproduction steps and fixes for the engineering team.',
    ],
    tags: ['Web apps', 'APIs', 'Testing'],
    hue: 200,
  },
]

// Featured projects. `visual` picks the card art: an image list, or a built-in animation.
export const projects = [
  {
    id: 'careflow',
    domains: ['genai', 'software'],
    name: 'CareFlow AI',
    kicker: 'Healthcare AI · RAG',
    blurb: 'Grounded answers to Medicare policy and synthetic patient/claims questions, with citations and human review.',
    metric: { value: '0.96', label: 'Hit@1 on the dev set' },
    problem:
      'Healthcare ops questions span dense policy PDFs and structured patient records, and a general LLM can’t prove which parts of its answer are grounded.',
    approach:
      'A deterministic LangGraph router sends each question to policy RAG, bounded FHIR/claims tools, or both. Hybrid BM25 + dense retrieval with reciprocal rank fusion and a cross-encoder reranker; every citation is checked against retrieved evidence. Synthetic data only, zero real patient records.',
    result:
      'Hit@1 0.96 on the dev set, and reranking lifts held-out MRR@5 from 0.78 to 0.83. 1,171 automated tests run on every commit.',
    tags: ['LangGraph', 'FastAPI', 'Next.js', 'Qdrant', 'PostgreSQL', 'Playwright'],
    link: 'https://github.com/churnika67/careflow-ai',
    live: 'https://careflow-ai-beryl.vercel.app',
    images: ['projects/careflow-1.webp', 'projects/careflow-2.webp'],
    hue: 250,
  },
  {
    id: 'ledgerguard',
    domains: ['software'],
    name: 'LedgerGuard',
    kicker: 'Payments · Distributed systems',
    blurb: 'A double-entry payments ledger that survives 10,000 concurrent transfers without losing a cent.',
    metric: { value: '10,000', label: 'concurrent transfers, $0 lost' },
    problem:
      'Money systems fail in the gaps: two transfers touching the same account at once, a retried request, a message sent twice.',
    approach:
      'Spring Boot 3 / Java 21 services behind a Spring Cloud Gateway (JWT, per-user Redis rate limits). Transactional outbox to Kafka with idempotent consumers and a dead-letter topic. Next.js customer app and an Angular 17 admin console with a live chaos-test panel. A locking benchmark showed 603 tps with pessimistic locking against 132 tps with optimistic.',
    result:
      '10,000 concurrent transfers in a chaos test, 2 concurrency bugs found and fixed, and zero money lost or duplicated.',
    tags: ['Java 21', 'Spring Boot', 'Kafka', 'Redis', 'PostgreSQL', 'Angular', 'Next.js'],
    live: 'https://ledgerguard-web.vercel.app',
    visual: 'ledger',
    hue: 160,
  },
  {
    id: 'fetalscan',
    domains: ['dl', 'ml'],
    name: 'FetalScan',
    kicker: 'Medical imaging · Deep learning',
    blurb: 'Classifies fetal ultrasound planes and measures head circumference from a single frame.',
    metric: { value: '93.1%', label: 'test accuracy on 5,271 images' },
    problem:
      'Sonographers must find the right standard plane and measure biometry by hand, frame after frame.',
    approach:
      'ResNet-18 plane classifier on FETAL_PLANES_DB, a U-Net head segmenter on HC18 with an OpenCV ellipse fit, landmark detection for BPD/OFD, Grad-CAM for interpretability, and an ONNX Runtime FastAPI service.',
    result:
      '93.1% accuracy on 5,271 test images, 0.962 Dice, 2.49 mm head-circumference error, and 3.4 ms per frame on CPU.',
    tags: ['PyTorch', 'OpenCV', 'U-Net', 'Grad-CAM', 'ONNX', 'FastAPI'],
    link: 'https://github.com/churnika67/fetalscan',
    images: ['projects/fetalscan-segmentation_examples.webp', 'projects/fetalscan-gradcam.webp'],
    hue: 330,
  },
  {
    id: 'citibike',
    domains: ['data', 'ml'],
    name: 'Citi Bike Demand',
    kicker: 'Data engineering · ML',
    blurb: 'Predicts next-hour station demand so bikes and docks are where riders need them.',
    metric: { value: '50.9%', label: 'lower operational penalty' },
    problem:
      'A station is only useful if it has bikes to rent and docks to return them to. Tipping into shortage or overflow matters more than a raw demand number.',
    approach:
      'Low / Normal / High demand classes from 1h, 2h, 24h and 168h lag features. Orchestrated with Airflow, Spark and Iceberg, tuned LightGBM with Optuna, served via FastAPI + Streamlit in Docker.',
    result: '50.9% lower cumulative operational penalty than a naïve baseline on the evaluated window.',
    tags: ['Airflow', 'Spark', 'Iceberg', 'LightGBM', 'Optuna', 'Docker'],
    link: 'https://github.com/churnika67/citibike-demand-prediction-pipeline-DataEngineer',
    images: ['projects/citibike-1.webp', 'projects/citibike-2.webp'],
    hue: 190,
  },
  {
    id: 'navtrack',
    domains: ['software'],
    name: 'NavTrack',
    kicker: 'C / C++ · Embedded',
    blurb: 'A GPS toolkit that parses raw NMEA bytes, rejects corrupt sentences and smooths the track.',
    metric: { value: '31%', label: 'lower RMS position error' },
    problem:
      'Real GPS receivers stream noisy, sometimes corrupted bytes over a serial port. The software has to validate everything and still produce a clean track.',
    approach:
      'A heap-free C99 core (NMEA GGA/RMC parser, ring buffer, geodesy) wrapped by C++17 classes: a stream decoder, a constant-velocity Kalman filter and a GPS simulator that injects noise and bit errors. 490+ test checks, clean under Valgrind, ASan and UBSan.',
    result:
      'Kalman smoothing cut RMS error from 8.51 m to 5.85 m and track-length error from 28.9% to 3.7%.',
    tags: ['C99', 'C++17', 'CMake', 'Kalman filter', 'Valgrind', 'GitHub Actions'],
    link: 'https://github.com/churnika67/navtrack',
    visual: 'track',
    hue: 40,
  },
]

// Domain tabs in the projects section, in display order.
export const domains = [
  { id: 'all', label: 'All' },
  { id: 'ml', label: 'Machine Learning' },
  { id: 'dl', label: 'Deep Learning' },
  { id: 'genai', label: 'GenAI & LLMs' },
  { id: 'data', label: 'Data Engineering' },
  { id: 'software', label: 'Software Engineering' },
]

export const moreProjects = [
  { name: 'Evently', domains: ['software'], what: 'React Native event app', link: 'https://github.com/churnika67/Evently' },
  { name: 'Telco Churn', domains: ['ml'], what: '16 tracked ML experiments', link: 'https://github.com/churnika67/Telco-customer-churn' },
  { name: 'SQL Query Assistant', domains: ['genai'], what: 'Plain-English to PostgreSQL', link: 'https://github.com/churnika67/customers' },
  { name: 'Stress Identification', domains: ['dl'], what: 'Real-time facial signals', link: 'https://github.com/churnika67/Cognitive-Stress-Identification-via-Facial-Signals' },
  { name: 'Weather App', domains: ['software'], what: 'React + FastAPI + SQLite', link: 'https://github.com/churnika67/weather-app' },
  { name: 'DeepSpace Workout', domains: ['software'], what: 'React fitness flow', link: 'https://github.com/churnika67/deepspace-smart-workout-buddy' },
]

// The dial section: degrees and certifications.
export const journey = [
  { when: 'May 2025', title: 'B.Tech, Computer Science & Engineering', where: 'Amrita Vishwa Vidyapeetham, Coimbatore', kind: 'Degree' },
  { when: 'Dec 2026', title: 'M.S., Engineering Science (Data Science)', where: 'University at Buffalo, SUNY · GPA 3.70', kind: 'Degree' },
  { when: 'Certified', title: 'Databricks Fundamentals', where: 'Databricks', kind: 'Certification' },
  { when: 'Oct 2026', title: 'Generative AI Fundamentals', where: 'Databricks', kind: 'Certification' },
  { when: 'Nov 2026', title: 'AI Agent Fundamentals', where: 'Databricks', kind: 'Certification' },
  { when: 'Nov 2026', title: 'Applied Skills: Build a Generative AI Chat App', where: 'Microsoft', kind: 'Certification' },
  { when: 'Certified', title: 'AI Fundamentals', where: 'IBM', kind: 'Certification' },
  { when: 'Certified', title: 'Advanced SQL', where: 'Kaggle', kind: 'Certification' },
]

export const skills = [
  ['Python', 'SQL', 'Java', 'TypeScript', 'C++', 'FastAPI', 'Spring Boot', 'React', 'Next.js', 'Angular', 'LangGraph'],
  ['Airflow', 'Spark', 'Kafka', 'Iceberg', 'dbt', 'Snowflake', 'Databricks', 'PostgreSQL', 'Redis', 'Qdrant'],
  ['PyTorch', 'Scikit-learn', 'XGBoost', 'OpenCV', 'ONNX', 'MLflow', 'RAG', 'Docker', 'Kubernetes', 'GitHub Actions', 'Azure'],
]
