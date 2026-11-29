/**
 * Comprehensive Fictional Scenarios for Rights Quest
 * Crafted specifically for accurate Indian legal context without hyperbole
 */

export const SCENARIOS = {
  scenario_ragging: {
    id: 'scenario_ragging',
    categoryId: 'college_ragging',
    title: 'The Hostel Corridor: Campus Intimidation & Ragging',
    subtitle: 'A First-Year Student Facing Systematic Harassment in the Dormitory',
    tag: 'Campus Safety & Student Rights',
    themeColor: 'from-blue-600 to-indigo-900',
    character: {
      name: 'Aarav (Fictional Character)',
      role: '1st-Year Engineering Student',
      avatar: '👨‍🎓',
      location: 'State Engineering Institute Campus, Hostel Block B'
    },
    stage1: {
      sceneTitle: 'Hostel Block B — Midnight Confrontation',
      setting: 'Dormitory Common Hallway, 11:45 PM',
      narrative: [
        'Aarav joined the university with high hopes. For the past two weeks, a group of senior hostel students has been summoning junior students to Room 304 late at night.',
        'Tonight, the seniors locked the hallway door and ordered Aarav to perform humiliating physical tasks, wash their personal laundry, and hand over his phone passcode under threat of "campus blacklisting".',
        'When Aarav politely resisted, the group leader pushed him against the metal locker and threatened that "no professor or warden can save you if you speak up."'
      ],
      keyFacts: [
        'Occurred inside an institution-managed hostel facility.',
        'Involved coercive demands, verbal intimidation, and mild physical force.',
        'Attempt to restrict freedom of movement (locking the hallway door).',
        'Explicit threat to deter reporting to faculty or wardens.'
      ],
      educationalTakeaway: 'Ragging is never harmless tradition. In Indian law, any conduct that causes psychological harm, fear, humiliation or physical hurt constitutes illegal ragging.'
    },
    stage2: {
      libraryTitle: 'Legal Archive: Higher Education Protections',
      sectionA: {
        title: 'Your Rights & Safeguards',
        items: [
          {
            badge: 'Constitutional Value',
            name: 'Right to Dignity (Article 21)',
            desc: 'The Supreme Court of India has held that the Right to Life includes living with human dignity, free from degrading treatment in educational spaces.'
          },
          {
            badge: 'UGC Statutory Rule',
            name: 'UGC Anti-Ragging Regulations, 2009',
            desc: 'Regulation 3 strictly defines ragging, and Regulation 7 mandates zero tolerance, requiring college administration to file a police FIR within 24 hours of receiving a complaint.'
          },
          {
            badge: 'Supreme Court Mandate',
            name: 'Vishwa Jagriti Mission Directive',
            desc: 'Colleges failing to curb ragging face suspension of central funding, de-recognition, and personal disciplinary liability for institutional heads.'
          }
        ]
      },
      sectionB: {
        title: 'Rules & Laws That May Have Been Violated',
        items: [
          {
            badge: 'Statutory Criminal Law',
            name: 'Wrongful Confinement & Criminal Intimidation',
            desc: 'Locking hallway doors is Wrongful Restraint/Confinement (Sec 341/342 IPC; Sec 126/127 BNS). Threatening harm is Criminal Intimidation (Sec 503/506 IPC; Sec 351 BNS).'
          },
          {
            badge: 'State Enactments',
            name: 'State Prohibition of Ragging Acts',
            desc: 'Most Indian states (e.g., Maharashtra, Karnataka, Tamil Nadu) have dedicated statutes making ragging a cognizable, non-bailable offense leading to mandatory expulsion.'
          },
          {
            badge: 'Institutional Regulations',
            name: 'University Code of Conduct',
            desc: 'Violates student code of conduct, leading to cancellation of hostel allotment, rustication from university, and debarment from campus placements.'
          }
        ]
      }
    },
    stage3: {
      pathsTitle: 'Choose Aarav\'s Next Course of Action',
      pathsDescription: 'Explore the strategic and legal outcomes of different response options.',
      options: [
        {
          id: 'path_antiragging_committee',
          title: 'Path A: File Urgent Report with Campus Anti-Ragging Committee & UGC Helpline',
          badge: 'Recommended Legal Route',
          verdict: 'High Effectiveness & Protected Whistleblowing',
          analysis: 'UGC Regulations mandate that the college Anti-Ragging Committee (headed by the Principal) must initiate an inquiry immediately. Calling the UGC National Helpline (1800-180-5522) creates a centralized, independent federal record that the college cannot suppress or quietly bury.',
          storyOutcome: 'Aarav discreetly emails the Anti-Ragging Cell with date and room details and submits an anonymous reference to the UGC Helpline. The UGC helpline logs ticket #UGC-2026-9812 and copies the District Collector and Registrar.',
          pros: ['College cannot legally ignore central UGC ticket', 'Confidentiality protection under UGC norms', 'Forces warden to investigate immediately'],
          cons: ['Requires patience while committee conducts preliminary hearing within 7 days']
        },
        {
          id: 'path_hostel_warden_only',
          title: 'Path B: Inform the Hostel Warden Verbally in Private',
          badge: 'Common Initial Reaction',
          verdict: 'Moderate Risk of Dilution',
          analysis: 'Wardens often attempt informal "compromises" to avoid institutional bad press. Without a written or digital paper trail, students risk continued retaliation.',
          storyOutcome: 'The warden promises to "scold the seniors informally", but within 48 hours, the seniors learn Aarav spoke to the warden and double down on cold-shouldering and social boycott.',
          pros: ['Immediate local contact without escalation'],
          cons: ['Zero official documentation', 'Possibility of cover-up by college to protect reputation', 'No protection from retaliatory pressure']
        },
        {
          id: 'path_police_fir',
          title: 'Path C: Direct Complaint to Local Police Station',
          badge: 'Statutory Criminal Process',
          verdict: 'Highest Severity — Use with Proper Context',
          analysis: 'Any citizen has the right to file an FIR for criminal acts. While effective for severe violence, police usually inquire if the college anti-ragging squad has been notified, or request an official report from the college principal.',
          storyOutcome: 'Aarav considers approaching the local station. A legal mentor advises him to file both: notify the college anti-ragging committee in writing, and if physical violence or threats continue, submit a written complaint to the Station House Officer (SHO).',
          pros: ['Formal police record prevents physical harm', 'Deters perpetrators through fear of criminal record'],
          cons: ['May lead to intense external scrutiny and bureaucratic legal procedures']
        }
      ]
    },
    stage4: {
      deskTitle: 'Investigation & Complaint Preparation Desk',
      authorityOptions: [
        'College Anti-Ragging Committee & Principal',
        'UGC National Anti-Ragging Helpline (Toll-Free 1800-180-5522)',
        'Hostel Management & Chief Warden',
        'Jurisdictional Police Station (SHO)'
      ],
      recommendedAuthority: 'College Anti-Ragging Committee & Principal (with copy to UGC Helpline)',
      timelineEvents: [
        { id: 't1', title: 'Nov 10: Seniors issue initial warning to all 1st years to assemble nightly in Room 304', category: 'Pattern of Coercion' },
        { id: 't2', title: 'Nov 16: Door locked from outside; demands made for phone passcodes and clothes washing', category: 'Physical Detainment' },
        { id: 't3', title: 'Nov 17: Explicit verbal threats of academic ostracization if Aarav reports to warden', category: 'Criminal Intimidation' }
      ],
      evidenceChecklist: [
        { id: 'e1', label: 'Hostel corridor CCTV camera timestamp / entry register log', selected: true },
        { id: 'e2', label: 'WhatsApp / Telegram group broadcast messages or midnight call logs', selected: true },
        { id: 'e3', label: 'Written statement from fellow first-year roommates who witnessed the corridor lock', selected: true },
        { id: 'e4', label: 'Medical prescription / OPD slip (if physical stress or trauma was checked)', selected: false }
      ],
      reliefsRequested: [
        'Immediate hostel room reallocation or suspension of perpetrators pending inquiry',
        'Official inquiry under UGC Anti-Ragging Regulations 2009',
        'Guarantee of no academic victimisation or grading bias'
      ],
      templateType: 'UGC Anti-Ragging Formal Grievance'
    },
    stage5: {
      roadmapTitle: 'Action Roadmap: Campus Justice & Safeguards',
      milestones: [
        {
          title: 'Stage 1: Document & Preserve',
          detail: 'Write down timestamps, room numbers, names of witnesses, and save relevant screenshots before memories fade.',
          status: 'completed'
        },
        {
          title: 'Stage 2: Confidential Central UGC Filing',
          detail: 'Log complaint on antiragging.in or call 1800-180-5522 to establish an unalterable government tracking ID.',
          status: 'completed'
        },
        {
          title: 'Stage 3: Written Notice to Principal / Committee',
          detail: 'Submit formal grievance letter referencing UGC ticket number to head of institution via registered email.',
          status: 'in_progress'
        },
        {
          title: 'Stage 4: Institutional Hearing & Safety Orders',
          detail: 'Attend inquiry with student representative; committee must submit preliminary report within 7 days.',
          status: 'pending'
        },
        {
          title: 'Stage 5: Escalation (If College Fails)',
          detail: 'If college fails to act within 24 hours, file formal complaint with District Magistrate and local Police SHO.',
          status: 'pending'
        }
      ]
    }
  },

  scenario_police: {
    id: 'scenario_police',
    categoryId: 'police_misconduct',
    title: 'The Checkpoint Incident: Detention & Rights at the Thana',
    subtitle: 'Citizen Pulled Over at Late-Night Barricade and Detained Without Reason',
    tag: 'Fundamental Rights & Police Accountability',
    themeColor: 'from-purple-800 to-slate-900',
    character: {
      name: 'Rohan (Fictional Character)',
      role: 'IT Professional / Working Citizen',
      avatar: '🧑‍💼',
      location: 'Sector 4 Junction, Metro City'
    },
    stage1: {
      sceneTitle: 'Sector 4 Barricade — Unlawful Search & Detention',
      setting: 'Roadside Police Checkpoint, 10:15 PM',
      narrative: [
        'Rohan was returning home on his two-wheeler after an overtime shift. Two police personnel in uniform waved him over to a temporary checkpoint.',
        'After inspecting Rohan\'s valid driving license and registration certificate, an officer demanded that Rohan unlock his smartphone so they could "inspect personal chats and galleries".',
        'When Rohan politely requested the legal grounds for searching his private device, the officer took his vehicle keys, grabbed his collar, and forced him into the police jeep, warning him "We will book you under obstruction of public duty if you show attitude."'
      ],
      keyFacts: [
        'All motor vehicle documentation was completely valid.',
        'Arbitrary demand to unlock and inspect private smartphone messages.',
        'Confiscation of vehicle keys without a seizure memo (Panchnama).',
        'Threat to falsely invoke Sec 186/353 IPC (obstructing a public servant) for asserting privacy.'
      ],
      educationalTakeaway: 'Police officers cannot conduct arbitrary searches of personal digital devices without a magistrate\'s warrant or reasonable suspicion in a cognizable offence.'
    },
    stage2: {
      libraryTitle: 'Legal Archive: Citizens\' Rights Against Police Overreach',
      sectionA: {
        title: 'Constitutional Protections & Precedents',
        items: [
          {
            badge: 'Fundamental Right',
            name: 'Article 21 & Privacy (Puttaswamy Ruling)',
            desc: 'The Supreme Court 9-judge bench ruled privacy is a fundamental right. Demanding smartphone passcodes without lawful search authorization violates informational privacy.'
          },
          {
            badge: 'Constitutional Safeguard',
            name: 'Article 22(1) — Right to Grounds of Arrest',
            desc: 'No person detained shall be held in custody without being informed, as soon as may be, of the specific grounds for such arrest or detention.'
          },
          {
            badge: 'Landmark Precedent',
            name: 'D.K. Basu v. State of West Bengal (1997)',
            desc: 'Supreme Court laid down 11 mandatory guidelines: arresting officer must wear clear name tag, prepare arrest memo signed by a witness, and inform family within 8-12 hours.'
          }
        ]
      },
      sectionB: {
        title: 'Statutory Violations & Accountability Laws',
        items: [
          {
            badge: 'Criminal Law',
            name: 'Section 166 & 166A IPC (Sec 198/199 BNS)',
            desc: 'Public servant knowingly disobeying directions of law with intent to cause injury or refusing to follow statutory arrest procedure is punishable with imprisonment.'
          },
          {
            badge: 'Statutory Body',
            name: 'State Police Complaints Authority (PCA)',
            desc: 'Constituted under Supreme Court\'s Prakash Singh directives to investigate police extortion, illegal detention, abuse of authority, and physical excesses.'
          },
          {
            badge: 'Human Rights',
            name: 'Protection of Human Rights Act, 1993',
            desc: 'Empowers State Human Rights Commission (SHRC) and NHRC to grant interim financial compensation and initiate departmental inquiry for custodial harassment.'
          }
        ]
      }
    },
    stage3: {
      pathsTitle: 'Choose Rohan\'s Next Course of Action',
      pathsDescription: 'Evaluate realistic legal options when confronting police misuse of power.',
      options: [
        {
          id: 'path_sp_complaint',
          title: 'Path A: Escalate to Superintendent of Police (SP/DCP) & Police Complaints Authority',
          badge: 'Most Strategic Administrative Route',
          verdict: 'High Success for Disciplinary & Accountability Action',
          analysis: 'Junior personnel operate under the supervisory jurisdiction of the district SP or Deputy Commissioner of Police (DCP). Submitting a written grievance to the SP with a copy to the State Police Complaints Authority bypasses local station collusion.',
          storyOutcome: 'Rohan contacts a family member who notes the police jeep number and station name. Next morning, Rohan drafts a factual representation to the DCP and emails the grievance to the Police Complaints Authority.',
          pros: ['Direct senior oversight prevents local cover-up', 'Creates unalterable government tracking', 'Avoids physical confrontation'],
          cons: ['Requires calm persistence and gathering of identifying details']
        },
        {
          id: 'path_confront_station',
          title: 'Path B: Argue Heatedly with the Sub-Inspector inside the Station',
          badge: 'High Risk / Counter-Productive',
          verdict: 'Dangerous Escalation Risk',
          analysis: 'Anger during unlawful detention gives errant officers an excuse to fabricate charges of obstruction (Sec 186/353 IPC). Remaining calm while mentally recording badge numbers, times, and names is legally superior.',
          storyOutcome: 'A heated argument prompts the personnel to threaten a night in the lockup. Rohan realizes shouting without a lawyer or witness only deepens risk.',
          pros: ['Expresses immediate emotional protest'],
          cons: ['Risk of false counter-FIR for obstruction', 'Personal safety hazard inside custodial premises']
        },
        {
          id: 'path_magistrate_sec156',
          title: 'Path C: Approach Judicial Magistrate under Sec 156(3) / Sec 200 CrPC',
          badge: 'Formal Judicial Remedy',
          verdict: 'Powerful Legal Shield with Lawyer Assistance',
          analysis: 'When police refuse to act against errant officers, an application to the local Judicial Magistrate can mandate an independent investigation or issue summons.',
          storyOutcome: 'Rohan\'s legal counsel drafts a petition to the Magistrate. While effective, this is pursued if the SP/DCP does not initiate departmental inquiry within 15 days.',
          pros: ['Magisterial power over police', 'Can order preservation of station CCTV footage'],
          cons: ['Requires court paperwork and basic legal representation']
        }
      ]
    },
    stage4: {
      deskTitle: 'Investigation & Grievance Drafting Desk',
      authorityOptions: [
        'Superintendent of Police (SP) / Deputy Commissioner (DCP)',
        'State Police Complaints Authority (PCA)',
        'State Human Rights Commission (SHRC)',
        'Chief Judicial Magistrate (CJM Court)'
      ],
      recommendedAuthority: 'Deputy Commissioner of Police (DCP) & State Police Complaints Authority',
      timelineEvents: [
        { id: 'p1', title: '10:15 PM: Vehicle stopped; documents shown and verified valid', category: 'Routine Check' },
        { id: 'p2', title: '10:22 PM: Officer demands smartphone unlock; vehicle keys snatched upon polite query', category: 'Arbitrary Coercion' },
        { id: 'p3', title: '10:45 PM: Detained at station for 2 hours without arrest memo or GD entry', category: 'Unlawful Detention' }
      ],
      evidenceChecklist: [
        { id: 'pe1', label: 'Checkpoint location details and police vehicle registration plate number', selected: true },
        { id: 'pe2', label: 'Name tags of personnel / badge numbers noted on uniform', selected: true },
        { id: 'pe3', label: 'Google Maps timeline / cell tower location log showing stationary detention', selected: true },
        { id: 'pe4', label: 'Application for Station CCTV preservation under Paramvir Singh Saini ruling', selected: true }
      ],
      reliefsRequested: [
        'Departmental inquiry against errant personnel for violating D.K. Basu guidelines',
        'Preservation of station CCTV footage for the relevant hours',
        'Written assurance against retaliatory false complaints'
      ],
      templateType: 'Formal Representation under Section 166A IPC / Police Act'
    },
    stage5: {
      roadmapTitle: 'Action Roadmap: Enforcing Police Accountability',
      milestones: [
        {
          title: 'Stage 1: Record Identifiers & Secure Evidence',
          detail: 'Document names, vehicle numbers, exact time of detention, and inform trusted contact immediately.',
          status: 'completed'
        },
        {
          title: 'Stage 2: Representation to Senior Supervisory Officer',
          detail: 'Submit written complaint by registered post/email to the District SP or Zonal DCP within 48 hours.',
          status: 'completed'
        },
        {
          title: 'Stage 3: Petition Station CCTV Preservation',
          detail: 'File formal letter demanding preservation of station CCTV under Supreme Court order in Paramvir Singh Saini.',
          status: 'in_progress'
        },
        {
          title: 'Stage 4: State Police Complaints Authority (PCA)',
          detail: 'Escalate to PCA division if SP does not order preliminary inquiry within 14 working days.',
          status: 'pending'
        },
        {
          title: 'Stage 5: Human Rights Commission / Judicial Remedy',
          detail: 'Approach SHRC or Judicial Magistrate for direction under CrPC / BNSS if systemic abuse occurred.',
          status: 'pending'
        }
      ]
    }
  },

  scenario_govt: {
    id: 'scenario_govt',
    categoryId: 'govt_misconduct',
    title: 'The Stalled File: Inaction & Bribe Demand by Public Servant',
    subtitle: 'Citizen Denied Lawful Certificate Unless "Speed Money" is Paid',
    tag: 'Anti-Corruption & Administrative Justice',
    themeColor: 'from-emerald-700 to-slate-900',
    character: {
      name: 'Sunita (Fictional Character)',
      role: 'Small Business Owner / Self-Employed Applicant',
      avatar: '👩‍💼',
      location: 'Sub-Divisional Revenue & Municipal Office'
    },
    stage1: {
      sceneTitle: 'Tehsil Office — Window 4 Deliberate Obstruction',
      setting: 'Municipal Revenue Department, 02:30 PM',
      narrative: [
        'Sunita submitted all mandatory documents for a routine trade license and land-use non-encumbrance certificate 45 days ago. The statutory time limit under the State Public Services Guarantee Act is 15 days.',
        'When Sunita visited Window 4, Senior Clerk Verma told her: "Your file has complications. If you want this cleared before next week, you need to pay a ₹5,000 handling charge to my assistant outside."',
        'When Sunita refused to pay extra cash and insisted on receiving the official acknowledgment receipt, the clerk tossed her file into an unattended almirah and sneered: "Then wait until next year. Nobody can order me."'
      ],
      keyFacts: [
        'Application was complete with all requisite fees paid by official challan.',
        'Statutory deadline under Public Services Act breached by 30 days.',
        'Oral demand for unlawful financial gratification (bribe).',
        'Deliberate withholding of public service to coerce illicit payment.'
      ],
      educationalTakeaway: 'Demanding or accepting an undue advantage by a public servant is a criminal offense under the Prevention of Corruption Act. Citizens are protected from administrative harassment.'
    },
    stage2: {
      libraryTitle: 'Legal Archive: Transparency, RTI & Anti-Corruption Laws',
      sectionA: {
        title: 'Statutory Protections for Citizens',
        items: [
          {
            badge: 'Transparency Statute',
            name: 'Right to Information (RTI) Act, 2005',
            desc: 'Under Section 6(1), any citizen can inspect files, request certified daily progress reports, and discover reasons for delayed clearance.'
          },
          {
            badge: 'State Legislation',
            name: 'Right to Public Services Guarantee Act',
            desc: 'Most states stipulate strict deadlines for civic services with automatic penalty deducted from the defaulting officer\'s salary.'
          },
          {
            badge: 'Whistleblower Safeguard',
            name: 'Central Vigilance Commission (CVC) Directives',
            desc: 'Protection against bureaucratic harassment for reporting corrupt public officials under the PIDPI resolution.'
          }
        ]
      },
      sectionB: {
        title: 'Anti-Corruption Laws & Offenses',
        items: [
          {
            badge: 'Special Criminal Law',
            name: 'Prevention of Corruption Act, 1988 (Sec 7)',
            desc: 'Section 7 punishes any public servant who obtains or attempts to obtain undue advantage with intent to perform public duty improperly (imprisonment up to 7 years).'
          },
          {
            badge: 'State Oversight',
            name: 'State Lokayukta / Anti-Corruption Bureau (ACB)',
            desc: 'Independent anti-corruption ombudsman with investigative police wings empowered to lay official traps and register FIRs.'
          },
          {
            badge: 'Central Portal',
            name: 'CPGRAMS (pgportal.gov.in)',
            desc: 'Centralized Public Grievance Redress and Monitoring System directly overseen by Prime Minister\'s Office / DARPG.'
          }
        ]
      }
    },
    stage3: {
      pathsTitle: 'Choose Sunita\'s Next Course of Action',
      pathsDescription: 'Explore realistic options to break administrative stall without paying bribes.',
      options: [
        {
          id: 'path_rti_and_cpgrams',
          title: 'Path A: File RTI Query on File Movement & Log Grievance on CPGRAMS / Lokayukta',
          badge: 'Most Powerful Civic Method',
          verdict: 'High Success — Legally Compels Action without Bribery',
          analysis: 'Public officials fear written paper trails. An RTI application asking for "Daily file movement records and names of officials holding the file" triggers statutory accountability within 30 days under penalty of ₹250/day.',
          storyOutcome: 'Sunita files an RTI with a ₹10 fee asking for the exact dispatch ledger entry of her application. Simultaneously, she logs a grievance on CPGRAMS citing the State Public Services Guarantee Act.',
          pros: ['Zero risk of bribery trap complication', 'Statutory penalty under RTI Act Sec 20', 'File must be answered in writing'],
          cons: ['Takes 15-30 days for formal information disclosure']
        },
        {
          id: 'path_anti_corruption_bureau',
          title: 'Path B: Contact State Anti-Corruption Bureau (ACB) for Trap Procedure',
          badge: 'Anti-Bribery Police Action',
          verdict: 'Decisive for Criminal Prosecution',
          analysis: 'If an official persistently demands cash, the ACB conducts a chemical trap (phenolphthalein powder test) to apprehend the corrupt official red-handed.',
          storyOutcome: 'Sunita considers reporting to ACB. While highly effective in penalizing the officer, Sunita needs her certificate expedited immediately for her small business opening.',
          pros: ['Arrests corrupt public servant', 'Eliminates extortion at root level'],
          cons: ['Requires participating in a formal police raid and witness statements']
        },
        {
          id: 'path_pay_agent',
          title: 'Path C: Pay the Bribe through the Middleman',
          badge: 'Common Trap to Avoid',
          verdict: 'Illegal & Dangerous (Sec 8 PC Act)',
          analysis: 'Under the amended Prevention of Corruption Act (2018), bribe-givers also face criminal liability unless they report the coercion within 7 days. Paying bribes invites future perpetual extortion.',
          storyOutcome: 'Sunita strictly avoids this route knowing that paying bribes enables ongoing corruption and exposes her to legal jeopardy.',
          pros: ['Short-term expedient (illusory)'],
          cons: ['Criminal liability under Sec 8 PC Act', 'Encourages repeated future extortion']
        }
      ]
    },
    stage4: {
      deskTitle: 'Investigation & Grievance Drafting Desk',
      authorityOptions: [
        'Central Public Grievance Portal (CPGRAMS / pgportal.gov.in)',
        'Public Information Officer (PIO) — RTI Application',
        'State Lokayukta / Anti-Corruption Bureau (ACB)',
        'Sub-Divisional Magistrate (SDM) / District Collector'
      ],
      recommendedAuthority: 'PIO (RTI Section 6(1)) & CPGRAMS Portal',
      timelineEvents: [
        { id: 'g1', title: 'Sept 04: Application filed with all challan receipts; 15-day statutory guarantee starts', category: 'Official Filing' },
        { id: 'g2', title: 'Sept 25: Expiry of 15-day service guarantee without written query or rejection', category: 'Administrative Delay' },
        { id: 'g3', title: 'Oct 12: Verbal demand for ₹5,000 cash and refusal to provide status acknowledgment', category: 'Illicit Demand' }
      ],
      evidenceChecklist: [
        { id: 'ge1', label: 'Original application form submission receipt and bank fee challan', selected: true },
        { id: 'ge2', label: 'Copy of State Public Services Guarantee notification displaying 15-day limit', selected: true },
        { id: 'ge3', label: 'Written notes of dates, window numbers, and names of clerks visited', selected: true },
        { id: 'ge4', label: 'Draft RTI Application under Section 6(1) for file movement diary', selected: true }
      ],
      reliefsRequested: [
        'Immediate processing and release of Trade / Encumbrance Certificate',
        'Fixation of departmental accountability on defaulting staff under Service Rules',
        'Refund or compensatory waiver as per Public Services Guarantee Act'
      ],
      templateType: 'Public Grievance & RTI Composite Petition'
    },
    stage5: {
      roadmapTitle: 'Action Roadmap: Administrative Redressal',
      milestones: [
        {
          title: 'Stage 1: Gather Paperwork & Challans',
          detail: 'Keep copies of original application receipts, dates, fee payments, and statutory citizen charter timelines.',
          status: 'completed'
        },
        {
          title: 'Stage 2: File Section 6(1) RTI Application',
          detail: 'Request daily movement register copy, names of officers who processed the file, and reasons for delay.',
          status: 'completed'
        },
        {
          title: 'Stage 3: Log Grievance on CPGRAMS / Lokayukta',
          detail: 'Register central grievance with ticket upload; forwarded directly to Head of Department for resolution.',
          status: 'in_progress'
        },
        {
          title: 'Stage 4: First Appeal under RTI Act (Day 30)',
          detail: 'If information is not provided within 30 days, file First Appeal to the Appellate Authority (FAA).',
          status: 'pending'
        },
        {
          title: 'Stage 5: Service Issuance & Accountability',
          detail: 'Department issues certificate to avoid statutory penalty of ₹250/day on the Public Information Officer.',
          status: 'pending'
        }
      ]
    }
  }
};
