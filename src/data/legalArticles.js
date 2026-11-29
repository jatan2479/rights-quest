/**
 * Comprehensive Indian Legal Reference Guide for Mode A: Learn Normally
 * Verified statutes, constitutional provisions, authorities, and actionable complaint checklists
 */

export const LEGAL_GUIDES = {
  college_ragging: {
    categoryName: 'College Bullying, Ragging or Student Mistreatment',
    overview: {
      summary: 'Ragging is defined under UGC regulations as any disorderly conduct whether by words spoken or written or by an act which has the effect of teasing, treating or handling with rudeness any student. It is strictly prohibited in all Indian higher education institutions.',
      applicabilityNote: 'Whether an act amounts to criminal ragging or campus misconduct depends on whether there was psychological humiliation, coercion, wrongful confinement, extortion, or physical force.'
    },
    constitutionalRights: [
      {
        title: 'Article 21 — Right to Life and Personal Liberty',
        type: 'Constitutional Fundamental Right',
        explanation: 'Encompasses the right to live with dignity and self-respect, free from humiliation, physical harassment, or psychological trauma in educational spaces.'
      },
      {
        title: 'Article 14 — Equality before Law',
        type: 'Constitutional Fundamental Right',
        explanation: 'Ensures equal protection within educational institutions, protecting junior students from arbitrary power wielded by seniors or college administrators.'
      }
    ],
    statutoryViolations: [
      {
        title: 'UGC Regulations on Curbing the Menace of Ragging, 2009',
        type: 'Statutory Administrative Regulation',
        explanation: 'Regulation 7 mandates the college Principal to file an FIR with the local police station within 24 hours of receiving any ragging complaint.'
      },
      {
        title: 'Wrongful Confinement & Restraint (IPC Sec 341, 342 / BNS Sec 126, 127)',
        type: 'Criminal Law',
        explanation: 'Obstructing someone from moving freely in hostels, locking doors, or detaining a junior in a room constitutes criminal confinement.'
      },
      {
        title: 'Criminal Intimidation (IPC Sec 503, 506 / BNS Sec 351)',
        type: 'Criminal Law',
        explanation: 'Threatening a student with injury to person, reputation, or academic standing to compel them to do any illegal act.'
      },
      {
        title: 'State Anti-Ragging Acts',
        type: 'State Legislation',
        explanation: 'Enacted in states like Maharashtra, Tamil Nadu, Kerala, and UP; categorizes ragging as cognizable, non-bailable with compulsory 2-3 years expulsion.'
      }
    ],
    actionableSteps: [
      'Write down exact date, time, hostel/campus location, names or nicknames of persons involved, and names of any witnesses.',
      'Take screenshots of threatening messages, WhatsApp group orders, or call logs without deleting context.',
      'Consult a trusted friend, counselor, or parent immediately so you are not handling the pressure alone.',
      'Notify the college Anti-Ragging Squad or Committee in writing (via email for timestamped evidence).'
    ],
    appropriateAuthorities: [
      {
        name: 'College Anti-Ragging Committee & Head of Institution (Principal/Director)',
        role: 'Primary Institutional Body',
        action: 'Mandated under UGC rules to hold inquiry and take disciplinary action within 7 days.'
      },
      {
        name: 'UGC National Anti-Ragging Cell & 24x7 Helpline',
        role: 'Federal Independent Body',
        action: 'Call 1800-180-5522 (Toll Free) or email helpline@antiragging.in to register an unsuppressible national case.'
      },
      {
        name: 'Jurisdictional Local Police Station (SHO)',
        role: 'Law Enforcement',
        action: 'For severe physical violence, assault, sexual harassment, or ongoing threats.'
      }
    ],
    complaintPreparation: [
      'Addressed to: The Chairman, Anti-Ragging Committee / Principal.',
      'Clear subject: "Formal Complaint regarding Incidents of Ragging & Intimidation on [Date]".',
      'Fact section: State only facts in chronological sequence without abusive language.',
      'Relief demanded: Request immediate protection, suspension of perpetrators pending inquiry, and strict confidentiality.',
      'Copies marked (Cc): Send copy to the UGC Helpline and University Registrar.'
    ],
    postComplaintGuidance: [
      'Preserve the stamped physical copy or email delivery receipt.',
      'The committee must submit findings within 7 days. If the college tries to suppress the issue, escalate the UGC Helpline ticket.',
      'Do not agree to informal "compromises" that leave you vulnerable to subsequent retaliation.'
    ],
    verifiedResources: [
      { name: 'UGC Anti-Ragging Official Portal', url: 'https://www.antiragging.in' },
      { name: 'National Ragging Prevention Helpline', url: 'tel:18001805522' }
    ]
  },

  police_misconduct: {
    categoryName: 'Police Misconduct or Misuse of Police Authority',
    overview: {
      summary: 'The police are bound by the Constitution of India and procedural statutes (Code of Criminal Procedure / Bharatiya Nagarik Suraksha Sanhita). They cannot use arbitrary force, detain citizens without lawful cause, or refuse to register complaints of cognizable offenses.',
      applicabilityNote: 'Police officers have legitimate powers to question individuals or check documents. Misconduct arises when procedures established by law, such as Supreme Court arrest guidelines, are actively disregarded.'
    },
    constitutionalRights: [
      {
        title: 'Article 21 — Protection of Life and Personal Liberty',
        type: 'Constitutional Fundamental Right',
        explanation: 'Guarantees that no person shall be deprived of their liberty except according to procedure established by law. Prohibits custodial violence and torture.'
      },
      {
        title: 'Article 22(1) — Right to Grounds of Arrest & Legal Representation',
        type: 'Constitutional Fundamental Right',
        explanation: 'Every arrested person must be informed promptly of the reason for arrest and has the right to consult and be defended by a legal practitioner of their choice.'
      },
      {
        title: 'Article 22(2) — Production Before Magistrate Within 24 Hours',
        type: 'Constitutional Fundamental Right',
        explanation: 'Mandates that every detained person must be produced before the nearest Judicial Magistrate within 24 hours of arrest (excluding travel time).'
      }
    ],
    statutoryViolations: [
      {
        title: 'Supreme Court D.K. Basu Guidelines (1997)',
        type: 'Binding Supreme Court Mandate',
        explanation: 'Mandates clear name badges, preparation of Arrest Memo witnessed by a family member/respectable citizen, and intimation to kin within 8-12 hours.'
      },
      {
        title: 'Section 166A IPC / Section 199 BNS',
        type: 'Criminal Law',
        explanation: 'Punishes a public servant who knowingly disobeys directions of law regarding investigation or refuses to record information regarding cognizable crimes.'
      },
      {
        title: 'CCTV Installation Mandate (Paramvir Singh Saini Case, 2020)',
        type: 'Supreme Court Precedent',
        explanation: 'Supreme Court ordered continuous CCTV recording in all police stations, interrogation rooms, and lockups with mandatory footage retention.'
      }
    ],
    actionableSteps: [
      'Remain calm and avoid physical or verbal aggression, which can be misused to claim "obstruction of duty".',
      'Politely request the name, designation, and police station of the officer questioning or detaining you.',
      'Exercise your right to make a phone call to a family member or advocate to inform them of your exact location.',
      'Refuse to sign blank papers, unwritten registers, or forced confessions.'
    ],
    appropriateAuthorities: [
      {
        name: 'Superintendent of Police (SP) / Deputy Commissioner of Police (DCP)',
        role: 'Supervisory Police Head',
        action: 'Under CrPC Sec 154(3), you can send your complaint directly to the SP if the local station refuses to register an FIR.'
      },
      {
        name: 'State Police Complaints Authority (PCA)',
        role: 'Independent Oversight Body',
        action: 'Handles grievances regarding extortion, serious misconduct, sexual harassment, or unlawful detention by police officers.'
      },
      {
        name: 'Judicial Magistrate First Class (JMFC Court)',
        role: 'Judicial Authority',
        action: 'Through an advocate, file an application under Sec 156(3) CrPC (Sec 175 BNS) directing police to investigate and produce CCTV.'
      },
      {
        name: 'National / State Human Rights Commission (NHRC/SHRC)',
        role: 'Human Rights Tribunal',
        action: 'Direct online complaints via hrcnet.nic.in for human rights violations and illegal detention.'
      }
    ],
    complaintPreparation: [
      'Document the incident date, exact time, checkpoint or station address, and police vehicle registration number.',
      'Describe officers involved: uniform badge details, physical descriptions, or designations if known.',
      'Chronological breakdown: Stop -> Request made -> Conduct observed -> Detention duration.',
      'Requested prayer: Preservation of station CCTV footage, medical examination, and departmental inquiry.'
    ],
    postComplaintGuidance: [
      'Always retain dispatch proofs (Registered Post receipt, Speed Post tracking, or email acknowledgment).',
      'If summoned for statement, you are entitled to have an advocate present in the vicinity.',
      'If you face retaliatory threats, immediately move an application before the Sessions Court or High Court for protection.'
    ],
    verifiedResources: [
      { name: 'National Human Rights Commission (NHRC)', url: 'https://nhrc.nic.in' },
      { name: 'National Legal Services Authority (NALSA)', url: 'https://nalsa.gov.in' }
    ]
  },

  govt_misconduct: {
    categoryName: 'Government Official Misconduct or Administrative Injustice',
    overview: {
      summary: 'Public servants are trustees of public interest. Demanding unlawful fees ("bribes"), withholding services arbitrarily, or refusing to perform duties specified in Citizen Charters violates anti-corruption laws and service conduct rules.',
      applicabilityNote: 'Delays caused by genuine administrative backlogs differ from malicious inaction or demands for undue advantage. Evidence of application receipts and compliance with statutory filing requirements is essential.'
    },
    constitutionalRights: [
      {
        title: 'Article 14 — Protection from Arbitrary State Action',
        type: 'Constitutional Fundamental Right',
        explanation: 'State administrative actions must be rational, transparent, and non-discriminatory; arbitrary delays or whimsical denial of public services violates Article 14.'
      },
      {
        title: 'Article 19(1)(a) — Right to Know (Basis of RTI)',
        type: 'Constitutional Fundamental Right',
        explanation: 'Encompasses the right of citizens to know how administrative powers are exercised and public funds or resources are allocated.'
      }
    ],
    statutoryViolations: [
      {
        title: 'Prevention of Corruption Act, 1988 (amended 2018) — Section 7',
        type: 'Criminal Law',
        explanation: 'Criminalizes any public servant demanding or accepting any undue advantage with an intention to perform or cause performance of public duty improperly.'
      },
      {
        title: 'Right to Information (RTI) Act, 2005 — Section 6 & 20',
        type: 'Statutory Right',
        explanation: 'Requires Public Information Officers to provide file records within 30 days; Section 20 imposes personal penalty of ₹250 per day up to ₹25,000 for intentional refusal.'
      },
      {
        title: 'State Public Services Guarantee Acts',
        type: 'State Statute',
        explanation: 'Guarantees time-bound delivery of government services (caste, income certificates, licenses) with compensation paid to citizen if delayed.'
      }
    ],
    actionableSteps: [
      'Collect and photocopy all official submission receipts, challans, and date stamps proving your file was properly submitted.',
      'Never offer or agree to pay "speed money" or unofficial processing charges.',
      'File an RTI application under Section 6(1) seeking "Daily file movement register and designated officers handling File No. [X]".',
      'Register an online grievance on the central CPGRAMS portal or state grievance redressal portal.'
    ],
    appropriateAuthorities: [
      {
        name: 'Central Public Grievance Redress and Monitoring System (CPGRAMS)',
        role: 'Centralized Administrative Forum',
        action: 'File grievance online at pgportal.gov.in; forwarded directly to Secretary/HOD with time-bound action tracking.'
      },
      {
        name: 'State Lokayukta / Anti-Corruption Bureau (ACB)',
        role: 'Anti-Corruption Watchdog',
        action: 'For persistent bribe demands; ACB can set up official legal traps to catch errant officials.'
      },
      {
        name: 'Public Information Officer (PIO) / First Appellate Authority',
        role: 'RTI Transparency Officer',
        action: 'Mandated to furnish file status within 30 days.'
      }
    ],
    complaintPreparation: [
      'State your Application Number, submission date, and statutory deadline provided in the department charter.',
      'Mention previous visits, window numbers, and specific statements made by the dealing staff.',
      'Attach copy of the submission acknowledgment receipt.',
      'Formulate specific prayer: "Immediate issuance of service and disciplinary inquiry for willful default."'
    ],
    postComplaintGuidance: [
      'Track the CPGRAMS grievance number or RTI registration number weekly.',
      'If the RTI response is incomplete or delayed beyond 30 days, file a First Appeal to the Appellate Authority within 30 days.',
      'Public servants rarely risk statutory penalties once a documented paper trail is initiated.'
    ],
    verifiedResources: [
      { name: 'CPGRAMS Citizen Portal', url: 'https://pgportal.gov.in' },
      { name: 'Central RTI Online Portal', url: 'https://rtionline.gov.in' }
    ]
  },

  college_staff_misuse: {
    categoryName: 'Misuse of Authority by College Staff or Management',
    overview: {
      summary: 'Colleges and university administrators cannot arbitrarily withhold admit cards, withhold original academic certificates, or impose arbitrary fines outside approved university statutes.',
      applicabilityNote: 'Institutions can enforce genuine academic attendance policies, but cannot demand financial penalties or retain original certificates as security deposits (strictly prohibited by UGC).'
    },
    constitutionalRights: [
      {
        title: 'Article 14 & Doctrine of Fairness',
        type: 'Constitutional Standard',
        explanation: 'Educational institutions exercising quasi-public functions must follow the principles of Natural Justice (Audi Alteram Partem: hear the other side).'
      }
    ],
    statutoryViolations: [
      {
        title: 'UGC Notification on Refund of Fees and Non-Retention of Original Certificates',
        type: 'Statutory UGC Directive',
        explanation: 'Institutions are strictly prohibited from retaining students\' original certificates (10th/12th marksheet, degree) or imposing coercive cancellation fines.'
      },
      {
        title: 'UGC (Redressal of Grievances of Students) Regulations, 2023',
        type: 'Statutory Regulation',
        explanation: 'Mandates every college to constitute a Student Grievance Redressal Committee (SGRC) and appointment of an independent University Ombudsperson.'
      }
    ],
    actionableSteps: [
      'Examine the university ordinance or prospectus regarding attendance or examination regulations.',
      'Submit a formal written representation to the College Principal or Dean of Student Welfare.',
      'If unresolved within 15 days, appeal to the University Student Grievance Redressal Committee (SGRC).'
    ],
    appropriateAuthorities: [
      { name: 'Student Grievance Redressal Committee (SGRC)', role: 'Campus Committee', action: 'Investigates within 15 days.' },
      { name: 'University Ombudsperson', role: 'Independent Judicial Officer', action: 'Appellate authority over colleges.' },
      { name: 'State Higher Education Council / Chancellor (Governor)', role: 'Highest State Authority', action: 'Visitor / Chancellor of state universities.' }
    ],
    complaintPreparation: [
      'Specify roll number, semester, and exact notification/order being challenged.',
      'Cite relevant UGC 2023 Grievance Regulations and request hearing opportunity.',
      'Attach all relevant payment receipts and correspondence.'
    ],
    postComplaintGuidance: [
      'Maintain an email trail with the Registrar and Dean.',
      'If original documents are withheld, a legal notice by an advocate can expedite return immediately.'
    ],
    verifiedResources: [
      { name: 'UGC Grievance Redressal Portal (e-Samadhan)', url: 'https://samadhan.ugc.ac.in' }
    ]
  },

  workplace_bullying: {
    categoryName: 'Workplace Bullying, Unfair Treatment or POSH Violations',
    overview: {
      summary: 'Employees and workers are protected against wage theft, illegal termination without notice, toxic harassment, and sexual harassment at workplace.',
      applicabilityNote: 'Remedies differ between employees categorized as "workmen" under the Industrial Disputes Act and managerial employees governed by employment contracts.'
    },
    constitutionalRights: [
      {
        title: 'Article 21 & Right to Livelihood and Safe Work Environment',
        type: 'Constitutional Right',
        explanation: 'Supreme Court has recognized that right to life encompasses the right to work in an environment free from hostile coercion and harassment.'
      }
    ],
    statutoryViolations: [
      {
        title: 'Sexual Harassment of Women at Workplace (POSH) Act, 2013',
        type: 'Special Legislation',
        explanation: 'Mandates every workplace with 10+ employees to constitute an Internal Complaints Committee (ICC) to investigate complaints within 90 days.'
      },
      {
        title: 'Payment of Wages Act, 1936 & State Shops and Establishments Act',
        type: 'Labour Law',
        explanation: 'Prohibits unauthorized deductions and mandates payment of earned wages by designated day of every month.'
      }
    ],
    actionableSteps: [
      'Preserve appointment letters, pay slips, official emails, and performance appraisal documents.',
      'For sexual harassment, submit a written complaint to the Internal Complaints Committee (ICC) within 3 months.',
      'For wage disputes, send a formal written notice to HR and the finance department.'
    ],
    appropriateAuthorities: [
      { name: 'Internal Complaints Committee (ICC) / Local Complaints Committee (LCC)', role: 'Statutory POSH Body', action: 'Inquiry within 90 days.' },
      { name: 'Labour Commissioner / Labour Officer of the district', role: 'Statutory Regulator', action: 'Conciliation and recovery of withheld wages.' },
      { name: 'National Commission for Women (NCW)', role: 'Commission for Women Rights', action: 'Online complaint portal for women employees.' }
    ],
    complaintPreparation: [
      'Document incidents with dates, times, and witness coworkers if any.',
      'Specify employment duration, employee ID, and contractual terms.',
      'Clearly formulate the relief sought: wage release, transfer, or disciplinary action.'
    ],
    postComplaintGuidance: [
      'POSH Act Section 12 provides for interim relief (leave up to 3 months or transfer of respondent).',
      'If employer does not have an ICC, the company faces cancellation of business licenses under Section 26.'
    ],
    verifiedResources: [
      { name: 'Ministry of Labour & Employment Portal', url: 'https://labour.gov.in' },
      { name: 'NCW Complaint Portal', url: 'http://ncwapps.nic.in' }
    ]
  },

  public_service_issues: {
    categoryName: 'Public Service or Civic Issues',
    overview: {
      summary: 'Citizens are entitled to basic public amenities, fair consumer goods, uninterrupted civic infrastructure, and food security under statutory entitlements.',
      applicabilityNote: 'Deficiencies in municipal upkeep, water supply, or consumer products can be addressed through civic ombudsmen and consumer commissions.'
    },
    constitutionalRights: [
      {
        title: 'Article 21 — Right to Clean Environment and Drinking Water',
        type: 'Constitutional Right',
        explanation: 'Supreme Court has expanded Article 21 to include access to clean potable drinking water, sanitation, and pollution-free air.'
      }
    ],
    statutoryViolations: [
      {
        title: 'Consumer Protection Act, 2019',
        type: 'Consumer Law',
        explanation: 'Provides swift redressal against unfair trade practices and deficiency in public utility services before District Consumer Commissions.'
      },
      {
        title: 'National Food Security Act (NFSA), 2013',
        type: 'Welfare Statute',
        explanation: 'Statutory right to subsidized food grains through Targeted Public Distribution System (TPDS).'
      }
    ],
    actionableSteps: [
      'Record photos/videos of civic hazards, road cave-ins, or blocked drainage.',
      'File a complaint through your city\'s municipal mobile application or citizen portal.',
      'If consumer goods/services are defective, register a grievance on National Consumer Helpline (1915).'
    ],
    appropriateAuthorities: [
      { name: 'Municipal Commissioner / Ward Officer', role: 'Local Civic Body', action: 'Maintenance of water, roads, and sanitation.' },
      { name: 'District Consumer Disputes Redressal Commission', role: 'Consumer Court', action: 'Claims up to ₹50 Lakhs.' },
      { name: 'District Collector / District Grievance Officer', role: 'District Administration', action: 'NFSA ration distribution and public distribution.' }
    ],
    complaintPreparation: [
      'Include exact ward number, street address, and photo proof.',
      'Quote previous complaint token numbers that went unaddressed.',
      'Request time-bound resolution under the citizen charter.'
    ],
    postComplaintGuidance: [
      'Check status on municipal portal.',
      'For consumer disputes, use e-Daakhil (edaakhil.nic.in) to file cases online without needing to visit court physically.'
    ],
    verifiedResources: [
      { name: 'National Consumer Helpline (NCH)', url: 'https://consumerhelpline.gov.in' },
      { name: 'e-Daakhil Online Consumer Filing', url: 'https://edaakhil.nic.in' }
    ]
  },

  discrimination: {
    categoryName: 'Discrimination or Unequal Treatment',
    overview: {
      summary: 'The Constitution prohibits discrimination against any citizen on grounds only of religion, race, caste, sex, place of birth or any of them. Special protective statutes provide severe penalties for discriminatory exclusion.',
      applicabilityNote: 'Private disputes differ from state-sponsored discrimination or caste-based atrocities, which carry immediate criminal sanctions under specialized statutes.'
    },
    constitutionalRights: [
      {
        title: 'Article 14 — Equality Before the Law',
        type: 'Fundamental Right',
        explanation: 'The State shall not deny to any person equality before the law or the equal protection of the laws.'
      },
      {
        title: 'Article 15 — Prohibition of Discrimination',
        type: 'Fundamental Right',
        explanation: 'Prohibits discrimination on grounds of religion, race, caste, sex, or place of birth, including access to public places, shops, or hotels.'
      },
      {
        title: 'Article 17 — Abolition of Untouchability',
        type: 'Absolute Fundamental Right',
        explanation: 'Untouchability is abolished and its practice in any form is forbidden by law.'
      }
    ],
    statutoryViolations: [
      {
        title: 'Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act, 1989',
        type: 'Special Criminal Statute',
        explanation: 'Strict statutory penalties for humiliating, insulting, or discriminating against members of SC/ST communities; offenses are cognizable and non-bailable.'
      },
      {
        title: 'Rights of Persons with Disabilities Act, 2016',
        type: 'Special Welfare Law',
        explanation: 'Mandates equal accessibility and non-discrimination in education, employment, and public transport for persons with disabilities.'
      }
    ],
    actionableSteps: [
      'Preserve all communications, circulars, or witness testimonies demonstrating disparate treatment.',
      'Submit written objection to the Institutional Equal Opportunity Cell or Grievance Officer.',
      'For caste-based abuse or violence, approach the local police station for registration under the SC/ST Act.'
    ],
    appropriateAuthorities: [
      { name: 'National Commission for SC / ST / OBC / Minorities', role: 'Constitutional Commission', action: 'Inquires into specific rights violations.' },
      { name: 'Chief Commissioner for Persons with Disabilities (CCPD)', role: 'Statutory Disability Body', action: 'Quasi-judicial powers to order accommodations.' },
      { name: 'District Magistrate / Special Court', role: 'Judicial & Administrative', action: 'Directs protection and interim relief under Atrocities Act.' }
    ],
    complaintPreparation: [
      'Specify the exact nature of discriminatory policy or statement.',
      'Cite how similarly situated persons were treated differently without reasonable classification.',
      'Request corrective policy amendment and compensatory relief.'
    ],
    postComplaintGuidance: [
      'Track commission filings through official national commission tracking portals.',
      'Under the SC/ST Atrocities Act, victims are entitled to immediate monetary relief from the district administration upon filing an FIR.'
    ],
    verifiedResources: [
      { name: 'National Commission for Scheduled Castes', url: 'https://ncsc.nic.in' },
      { name: 'Office of the Chief Commissioner for Persons with Disabilities', url: 'https://disabilityaffairs.gov.in' }
    ]
  },

  threats_intimidation: {
    categoryName: 'Threats, Intimidation or Harassment',
    overview: {
      summary: 'Threatening a person with injury to their body, reputation, or property, or causing harassment through digital communications is prohibited under criminal and cyber law.',
      applicabilityNote: 'Distinguish between verbal disputes and credible criminal intimidation where there is an explicit threat to cause injury or social humiliation.'
    },
    constitutionalRights: [
      {
        title: 'Article 21 — Right to Personal Liberty & Psychological Well-being',
        type: 'Constitutional Right',
        explanation: 'Guarantees freedom from fear, stalking, and continuous harassment that impedes peaceful existence.'
      }
    ],
    statutoryViolations: [
      {
        title: 'Section 503 & 506 IPC / Section 351 BNS (Criminal Intimidation)',
        type: 'Criminal Law',
        explanation: 'Punishable with imprisonment up to 2 years, or up to 7 years if the threat is to cause death or grievous hurt.'
      },
      {
        title: 'Information Technology Act, 2000 — Section 66E, 67 & 67A',
        type: 'Cyber Law',
        explanation: 'Punishes capturing or transmitting images of private areas, or publishing obscene/sexually explicit content electronically.'
      },
      {
        title: 'Section 354D IPC (Stalking)',
        type: 'Criminal Law',
        explanation: 'Criminalizes monitoring internet usage, email, or physically following someone against their expressed lack of interest.'
      }
    ],
    actionableSteps: [
      'Do not delete messages, voice notes, emails, or call logs — export chats and back them up securely.',
      'Block the harasser only after preserving verifiable screenshot and URL evidence.',
      'For immediate physical safety threats, call National Emergency 112 immediately.',
      'Report cyber harassment online at cybercrime.gov.in without needing to physically visit a police station first.'
    ],
    appropriateAuthorities: [
      { name: 'National Cyber Crime Reporting Portal (cybercrime.gov.in)', role: 'Central Portal', action: 'Direct routing to jurisdictional cyber cell.' },
      { name: 'Local Police Station (SHO)', role: 'Law Enforcement', action: 'Registration of zero-FIR / non-cognizable report (NCR).' },
      { name: 'Women Helpline 1091 / 181', role: 'Support & Rescue', action: 'Immediate intervention and protection orders.' }
    ],
    complaintPreparation: [
      'Provide suspect details: username, phone number, profile URL, email address, or vehicle details.',
      'Chronological log of messages received with dates and timestamps.',
      'Explain the nature of threat: extortion, violence, blackmail, or stalking.',
      'Request immediate blocking of accounts and FIR registration.'
    ],
    postComplaintGuidance: [
      'Keep the cyber crime acknowledgment number safe.',
      'You can check status online and escalate to the Nodal Cyber Officer of your State.'
    ],
    verifiedResources: [
      { name: 'National Cyber Crime Portal', url: 'https://cybercrime.gov.in' },
      { name: 'Women Safety Portal', url: 'https://ncw.nic.in' }
    ]
  },

  other_issue: {
    categoryName: 'General Legal Awareness & Dispute Redressal',
    overview: {
      summary: 'For issues not covered above, Indian law provides accessible redressal forums, free legal aid under the Legal Services Authorities Act, and constitutional writ remedies before High Courts.',
      applicabilityNote: 'Every legal dispute has specific limitation periods and prescribed initial forums. Seeking preliminary legal guidance from Legal Aid Clinics helps identify the correct court or ombudsman.'
    },
    constitutionalRights: [
      {
        title: 'Article 39A — Equal Justice and Free Legal Aid',
        type: 'Directive Principle / Fundamental Protection',
        explanation: 'Mandates the State to provide free legal aid by suitable legislation to ensure justice is not denied to any citizen by reason of economic or other disabilities.'
      },
      {
        title: 'Article 226 & 32 — Constitutional Writ Remedies',
        type: 'Constitutional Remedy',
        explanation: 'Empowers citizens to approach High Courts and the Supreme Court against illegal executive or administrative action.'
      }
    ],
    statutoryViolations: [
      {
        title: 'Legal Services Authorities Act, 1987',
        type: 'Statutory Right',
        explanation: 'Entitles women, children, members of SC/ST, industrial workmen, and persons earning below prescribed state income limits to 100% free legal representation.'
      }
    ],
    actionableSteps: [
      'Summarize your issue into: Who did what? When did it happen? What written records do you hold? What outcome do you seek?',
      'Avoid sharing personal identifiable information on unofficial online forums.',
      'Visit your District Legal Services Authority (DLSA) office located in the District Court premises for free legal counsel.'
    ],
    appropriateAuthorities: [
      { name: 'District Legal Services Authority (DLSA)', role: 'Free Legal Aid Office', action: 'Appoints pro bono advocates for citizens.' },
      { name: 'National Legal Services Authority (NALSA)', role: 'Apex Legal Aid Body', action: 'National helpline 15100 for legal aid.' },
      { name: 'Jurisdictional Civil / Criminal Court', role: 'Judicial Forum', action: 'Adjudication of rights and liabilities.' }
    ],
    complaintPreparation: [
      'Prepare a clear timeline of events from earliest to latest date.',
      'Assemble all agreements, invoices, correspondence, and notices.',
      'State the specific legal remedy sought.'
    ],
    postComplaintGuidance: [
      'Attend legal aid counseling sessions with original records.',
      'NALSA services are completely free of charge for eligible categories.'
    ],
    verifiedResources: [
      { name: 'National Legal Services Authority (NALSA)', url: 'https://nalsa.gov.in' },
      { name: 'Tele-Law Portal (Free Legal Advice)', url: 'https://www.tele-law.in' }
    ]
  }
};
