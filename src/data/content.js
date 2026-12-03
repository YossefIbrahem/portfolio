// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: 'Youssef Ibrahem',
  email: 'youssefibrahem042@gmail.com',
  github: 'https://github.com/YossefIbrahem',
  linkedin: 'https://www.linkedin.com/in/youssef-ibrahem-6bb56223b/',
  huggingface: 'https://huggingface.co/YoussefIbrahem0',
  roles: ['Machine Learning Engineer', 'Data Scientist', 'Co-Founder @ Kexalo', 'Full-stack AI Builder'],
};

export const heroStats = [
  { value: 27361, format: 'k', label: 'real listings modelled' },
  { value: 12, suffix: '+', label: 'projects shipped' },
  { value: 13, label: 'algorithms benchmarked per task' },
  { value: 99.75, decimals: 2, suffix: '%', label: 'best test accuracy' },
];

export const marquee = ['PyTorch', 'U-Net', 'DeepLabV3+', 'Expo', 'NestJS', 'Three.js', 'scikit-learn', 'XGBoost', 'LightGBM', 'pandas', 'Hugging Face', 'FastAPI', 'Next.js', 'Gradio', 'SVR', 'GridSearchCV', 'SMOTE', 'PostgreSQL', 'NumPy', 'Seaborn'];

// Egypt house prices — 5-fold CV results: [name, train R², CV R²]
export const modelRace = [
  ['SVR', 0.730, 0.675], ['XGBoost', 0.744, 0.668], ['Random Forest', 0.942, 0.665], ['LightGBM', 0.705, 0.663],
  ['Extra Trees', 0.985, 0.649], ['KNN', 0.754, 0.628], ['Ridge', 0.623, 0.612], ['Linear Reg.', 0.623, 0.612],
  ['Gradient Boost', 0.621, 0.608], ['ElasticNet', 0.605, 0.599], ['Lasso', 0.595, 0.590], ['AdaBoost', 0.432, 0.426],
  ['Decision Tree', 0.985, 0.396],
];

const repo = 'https://github.com/YossefIbrahem/NTI-Machine-Learning/tree/main';

export const filters = [
  ['all', 'All'], ['live', 'Live apps'], ['reg', 'Regression'], ['cls', 'Classification'], ['dl', 'Deep learning'], ['full', 'Products & full-stack'],
];

