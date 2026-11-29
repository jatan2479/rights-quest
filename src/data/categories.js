export const ISSUE_CATEGORIES = [
  {
    id: 'college_ragging',
    title: 'College Bullying & Ragging',
    subtitle: 'Student mistreatment, intimidation, or campus harassment',
    icon: 'GraduationCap',
    badge: 'UGC & Anti-Ragging Act',
    hasFictionalQuest: true,
    scenarioId: 'scenario_ragging',
    summary: 'Protection under UGC Anti-Ragging Regulations 2009, Indian Penal Code / Bharatiya Nyaya Sanhita, and Supreme Court guidelines (Vishwa Jagriti Mission).',
    primaryAuthorities: ['College Anti-Ragging Committee', 'UGC National Anti-Ragging Helpline', 'Local Police Station']
  },
  {
    id: 'police_misconduct',
    title: 'Police Misconduct & Authority Abuse',
    subtitle: 'Unlawful detention, refusal to register FIR, extortion, or brutality',
    icon: 'ShieldAlert',
    badge: 'CrPC / BNSS & D.K. Basu Guidelines',
    hasFictionalQuest: true,
    scenarioId: 'scenario_police',
    summary: 'Safeguards under D.K. Basu v. State of West Bengal guidelines, Article 21 & 22 of the Constitution, Police Complaints Authority, and Section 166A IPC.',
    primaryAuthorities: ['Superintendent of Police (SP / DCP)', 'State Police Complaints Authority (PCA)', 'State Human Rights Commission (SHRC)']
  },
  {
    id: 'govt_misconduct',
    title: 'Government Official Misconduct',
    subtitle: 'Bribery demands, deliberate inaction, harassment, or administrative injustice',
    icon: 'Landmark',
    badge: 'Prevention of Corruption Act & CPGRAMS',
    hasFictionalQuest: true,
    scenarioId: 'scenario_govt',
    summary: 'Remedies under Central Vigilance Commission (CVC), Lokpal / Lokayukta, Right to Information (RTI) Act 2005, and CPGRAMS portal.',
    primaryAuthorities: ['Head of Department / Vigilance Officer', 'State Lokayukta / CVC', 'Central Public Grievance Portal (CPGRAMS)']
  },
  {
    id: 'college_staff_misuse',
    title: 'Misuse of Authority by College Staff',
    subtitle: 'Arbitrary withholding of admit cards/degrees, attendance extortion, or threats',
    icon: 'School',
    badge: 'UGC Grievance Redressal Regs 2023',
    hasFictionalQuest: false,
    scenarioId: 'scenario_ragging',
    summary: 'Governed by University Student Grievance Redressal Committee (SGRC), University Ombudsperson, and university affiliation statutes.',
    primaryAuthorities: ['Student Grievance Redressal Committee (SGRC)', 'University Ombudsperson', 'Director of Higher Education']
  },
  {
    id: 'workplace_bullying',
    title: 'Workplace Bullying & Unfair Treatment',
    subtitle: 'Salary withholding, toxic coercion, illegal termination, or POSH violations',
    icon: 'Briefcase',
    badge: 'Industrial Disputes & POSH Act 2013',
    hasFictionalQuest: false,
    scenarioId: 'scenario_govt',
    summary: 'Protections under Payment of Wages Act, Shops and Establishments Act, Internal Complaints Committee (ICC under POSH Act), and Labour Commissioner.',
    primaryAuthorities: ['Internal Complaints Committee (ICC)', 'Labour Commissioner / Labour Court', 'National Commission for Women (NCW)']
  },
  {
    id: 'public_service_issues',
    title: 'Public Service & Civic Issues',
    subtitle: 'Defective municipal services, denied ration, municipal negligence, or ration card denial',
    icon: 'Building2',
    badge: 'Consumer Protection & RTI Act',
    hasFictionalQuest: false,
    scenarioId: 'scenario_govt',
    summary: 'National Food Security Act (NFSA), Public Services Guarantee Acts, Consumer Protection Act 2019, and District Consumer Dispute Redressal Commissions.',
    primaryAuthorities: ['District Magistrate / Collectorate', 'Municipal Commissioner', 'District Consumer Commission']
  },
  {
    id: 'discrimination',
    title: 'Discrimination & Unequal Treatment',
    subtitle: 'Exclusion or harassment based on caste, religion, gender, disability, or origin',
    icon: 'Scale',
    badge: 'Articles 14, 15, 17 & SC/ST Act',
    hasFictionalQuest: false,
    scenarioId: 'scenario_police',
    summary: 'Constitutional equality under Articles 14, 15, 16, 17, Protection of Civil Rights Act, SC/ST (Prevention of Atrocities) Act, and Rights of Persons with Disabilities Act 2016.',
    primaryAuthorities: ['National / State Commission for SC/ST/OBC/Women', 'Equal Opportunity Cell', 'District Magistrate / Special Court']
  },
  {
    id: 'threats_intimidation',
    title: 'Threats, Intimidation & Harassment',
    subtitle: 'Stalking, online harassment, blackmail, extortion, or physical threats',
    icon: 'UserX',
    badge: 'IT Act Sec 66 & BNS / IPC',
    hasFictionalQuest: false,
    scenarioId: 'scenario_police',
    summary: 'Criminal intimidation under IPC 503/506 (BNS Sec 351), Cyberstalking under IT Act Sec 66E/67, and National Cybercrime Reporting Portal.',
    primaryAuthorities: ['National Cyber Crime Reporting Portal (cybercrime.gov.in)', 'Women & Child Helpline', 'Jurisdictional Police Station']
  },
  {
    id: 'other_issue',
    title: 'Other — Describe Your Issue',
    subtitle: 'Tell us in your own words with automated grammar assistance and privacy safeguards',
    icon: 'HelpCircle',
    badge: 'Custom Guided Assessment',
    hasFictionalQuest: false,
    scenarioId: 'scenario_govt',
    summary: 'Custom problem evaluation matching constitutional guarantees, statutory remedies, and administrative forums according to your specific facts.',
    primaryAuthorities: ['District Legal Services Authority (DLSA)', 'National Legal Services Authority (NALSA)']
  }
];

export const EMERGENCY_HELPLINES = [
  {
    title: 'National Emergency Number',
    number: '112',
    description: 'Police, Fire, and Ambulance unified response across all Indian States & UTs',
    urgent: true
  },
  {
    title: 'National Anti-Ragging Helpline',
    number: '1800-180-5522',
    description: '24x7 Toll-Free helpline managed by UGC (helpline@antiragging.in)',
    urgent: false
  },
  {
    title: 'National Cyber Crime Helpline',
    number: '1930',
    description: 'Financial fraud, online extortion, cyber harassment (cybercrime.gov.in)',
    urgent: true
  },
  {
    title: 'Women Helpline (All India)',
    number: '1091 / 181',
    description: 'National Commission for Women 24/7 emergency support & violence reporting',
    urgent: true
  },
  {
    title: 'National Human Rights Commission',
    number: '14433',
    description: 'Direct reporting for custodial abuse, police atrocities, and rights violations',
    urgent: false
  },
  {
    title: 'Childline (Ministry of WCD)',
    number: '1098',
    description: 'Emergency care, protection, and rescue for minors under 18',
    urgent: true
  }
];
