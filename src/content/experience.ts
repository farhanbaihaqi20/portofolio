import type { ExperienceItem } from './types';

export const experience: ExperienceItem[] = [
  {
    id: 'web-developer-projects',
    period: '2025 — Present',
    sortDate: '2026-12-17',
    ongoing: true,
    category: 'Engineering',
    role: 'Web Developer (Independent & Team Projects)',
    organization: 'MyKuliahLife, MindSpace & UNNES Lost & Found',
    summary:
      'Building, security-hardening, and maintaining live web applications for real student and campus workflows using React, Next.js, TypeScript, Supabase (Auth, RLS, Realtime), and Vercel.',
    tags: ['React', 'Next.js', 'TypeScript', 'Supabase RLS', 'PWA'],
  },
  {
    id: 'techcomfest-mindspace',
    period: 'Dec 2026',
    sortDate: '2026-12-12',
    category: 'Competition',
    role: 'Developer — MindSpace / Campus Rhythm',
    organization: 'TECHCOMFEST 2027 (Web Application)',
    summary:
      'Engineered a wellbeing-aware student productivity web platform featuring voluntary daily check-ins, availability mapping, a rule-based schedule recommendation engine with draft accept/reject states, focus timer, and weekly insights (slices S0–S14 deployed live on Vercel).',
    tags: ['Next.js', 'TypeScript', 'Supabase', 'Product Engineering'],
  },
  {
    id: 'hci-panas-research',
    period: 'Nov — Dec 2026',
    sortDate: '2026-12-10',
    category: 'Research',
    role: 'Co-author — HCI Affective Evaluation Study',
    organization: 'HCI Research Group, UNNES',
    summary:
      'Co-authored the research manuscript "Affective Changes During HAUS! App Ordering Tasks: A PANAS Study" alongside five co-authors, evaluating emotional responses across 50 participants using the PANAS instrument (unpublished research manuscript).',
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
      'Reached the semifinals with TUNAS, a 14-frame mobile Figma PWA prototype for Posyandu child growth tracking and complementary-feeding (MPASI) decision support for ages 6–23 months.',
    tags: ['Figma', 'Mobile UI', 'Health Tech', 'Prototyping'],
  },
  {
    id: 'networking-systems-coursework',
    period: 'Nov — Dec 2026',
    sortDate: '2026-11-28',
    category: 'Networking & Data',
    role: 'Networking, Security & Database Practicum Projects',
    organization: 'Cisco NetAcad · UNNES Computer Networks & Database Systems',
    summary:
      'Passed Cisco NetAcad Industrial Networking Essentials Final Exam (86%, 43/50); configured MikroTik RB951G-2HnD firewall filters (established/related, drop invalid, WAN Winbox block) and Simple Queue bandwidth limits; built and verified a 6-table MariaDB laundry system with stored procedures and triggers.',
    tags: ['MikroTik Firewall', 'Simple Queue', 'Cisco NetAcad', 'MariaDB / SQL'],
  },
  {
    id: 'devxperience-security-intern',
    period: 'Sep — Oct 2026',
    sortDate: '2026-10-18',
    category: 'Internship · Award',
    role: 'Junior IT Security Intern (Certificate of Excellence & Best Project Award)',
    organization: 'DevXperience 2026 · Codelines UNNES',
    summary:
      'Trained in cyber security fundamentals, Linux log analysis, threat hunting, and VulnLab web vulnerabilities (XSS, SQL injection, IDOR). Received an individual Certificate of Excellence, earned the team Best Project Award in Cyber Security, and presented on XSS at graduation.',
    tags: ['Cyber Security', 'XSS', 'SQL Injection', 'IDOR', 'Linux / WSL'],
  },
];
