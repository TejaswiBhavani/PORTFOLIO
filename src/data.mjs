// All personal content lives here. Edit this file, then run: node src/build.mjs
export const SITE = 'https://tejaswibhavani.vercel.app';

export const ME = {
  name: 'Tejaswi Bhavani Hari',
  first: 'Tejaswi',
  role: 'Full-stack developer and B.Tech IT student',
  photo: '', // save photo.jpg in assets/img/, then write '/assets/img/photo.jpg'
  resume: '', // save resume.pdf in assets/, then write '/assets/resume.pdf'
  email: 'tejaswibhavanih36@gmail.com',
  github: 'https://github.com/TejaswiBhavani',
  linkedin: 'https://www.linkedin.com/in/tejaswibhavanih/',
  city: 'Hyderabad, India',
};

const gh = (repo) => `${ME.github}/${repo}`;

export const PROJECTS = [
  { name: 'AI-Based Personalized Learning System', year: 2026, tags: ['Full stack', 'AI and data'], img: 'learning', live: 'https://autolearnai.web.app', code: gh('AI-Based-Personalized-Learning-System'),
    text: 'An AI tutor that writes lessons at your level, quizzes you and checks how you feel. Reinforcement learning over a map of topics picks what to study next, and Study Buddy turns a PDF or your notes into a quiz. Needs a free account, and the first load can take a minute.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Python', 'Flask', 'PostgreSQL', 'Firebase', 'Gemini API', 'Docker'] },
  { name: 'Candidate Profile Transformer', year: 2026, tags: ['Full stack', 'AI and data'], img: 'candidate', live: 'https://candidate-profile-transformer-pi.vercel.app', code: gh('Candidate-Profile-Transformer'),
    text: 'Merges a résumé, a spreadsheet and a LinkedIn profile into one candidate profile. Every value shows its source and a confidence score, and in a true tie the field is left empty instead of guessing.',
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'Gemini API', 'pytest'] },
  { name: 'CloudNet Monitor', year: 2025, tags: ['Full stack'], img: 'cloudnet', live: 'https://cloudnet-monitor.onrender.com', code: gh('cloudnet-monitor'),
    text: 'Watches the devices on a network over SNMP and shows them on a live map. When something breaks, it warns you and names the device that caused it. Choose Explore the demo to break a simulated network yourself. The first load can take a minute.',
    tech: ['JavaScript', 'Express', 'React', 'TypeScript', 'D3', 'PostgreSQL', 'Docker'] },
  { name: 'LoanPredict', year: 2025, tags: ['Full stack', 'AI and data'], img: 'loan', live: 'https://loanpredict-sevf.onrender.com', code: gh('loan-default-detection'),
    text: 'Estimates the chance that a loan will not be repaid and shows what moved the estimate. The model learned from real Lending Club loans and was tested on 730,599 it had never seen. Try it as a guest, no account needed. The first load can take a minute.',
    tech: ['Python', 'FastAPI', 'LightGBM', 'scikit-learn', 'pandas', 'PostgreSQL', 'React', 'TypeScript', 'Docker'] },
  { name: 'Sulabh', year: 2025, tags: ['Full stack', 'Community'], img: 'sulabh', live: 'https://sulabh-exp.vercel.app/', code: gh('sulabh-exp'),
    text: 'A place for citizens to file complaints and track what happens to them, in English and six Indian languages. The live version runs in demo mode.',
    tech: ['Java', 'Spring Boot', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Maven', 'Docker'] },
  { name: 'LitasDark', year: 2024, tags: ['Browser tools'], img: 'litasdark', live: 'https://litasdark.vercel.app/',
    text: 'PDF tools that run in the browser: dark mode, merge, split, compress and metadata removal. Your files are never uploaded.',
    tech: ['JavaScript', 'HTML', 'CSS'] },
  { name: 'Dots', year: 2025, team: true, tags: ['Full stack', 'AI and data', 'Community'], img: 'dots', live: 'https://dotss-nine.vercel.app/', code: gh('Dotss'),
    text: 'A marketplace linking Indian artisans with buyers. Sellers get an AI helper that drafts listings and captions.',
    tech: ['Astro', 'React', 'TypeScript', 'Tailwind CSS', 'Firebase', 'Gemini API'] },
  { name: 'EVStockMaster', year: 2025, team: true, tags: ['Full stack', '3D'], img: 'evstock', live: 'https://ev-stock-master.vercel.app', code: gh('EVStockMaster'),
    text: 'Inventory for electric vehicle makers, with a 3D car you can click to look up parts.',
    tech: ['React', 'JavaScript', 'Three.js', 'D3', 'Tailwind CSS', 'Firebase', 'Python', 'Docker'] },
  { name: 'NexCos', year: 2025, tags: ['Community'], img: 'nexcos', live: 'https://nexcos.vercel.app/', code: gh('NEXCOS1'),
    text: 'Neighbours lend tools, share alerts and organise help before an emergency.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Firebase'] },
  { name: 'Company Research Agent', year: 2026, tags: ['Full stack', 'AI and data'], code: gh('company-Research-plan'),
    text: 'Chat with an agent that researches a company and drafts an account plan you can edit.',
    tech: ['TypeScript', 'Express', 'React', 'Tailwind CSS', 'Gemini API'] },
];

// [name, icon file in src/icons]. Project counts are worked out from PROJECTS.
export const SKILLS = {
  Languages: [['Java', 'openjdk'], ['Python', 'python'], ['TypeScript', 'typescript'], ['JavaScript', 'javascript'], ['C', 'c']],
  Frontend: [['React', 'react'], ['HTML', 'html5'], ['CSS', 'css3'], ['Tailwind CSS', 'tailwindcss'], ['Three.js', 'threedotjs'], ['Astro', 'astro'], ['D3', 'd3dotjs']],
  Backend: [['Spring Boot', 'springboot'], ['FastAPI', 'fastapi'], ['Flask', 'flask'], ['Express', 'express']],
  'Data and AI': [['PostgreSQL', 'postgresql'], ['Firebase', 'firebase'], ['Supabase', 'supabase'], ['scikit-learn', 'scikitlearn'], ['pandas', 'pandas'], ['Gemini API', 'googlegemini']],
  Tools: [['Git', 'git'], ['Docker', 'docker'], ['Maven', 'apachemaven'], ['JUnit', 'junit5'], ['pytest', 'pytest'], ['Vercel', 'vercel']],
};

// Dates come from the public GitHub repositories.
export const JOURNEY = [
  ['2023', 'Started my B.Tech', 'Information Technology at the Institute of Aeronautical Engineering, Hyderabad.'],
  ['2024', 'First websites', 'Plain HTML, CSS and JavaScript: my first portfolio and the first version of LITAS, a dark mode converter for PDFs.'],
  ['Early 2025', 'React and TypeScript', 'NexCos, an app for neighbours to share tools and alerts.'],
  ['Late 2025', 'Full stack and teamwork', 'Sulabh with Spring Boot, Dots and EVStockMaster with a team, and a loan risk model in Python.'],
  ['2026', 'AI with guard rails', 'Candidate Profile Transformer, where fixed rules decide the facts and AI only writes the summary.'],
];

export const INTERESTS = [
  ['Tools for communities', 'Complaint tracking, sharing between neighbours and a market for artisans. I like software that helps people nearby.', ['Sulabh', 'NexCos', 'Dots']],
  ['AI you can check', 'I use AI where it helps, and keep it away from decisions that need a clear reason.', ['Candidate Profile Transformer', 'Company Research Agent']],
  ['3D on the web', 'A car you can click to look up parts, and the desk on my home page.', ['EVStockMaster']],
];
