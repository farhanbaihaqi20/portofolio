import type { ExperienceItem } from './types';

export const experience: ExperienceItem[] = [
  {
    id: 'web-developer-projects',
    period: '2025 - Present',
    sortDate: '2026-12-17',
    ongoing: true,
    category: 'Engineering',
    role: 'Web Developer (Independent & Team Projects)',
    organization: 'MyKuliahLife, MindSpace & UNNES Lost & Found',
    summary:
      'Building, securing, and maintaining live web applications for student and campus use with React, Next.js, TypeScript, Supabase (Auth, RLS, Realtime), and Vercel.',
    tags: ['React', 'Next.js', 'TypeScript', 'Supabase RLS', 'PWA'],
  },
  {
    id: 'techcomfest-mindspace',
    period: 'Dec 2026',
    sortDate: '2026-12-12',
    category: 'Competition',
    role: 'Developer, MindSpace: Campus Rhythm',
    organization: 'TECHCOMFEST 2027 (Web Application)',
    summary:
      'Built a student productivity web app with optional daily check-ins, availability mapping, a rule-based schedule recommender with draft accept/reject flows, focus timer, and weekly insights (slices S0-S14 live on Vercel).',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Product Engineering'],
  },
  {
    id: 'hci-panas-research',
    period: 'Nov - Dec 2026',
    sortDate: '2026-12-10',
    category: 'Research',
    role: 'Co-author, HCI Affective Evaluation Study',
    organization: 'HCI Research Group, UNNES',
    summary:
      'Co-authored the research manuscript "Affective Changes During HAUS! App Ordering Tasks: A PANAS Study" with five co-authors, analyzing user affect across 50 participants with the PANAS instrument (unpublished manuscript).',
    tags: ['HCI', 'PANAS', 'UX Evaluation', 'Academic Writing'],
  },
  {
    id: 'stack-2026-hackathon',
    period: 'Nov 2026',
    sortDate: '2026-11-30',
    category: 'Competition',
    role: 'Semifinalist & UI/UX Prototype Contributor (TUNAS)',
    organization: 'STACK 2026 Hackathon · GDGoC ITB (PekalonganTeam)',
    summary:
      'Reached the semifinals with TUNAS, a 14-frame mobile Figma PWA prototype for Posyandu child growth tracking and MPASI feeding guidance for ages 6-23 months.',
    tags: ['Figma', 'Mobile UI', 'Health Tech', 'Prototyping'],
  },
  {
    id: 'networking-systems-coursework',
    period: 'Nov - Dec 2026',
    sortDate: '2026-11-28',
    category: 'Networking & Data',
    role: 'Networking, Security & Database Practicum Projects',
    organization: 'Cisco NetAcad · UNNES Computer Networks & Database Systems',
    summary:
      'Passed the Cisco NetAcad Industrial Networking Essentials Final Exam (86%, 43/50). Configured MikroTik RB951G-2HnD firewall rules (established/related, drop invalid, WAN Winbox block) and Simple Queue bandwidth limits, and built a tested 6-table MariaDB laundry system with stored procedures and triggers.',
    tags: ['MikroTik Firewall', 'Simple Queue', 'Cisco NetAcad', 'MariaDB / SQL'],
  },
  {
    id: 'devxperience-security-intern',
    period: 'Sep - Oct 2026',
    sortDate: '2026-10-18',
    category: 'Internship · Award',
    role: 'Junior IT Security Intern (Excellence & Best Project Award)',
    organization: 'DevXperience 2026 · Codelines UNNES',
    summary:
      'Practiced security fundamentals, Linux log analysis, threat hunting, and VulnLab web vulnerabilities (XSS, SQL injection, IDOR). Earned an individual Certificate of Excellence, won the team Best Project Award in Cyber Security, and presented on XSS at graduation.',
    tags: ['Cyber Security', 'XSS', 'SQL Injection', 'IDOR', 'Linux / WSL'],
  },
];