export const projects = [
  {
    id: 'diabetes', tags: ['live', 'cls'], num: 'TASK 05', badge: { text: 'Live', live: true },
    title: 'Diabetes Prediction', image: 'assets/diabetes-app.jpg',
    text: 'A screening aid built from lab results. A depth-2 tree recovered the medical rule (HbA1c ≤ 6.05, sugar ≤ 140.5), and the final model never misses a diabetic patient.',
    stats: [['99.75%', 'Accuracy'], ['0.992', 'F1 macro'], ['1.00', 'Recall']],
    model: 'LogisticRegression', link: { href: 'https://huggingface.co/spaces/YoussefIbrahem0/diabetes-prediction', label: 'Open app' },
  },
  {
    id: 'student', tags: ['live', 'reg'], num: 'TASK 03', badge: { text: 'Live', live: true },
    title: 'Student Performance', image: 'assets/student-app.jpg',
    text: 'Predicts a 10–100 performance index from study habits. The JS port matches Python on all 64,800 slider combinations, with a largest difference of 3e-14.',
    stats: [['0.989', 'Test R²'], ['1.65', 'MAE (points)'], ['94%', 'within ±4']],
    model: 'Ridge', link: { href: 'https://huggingface.co/spaces/YoussefIbrahem0/student-performance-prediction', label: 'Open app' },
  },
  {
    id: 'edupulse', tags: ['full'], num: 'TEAM · SAAS', badge: { text: 'Full-stack' }, art: 'pulse',
    title: 'EduPulse AI',
    text: 'Real-time lecture intelligence for professors: face-recognition attendance, live emotion detection, at-risk student prediction and AI-generated PDF reports. Built by a team of 5 in two weeks.',
    stats: [['27k+', 'Emotion records'], ['2 wks', 'Idea → product']],
    model: 'Next.js · FastAPI · BART', link: { href: 'https://www.linkedin.com/feed/update/urn:li:activity:7460775337627418624/', label: 'Read more' },
  },
  {
    id: 'stroke', tags: ['cls'], num: 'TASK 01', badge: { text: 'Imbalanced · SMOTE' }, art: 'roc',
    title: 'Stroke Prediction',
    text: 'Only 4.9% of patients have a stroke. With SMOTE inside an imblearn pipeline (no leakage) and a recall-first threshold, the model catches 41 of 50 stroke cases.',
    stats: [['0.84', 'ROC-AUC'], ['0.82', 'Recall'], ['11', 'Models']],
    model: 'LogisticRegression', link: { href: `${repo}/Task01_Stroke_Dataset`, label: 'Code' },
  },
  {
    id: 'rent', tags: ['reg'], num: 'TASK 02', badge: { text: 'Regression' }, art: 'scatter',
    title: 'House Rent · India',
    text: 'Monthly rent across 6 Indian cities. I parsed "3 out of 5" floor text into features, used a log target (skewness 21.4), and tuned Gradient Boosting to the top spot.',
    stats: [['0.83', 'Test R²'], ['22%', 'Median error'], ['13', 'Models']],
    model: 'GradientBoosting', link: { href: `${repo}/Task02_House_Rent`, label: 'Code' },
  },
  {
    id: 'segments', tags: ['cls'], num: 'TASK 04', badge: { text: 'Multiclass' }, art: 'clusters',
    title: 'Customer Segmentation',
    text: 'Assigns new car-company customers to segments A–D. I caught that the "official" Test.csv labels didn\'t follow the training pattern and built a proper stratified evaluation instead.',
    stats: [['0.80', 'ROC-AUC'], ['0.54', 'Acc. (vs 0.25)'], ['11', 'Models']],
    model: 'LightGBM', link: { href: `${repo}/Task04_Customer_Segmentation`, label: 'Code' },
  },
  {
    id: 'qrgate', tags: ['full'], num: 'KEXALO · PRODUCT', badge: { text: 'Proven on hardware', live: true }, art: 'qr',
    title: 'QR-Gate',
    text: 'Guest entry by QR code for residential compound gates. Residents create one-time passes in a mobile app, and a Python gate agent speaks the controller\'s RS-485 protocol natively (no vendor DLL), checks each pass with the backend, and fires the relay.',
    stats: [['NestJS', 'Backend'], ['Expo', 'Resident app'], ['RS-485', 'Gate link']],
    model: 'TypeORM · Postgres · Python', pill: 'Private',
  },
  {
    id: 'rescue', tags: ['dl'], num: 'GRADUATION · TEAM', badge: { text: 'In progress', amber: true }, art: 'rescue',
    title: 'RescueVision',
    text: 'A multimodal deep-learning system for post-disaster damage assessment from satellite and UAV imagery: building and damage segmentation, Siamese change detection, DINOv2 damage classification, flood mapping and safer rescue-route planning.',
    stats: [['xBD', '+ FloodNet'], ['6', 'Model families']],
    model: 'U-Net · SegFormer · DINOv2', pill: 'Coming soon',
  },
  {
    id: 'slaezy', tags: ['full'], num: 'WEB · TEAM', badge: { text: 'Live', live: true }, art: 'waves',
    title: 'Slaezy',
    text: 'A website for a digital-products agency, with WebGL shaders, a 3D scene and GSAP scroll choreography on the front end, plus an Express backend and an admin dashboard for managing content.',
    stats: [['R3F', '3D / shaders'], ['GSAP', 'Motion'], ['Node', 'Backend']],
    model: 'React · Three.js · Express', link: { href: 'https://youssef-slaezy.vercel.app', label: 'Visit' },
  },
];

export const studyGuides = [
  { title: 'Pixel Study Guide', sub: 'Digital Image Processing · interactive demos', href: 'https://dip-study-guide-psi.vercel.app' },
  { title: 'CCS4306 Study Guide', sub: 'Structure of Programming Languages', href: 'https://ccs4306-study-guide.vercel.app' },
  { title: 'ES Study Atlas', sub: 'Embedded Systems', href: 'https://embdedd.vercel.app' },
];

