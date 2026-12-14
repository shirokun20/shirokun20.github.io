export interface CvLink {
  label: string;
  shortLabel?: string;
  href: string;
}

export interface CvSkillGroup {
  category: string;
  items: string;
}

export interface CvExperience {
  role: string;
  company: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface CvProject {
  name: string;
  group: 'enterprise' | 'public';
  description: string;
  stack: string;
  links?: CvLink[];
}

export interface CvEducationItem {
  degree: string;
  institution: string;
  period: string;
  detail?: string;
}

export interface CvLanguageItem {
  name: string;
  proficiency: string;
}

export interface CvData {
  name: string;
  title: string;
  location: string;
  contactLinks: CvLink[];
  summary: string;
  skills: CvSkillGroup[];
  experience: CvExperience[];
  projects: CvProject[];
  education: CvEducationItem[];
  languages: CvLanguageItem[];
}

/**
 * Sanitized public CV model sourced from CV_Muhammad_Khoirul_Anam.md and
 * existing verified portfolio facts (About.tsx, Projects.tsx).
 * Contains only public Gmail and public links.
 */
export const CV_DATA: CvData = {
  name: 'Muhammad Khoirul Anam',
  title: 'Flutter & Mobile App Developer',
  location: 'West Java, Indonesia',
  contactLinks: [
    {
      label: 'khoirul.20998@gmail.com',
      shortLabel: 'khoirul.20998@gmail.com',
      href: 'mailto:khoirul.20998@gmail.com',
    },
    {
      label: 'linkedin.com/in/asix20998',
      shortLabel: 'LinkedIn',
      href: 'https://www.linkedin.com/in/asix20998',
    },
    {
      label: 'github.com/shirokun20',
      shortLabel: 'GitHub',
      href: 'https://github.com/shirokun20',
    },
    {
      label: 'shirokun20.github.io',
      shortLabel: 'Portfolio',
      href: 'https://shirokun20.github.io',
    },
  ],
  summary:
    'Software developer with 8+ years of experience, including 5+ years in mobile development. Specializes in Flutter for Android and iOS, REST API integration, and enterprise application maintenance. Combines mobile and full-stack experience with open-source software development. Open to remote and freelance projects.',
  skills: [
    {
      category: 'Mobile',
      items: 'Flutter (Android & iOS), Dart, Kotlin, Swift, React Native',
    },
    {
      category: 'Architecture & APIs',
      items:
        'Clean Architecture, BLoC/Cubit, GetX, RxDart, MVC, GetIt, GoRouter, Dio, RESTful APIs, Firebase Messaging, SQLite',
    },
    {
      category: 'Full-stack & delivery',
      items: 'PHP, Laravel, Java, JavaScript, React, TypeScript, Git, Azure DevOps, Codemagic, CI/CD',
    },
  ],
  experience: [
    {
      role: 'Application Developer',
      company: 'PT. Prawathiya Karsa Pradiptha',
      location: 'Bekasi Regency',
      period: 'Feb 2024 – Present',
      highlights: [
        'Develop and maintain SEMA and SMART enterprise Flutter apps across employee operations and field payment collection workflows.',
        'Resolve production defects, upgrade Flutter SDK and package dependencies, and improve app stability and compatibility.',
      ],
    },
    {
      role: 'Medior Mobile Developer',
      company: 'Radya Labs Teknologi',
      location: 'Bandung, West Java',
      period: 'Sep 2022 – Dec 2023',
      highlights: [
        'Contributed to mobile application delivery, architecture, and performance improvements across multiple platforms.',
        'Mentored junior developers, conducted code reviews, and applied mobile architecture best practices.',
      ],
    },
    {
      role: 'Junior Mobile Developer',
      company: 'Radya Labs Teknologi',
      location: 'Bandung, West Java',
      period: 'Sep 2021 – Sep 2022',
      highlights: [
        'Implemented mobile features using Kotlin, Flutter, and React Native under Agile development practices.',
        'Applied reusable code and design patterns across mobile application builds.',
      ],
    },
    {
      role: 'Full Stack Developer',
      company: 'PT Prilude Digital Indonesia',
      location: 'Tasikmalaya, West Java',
      period: 'Jan 2018 – Aug 2021',
      highlights: [
        'Built and maintained frontend and backend web solutions using PHP, Laravel, and Java.',
        'Integrated web service APIs and collaborated with clients on requirements.',
      ],
    },
  ],
  projects: [
    {
      name: 'SEMA — Employee Management App',
      group: 'enterprise',
      description:
        'Employee operations app supporting company updates, tasks, allowances, field-collector workflows, and attendance tracking. Maintenance role: defect resolution, Flutter SDK and dependency upgrades, stability, and compatibility.',
      stack: 'Flutter · BLoC · Dio · Local Storage · Firebase Messaging',
      links: [
        {
          label: 'SEMA on Google Play',
          href: 'https://play.google.com/store/apps/details?id=com.pkp.ess',
        },
      ],
    },
    {
      name: 'SMART — Debt Collector App',
      group: 'enterprise',
      description:
        'Field payment collection app streamlining payment collection, debt tracking, and field-collector administrative operations. Maintenance role: defect resolution, Flutter SDK and dependency upgrades, stability, and compatibility.',
      stack: 'Flutter · BLoC · Dio · Local Storage · Firebase Messaging · PHP',
      links: [
        {
          label: 'SMART on Google Play',
          href: 'https://play.google.com/store/apps/details?id=id.pkp.smm.smm_project_mobile',
        },
      ],
    },
    {
      name: 'BINUS SCHOOL e-Desk',
      group: 'enterprise',
      description:
        'Student and parent portal for class schedules, grades, and school announcements built at Radya Labs Teknologi.',
      stack: 'React Native · Redux · Azure AD · Azure DevOps',
      links: [
        {
          label: 'binus.sch.id',
          href: 'https://binus.sch.id/',
        },
      ],
    },
    {
      name: 'Bumame — Health Service Platform',
      group: 'enterprise',
      description:
        'Healthcare booking mobile client for medical check-ups and lab services built at Radya Labs Teknologi.',
      stack: 'Flutter · GetX · Dio · RxDart · Firebase Messaging · MVC · Azure DevOps',
    },
    {
      name: 'Ekologis & Bijak Berplastik',
      group: 'enterprise',
      description:
        'Waste management and community recycling savings apps helping users track plastic deposits and turn recyclable waste into savings.',
      stack: 'Flutter · GetX · Dio · RxDart · Local Storage · Firebase Messaging · MVC',
    },
    {
      name: 'Kuron Mobile',
      group: 'public',
      description:
        'Open-source multi-source manga reader built with Flutter and Dart for cross-platform mobile devices.',
      stack: 'Flutter · Dart · Mobile Architecture',
      links: [
        {
          label: 'github.com/shirokun20/Kuron-Mobile',
          href: 'https://github.com/shirokun20/Kuron-Mobile',
        },
      ],
    },
    {
      name: 'KomikTap Web',
      group: 'public',
      description: 'Public digital comic web storefront repository.',
      stack: 'Web Storefront · Frontend',
      links: [
        {
          label: 'github.com/shirokun20/komiktap-web',
          href: 'https://github.com/shirokun20/komiktap-web',
        },
      ],
    },
    {
      name: 'Kuron Security',
      group: 'public',
      description:
        'Open-source AI coding agent security auditing and evidence-first repository scanner producing SARIF 2.1.0 reports.',
      stack: 'Security Tooling · SARIF 2.1.0',
      links: [
        {
          label: 'github.com/shirokun20/Kuron-Security',
          href: 'https://github.com/shirokun20/Kuron-Security',
        },
      ],
    },
    {
      name: 'Kuron Studio',
      group: 'public',
      description: 'Collaborative studio workspace project built alongside yogaputra25.',
      stack: 'Collaboration · Tooling',
      links: [
        {
          label: 'github.com/yogaputra25/Kuron-studio',
          href: 'https://github.com/yogaputra25/Kuron-studio',
        },
      ],
    },
  ],
  education: [
    {
      degree: "Bachelor's Degree in Computer Engineering",
      institution: 'STMIK DCI',
      period: '2019–2023',
      detail: 'GPA: 3.66',
    },
    {
      degree: 'Software Engineering (RPL)',
      institution: 'SMK Terpadu Al-Ittihad',
      period: '2014–2017',
    },
  ],
  languages: [
    { name: 'Indonesian', proficiency: 'Native' },
    { name: 'English', proficiency: 'Professional working proficiency' },
  ],
};
