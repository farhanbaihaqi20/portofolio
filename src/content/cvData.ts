import type { CvLang } from './types';

export interface CvDocument {
  lang: CvLang;
  fileName: string;
  pdfPath: string;
  ui: {
    langLabel: string;
    pageMeta: string;
    summary: string;
    education: string;
    skills: string;
    experience: string;
    projects: string;
    achievements: string;
    certifications: string;
    languages: string;
    courseworkLabel: string;
    gpaLabel: string;
    downloadBtn: string;
  };
  header: {
    name: string;
    subtitle: string;
    location: string;
    email: string;
    linkedin: { label: string; href: string };
    github: { label: string; href: string };
    website: { label: string; href: string };
  };
  summary: string;
  education: {
    institution: string;
    expected: string;
    degree: string;
    gpa: string;
    coursework: string;
  };
  skills: { label: string; value: string }[];
  experience: {
    title: string;
    period: string;
    bullets: string[];
  }[];
  projects: {
    title: string;
    stack: string;
    period: string;
    bullets: string[];
  }[];
  achievements: {
    title: string;
    period: string;
    bullets: string[];
  }[];
  certifications: string[];
  languages: string;
}

export const cvData: Record<CvLang, CvDocument> = {
  en: {
    lang: 'en',
    fileName: 'Farhan-Baihaqi-CV-EN.pdf',
    pdfPath: '/cv/Farhan-Baihaqi-CV-EN.pdf',
    ui: {
      langLabel: 'English',
      pageMeta: 'EN · 1 PAGE · A4 · ATS',
      summary: 'PROFESSIONAL SUMMARY',
      education: 'EDUCATION',
      skills: 'TECHNICAL SKILLS',
      experience: 'EXPERIENCE',
      projects: 'PROJECTS',
      achievements: 'ACHIEVEMENTS',
      certifications: 'CERTIFICATIONS AND TRAINING',
      languages: 'LANGUAGES',
      courseworkLabel: 'Relevant Coursework',
      gpaLabel: 'GPA',
      downloadBtn: 'Download EN PDF',
    },
    header: {
      name: 'FARHAN BAIHAQI',
      subtitle: 'Computer Science Undergraduate | Web Development and Cyber Security',
      location: 'Semarang, Indonesia',
      email: 'farhanbaihaqi20@students.unnes.ac.id',
      linkedin: {
        label: 'linkedin.com/in/farhanbaihaqi20',
        href: 'https://www.linkedin.com/in/farhanbaihaqi20/',
      },
      github: {
        label: 'github.com/farhanbaihaqi20',
        href: 'https://github.com/farhanbaihaqi20',
      },
      website: {
        label: 'farhanbaihaqi.my.id',
        href: 'https://farhanbaihaqi.my.id',
      },
    },
    summary:
      'Computer Science undergraduate focused on web development and cyber security, with experience building and deploying live web applications for student and campus needs and completing a project-based Junior IT Security internship. Combines practical product development with security awareness, and works effectively both independently and in teams through hands-on projects.',
    education: {
      institution: 'Universitas Negeri Semarang, Semarang, Indonesia',
      expected: 'Expected 2029',
      degree: "Bachelor's Degree in Computer Science",
      gpa: '3.70/4.00',
      coursework: 'Computer Networks, Operating Systems, Algorithm Analysis, Database Systems',
    },
    skills: [
      { label: 'Languages', value: 'JavaScript, Python, C++, SQL, HTML, CSS' },
      { label: 'Web Development', value: 'React, Next.js, Vite, Supabase, MySQL, Progressive Web Apps' },
      { label: 'Cyber Security', value: 'Web application security fundamentals, XSS, SQL Injection, Linux log analysis' },
      { label: 'Tools and Platforms', value: 'Git, GitHub, Linux, WSL, Vercel' },
    ],
    experience: [
      {
        title: 'Junior IT Security Intern, DevXperience 2026, Codelines UNNES',
        period: 'Sep 2026 - Oct 2026',
        bullets: [
          'Analyzed web application vulnerabilities through hands-on labs, including Cross-Site Scripting (XSS) and SQL Injection, and presented the analysis report with the team.',
          'Performed basic threat hunting and Linux log analysis using grep and awk in Windows Subsystem for Linux (WSL).',
          'Earned a Certificate of Excellence as the best participant, while the team received the Best Project Award in Cyber Security.',
        ],
      },
    ],
    projects: [
      {
        title: 'MyKuliahLife',
        stack: 'React, Vite, Supabase, PWA',
        period: 'Sep 2026 - Present',
        bullets: [
          'Independently built and deployed a live student-life Progressive Web App covering academic planning, personal finance, vehicle and fuel tracking, and other personal management needs.',
          'Developed the application end to end, from feature design and database integration to deployment and ongoing iteration.',
        ],
      },
      {
        title: 'MindSpace / Campus Rhythm',
        stack: 'Next.js, Supabase, Vercel',
        period: 'Dec 2026',
        bullets: [
          'Served as the lead developer in a three-person team building a wellbeing-aware student productivity platform with daily check-ins, task management, recommendations, a focus timer, and weekly insights.',
          'Delivered and submitted the live application to the TECHCOMFEST 2027 Web Application competition.',
        ],
      },
      {
        title: 'UNNES Lost & Found',
        stack: 'React, Vite, Supabase',
        period: '2026 - Present',
        bullets: [
          'Led the development of a live campus lost-and-found platform with a public catalog, report codes, blind-test owner verification, and student-only institutional login.',
          'Coordinated development with one teammate who focused on layout and UI/UX improvements, while protecting sensitive user data in public views.',
        ],
      },
    ],
    achievements: [
      {
        title: 'Semifinalist, STACK 2026 Hackathon Competition, GDGoC ITB',
        period: '2026',
        bullets: [
          'Reached the semifinal with TUNAS, a Posyandu prototype for child growth monitoring and complementary-feeding support; contributed to idea documentation and the competition report in a four-person team.',
        ],
      },
    ],
    certifications: [
      'AI Essentials Stage 1 Certified, Action AI, 2026',
      'Gemini Certified Student, Google for Education, 2026, valid through Nov 2029',
      'Self-directed cyber security training through CyLab Security Academy, picoCTF, and OverTheWire Bandit',
    ],
    languages: 'Indonesian: Native | English: Basic',
  },
  id: {
    lang: 'id',
    fileName: 'Farhan-Baihaqi-CV-ID.pdf',
    pdfPath: '/cv/Farhan-Baihaqi-CV-ID.pdf',
    ui: {
      langLabel: 'Bahasa Indonesia',
      pageMeta: 'ID · 1 HAL · A4 · ATS',
      summary: 'RINGKASAN PROFESIONAL',
      education: 'PENDIDIKAN',
      skills: 'KEMAMPUAN TEKNIS',
      experience: 'PENGALAMAN',
      projects: 'PROYEK',
      achievements: 'PRESTASI',
      certifications: 'SERTIFIKASI DAN PELATIHAN',
      languages: 'BAHASA',
      courseworkLabel: 'Mata Kuliah Relevan',
      gpaLabel: 'IPK',
      downloadBtn: 'Download ID PDF',
    },
    header: {
      name: 'FARHAN BAIHAQI',
      subtitle: 'Mahasiswa Computer Science | Pengembangan Web dan Cyber Security',
      location: 'Semarang, Indonesia',
      email: 'farhanbaihaqi20@students.unnes.ac.id',
      linkedin: {
        label: 'linkedin.com/in/farhanbaihaqi20',
        href: 'https://www.linkedin.com/in/farhanbaihaqi20/',
      },
      github: {
        label: 'github.com/farhanbaihaqi20',
        href: 'https://github.com/farhanbaihaqi20',
      },
      website: {
        label: 'farhanbaihaqi.my.id',
        href: 'https://farhanbaihaqi.my.id',
      },
    },
    summary:
      'Mahasiswa Computer Science yang berfokus pada pengembangan web dan cyber security, berpengalaman membangun dan men-deploy aplikasi web live untuk kebutuhan mahasiswa dan kampus serta menyelesaikan project-based internship sebagai Junior IT Security. Menggabungkan pengembangan produk yang praktis dengan kesadaran keamanan, serta terbiasa bekerja secara mandiri maupun dalam tim melalui proyek langsung.',
    education: {
      institution: 'Universitas Negeri Semarang, Semarang, Indonesia',
      expected: 'Perkiraan Lulus 2029',
      degree: 'Sarjana Computer Science',
      gpa: '3,70/4,00',
      coursework: 'Jaringan Komputer, Sistem Operasi, Analisis Algoritma, Sistem Basis Data',
    },
    skills: [
      { label: 'Bahasa Pemrograman', value: 'JavaScript, Python, C++, SQL, HTML, CSS' },
      { label: 'Pengembangan Web', value: 'React, Next.js, Vite, Supabase, MySQL, Progressive Web Apps' },
      { label: 'Cyber Security', value: 'Dasar keamanan aplikasi web, XSS, SQL Injection, analisis log Linux' },
      { label: 'Tools dan Platform', value: 'Git, GitHub, Linux, WSL, Vercel' },
    ],
    experience: [
      {
        title: 'Junior IT Security Intern, DevXperience 2026, Codelines UNNES',
        period: 'Sep 2026 - Okt 2026',
        bullets: [
          'Menganalisis kerentanan aplikasi web melalui lab praktik, termasuk Cross-Site Scripting (XSS) dan SQL Injection, serta mempresentasikan laporan analisis bersama tim.',
          'Melakukan threat hunting dasar dan analisis log Linux menggunakan grep dan awk di Windows Subsystem for Linux (WSL).',
          'Meraih Certificate of Excellence sebagai peserta terbaik, dan tim meraih Best Project Award bidang Cyber Security.',
        ],
      },
    ],
    projects: [
      {
        title: 'MyKuliahLife',
        stack: 'React, Vite, Supabase, PWA',
        period: 'Sep 2026 - Sekarang',
        bullets: [
          'Membangun dan men-deploy secara mandiri Progressive Web App kehidupan mahasiswa yang sudah live, mencakup perencanaan akademik, keuangan pribadi, pencatatan kendaraan dan BBM, serta kebutuhan pengelolaan pribadi lainnya.',
          'Mengembangkan aplikasi secara end to end, mulai dari perancangan fitur dan integrasi basis data hingga deployment dan iterasi berkelanjutan.',
        ],
      },
      {
        title: 'MindSpace / Campus Rhythm',
        stack: 'Next.js, Supabase, Vercel',
        period: 'Des 2026',
        bullets: [
          'Menjadi developer utama dalam tim tiga orang yang membangun platform produktivitas mahasiswa berbasis wellbeing dengan daily check-in, manajemen tugas, rekomendasi, focus timer, dan weekly insight.',
          'Menyelesaikan dan mengirimkan aplikasi live tersebut ke kompetisi Web Application TECHCOMFEST 2027.',
        ],
      },
      {
        title: 'UNNES Lost & Found',
        stack: 'React, Vite, Supabase',
        period: '2026 - Sekarang',
        bullets: [
          'Memimpin pengembangan platform barang hilang dan temuan kampus yang sudah live, dengan katalog publik, kode laporan, verifikasi pemilik melalui Blind Test, dan login khusus akun institusi mahasiswa.',
          'Mengoordinasikan pengembangan bersama satu rekan yang berfokus pada perbaikan layout dan UI/UX, sambil membatasi data sensitif pengguna pada tampilan publik.',
        ],
      },
    ],
    achievements: [
      {
        title: 'Semifinalis STACK 2026 Hackathon Competition, GDGoC ITB',
        period: '2026',
        bullets: [
          'Mencapai semifinal melalui TUNAS, prototipe Posyandu untuk pemantauan pertumbuhan anak dan dukungan MPASI; berkontribusi pada dokumentasi ide dan laporan kompetisi dalam tim empat orang.',
        ],
      },
    ],
    certifications: [
      'AI Essentials Stage 1 Certified, Action AI, 2026',
      'Gemini Certified Student, Google for Education, 2026, berlaku sampai Nov 2029',
      'Pelatihan mandiri cyber security melalui CyLab Security Academy, picoCTF, dan OverTheWire Bandit',
    ],
    languages: 'Indonesia: Native | Inggris: Basic',
  },
};
