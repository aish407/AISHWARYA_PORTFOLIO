export const curatedProfile = {
  name: 'Aishwarya Arjunan',
  role: 'AI & Software Developer',
  availability: 'Open to opportunities',
  headline: ['Exploring AI.', 'Building what’s', 'next.'],
  intro: 'I’m Aishwarya, an aspiring AI and software developer interested in artificial intelligence, machine learning, and deep learning.',
  about: 'I’m interested in building intelligent systems that address real-world problems. My projects explore computer vision, data analysis, and scalable software, with a focus on turning technical ideas into usable experiences.',
  socials: {
    github: 'https://github.com/aish407/',
    linkedin: 'https://www.linkedin.com/in/aishwarya-arjunan-613b0432a/',
    instagram: 'https://www.instagram.com/aishwarya_arjunan/',
    email: 'aishwaryabhavani@gmail.com'
  },
  skills: [
    {name:'Artificial intelligence',group:'AI'}, {name:'Machine learning',group:'AI'},
    {name:'Deep learning',group:'AI'}, {name:'Computer vision',group:'AI'},
    {name:'Python',group:'Languages'}, {name:'Java',group:'Languages'},
    {name:'React',group:'Frontend'}, {name:'Flask',group:'Backend'},
    {name:'SQLite',group:'Data'}, {name:'Git',group:'Tools'}
  ]
};
export const curatedProjects = [
  {
    slug:'crowd-management-intelligence', title:'Crowd Management Intelligence', category:'AI & ML', art:'crowd',
    description:'Computer vision for bus occupancy monitoring and less-crowded travel recommendations.',
    details:'An AI-powered bus crowd monitoring system using YOLOv8 and multi-object tracking to estimate passenger occupancy and reduce duplicate counts. A Flask API and SQLite connect occupancy records with GPS information. The project also explores a multilingual assistant for passenger queries.',
    stack:['YOLOv8','Python','Flask','SQLite'], url:'https://github.com/aish407/Crowd_Analysis_in_BUS'
  },
  {
    slug:'urbansense-ai', title:'UrbanSense AI Intelligence', category:'AI & ML', art:'urban',
    description:'An urban intelligence concept exploring AI-assisted monitoring and city insights.',
    details:'An AI intelligence project focused on exploring how urban data can support better understanding of city conditions. The project highlights the potential of intelligent monitoring and accessible visual insights.',
    stack:['AI','Urban intelligence','Analytics']
  },
  {
    slug:'cachekart', title:'CacheKart', category:'Systems', art:'cache',
    description:'A Java caching project comparing LRU and LFU eviction with TTL and live metrics.',
    details:'A dependency-free Java caching project with a thread-safe generic cache, per-entry time-to-live, and LRU and LFU eviction policies. Its dashboard compares both policies using the same request traces and displays hits, misses, evictions, and expirations.',
    stack:['Java','Caching','LRU / LFU'], url:'https://github.com/aish407/HackForge_ai_Project'
  },
  {
    slug:'moviqsense', title:'MovIqSense', category:'AI & ML', art:'mobility',
    description:'AI-assisted road monitoring using vehicle cameras as mobile sensing units.',
    details:'A road intelligence platform that explores how participating vehicles can detect road users and road defects using Ultralytics YOLO and a road damage model. Location-based insights are presented through driver and government GIS dashboards.',
    stack:['Python','YOLO','Computer vision','GIS'], url:'https://github.com/aish407/SIH_PROJECT'
  },
  {
    slug:'ai-data-analyst', title:'AI Data Analyst', category:'AI & ML', art:'data',
    description:'Natural-language analysis of uploaded CSV and Excel datasets.',
    details:'A Streamlit application for asking questions about tabular data. It combines Pandas and DuckDB with OpenRouter and DeepSeek integration to support AI-assisted analysis.',
    stack:['Python','Streamlit','DuckDB','DeepSeek'], url:'https://github.com/aish407/AI_DATA_ANALYST-v1'
  },
  {
    slug:'syncshield', title:'SyncShield', category:'Software', art:'sync',
    description:'A preview-first SaaS prototype for reviewing ERP customer-data changes.',
    details:'A locally hosted ERP synchronization preview prototype that validates incoming customer records, compares changes, and previews proposed operations. It also explores workspace isolation, usage tracking, and processing history.',
    stack:['Python','SaaS','Data validation'], url:'https://github.com/aish407/UC-02-ERP_Synchronisation_preivew_SaaS_SyncSheild'
  },
  {
    slug:'zenova', title:'Zenova', category:'AI & ML', art:'wellbeing',
    description:'An AI-oriented mental wellbeing application with mood and wellness views.',
    details:'A mental wellbeing software project exploring conversational support and views for mood, sleep, and stress. The repository includes components for chat, dashboards, reports, and data storage.',
    stack:['Python','Streamlit','AI'], url:'https://github.com/aish407/Zenova-Mental_healthCareAI'
  },
  {
    slug:'kabadi-setu', title:'KabadiSetu', category:'Software', art:'recycle',
    description:'A recycling transaction prototype with image-based motor detection.',
    details:'A working prototype for collector and recycler transaction handoffs. The application stores transactions in SQLite and exposes an image detection endpoint using a supplied motor detection model.',
    stack:['Python','SQLite','Computer vision'], url:'https://github.com/aish407/SIH-PROJECT-2026'
  }
];
