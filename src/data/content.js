import sortingVisualizer from '../assets/sorting-visualizer.png'
import cyberSecurity from '../assets/cybersecurity.png'

export const navItems = ['about', 'skills', 'projects', 'journey', 'contact']

export const skills = [
  { title: 'Languages', items: ['Java', 'Python', 'C++', 'C', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Frameworks & Libraries', items: ['React', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'] },
  { title: 'Database & Core', items: ['MySQL', 'Data Structures & Algorithms', 'DBMS', 'Operating Systems'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Canva'] },
]

export const projects = [
  {
    number: '01',
    title: 'Global Cybersecurity Threat Analysis',
    role: 'Team Lead',
    description: 'Led a four-member team to uncover cyber-risk patterns, attack trends, and financial impact across global threat data from 2015-2024.',
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter'],
    accent: 'purple',
    image: cyberSecurity,
    github:'https://github.com/guptamansi27/-Global-Cybersecurity-Threat-Analysis-Visualization-.git',
    live:'https://global-cybersecurity-threat-analysis.netlify.app/'
  },
  {
    number: '02',
    title: 'SmartConvoy: Suez Canal Scheduling',
    description: 'Built a data-driven ship scheduling system that optimizes convoy formation, transit planning, and traffic management through automation.',
    tech: ['Python', 'Data Processing', 'Visualization'],
    accent: 'pink',
    github:'https://github.com/guptamansi27/SmartConvoy-Optimized-Ship-Scheduling-for-Suez-Canal--Traffic.git'
  },
  {
    number: '03',
    title: 'Sorting Visualizer',
    description: 'Created an interactive web experience that turns sorting algorithms into intuitive, real-time animated visualizations.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    accent: 'blue',
    image: sortingVisualizer,
    github: 'https://github.com/guptamansi27/Sorting-Visualizer-main',
    live: 'https://visual-sort-ease.netlify.app/',
  },
]

export const education = [
  { year: '2025 - 2028', title: 'Master of Computer Applications', place: 'National Institute of Technology, Kurukshetra', score: '9.70 SGPA' },
  { year: '2022 - 2025', title: 'B.Sc. Computer Applications', place: "St. Xavier's College, Ranchi", score: '9.08 CGPA' },
  { year: '2021', title: 'Class XII', place: 'Ursuline Inter College', score: '83.2%' },
  { year: '2019', title: 'Class X', place: 'Saraswati Vidya Mandir, Khalari', score: '88.4%' },
]

export const achievements = [
  { value: '597', label: 'All India Rank', detail: 'NIMCET 2025' },
  { value: '9.70', label: 'MCA SGPA', detail: 'Semester 1' },
  { value: '3', suffix: '+', label: 'Major Projects', detail: 'Built & led' },
  { value: '7', suffix: '+', label: 'Certifications', detail: 'IBM, Google & more' },
]

export const leadership = [
  { title: 'Student Council Member', place: 'NIT Kurukshetra', date: '2025 - Present', text: 'Representing student interests and coordinating with administration on academic and welfare matters.' },
  { title: 'Member', place: 'MExpert Technical Society', date: '2025 - Present', text: 'Contributing to Techspardha through event coordination and technical community engagement.' },
  { title: 'Member', place: "Rotaract Club, St. Xavier's College", date: '2023 - 2025', text: 'Served the community for two years while developing leadership, empathy, and teamwork.' },
]

export const certificates = [
  { title: 'Artificial Intelligence Fundamentals', issuer: 'IBM', date: 'Jan 2026' },
  { title: 'Build with AI: Workshop Edition', issuer: 'Google Developer Group Ranchi', date: 'Apr 2025' },
  { title: 'Python', issuer: 'OneRoadmap', date: 'Aug 2025' },
  { title: 'C Programming Basics', issuer: 'Simplilearn', date: 'Jun 2025' },
  { title: 'Web Development', issuer: 'Lifetech Software', date: 'Jun 2025' },
  { title: 'Striving Rotaractor', issuer: "Rotaract Club of St. Xavier's College", date: 'Jun 2024' },
  { title: 'Service for 2 years', issuer: "Rotaract Club of St. Xavier's College", date: 'Jun 2024' },
]
