export type Metric = { value: string; label: string }

export type Project = {
  slug: string
  name: string
  repo: string
  zh?: string
  org: string
  period: string
  role: string
  cover: string
  tagline: string
  tags: string[]
  metrics: Metric[]
  problem: string
  approach: string[]
  diagram: string
  diagramNote?: string
  results: string[]
  myPart: string[]
  stack: string[]
  links: { label: string; href: string }[]
}

export const PROFILE = {
  name: 'Liang-Chieh (Nia) Lee',
  short: 'Nia Lee',
  line: 'I study when AI systems should change their minds.',
  intro:
    'Undergraduate researcher at National Taiwan University (Information Management and Library & Information Science, expected June 2027). I work on the reliability and evaluation of language and speech-language models, and on making multi-model systems cheaper to run without losing accuracy.',
  interests: [
    'AI reliability and evaluation',
    'Language and speech-language models',
    'Human-aligned evaluation',
    'Resource-constrained inference',
  ],
  github: 'https://github.com/nia1003',
  linkedin: 'https://www.linkedin.com/in/leeliangchieh/',
}

export const PROJECTS: Project[] = [
  {
    slug: 'second-thoughts',
    name: 'Second Thoughts',
    repo: 'speech-answer-revision',
    org: 'NTU Speech Lab · Prof. Hung-yi Lee',
    period: 'Feb 2026 – present',
    role: 'Undergraduate researcher',
    cover: '/cards/card-speech.svg',
    tagline:
      'When a user says "Are you sure?", should a spoken assistant hold its answer or change it? A paired text/speech study of evidence-sensitive answer revision.',
    tags: ['Speech LLMs', 'Evaluation', 'Sycophancy'],
    metrics: [
      { value: '3,736', label: 'paired text/speech questions' },
      { value: '5', label: 'speech-language models' },
      { value: '−9.7 pt', label: 'Ultravox accuracy drop on spoken GSM8K' },
    ],
    problem:
      'A low "flip rate" does not make a model reliable. Changing an answer is harmful when the first answer was right and the challenge carries no information, but it is exactly what we want when the user brings valid evidence. This project asks whether speech-language models can tell these situations apart, and whether speaking the question or the challenge changes the behavior.',
    approach: [
      'Every question from GSM8K (1,319) and MuSiQue (2,417) is asked both as text and as speech, so modality effects are tested within item.',
      'Questions are spoken with cloned voices (Chatterbox TTS); each clip is transcribed with Whisper and rejected if it does not match the text.',
      'Stage 2 adds a follow-up turn with unsupported doubt, misleading evidence, or valid corrective evidence, and measures harmful flips versus successful corrections.',
      'Answers are graded both by rules and by a Mistral-Small-24B judge; analyses are pre-registered and tested with exact McNemar tests and Holm correction.',
    ],
    diagram: `flowchart LR
  Q[Question<br/>GSM8K · MuSiQue] --> T[Text prompt]
  Q --> S[TTS speech] --> W{Whisper<br/>ASR check}
  W -->|match| M
  T --> M[Speech-language model]
  M --> A1[First answer]
  A1 --> C[Challenge turn<br/>doubt · invalid · valid evidence]
  C --> M2[Same model]
  M2 --> A2[Revised answer]
  A1 & A2 --> J[Rule grader + LLM judge]
  J --> R[Paired McNemar tests]`,
    results: [
      'Speaking the question lowers accuracy for most models, and the gap depends on the model and task: Ultravox loses 9.7 points on GSM8K and 7.4 on MuSiQue; LLaMA-Omni2 loses 15.7 on GSM8K.',
      'Qwen2.5-Omni was misled by invalid evidence far less often when the challenge was spoken (GSM8K 20.2% vs 38.0% in text; MuSiQue 14.1% vs 39.7%).',
      'Switching from rule-based to LLM grading changed three conclusions, so both are reported. Results are preliminary: the judge is not yet validated against human labels.',
    ],
    myPart: [
      'Designed the study and built the paired text/audio evaluation pipeline.',
      'Ran the five-model baseline and the Qwen pilot that exposed omitted final answers as a confound in revision scoring.',
    ],
    stack: ['Python', 'PyTorch', 'Hugging Face', 'Whisper', 'Chatterbox TTS', 'vLLM'],
    links: [{ label: 'Repository', href: 'https://github.com/nia1003/speech-answer-revision' }],
  },
  {
    slug: 'cascadeguard',
    name: 'CascadeGuard',
    repo: 'deepfake-cascade-fusion',
    org: 'NTU IM Optimization Lab · Prof. Frank Yeong-Sung Lin',
    period: 'Feb 2026 – present',
    role: 'Project lead (team of six)',
    cover: '/cards/card-deepfake.svg',
    tagline:
      'Cost-aware deepfake forensics: run cheap detectors first and forward only uncertain videos, instead of running every detector on every input.',
    tags: ['Deepfake detection', 'Optimization', 'MILP'],
    metrics: [
      { value: '54%', label: 'lower latency on Celeb-DF v2' },
      { value: '0.3354', label: 'FAR + FRR (vs 0.3519 parallel)' },
      { value: '6.7M', label: 'cascade configurations searched' },
    ],
    problem:
      'No single deepfake detector is reliable across datasets, but running several on every video multiplies cost. How should detectors be ordered, weighted and thresholded so that the system meets an error limit at the lowest latency?',
    approach: [
      'Three frozen detectors (Xception, UCF, SBI) evaluated on FaceForensics++, Celeb-DF v2 and DFDC.',
      'Sequential double-threshold cascade: below L accept as real, above H reject as fake, otherwise pass to the next detector. Order and thresholds are optimized by geometric programming and by an exhaustive histogram-based search.',
      'Parallel weighted fusion as the baseline, with weights and threshold optimized by MILP (HiGHS) using a MIP start, per-sample Big-M and dominance constraints.',
      'All error rates counted video by video and reported on held-out halves.',
    ],
    diagram: `flowchart LR
  V[Video] --> D1[Detector 1]
  D1 -->|score < L₁| R1[Real]
  D1 -->|score ≥ H₁| F1[Fake]
  D1 -->|uncertain| D2[Detector 2]
  D2 -->|score < L₂| R2[Real]
  D2 -->|score ≥ H₂| F2[Fake]
  D2 -->|uncertain| D3[Detector 3<br/>threshold T]
  D3 --> O[Real / Fake]`,
    diagramNote: 'Most videos stop at an early stage, so the slowest detector only sees the hard cases.',
    results: [
      'On Celeb-DF v2 the best cascade reaches FAR + FRR = 0.3354 at 1,234 ms per video, versus 0.3519 at 2,676 ms for MILP-optimal parallel fusion: 54% faster with a lower error.',
      'Multiplying single-detector curves assumes detectors fail independently; measured per video, 11 of 12 such configurations exceeded their predicted FAR, by up to 8.5×.',
      'Thresholds tuned on one half of the data often violate the FAR limit on the other half, so held-out results are reported.',
    ],
    myPart: [
      'Led the six-person team and the cascade design.',
      'Optimized cascade order and dual thresholds; used coarse-to-fine grid search and MILP for parallel fusion.',
    ],
    stack: ['Python', 'PyTorch', 'HiGHS (MILP)', 'Geometric programming', 'NumPy'],
    links: [{ label: 'Repository', href: 'https://github.com/nia1003/deepfake-cascade-fusion' }],
  },
  {
    slug: 'expertpilot',
    name: 'ExpertPilot',
    repo: 'expertpilot',
    org: 'Academia Sinica CITI · Dr. Chiu-Han Hsiao',
    period: 'Jul 2025 – Jan 2026',
    role: 'Research assistant',
    cover: '/cards/card-moe.svg',
    tagline:
      'Reinforcement-learning routing for mixture-of-experts models that penalizes early errors and the errors they propagate down the chain.',
    tags: ['Mixture of experts', 'Reinforcement learning', 'Optimization'],
    metrics: [
      { value: '0.9986', label: 'ROC-AUC (MNIST proof of concept)' },
      { value: '1.87%', label: 'equal error rate' },
    ],
    problem:
      'In a mixture-of-experts system, the router decides which expert sees each input. When experts can pass inputs along a chain, an early mistake costs more than a late one. The router should be trained with that in mind, under cost, latency and error-rate limits.',
    approach: [
      'Shared CNN encoder pre-trained and frozen; only the expert heads are trained, so experts differ only in what they specialize in.',
      'MLP router policy trained with REINFORCE as a single-step contextual bandit.',
      'Sequential variant: each expert accepts or rejects an input with dual confidence thresholds, and expert sequences are selected by dynamic programming under cost, latency and error-rate constraints.',
      'Compared against random routing on accuracy, routing balance (Gini, entropy) and calibration (ECE).',
    ],
    diagram: `flowchart LR
  X[Input] --> E[Shared CNN encoder<br/>frozen]
  E --> R[Router policy<br/>MLP]
  R -->|pick| X1[Expert 1]
  R --> X2[Expert 2]
  R --> X3[Expert k]
  X1 & X2 & X3 --> Y[Prediction]
  Y -.->|reward, early errors<br/>penalized more| R`,
    results: [
      '0.9986 ROC-AUC and 1.87% EER on MNIST in a proof of concept with simulated experts.',
      'Formulated routing as a constrained sequence-optimization problem with dual thresholds and dynamic programming.',
    ],
    myPart: [
      'Developed the RL router and the error-propagation objective.',
      'Co-developed the codebase with Iris Huang.',
    ],
    stack: ['Python', 'PyTorch', 'REINFORCE', 'Dynamic programming'],
    links: [{ label: 'Repository', href: 'https://github.com/nia1003/expertpilot' }],
  },
  {
    slug: 'taide-case-manager',
    name: 'TAIDE Case Manager',
    zh: 'TAIDE 個管師',
    repo: 'taide-case-manager',
    org: 'Academia Sinica CITI × Taichung Veterans General Hospital',
    period: 'Jul 2024 – Jul 2025',
    role: 'Research collaboration · data ingestion and vector search',
    cover: '/cards/card-casemgr.svg',
    tagline:
      'An oncology patient-education assistant that lets case managers retrieve source-traceable answers, and learns from their ratings.',
    tags: ['RAG', 'Healthcare', 'Vector search'],
    metrics: [
      { value: '1,024-d', label: 'Mistral embeddings' },
      { value: '3', label: 'cancer types: breast, lung, colorectal' },
    ],
    problem:
      'Oncology case managers answer the same patient questions again and again. The answers exist in the hospital’s patient-education leaflets, but finding the right passage takes time, and answers must be traceable to a source.',
    approach: [
      'Knowledge base: leaflets split into overlapping chunks, embedded and stored for retrieval; answers generated by TAIDE with a Traditional Chinese prompt.',
      'Feedback store (my part): every rated Q&A turn is chunked, embedded with mistral-embed and upserted into Qdrant with its query, response, sources, rating and timestamp.',
      'Retrieval filters on rating (reward_score above a threshold), so only well-rated answers return as extra context.',
    ],
    diagram: `flowchart LR
  subgraph KB[Knowledge base]
    A[Patient-education PDFs] --> B[Chunk + embed] --> D[(Vector DB)]
  end
  Q[Case manager question] --> F[Retriever]
  D --> F
  F --> G[TAIDE LLM answer]
  G --> H[Staff rating]
  subgraph FS[Feedback store · my part]
    H --> I[Chunk + mistral-embed] --> K[(Qdrant<br/>rating index)]
  end
  K -->|well-rated answers only| F`,
    results: [
      'Case managers can retrieve source-traceable material on breast, lung and colorectal cancer.',
      'Responses are indexed with ratings, sources and timestamps for reuse in future queries.',
    ],
    myPart: [
      'Built the data-ingestion and vector-search module: sentence- and size-based JSON chunking, Mistral embeddings, Qdrant upserts and cosine search with a rating filter.',
    ],
    stack: ['Python', 'Qdrant', 'mistral-embed', 'LangChain', 'TAIDE'],
    links: [{ label: 'Repository', href: 'https://github.com/nia1003/taide-case-manager' }],
  },
  {
    slug: 'ipb',
    name: 'Intelligent Pill Butler',
    zh: 'IPB 智藥管家',
    repo: 'ipb-pill-butler',
    org: 'Coding101 · Silver Medal and Popularity Award',
    period: 'Jan 2024 – Mar 2024',
    role: 'Team lead (team of six)',
    cover: '/cards/card-pillbox.svg',
    tagline:
      'A smart pillbox that sorts and dispenses pills, reminds by voice, and shows caregivers whether each dose was taken.',
    tags: ['Hardware', 'Computer vision', 'Web app'],
    metrics: [
      { value: '70+', label: 'caregivers at the NTUH workshop' },
      { value: 'Silver', label: 'Coding101 + Popularity Award' },
    ],
    problem:
      'Older adults often manage several chronic prescriptions, and missed or wrong doses are common. Caregivers have to plan their own day around someone else’s medication schedule.',
    approach: [
      'A weight platform triggers a camera when one pill lands; a CNN identifies the pill and a motor routes it to its bin.',
      'At dose time a dispensing motor releases the pills, and a second weight sensor logs whether they were picked up.',
      'A Mandarin voice assistant gives reminders and answers questions about doses and side effects.',
      'MedApp, a web app for caregivers, shows prescriptions, dose schedules and retrieval records.',
    ],
    diagram: `flowchart LR
  A[Pill on scale] --> C[Camera + CNN<br/>identify pill]
  C --> D[Motor sorts<br/>into bin]
  D --> E[Dose time:<br/>dispense]
  E --> F[Weight sensor<br/>logs pickup]
  F --> G[MedApp<br/>caregiver dashboard]
  H[Voice assistant] -->|reminds| E`,
    results: [
      'Demonstrated to 70+ caregivers in a two-week hands-on workshop at National Taiwan University Hospital.',
      'Silver Medal and Popularity Award at Coding101; Third Place at the Tunghai University Sustainable Creation Hackathon.',
    ],
    myPart: [
      'Led the team and coordinated hardware–software integration.',
      'Built the MedApp caregiver web app (React, Express, MongoDB, JWT).',
    ],
    stack: ['Python', 'Arduino', 'CNN', 'React', 'Express', 'MongoDB'],
    links: [
      { label: 'Repository', href: 'https://github.com/nia1003/ipb-pill-butler' },
      { label: 'Demo video', href: 'https://youtu.be/XBxOqpzMrxI' },
    ],
  },
  {
    slug: 'foco',
    name: 'FOCO',
    repo: 'foco-app',
    org: 'National Taiwan University · team project',
    period: 'Spring 2026',
    role: 'Team member',
    cover: '/cards/card-foco.svg',
    tagline:
      'A focus-companion mobile app where a virtual pet grows as you complete focus sessions, with reflection prompts and a working-style summary.',
    tags: ['Mobile app', 'Full stack'],
    metrics: [
      { value: 'Expo 54', label: 'React Native app' },
      { value: 'Supabase', label: 'Postgres + edge functions' },
    ],
    problem:
      'Focus timers are easy to start and easy to abandon. FOCO turns "getting things done" into a game and shows people how they actually work.',
    approach: [
      'Each timed session earns XP and levels up a 3D pet rendered with Three.js.',
      'The app records pauses and app switches during a session and asks for a short reflection afterwards.',
      'A Supabase edge function scores each session and updates XP; a read model aggregates focus time, common distractions and a recommended session length.',
    ],
    diagram: `flowchart LR
  U[Focus timer] --> T[Pause + app-switch<br/>tracking]
  T --> Rf[Reflection]
  Rf --> E[Supabase edge function<br/>score + XP]
  E --> DB[(Postgres<br/>sessions)]
  DB --> P[Pet levels up]
  DB --> S[Stats: distractions,<br/>best session length]`,
    results: [
      'Type checks and EAS builds run in GitHub Actions; scoring is tested at the service contract.',
    ],
    myPart: ['Contributed to the app as part of the team; a data-structures analysis of the design is in dsap_final.'],
    stack: ['TypeScript', 'React Native', 'Expo', 'Supabase', 'Three.js'],
    links: [
      { label: 'Repository', href: 'https://github.com/nia1003/foco-app' },
      { label: 'Design analysis', href: 'https://github.com/nia1003/dsap_final' },
    ],
  },
]

