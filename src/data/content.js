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
    note: 'Industry client project',
    role: 'Data Science Research Consultant',
    points: [
      'Designed the research strategy for an audience attention study, screening 17 data technologies on access, cost and compliance, and testing 10 through REST API calls.',
      'Ran 4 Python pilots on Wikipedia pageview time series, measuring attention lifts of 31 and 54 points for 2 of 5 placements.',
    ],
    tags: ['Python', 'REST APIs', 'Time series'],
    hue: 255,
  },
  {
    period: 'Aug 2026 – Oct 2026',
    org: 'Product Manager Accelerator',
    note: 'PMA Apply · pre-seed startup',
    role: 'Software Engineering Intern',
    points: [
      'Built and deployed to production a FastAPI service that scores resume–job fit with a generative AI model, working with product managers and designers.',
      'Cut model response time from 32 s to 1–5 s by removing about 1,450 unused output tokens per call, with zero scoring regression.',
      'Fixed a concurrency bug that serialized requests: 3 concurrent calls went from 90+ s to 1.4 s total.',
      'Repaired a CI config that had never run tests, then grew the suite to 638 passing tests.',
    ],
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'LLMs', 'Pytest'],
    hue: 290,
  },
  {
    period: 'Mar 2026 – May 2026',
    org: 'University at Buffalo',
    note: 'Generative AI & Document Recognition Lab',
    role: 'Research Assistant',
    points: [
      'Implemented DiffusionPen in PyTorch: a few-shot model that writes text in a person’s handwriting style.',
      'Scaled training with PyTorch DDP across NVIDIA A5000 GPUs and built image pipelines for 2 handwriting datasets.',
      'Compared DiffusionPen with a competing model on 330 IAM writers and shipped a Streamlit tool to inspect generations.',
    ],
    tags: ['PyTorch', 'Diffusion', 'DDP', 'Streamlit'],
    hue: 320,
  },
  {
    period: 'Jun 2024 – Aug 2024',
    org: 'Tirumala Tirupati Devasthanam',
    note: 'Tirupati, India',
    role: 'Web Development Intern',
    points: [
      'Debugged frontend, backend and API issues across enterprise web apps, tracing root causes with the dev team.',
      'Tested UI, API and data-flow behavior and ran regression checks before releases.',
    ],
    tags: ['Web apps', 'APIs', 'Testing'],
    hue: 200,
  },
]

