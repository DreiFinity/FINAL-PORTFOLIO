export type CertificateCategory = 'Certification' | 'Training' | 'Award';

export interface CertificateMetric {
  label: string;
  value: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  subtitle: string;
  category: CertificateCategory;
  issuer: string;
  supportedBy?: string;
  date: string;
  credentialId?: string;
  badge: string;
  summary: string;
  fileType: 'pdf' | 'image';
  fileUrl: string;
  downloadName: string;
  verifyUrl?: string;
  verifyLabel?: string;
  gradient: string;
  highlights: CertificateMetric[];
  skills: string[];
}

export const certificatesAndAwards: CertificateItem[] = [
  {
    id: 'topcit-level-2',
    title: 'TOPCIT — Test of Practical Competency in ICT',
    subtitle: 'Level 2 Certified ICT Competency Assessment',
    category: 'Certification',
    issuer: 'IITP (Institute for Information & Communications Technology Promotion)',
    date: 'July 23, 2026',
    credentialId: 'TL2603001471',
    badge: 'Level 2 · Score 279',
    summary:
      'Internationally recognized practical ICT assessment jointly administered by IITP evaluating technical proficiency across Software Development, Data Management, System Architecture & Information Security, and IT Business.',
    fileType: 'pdf',
    fileUrl: '/certificates/topcit-level-2-certificate.pdf',
    downloadName: 'Andrei-Karl-Nagba-TOPCIT-Level-2-Certificate.pdf',
    verifyUrl: 'https://www.topcit.or.kr',
    verifyLabel: 'Verify on TOPCIT',
    gradient: 'from-rose-500 to-red-600',
    highlights: [
      { label: 'Level & Score', value: 'Level 2 (279 / 1000)' },
      { label: 'Data Management', value: '105 / 265 (39.6%)' },
      { label: 'Sys Arch & InfoSec', value: '85 / 235 (36.2%)' },
      { label: 'Software Dev & Biz', value: '64/365 · 25/135' },
    ],
    skills: [
      'Data Management',
      'System Architecture',
      'Information Security',
      'Software Development',
      'IT Business',
    ],
  },
  {
    id: 'asean-ahead-ai-career-readiness',
    title: 'AI Career Readiness Training (ASEAN Ahead)',
    subtitle: 'Certificate of Completion — Applied AI & Career Readiness',
    category: 'Training',
    issuer: 'ASEAN Foundation',
    supportedBy: 'Supported by LinkedIn',
    date: 'November 24, 2026',
    badge: 'ASEAN Foundation · LinkedIn',
    summary:
      'Completed the ASEAN Ahead AI Career Readiness Training organized by the ASEAN Foundation and supported by LinkedIn, covering practical AI workflows, responsible adoption, and modern career readiness in AI-driven technology fields.',
    fileType: 'image',
    fileUrl: '/certificates/asean-ahead-ai-career-readiness.jpg',
    downloadName: 'Andrei-Karl-Nagba-ASEAN-Ahead-AI-Career-Readiness.jpg',
    verifyUrl: 'https://ada.aseanfoundation.org',
    verifyLabel: 'ASEAN Digital Academy',
    gradient: 'from-blue-500 to-cyan-500',
    highlights: [
      { label: 'Organizer', value: 'ASEAN Foundation' },
      { label: 'Partner', value: 'LinkedIn' },
      { label: 'Completed', value: 'November 24, 2026' },
      { label: 'Program', value: 'ASEAN Ahead' },
    ],
    skills: [
      'Artificial Intelligence',
      'AI Career Readiness',
      'Applied AI Tools',
      'Digital Literacy',
    ],
  },
];