export const processSteps = [
  ['Clean', 'Fix types, merge labels, drop duplicates, find fake values.', 'M3 6h18M6 12h12M10 18h4'],
  ['Explore', 'EDA, skewness, t-tests, chi-square, ANOVA.', 'M4 20V10M10 20V4M16 20v-7M22 20H2'],
  ['Engineer', 'Domain features, outliers learned from train only.', 'M12 3v18M3 12h18M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0'],
  ['Pipeline', 'ColumnTransformer, so there is zero data leakage.', 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 17.5h7M17.5 14v7'],
  ['Benchmark', '11–13 models, k-fold CV, GridSearch the top 3.', 'M12 2l3 7 7 .5-5.5 4.5L18 21l-6-4-6 4 1.5-7L2 9.5 9 9z'],
  ['Ship', 'Test once, then deploy with Gradio or in-browser JS.', 'M5 12l5 5L20 7'],
];

export const experience = [
  {
    when: 'JAN 2026 — PRESENT', title: 'Co-Founder', org: 'Kexalo · Cairo, Egypt · Hybrid',
    text: 'Co-founding and building Kexalo full-time, covering product, engineering and AI.',
    bullets: ['Shipped QR-Gate, a guest QR entry system for compound gates, proven end to end on real gate hardware'],
    chips: ['NestJS', 'Expo', 'Python', 'IoT / RS-485'],
  },
  {
    when: '2026', title: 'Machine Learning for Data Analysis', org: 'NTI · National Telecommunication Institute',
    bullets: [
      '5 end-to-end ML tasks plus a final project, each benchmarking 11–13 models',
      '3 models deployed as free, in-browser web apps on Hugging Face Spaces',
      'Final project: Egypt house price prediction from 27k+ real listings',
    ],
    chips: ['scikit-learn', 'XGBoost', 'LightGBM', 'imblearn', 'Gradio'],
  },
  {
    when: 'TEAM PROJECT', title: 'EduPulse AI: Full-stack Engineer', org: '5-person team · 2-week build',
    text: 'A SaaS platform giving lecturers real-time visibility into engagement, confusion and attendance, with role-based dashboards, analytics and AI-generated reports.',
    chips: ['Next.js 16', 'React 19', 'FastAPI', 'Prisma', 'PostgreSQL', 'HF BART'],
  },
  {
    when: 'EDUCATION · ONGOING', title: 'Arab Academy for Science, Technology & Maritime Transport', org: 'AASTMT · Egypt',
    text: 'Computer science coursework including Digital Image Processing, Embedded Systems and Programming Languages. My graduation project is RescueVision. I also completed DEPI (Digital Egypt Pioneers Initiative) and Udemy data science tracks.',
  },
];

export const skills = [
  { title: 'ML & Deep Learning', icon: 'M6 6m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M18 6m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M12 18m-2.5 0a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0-5 0M8 7.5l3 8.5M16 7.5l-3 8.5M8.5 6h7',
    items: ['scikit-learn', 'PyTorch', 'U-Net', 'DeepLabV3+', 'Segmentation', 'XGBoost', 'LightGBM', 'SVR / SVM', 'SMOTE', 'GridSearchCV'] },
  { title: 'Data Analysis', icon: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    items: ['Python', 'pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'SciPy stats', 'R / Shiny', 'EDA', 'Feature engineering'] },
  { title: 'Web, Mobile & APIs', icon: 'M3 4h18v14H3zM8 21h8M7 9l3 3-3 3M13 15h4',
    items: ['Next.js', 'React', 'Expo / React Native', 'Three.js', 'GSAP', 'FastAPI', 'NestJS', 'Node.js', 'TypeScript', 'PostgreSQL'] },
  { title: 'MLOps & Tools', icon: 'M12 2l9 5v10l-9 5-9-5V7zM12 22V12M21 7l-9 5-9-5',
    items: ['Hugging Face', 'Gradio', 'Kaggle GPUs', 'Docker', 'Vercel', 'Git & GitHub', 'Jupyter', 'Model export to JS'] },
];