// Featured projects. `visual` picks the card art: an image list, or a built-in animation.
export const projects = [
  {
    id: 'careflow',
    name: 'CareFlow AI',
    kicker: 'Healthcare AI · RAG',
    blurb: 'Grounded answers to Medicare policy and synthetic patient/claims questions, with citations and human review.',
    metric: { value: '0.96', label: 'Hit@1 on the dev set' },
    problem:
      'Healthcare ops questions span dense policy PDFs and structured patient records, and a general LLM can’t prove which parts of its answer are grounded.',
    approach:
      'A deterministic LangGraph router sends each question to policy RAG, bounded FHIR/claims tools, or both. Hybrid BM25 + dense retrieval with reciprocal rank fusion and a cross-encoder reranker; every citation is checked against retrieved evidence.',
    result:
      'Hit@1 0.96 / MRR@5 0.98 on the dev set. On a held-out set, reranking lifts MRR@5 from 0.78 to 0.83. 1,171 automated tests and 6 CI gates per commit. Synthetic data only, zero real patient records.',
    tags: ['LangGraph', 'FastAPI', 'Next.js', 'Qdrant', 'PostgreSQL', 'Playwright'],
    link: 'https://github.com/churnika67/careflow-ai',
    live: 'https://careflow-ai-beryl.vercel.app',
    images: ['projects/careflow-1.webp', 'projects/careflow-2.webp'],
    hue: 250,
  },
  {
    id: 'ledgerguard',
    name: 'LedgerGuard',
    kicker: 'Payments · Distributed systems',
    blurb: 'A double-entry payments ledger that survives 10,000 concurrent transfers without losing a cent.',
    metric: { value: '10,000', label: 'concurrent transfers, $0 lost' },
    problem:
      'Money systems fail in the gaps: two transfers touching the same account at once, a retried request, a message sent twice.',
    approach:
      'Spring Boot 3 / Java 21 services behind a Spring Cloud Gateway (JWT, per-user Redis rate limits). Transactional outbox to Kafka with idempotent consumers and a dead-letter topic. Next.js customer app and an Angular 17 admin console with a live chaos-test panel.',
    result:
      'A chaos harness fires 10,000 concurrent transfers on 200 virtual threads. It found and I fixed 2 concurrency bugs; zero money created, lost or duplicated. Pessimistic locking hit 603 tps vs 132 tps optimistic.',
    tags: ['Java 21', 'Spring Boot', 'Kafka', 'Redis', 'PostgreSQL', 'Angular', 'Next.js'],
    live: 'https://ledgerguard-web.vercel.app',
    visual: 'ledger',
    hue: 160,
  },
  {
    id: 'fetalscan',
    name: 'FetalScan',
    kicker: 'Medical imaging · Deep learning',
    blurb: 'Classifies fetal ultrasound planes and measures head circumference from a single frame.',
    metric: { value: '93.1%', label: 'test accuracy on 5,271 images' },
    problem:
      'Sonographers must find the right standard plane and measure biometry by hand, frame after frame.',
    approach:
      'ResNet-18 plane classifier on FETAL_PLANES_DB, a U-Net head segmenter on HC18 with an OpenCV ellipse fit, landmark detection for BPD/OFD, Grad-CAM for interpretability, and an ONNX Runtime FastAPI service.',
    result:
      '93.1% accuracy / 0.924 macro F1 on 5,271 held-out images. Dice 0.962 and 2.49 mm head-circumference error with test-time augmentation. 3.4 ms per frame on CPU.',
    tags: ['PyTorch', 'OpenCV', 'U-Net', 'Grad-CAM', 'ONNX', 'FastAPI'],
    link: 'https://github.com/churnika67/fetalscan',
    images: ['projects/fetalscan-segmentation_examples.webp', 'projects/fetalscan-gradcam.webp'],
    hue: 330,
  },
  {
    id: 'citibike',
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
    name: 'NavTrack',
    kicker: 'C / C++ · Embedded',
    blurb: 'A GPS toolkit that parses raw NMEA bytes, rejects corrupt sentences and smooths the track.',
    metric: { value: '31%', label: 'lower RMS position error' },
    problem:
      'Real GPS receivers stream noisy, sometimes corrupted bytes over a serial port. The software has to validate everything and still produce a clean track.',
    approach:
      'A heap-free C99 core (NMEA GGA/RMC parser, ring buffer, geodesy) wrapped by C++17 classes: a stream decoder, a constant-velocity Kalman filter and a GPS simulator that injects noise and bit errors.',
    result:
      'Kalman smoothing cut RMS error from 8.51 m to 5.85 m and track-length error from 28.9% to 3.7%. 490+ test checks, clean under Valgrind, ASan and UBSan on GCC and Clang.',
    tags: ['C99', 'C++17', 'CMake', 'Kalman filter', 'Valgrind', 'GitHub Actions'],
    link: 'https://github.com/churnika67/navtrack',
    visual: 'track',
    hue: 40,
  },
]

export const moreProjects = [
  { name: 'Evently', what: 'React Native event app', link: 'https://github.com/churnika67/Evently' },
  { name: 'Telco Churn', what: '16 tracked ML experiments', link: 'https://github.com/churnika67/Telco-customer-churn' },
  { name: 'SQL Query Assistant', what: 'Plain-English to PostgreSQL', link: 'https://github.com/churnika67/customers' },
  { name: 'Stress Identification', what: 'Real-time facial signals', link: 'https://github.com/churnika67/Cognitive-Stress-Identification-via-Facial-Signals' },
  { name: 'Weather App', what: 'React + FastAPI + SQLite', link: 'https://github.com/churnika67/weather-app' },
  { name: 'DeepSpace Workout', what: 'React fitness flow', link: 'https://github.com/churnika67/deepspace-smart-workout-buddy' },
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
  ['Python', 'SQL', 'Java', 'TypeScript', 'JavaScript', 'C', 'C++', 'Scala'],
  ['FastAPI', 'Spring Boot', 'React', 'Next.js', 'Angular', 'Node.js', 'REST APIs', 'LangGraph', 'LangChain'],
  ['Airflow', 'Spark', 'Kafka', 'Iceberg', 'dbt', 'Snowflake', 'Databricks', 'PostgreSQL', 'Redis', 'Qdrant'],
  ['PyTorch', 'TensorFlow', 'Scikit-learn', 'XGBoost', 'LightGBM', 'OpenCV', 'ONNX', 'MLflow', 'RAG', 'LLMs'],
  ['Docker', 'Kubernetes', 'GitHub Actions', 'Azure', 'AWS S3', 'Linux', 'Git', 'Pytest', 'Playwright'],
]