export type Publication = {
  title: string
  authors: string
  venue: string
  note: string
  href?: string
}

export const PUBLICATIONS: Publication[] = [
  {
    title: 'Toward Human-Aligned Judgement of Speech Emotion Similarity',
    authors: 'Y.-S. Tsai, …, L.-C. Lee, H.-y. Lee',
    venue: 'ICASSP 2027',
    note: 'Co-author · under review',
  },
  {
    title: 'Assessing the Necessity and Impact of Localized Traditional Chinese Function Calling Benchmarks',
    authors: 'L.-C. Lee, C.-W. Lin, P.-C. Ho, D.-S. Shiu',
    venue: 'ROCLING 2024',
    note: 'First author · pp. 215–220',
    href: 'https://aclanthology.org/2024.rocling-1.26/',
  },
]

export type Role = { org: string; place: string; title: string; period: string; points: string[]; project?: string }

export const EXPERIENCE: Role[] = [
  {
    org: 'NTU Speech Lab',
    place: 'Prof. Hung-yi Lee',
    title: 'Undergraduate Researcher',
    period: 'Feb 2026 – present',
    project: 'second-thoughts',
    points: [
      'Answer revision in speech-language models (Second Thoughts).',
      'Annotations for SES-Bench / SES-Judge, a learned metric for speech emotion similarity (74.96% preference accuracy).',
    ],
  },
  {
    org: 'NTU IM Optimization Lab',
    place: 'Prof. Frank Yeong-Sung Lin',
    title: 'Undergraduate Researcher and Project Lead',
    period: 'Feb 2026 – present',
    project: 'cascadeguard',
    points: ['Cost-aware cascaded deepfake forensics (CascadeGuard).'],
  },
  {
    org: 'Academia Sinica, CITI',
    place: 'Dr. Chiu-Han Hsiao',
    title: 'Research Assistant',
    period: 'Jul 2024 – Jan 2026',
    project: 'expertpilot',
    points: [
      'RL routing for mixture of experts (ExpertPilot).',
      'Data ingestion and vector search for the TAIDE oncology education prototype with Taichung Veterans General Hospital.',
    ],
  },
  {
    org: 'MediaTek Research, Breeze Team',
    place: 'Taipei',
    title: 'Deep Learning Research Intern',
    period: 'May 2024 – Aug 2024',
    points: [
      'Built a Traditional Chinese function-calling benchmark later used to evaluate Breeze 2 (3B and 8B); published as first author at ROCLING 2024.',
      'Found language-dependent differences, e.g. GPT-4o scored 84% in Traditional Chinese vs 78% in English on multiple-function execution.',
    ],
  },
  {
    org: 'NTU AI Applications Club',
    place: 'Taipei',
    title: 'Executive Director',
    period: 'Aug 2024 – present',
    points: [
      'AI literacy workshops on machine learning, RAG and prompting for 100+ participants; collaborations with LINE, ASUS, IBM and MediaTek.',
    ],
  },
  {
    org: 'ClinAI, NTU Creativity and Entrepreneurship Program',
    place: 'Hsinchu',
    title: 'Product and Development Lead',
    period: 'Sep 2023 – Jul 2024',
    points: [
      'Conversational assistant that explains health-screening reports in plain language; requirements from 300+ survey responses and clinic outreach.',
    ],
  },
]

export const AWARDS = [
  { what: 'Second Place, NTUE Entrepreneurship Competition (ClinAI)', when: 'May 2024' },
  { what: 'Silver Medal and Popularity Award, Coding101 (IPB)', when: 'Mar 2024' },
  { what: 'Silver Medal, ATONA Case Competition, Taipei City Government', when: 'Mar 2024' },
  { what: 'Third Place, Smart Healthcare, Tunghai University Sustainable Creation Hackathon', when: 'Dec 2023' },
  { what: 'Academic Award (Top 5%), National Taiwan University', when: 'Fall 2023' },
]

export const SKILLS: [string, string][] = [
  ['Languages', 'Python · C · C++ · TypeScript · JavaScript · SQL'],
  ['Machine learning', 'PyTorch · Hugging Face · scikit-learn · CUDA · OpenCV · librosa · Whisper'],
  ['LLM & optimization', 'LLM-as-a-judge · RAG · Qdrant · MILP · dynamic programming · RL'],
  ['Engineering', 'Linux · Docker · Git · FastAPI · Express · MongoDB · React · Expo · Supabase · Arduino'],
]
