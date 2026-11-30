/**
 * DYNAMIC SCENARIO ENGINE FOR THE RIGHTS QUEST (2.5D VISUAL NOVEL)
 * -----------------------------------------------------------------
 * Full 5-stage interactive playable storylines across major Indian legal contexts:
 * (a) college_ragging      -> Hostel Corridor & Principal's Office
 * (b) police_misconduct    -> Local Police Station Duty Desk
 * (c) college_staff_misuse -> University Admin & Registrar Chamber
 * (d) govt_misconduct      -> Municipal / Revenue Window #4
 * (e) workplace_bullying   -> Corporate Office & ICC Room (POSH)
 * (f) threats_intimidation -> Cyber Cell / Thana Extortion Desk
 *
 * Also supports keyword-based dynamic adaptation whenever a citizen types a custom
 * situation on the Homepage.
 */

export const QUEST_PRESETS = {
  college_ragging: {
    id: 'college_ragging',
    shortLabel: 'College Ragging & Hostel',
    title: 'The Hostel Corridor: Late-Night Ragging',
    subtitle: 'Hostel Block B & Anti-Ragging Chamber • UGC Reg. 2009 / BNSS 2023',
    environment: 'hostel',
    protagonist: {
      name: 'Aarav Sharma',
      role: '1st-Year Engineering Student',
      variant: 'student_male'
    },
    antagonist: {
      name: 'Senior Vikram',
      role: 'Final-Year Hostel Enforcer',
      variant: 'senior_student'
    },
    statutesSummary: ['Article 21 (Right to Dignity)', 'UGC Anti-Ragging Regs 2009 (Reg. 3 & 7)', 'BNSS Sec. 173 (Zero FIR)', 'BSA 2023 Sec. 63 (Digital Evidence)'],
    stage1: {
      locationTag: 'Hostel Block B • 11:45 PM',
      introLines: [
        {
          speaker: 'antagonist',
          name: 'Senior Vikram',
          role: 'Final-Year Hostel Enforcer',
          mood: 'stern',
          text: '"Bolt the door. All freshers stay put in Room 304 until every one of you hands over your phone passcode and signs this consent slip. Try shouting for help—see what happens."'
        },
        {
          speaker: 'protagonist',
          name: 'Aarav Sharma (You)',
          role: '1st-Year Engineering Student',
          mood: 'concerned',
          text: 'My heart is pounding—but losing my head won\'t help here. I need to quickly note three pieces of evidence I can already see in this corridor, before anyone notices.'
        }
      ],
      hotspots: [
        {
          id: 'clue_phone',
          label: 'Glowing Phone Notification',
          shortTag: 'Chat Log',
          x: 24,
          y: 58,
          zoomOrigin: '24% 58%',
          title: 'WhatsApp Midnight Summons Broadcast',
          description: 'Timestamped screenshot of senior group order: "All freshers report to Room 304 by 11:30 PM or face canteen & social boycott." Shows sender phone header and time.',
          legalRule: 'BSA 2023 Sec. 61 & 63: Digital messages & timestamps are admissible primary electronic evidence.',
          citationId: 'bsa-61'
        },
        {
          id: 'clue_board',
          label: 'Hostel Wall Notice Board',
          shortTag: 'UGC Charter',
          x: 52,
          y: 33,
          zoomOrigin: '52% 33%',
          title: 'National Anti-Ragging Mandate Poster',
          description: 'Official institutional placard listing 24x7 UGC Toll-Free Helpline (1800-180-5522) and declaring institutional zero tolerance.',
          legalRule: 'UGC Regs 2009 (Reg. 7): College Head MUST file an FIR within 24 hours of notice.',
          citationId: 'ugc-reg-7'
        },
        {
          id: 'clue_door',
          label: 'Latched Corridor Exit & Signboard',
          shortTag: 'Room 304 Log',
          x: 78,
          y: 44,
          zoomOrigin: '78% 44%',
          title: 'Locked Hallway Door & Venue Identification',
          description: 'Verified corridor door latched from inside preventing exit, together with Room 304 door plate and identities of two present seniors.',
          legalRule: 'Wrongful Confinement (BNS Sec. 127) & BNSS Sec. 173 Zero FIR material fact.',
          citationId: 'bnss-173'
        }
      ],
      readyLine: 'Good — I\'ve noted all three facts. The WhatsApp threat, the anti-ragging notice, and Room 304 as the locked venue. Now let\'s face Vikram with the law on our side.'
    },
    stage2: {
      rounds: [
        {
          claimSpeaker: 'Senior Vikram',
          claimText: '"Relax fresher, making juniors run errands at midnight is just harmless college bonding! Calling this ragging is ridiculous—nothing physical even happened!"',
          options: [
            {
              label: 'UGC Reg. 2009 (Reg. 3) — Psychological & Verbal Ragging Definition',
              isCorrect: true,
              citationId: 'ugc-reg-3',
              rebuttal: 'SHIELD UP! Regulation 3 of UGC Regulations 2009 explicitly defines ANY conduct causing psychological fear, embarrassment, or sleep deprivation as illegal ragging—no physical injury required.'
            },
            {
              label: 'RTI Act Section 6 — Citizen Information Request',
              isCorrect: false,
              rebuttal: 'RTI targets government record disclosure, not defining what constitutes illegal ragging in a hostel.'
            },
            {
              label: 'POSH Act Section 4 — Workplace ICC Inquiry',
              isCorrect: false,
              rebuttal: 'POSH Act protects against sexual harassment at workplaces; this threat specifically concerns campus ragging definitions.'
            }
          ]
        },
        {
          claimSpeaker: 'Hostel Senior Advisor',
          claimText: '"Even if you send a message to the Principal tomorrow, colleges protect their NIRF ranking. We will smoothly close the matter internally without any police record!"',
          options: [
            {
              label: 'Article 22(1) — Right to Consult Legal Counsel on Arrest',
              isCorrect: false,
              rebuttal: 'Article 22 protects detainees during police arrest; you need the law forcing the college Principal to act.'
            },
            {
              label: 'UGC Reg. 2009 (Reg. 7) — Mandatory 24-Hr Police FIR by Principal',
              isCorrect: true,
              citationId: 'ugc-reg-7',
              rebuttal: 'INTIMIDATION SHATTERED! Under Regulation 7.1, the Head of Institution MUST file a police FIR within 24 hours—covering it up exposes college officials to personal prosecution and UGC de-recognition!'
            },
            {
              label: 'Prevention of Corruption Act Sec. 7 — Bribe Demand',
              isCorrect: false,
              rebuttal: 'That applies to bribery by public officials, not mandatory FIR duties on college Heads under UGC norms.'
            }
          ]
        },
        {
          claimSpeaker: 'Senior Vikram',
          claimText: '"You stay in our hostel block. As long as you live inside campus walls, you leave constitutional rights outside the gate!"',
          options: [
            {
              label: 'Article 21 — Fundamental Right to Life & Personal Dignity',
              isCorrect: true,
              citationId: 'art-21',
              rebuttal: 'CONSTITUTIONAL SHIELD ENGAGED! The Supreme Court held in Francis Coralie Mullin & Vishwa Jagriti Mission that Right to Life under Article 21 protects personal dignity inside every Indian campus.'
            },
            {
              label: 'BNSS Section 35 — Arrest Notice Safeguard',
              isCorrect: false,
              rebuttal: 'BNSS Sec. 35 governs police arrest procedure for offences up to 7 years, not fundamental dignity inside hostels.'
            },
            {
              label: 'RTI Act Section 20 — ₹250/day Fine on Officer',
              isCorrect: false,
              rebuttal: 'RTI penalties apply to defaulting Public Information Officers, not campus dignity rights.'
            }
          ]
        }
      ]
    },
    stage3: {
      challenges: [
        {
          statement: '"Because the incident happened inside a private university campus, the local police station has zero jurisdiction to register an FIR unless our campus Proctor signs off first!"',
          options: [
            {
              label: 'Violation: BNSS Section 173 (Mandatory Zero FIR Mandate)',
              isCorrect: true,
              citationId: 'bnss-173',
              explanation: 'OBJECTION SUSTAINED! Under Section 173 BNSS 2023, any police station MUST register a Zero FIR immediately regardless of territorial limits or college permission.'
            },
            {
              label: 'Violation: RTI Act Section 20 (Information Penalty)',
              isCorrect: false,
              explanation: 'Incorrect. RTI handles records disclosure, whereas FIR jurisdiction refusal is directly governed by BNSS Section 173.'
            },
            {
              label: 'Violation: Article 15 (Religion/Caste Discrimination)',
              isCorrect: false,
              explanation: 'Not the exact fit here—the unlawful refusal to log an FIR over jurisdiction is struck down by BNSS Sec. 173.'
            }
          ]
        },
        {
          statement: '"Good luck proving anything with saved WhatsApp voice notes and phone screen captures—electronic chats are never accepted as legal evidence!"',
          options: [
            {
              label: 'Violation: Article 32 (Supreme Court Writ)',
              isCorrect: false,
              explanation: 'Article 32 provides constitutional writ remedies before the Supreme Court; evidentiary admissibility is a BSA rule.'
            },
            {
              label: 'Violation: BSA 2023 Section 61 & 63 (Electronic Records)',
              isCorrect: true,
              citationId: 'bsa-61',
              explanation: 'OBJECTION SUSTAINED! Section 61 & 63 of the Bharatiya Sakshya Adhiniyam 2023 expressly make preserved WhatsApp chats, call logs, and audio recordings admissible evidence!'
            },
            {
              label: 'Violation: POSH Act Section 12 (Interim Relief)',
              isCorrect: false,
              explanation: 'POSH Sec. 12 covers interim workplace transfer/leave during sexual harassment inquiries.'
            }
          ]
        },
        {
          statement: '"If you report this on the national helpline, the college can quietly cancel your hostel room and fail you in internals for defamation!"',
          options: [
            {
              label: 'Violation: Article 14 & 19(1)(a) (Equality & Good-Faith Reporting)',
              isCorrect: true,
              citationId: 'art-19',
              explanation: 'OBJECTION SUSTAINED! Article 14 bars arbitrary retaliatory victimisation, and Article 19(1)(a) shields truthful, good-faith whistleblower grievances.'
            },
            {
              label: 'Violation: BNSS Section 175(3) (Magistrate Order)',
              isCorrect: false,
              explanation: 'That covers judicial orders to investigate crimes, whereas institutional retaliation is a constitutional violation.'
            },
            {
              label: 'Violation: IT Act Section 66E (Image Privacy)',
              isCorrect: false,
              explanation: 'Section 66E addresses non-consensual intimate image sharing rather than retaliatory speech suppression.'
            }
          ]
        }
      ]
    },
    stage4: {
      promptSpeaker: 'Warden & Senior Block Lead',
      promptRole: 'Midnight Hostel Office',
      promptText: '"Listen carefully before this escalates. We have 3 paths in front of us right now. Choose carefully—one wrong step can damage your legal position permanently."',
      choices: [
        {
          id: 'recommended',
          label: 'File Written Notice with Principal/ARC + Call UGC Helpline (1800-180-5522)',
          badge: 'RECOMMENDED STATUTORY ROUTE',
          isTrap: false,
          consequence: 'OPTIMAL STRATEGY! Logging a central UGC Anti-Ragging ticket creates an independent federal paper trail. Under Regulation 7, the Principal faces personal liability unless police FIR and disciplinary steps begin within 24 hours.',
          authority: 'College Anti-Ragging Committee & UGC National Cell',
          citationId: 'ugc-reg-7'
        },
        {
          id: 'parallel',
          label: 'Register Universal Zero FIR at Local Police Station (BNSS Sec. 173)',
          badge: 'CRIMINAL ENFORCEMENT',
          isTrap: false,
          consequence: 'STRONG LEGAL SHIELD! Because hallway locking and assault threats are cognizable offenses, filing a written Zero FIR with your preserved WhatsApp export forces immediate criminal accountability.',
          authority: 'Local Police Station (SHO) under BNSS 173',
          citationId: 'bnss-173'
        },
        {
          id: 'trap',
          label: 'Sign "Internal Mutual Apology Slip" & Delete Hostel WhatsApp Chats',
          badge: 'INFORMAL COMPROMISE',
          isTrap: true,
          consequence: 'TRAP TRIGGERED! Signing an unwritten compromise paper allows perpetrators to claim everything was consensual banter. Worse, deleting your original WhatsApp chats destroys digital device hashes required for a Section 63 BSA 2023 certificate!',
          trapLaw: 'Section 63 Bharatiya Sakshya Adhiniyam (BSA 2023) & Witness Coercion Risk',
          citationId: 'bsa-61'
        }
      ]
    },
    stage5: {
      categoryTitle: 'College Bullying & Ragging',
      portals: [
        { name: 'UGC National Anti-Ragging Portal', url: 'https://www.antiragging.in', phone: '1800-180-5522' },
        { name: 'National Emergency Police', url: 'https://112.gov.in', phone: '112' },
        { name: 'NALSA Free Legal Aid', url: 'https://nalsa.gov.in', phone: '15100' }
      ],
      roadmapSteps: [
        { title: 'Preserve Digital Chain', detail: 'Export uncropped screenshots & chat .txt files per BSA Sec. 63 before leaving hostel.' },
        { title: 'Lock Central UGC Ticket', detail: 'Call 1800-180-5522 or email helpline@antiragging.in to generate an immutable federal ID.' },
        { title: 'Serve Stamped Principal Notice', detail: 'Submit the pre-filled complaint below via college email and obtain a stamped receipt.' },
        { title: 'Monitor 24-Hr Mandate', detail: 'If the institution stalls past 24 hours under Reg. 7, walk directly to police with your BNSS 173 draft.' }
      ]
    }
  },

  police_misconduct: {
    id: 'police_misconduct',
    shortLabel: 'Police Misconduct & FIR Refusal',
    title: 'Station Duty Desk: FIR Refusal & Detention',
    subtitle: 'Local Police Station (Thana) • BNSS Sec. 173 Zero FIR / D.K. Basu',
    environment: 'police',
    protagonist: {
      name: 'Rohan Deshmukh',
      role: 'Citizen / Aggrieved Complainant',
      variant: 'citizen_male'
    },
    antagonist: {
      name: 'Sub-Inspector Tiwari',
      role: 'Station Duty Officer',
      variant: 'police_officer'
    },
    statutesSummary: ['BNSS Sec. 173 (Zero FIR)', 'Constitution Article 21 & 22(1)', 'BNSS Sec. 35/36 & D.K. Basu Guidelines', 'BNSS Sec. 175(3) (Magistrate Power)'],
    stage1: {
      locationTag: 'Local Police Station Duty Desk • 10:15 PM',
      introLines: [
        {
          speaker: 'antagonist',
          name: 'Sub-Inspector Tiwari',
          role: 'Station Duty Officer',
          mood: 'stern',
          text: '"Put your bike keys on the counter and unlock your phone right now. Anyway, that assault was in Sector 9—totally out of my thana\'s area. I suggest you leave quietly before I book you for obstruction."'
        },
        {
          speaker: 'protagonist',
          name: 'Rohan Deshmukh (You)',
          role: 'Citizen / Complainant',
          mood: 'concerned',
          text: 'Getting angry here would only give him an excuse to detain me. I need to stay calm and quietly note three things—the CCTV position, the GD register, and his name badge—before I say another word.'
        }
      ],
      hotspots: [
        {
          id: 'clue_cctv',
          label: 'Ceiling Duty-Room CCTV Dome',
          shortTag: 'CCTV Feed',
          x: 22,
          y: 24,
          zoomOrigin: '22% 24%',
          title: 'Station Entrance & Duty Counter CCTV Camera',
          description: 'Active camera overlooking the Thana desk. Under Supreme Court orders, station audio-video footage must be retained for 18 months to verify detention and refusal.',
          legalRule: 'Paramvir Singh Saini (SC 2020) & BSA 2023 Sec. 63: Footage preservation can be demanded by petition.',
          citationId: 'bsa-61'
        },
        {
          id: 'clue_gd',
          label: 'Closed General Diary (GD) Register',
          shortTag: 'Station Diary',
          x: 52,
          y: 66,
          zoomOrigin: '52% 66%',
          title: 'Refusal to Log General Diary & FIR Timestamp',
          description: 'The duty desk register sits slammed shut. Officer refused to assign a GD entry number or stamp a copy of your written Section 173 complaint.',
          legalRule: 'BNSS Sec. 173(1): Duty officer is legally mandated to record cognizable info regardless of area limits.',
          citationId: 'bnss-173'
        },
        {
          id: 'clue_plate',
          label: 'Officer Nameplate & Seized Keys',
          shortTag: 'Badge & Keys',
          x: 78,
          y: 54,
          zoomOrigin: '78% 54%',
          title: 'Uniform Name Tag & Unreceipted Property Hold',
          description: 'Exact spelling on chest nameplate ("SI R.K. Tiwari") and vehicle keys placed on desk without a lawful Panchnama / Seizure Memo.',
          legalRule: 'D.K. Basu Guidelines & Article 22(1): Mandatory officer identification, family intimation, and memo.',
          citationId: 'art-22'
        }
      ],
      readyLine: 'Right. I\'ve noted the CCTV position, the closed diary, and SI Tiwari\'s nameplate. Now I know exactly what this officer is obligated to do—and I\'m ready to tell him.'
    },
    stage2: {
      rounds: [
        {
          claimSpeaker: 'Sub-Inspector Tiwari',
          claimText: '"The incident occurred two kilometers past the highway circle—that belongs to Sector 9 station! I am legally barred from writing your FIR here!"',
          options: [
            {
              label: 'BNSS Section 173(1) — Universal Zero FIR Obligation',
              isCorrect: true,
              citationId: 'bnss-173',
              rebuttal: 'SHIELD ACTIVATED! Under Section 173 BNSS 2023 (and prior Sec 154 CrPC / Lalita Kumari), ANY police station in India MUST register a Zero FIR irrespective of jurisdiction and then transfer it!'
            },
            {
              label: 'UGC Regulations 2009 — Campus Discipline',
              isCorrect: false,
              rebuttal: 'UGC Regulations apply inside higher education institutions, not Station House Officer FIR duties.'
            },
            {
              label: 'POSH Act Section 4 — Workplace Committee',
              isCorrect: false,
              rebuttal: 'POSH governs workplace sexual harassment committees, not police territorial FIR rules.'
            }
          ]
        },
        {
          claimSpeaker: 'Sub-Inspector Tiwari',
          claimText: '"Hand over your unlocked smartphone to browse your personal chats and sit inside the back room—I don\'t need to explain why I am detaining you!"',
          options: [
            {
              label: 'RTI Act Section 20 — CPIO Personal Fine',
              isCorrect: false,
              rebuttal: 'RTI Section 20 penalizes withheld public records; arbitrary phone searches and unexplained detention strike fundamental liberty!'
            },
            {
              label: 'Article 21 (Privacy) & Article 22(1) — Right to Grounds of Arrest & Counsel',
              isCorrect: true,
              citationId: 'art-22',
              rebuttal: 'SHIELD ENGAGED! Under Puttaswamy (Article 21), police cannot inspect private digital phones without lawful warrant. Article 22(1) prohibits any detention without immediately stating grounds and letting you call a lawyer or family.'
            },
            {
              label: 'UGC Regs 2023 — Student Ombudsperson',
              isCorrect: false,
              rebuttal: 'Student Ombudsperson applies to university grievances, not police checkpoint detention.'
            }
          ]
        },
        {
          claimSpeaker: 'Sub-Inspector Tiwari',
          claimText: '"Talk back one more time and I will arrest you without paperwork and throw you in lockup for the weekend!"',
          options: [
            {
              label: 'BNSS Sec. 35/36 & D.K. Basu Guidelines — Arrest Safeguards',
              isCorrect: true,
              citationId: 'bnss-35',
              rebuttal: 'OVERREACH DEFLECTED! Under Section 35 BNSS, offences up to 7 years require written appearance notice before arrest. Every detainee must be logged in the public District Control Room register under Section 36!'
            },
            {
              label: 'Prevention of Corruption Act Sec. 7',
              isCorrect: false,
              rebuttal: 'Bribe solicitation falls under Sec. 7 PCA, whereas arbitrary arrest safeguards live in BNSS Sec. 35/36 & D.K. Basu.'
            },
            {
              label: 'Article 19(1)(a) — Public Speech',
              isCorrect: false,
              rebuttal: 'While speech matters, specific procedural shields against summary jail threats are locked in BNSS Sec. 35 & 36.'
            }
          ]
        }
      ]
    },
    stage3: {
      challenges: [
        {
          statement: '"If the Station House Officer refuses your complaint at the desk, Indian law leaves you helpless—only police officers can order an investigation."',
          options: [
            {
              label: 'Violation: BNSS Section 175(3) (Magistrate Power to Order Investigation)',
              isCorrect: true,
              citationId: 'bnss-175',
              explanation: 'OBJECTION SUSTAINED! If the SHO and District SP/DCP fail to register your FIR, Section 175(3) BNSS empowers a Judicial Magistrate to directly order the police to lodge the FIR and investigate!'
            },
            {
              label: 'Violation: RTI Act Section 6(1) (Application Fee)',
              isCorrect: false,
              explanation: 'RTI reveals information, whereas compelling a refused criminal investigation requires escalation to SP/DCP and then Judicial Magistrate under BNSS Sec. 175(3).'
            },
            {
              label: 'Violation: IT Act Section 66E',
              isCorrect: false,
              explanation: 'IT Act 66E addresses intimate cyber privacy violations, not refused police investigations.'
            }
          ]
        },
        {
          statement: '"My checkpoint verbal threat isn\'t recorded anywhere—the station\'s CCTV footage gets overwritten daily and no citizen can demand it!"',
          options: [
            {
              label: 'Violation: UGC Regulation 7 (24-Hr Notice)',
              isCorrect: false,
              explanation: 'UGC Regulation 7 governs colleges, not police CCTV mandates.'
            },
            {
              label: 'Violation: BSA 2023 Sec. 61/63 & Supreme Court CCTV Preservation Order',
              isCorrect: true,
              citationId: 'bsa-61',
              explanation: 'OBJECTION SUSTAINED! Under Paramvir Singh Saini, police stations must retain CCTV for up to 18 months. Filing a prompt preservation petition makes that footage admissible electronic proof under BSA Sec. 63!'
            },
            {
              label: 'Violation: Article 15 (Equal Public Access)',
              isCorrect: false,
              explanation: 'Not the exact fit—electronic CCTV preservation is anchored in Supreme Court directives and BSA 2023 Sec. 63.'
            }
          ]
        },
        {
          statement: '"A uniformed officer has unchecked discretion to pick citizens out, seize property without a memo, and threaten false cases."',
          options: [
            {
              label: 'Violation: Article 14 (No Arbitrary State Action) & BNS Sec. 198/199',
              isCorrect: true,
              citationId: 'art-14',
              explanation: 'OBJECTION SUSTAINED! Article 14 forbids arbitrary state coercion, and BNS Sec. 198/199 (formerly 166/166A IPC) makes it a punishable offence for a public officer to knowingly disobey lawful procedures!'
            },
            {
              label: 'Violation: POSH Act Section 12',
              isCorrect: false,
              explanation: 'POSH governs workplace sexual harassment complaints, not arbitrary police coercion.'
            },
            {
              label: 'Violation: Consumer Protection Act',
              isCorrect: false,
              explanation: 'Sovereign police functions are governed by Constitutional and criminal procedure guarantees, not consumer service contracts.'
            }
          ]
        }
      ]
    },
    stage4: {
      promptSpeaker: 'Desk Sergeant & Bystander Counsel',
      promptRole: 'Station Front Counter',
      promptText: '"Officer Tiwari now pushes a folded blank sheet across the counter while muttering about night lockup. How do you protect yourself and enforce your FIR?"',
      choices: [
        {
          id: 'recommended',
          label: 'Submit Written Representation to District SP / DCP + Petition Station CCTV Preservation',
          badge: 'RECOMMENDED ESCALATION',
          isTrap: false,
          consequence: 'EXCELLENT MOVE! Escalating cleanly by Registered Post / Email to the District Superintendent (SP/DCP) and State Police Complaints Authority bypasses local station collusion and locks CCTV preservation.',
          authority: 'District SP/DCP & State Police Complaints Authority (PCA)',
          citationId: 'bnss-173'
        },
        {
          id: 'parallel',
          label: 'Prepare Affidavit Petition for Judicial Magistrate under BNSS Sec. 175(3)',
          badge: 'JUDICIAL REMEDY',
          isTrap: false,
          consequence: 'EFFECTIVE JUDICIAL SHIELD! With proof of written refusal/dispatch to the SP, approaching the Magistrate (or free DLSA legal counsel via 15100) empowers a judicial order directing FIR registration.',
          authority: 'Chief Judicial Magistrate / DLSA Free Legal Aid',
          citationId: 'bnss-175'
        },
        {
          id: 'trap',
          label: 'Shout Back Inside Station & Sign Blank "Dispute Resolved" Paper to Get Keys',
          badge: 'HIGH-RISK TRAP',
          isTrap: true,
          consequence: 'TRAP TRIGGERED! Signing a blank undertaking lets errant personnel type false admissions ("keys returned undamaged, citizen withdrew complaint"), while heated shouting inside the station invites fabricated charges of obstructing public duty!',
          trapLaw: 'Evidentiary Forfeiture under BSA 2023 & Risk of Counter-FIR',
          citationId: 'art-22'
        }
      ]
    },
    stage5: {
      categoryTitle: 'Police Misconduct & FIR Refusal',
      portals: [
        { name: 'National Human Rights Commission (NHRC)', url: 'https://hrcnet.nic.in', phone: '14433' },
        { name: 'National Emergency / Helpline', url: 'https://112.gov.in', phone: '112' },
        { name: 'NALSA Free Legal Aid', url: 'https://nalsa.gov.in', phone: '15100' }
      ],
      roadmapSteps: [
        { title: 'Note Exact Identifiers', detail: 'Write down station name, officer nameplate, exact arrival/refusal times, and checkpost GPS.' },
        { title: 'Dispatch to SP / DCP', detail: 'Send the pre-filled Zero FIR complaint below to the District SP via Registered Post + email (BNSS 173(4)).' },
        { title: 'Demand CCTV Preservation', detail: 'Request 18-month station CCTV preservation citing Paramvir Singh Saini judgment.' },
        { title: 'Magistrate / PCA Backup', detail: 'If SP takes no action within 14 days, file Sec. 175(3) petition before Judicial Magistrate or PCA.' }
      ]
    }
  },

  college_staff_misuse: {
    id: 'college_staff_misuse',
    shortLabel: 'Withheld Admit Card / Degree',
    title: 'Registrar\'s Cabin: Withheld Admit Card & Marks',
    subtitle: 'University Accounts & Admin Wing • UGC Regs 2023 / Article 14',
    environment: 'university',
    protagonist: {
      name: 'Meera Nair',
      role: 'Final-Year B.Sc Student',
      variant: 'student_female'
    },
    antagonist: {
      name: 'Dean Kulkarni',
      role: 'Dean of Examinations & Accounts',
      variant: 'college_dean'
    },
    statutesSummary: ['UGC Grievance Redressal Regs 2023', 'UGC Prohibition on Original Certificates', 'Article 14 (Natural Justice)', 'RTI Act Sec. 6(1) & 7(1) (48-Hr)'],
    stage1: {
      locationTag: 'University Admin Block • 11:15 AM (Exam Eve)',
      introLines: [
        {
          speaker: 'antagonist',
          name: 'Dean Kulkarni',
          role: 'Dean of Examinations & Accounts',
          mood: 'stern',
          text: '"Your exams are at 9 AM tomorrow. Unless you deposit ₹15,000 as a building corpus levy in cash at Window 2 today, your hall ticket stays in my drawer—and so does your original 12th marksheet."'
        },
        {
          speaker: 'protagonist',
          name: 'Meera Nair (You)',
          role: 'Final-Year Student',
          mood: 'concerned',
          text: 'Every single rupee of my tuition is already cleared! Before I let them bully me out of writing my exam, let me check the records right here in this room.'
        }
      ],
      hotspots: [
        {
          id: 'clue_challan',
          label: 'Cleared Fee Portal Slip on Desk',
          shortTag: 'Fee Receipt',
          x: 25,
          y: 62,
          zoomOrigin: '25% 62%',
          title: 'Zero-Dues Tuition Payment Receipt',
          description: 'Official semester portal printout confirming ₹0 pending statutory dues and 86% attendance recorded before exams.',
          legalRule: 'Article 14 Fairness: Satisfying published university criteria confers legal right to sit exams.',
          citationId: 'art-14'
        },
        {
          id: 'clue_ordinance',
          label: 'Bound UGC Regulation Manual',
          shortTag: 'UGC Rules',
          x: 52,
          y: 35,
          zoomOrigin: '52% 35%',
          title: 'UGC Non-Retention & SGRC Mandate Book',
          description: 'Official Gazette notification explicitly declaring withholding original certificates or forcing extra unapproved levies illegal.',
          legalRule: 'UGC Grievance Regs 2023: Mandates SGRC & Ombudsperson intervention within 15 working days.',
          citationId: 'ugc-gr-2023'
        },
        {
          id: 'clue_email',
          label: 'Accounts Office Cash Levy Demand Memo',
          shortTag: 'Cash Demand',
          x: 78,
          y: 52,
          zoomOrigin: '78% 52%',
          title: 'Unlisted ₹15,000 Cash Notice in Tray',
          description: 'Unsigned departmental sticky note demanding unreceipted cash instead of bank challan before releasing hall tickets.',
          legalRule: 'BSA Sec. 63 & Natural Justice: Contradicts official fee prospectus.',
          citationId: 'bsa-61'
        }
      ],
      readyLine: 'All three proofs in hand: the zero-dues receipt, the UGC notification, and their unofficial cash demand slip. Time to face Dean Kulkarni.'
    },
    stage2: {
      rounds: [
        {
          claimSpeaker: 'Dean Kulkarni',
          claimText: '"Wait till you graduate—your original Class 10 & 12 certificates are institutional collateral! We hold students\' original marksheets and hall tickets whenever we please!"',
          options: [
            {
              label: 'UGC Regs 2023 (SGRC) — Ban on Retaining Original Docs & Hall Tickets',
              isCorrect: true,
              citationId: 'ugc-gr-2023',
              rebuttal: 'SHIELD DEPLOYED! Under binding UGC Guidelines on Refund of Fees & Grievance Redressal Regulations 2023, NO college can retain original certificates or arbitrarily withhold admit cards!'
            },
            {
              label: 'BNSS Section 35 — Police Arrest Notice',
              isCorrect: false,
              rebuttal: 'BNSS Sec. 35 applies to criminal arrests by police, not academic document detention.'
            },
            {
              label: 'POSH Act Section 4 — Workplace ICC',
              isCorrect: false,
              rebuttal: 'POSH addresses workplace sexual harassment rather than university examination rights.'
            }
          ]
        },
        {
          claimSpeaker: 'Dean Kulkarni',
          claimText: '"This campus runs on the Principal\'s sole discretion. No outside officer has any say over our internal examination decisions!"',
          options: [
            {
              label: 'Prevention of Corruption Act Sec. 7',
              isCorrect: false,
              rebuttal: 'PCA Sec. 7 covers bribery demands in public offices; institutional fairness is grounded in Article 14 & Natural Justice.'
            },
            {
              label: 'Article 14 — Equality & Principles of Natural Justice',
              isCorrect: true,
              citationId: 'art-14',
              rebuttal: 'ARBITRARINESS BLOCKED! Educational bodies performing public duties are bound by Article 14—no penalty or exam bar can be imposed without notice, hearing, and rational rule.'
            },
            {
              label: 'IT Act Section 66E',
              isCorrect: false,
              rebuttal: 'IT Act 66E concerns intimate privacy imagery, not university natural justice.'
            }
          ]
        },
        {
          claimSpeaker: 'Dean Kulkarni',
          claimText: '"Give a formal letter if you like—our clerk won\'t give you the reasons in writing until next semester is already over!"',
          options: [
            {
              label: 'RTI Act Sec. 6(1) & 7(1) — Right to Records & Expedited Timeline',
              isCorrect: true,
              citationId: 'rti-sec-6',
              rebuttal: 'PAPER TRAIL LOCKED! For public/aided universities, Section 6(1) compels disclosure of official rules/orders, and SGRC / UGC e-Samadhan enforces fast redressal.'
            },
            {
              label: 'BNSS Section 175(3)',
              isCorrect: false,
              rebuttal: 'Section 175(3) applies to Magistrate orders for police FIR investigation.'
            },
            {
              label: 'UGC Anti-Ragging Reg. 3',
              isCorrect: false,
              rebuttal: 'Regulation 3 defines ragging conduct; student fee and document grievances fall under UGC Regs 2023 and RTI.'
            }
          ]
        }
      ]
    },
    stage3: {
      challenges: [
        {
          statement: '"A college can demand unreceipted \'development cash\' on exam eve and lock out students whose prospectus showed zero pending fees!"',
          options: [
            {
              label: 'Violation: UGC Grievance Redressal Regs 2023 & Article 14',
              isCorrect: true,
              citationId: 'ugc-gr-2023',
              explanation: 'OBJECTION SUSTAINED! Collecting unapproved fees above prospectus or coercively blocking admit cards violates UGC Regulations 2023 and can trigger UGC punitive sanctions!'
            },
            {
              label: 'Violation: Article 22(1) (Arrest Counsel)',
              isCorrect: false,
              explanation: 'Article 22 governs custodial arrest; fee & document coercion violates UGC Regs 2023 & Article 14.'
            },
            {
              label: 'Violation: POSH Act Section 12',
              isCorrect: false,
              explanation: 'POSH deals with interim relief during sexual harassment inquiries.'
            }
          ]
        },
        {
          statement: '"Email receipts from our student portal and screenshots of that Accounts WhatsApp demand hold zero legal weight before the University Ombudsperson!"',
          options: [
            {
              label: 'Violation: Article 17 (Untouchability)',
              isCorrect: false,
              explanation: 'Not relevant here; evidentiary validity of portal receipts falls under BSA 2023.'
            },
            {
              label: 'Violation: BSA 2023 Section 61 & 63 (Electronic Records)',
              isCorrect: true,
              citationId: 'bsa-61',
              explanation: 'OBJECTION SUSTAINED! Electronic fee challans, emails, and portal notifications preserved in full are fully admissible records under Section 61 & 63 BSA 2023!'
            },
            {
              label: 'Violation: BNSS Section 35',
              isCorrect: false,
              explanation: 'BNSS Sec. 35 applies to arrest notices for criminal offenses.'
            }
          ]
        },
        {
          statement: '"Any student who uploads an online complaint against our management on UGC e-Samadhan will be rusticated immediately!"',
          options: [
            {
              label: 'Violation: Article 19(1)(a) & Natural Justice Shield',
              isCorrect: true,
              citationId: 'art-19',
              explanation: 'OBJECTION SUSTAINED! Reporting bona fide institutional irregularities to statutory regulators (UGC e-Samadhan / Ombudsperson) is constitutionally protected against malicious expulsion!'
            },
            {
              label: 'Violation: BNSS Section 173',
              isCorrect: false,
              explanation: 'BNSS Sec. 173 governs police Zero FIR registration.'
            },
            {
              label: 'Violation: RTI Act Section 20',
              isCorrect: false,
              explanation: 'RTI Sec. 20 penalizes defaulting Public Information Officers for hiding records.'
            }
          ]
        }
      ]
    },
    stage4: {
      promptSpeaker: 'Accounts Officer',
      promptRole: 'Registrar Chamber Counter',
      promptText: '"Exam hall doors open tomorrow morning. Choose carefully how you force release of your hall ticket & original marksheet without jeopardizing your case."',
      choices: [
        {
          id: 'recommended',
          label: 'Email Urgent Appeal to SGRC & University Ombudsperson + Log Ticket on UGC e-Samadhan',
          badge: 'RECOMMENDED STATUTORY ROUTE',
          isTrap: false,
          consequence: 'STRATEGIC VICTORY! Filing on samadhan.ugc.ac.in copies the Vice-Chancellor, University Ombudsperson, and UGC Bureau—institutions avoid withholding hall tickets once a central SGRC/UGC ticket exists.',
          authority: 'Student Grievance Redressal Committee (SGRC) & University Ombudsperson',
          citationId: 'ugc-gr-2023'
        },
        {
          id: 'parallel',
          label: 'Serve Written Demand to Registrar/State Higher Education Council Citing High Court Precedents',
          badge: 'EXPEDITED LEGAL NOTICE',
          isTrap: false,
          consequence: 'POWERFUL PRESSURE! Putting the Registrar on written notice of High Court rulings (that exams cannot be held ransom to arbitrary fees) coupled with Article 226 urgency unlocks immediate release.',
          authority: 'University Registrar & State Higher Education Council / High Court',
          citationId: 'art-14'
        },
        {
          id: 'trap',
          label: 'Pay ₹15,000 in Cash Without Receipt & Sign Undertaking Waiving Fee Objections',
          badge: 'IRREVERSIBLE TRAP',
          isTrap: true,
          consequence: 'TRAP TRIGGERED! Paying unreceipted cash violates transparency—with zero bank/challan proof under BSA Sec. 63 and a signed waiver undertaking, recovering extortion money or proving coercion later becomes extremely difficult!',
          trapLaw: 'Waiver of Legal Claim & Zero Cash Trail under BSA 2023',
          citationId: 'bsa-61'
        }
      ]
    },
    stage5: {
      categoryTitle: 'Withheld Admit Cards / Degrees',
      portals: [
        { name: 'UGC e-Samadhan Grievance Portal', url: 'https://samadhan.ugc.ac.in', phone: '011-23236288' },
        { name: 'CPGRAMS (Higher Education)', url: 'https://pgportal.gov.in', phone: '1915' },
        { name: 'NALSA Free Legal Aid', url: 'https://nalsa.gov.in', phone: '15100' }
      ],
      roadmapSteps: [
        { title: 'Download Cleared Fee Proof', detail: 'Save PDF copies of semester fee receipts, prospectus terms, and hall ticket portal screenshot.' },
        { title: 'Submit e-Samadhan Ticket', detail: 'Log an urgent grievance on samadhan.ugc.ac.in attaching fee receipts & the illegal demand note.' },
        { title: 'Send Formal Registrar Notice', detail: 'Dispatch the generated complaint citing UGC Regs 2023 directly to Principal, Dean & Ombudsperson.' },
        { title: 'Writ / Consumer Remedy', detail: 'If exams or original degrees stay blocked, approach High Court (Art. 226) or District Consumer Commission.' }
      ]
    }
  },

  govt_misconduct: {
    id: 'govt_misconduct',
    shortLabel: 'Govt Bribe & File Stalling',
    title: 'Window #4: Deliberate Delay & Bribe Demand',
    subtitle: 'Municipal & Revenue Office • Prevention of Corruption Act / RTI Act 2005',
    environment: 'govt',
    protagonist: {
      name: 'Sunita Verma',
      role: 'Small Business Applicant',
      variant: 'citizen_female'
    },
    antagonist: {
      name: 'Clerk Mishra',
      role: 'Senior Revenue Window Clerk',
      variant: 'govt_clerk'
    },
    statutesSummary: ['PC Act 1988 Sec. 7 & 8', 'RTI Act 2005 Sec. 6(1) & 20', 'Article 14 (No Arbitrariness)', 'State Right to Public Services Act'],
    stage1: {
      locationTag: 'Municipal Revenue Counter #4 • 02:30 PM',
      introLines: [
        {
          speaker: 'antagonist',
          name: 'Clerk Mishra',
          role: 'Window #4 Revenue Staff',
          mood: 'stern',
          text: '"Look madam, your trade license has \'technical issues\'. It\'s going to sit in that cupboard indefinitely unless you settle a ₹5,000 \'handling fee\' with my boy waiting outside the gate."'
        },
        {
          speaker: 'protagonist',
          name: 'Sunita Verma (You)',
          role: 'Business Owner / Applicant',
          mood: 'concerned',
          text: 'Paying bribes only invites worse demands later. Let me calmly gather three facts right here at this counter before I say another word.'
        }
      ],
      hotspots: [
        {
          id: 'clue_token',
          label: 'Stamped Challan Token (#402)',
          shortTag: 'Fee Receipt',
          x: 24,
          y: 63,
          zoomOrigin: '24% 63%',
          title: 'Dated Application Receipt (45 Days Pending)',
          description: 'Official stamped receipt confirming complete documents & statutory fees deposited 45 days ago.',
          legalRule: 'Article 14 & Citizen Charter: Unexplained delay far beyond deadline creates statutory accountability.',
          citationId: 'art-14'
        },
        {
          id: 'clue_charter',
          label: 'Wall Citizen Charter Board',
          shortTag: '15-Day SLA',
          x: 52,
          y: 28,
          zoomOrigin: '52% 28%',
          title: 'Mandatory Right to Public Services SLA Board',
          description: 'Public wall notice mandating Permit Delivery within 15 Working Days and listing penalty per day for default.',
          legalRule: 'RTI Act Sec. 6(1): Citizen can demand daily file movement register to pinpoint delay.',
          citationId: 'rti-sec-6'
        },
        {
          id: 'clue_drawer',
          label: 'Bribe Slips & Tout Instruction',
          shortTag: 'Undue Demand',
          x: 78,
          y: 50,
          zoomOrigin: '78% 50%',
          title: 'Window #4 Unattended File Stack & Agent Slip',
          description: 'Contemporaneous written note logging Clerk Mishra\'s verbal demand for ₹5,000 outside office.',
          legalRule: 'Prevention of Corruption Act Sec. 7: Demanding undue advantage indirectly is punishable by 3–7 years jail.',
          citationId: 'pca-sec-7'
        }
      ],
      readyLine: 'I have the stamped receipt, the 15-day charter SLA, and his agent\'s bribe demand noted. Now let\'s answer Clerk Mishra with the law.'
    },
    stage2: {
      rounds: [
        {
          claimSpeaker: 'Clerk Mishra',
          claimText: '"Files take 8 months if you go \'by the book\'. Giving a little speed fee outside to an agent isn\'t a crime—I\'m not taking anything inside my office!"',
          options: [
            {
              label: 'PC Act Section 7 — Indirect Bribe Demand Is a Serious Crime',
              isCorrect: true,
              citationId: 'pca-sec-7',
              rebuttal: 'SHIELD UP! Section 7 of the Prevention of Corruption Act makes obtaining or ATTEMPTING to obtain any undue advantage—directly OR through a tout—punishable with 3 to 7 years imprisonment!'
            },
            {
              label: 'UGC Regulations 2009 Reg. 7',
              isCorrect: false,
              rebuttal: 'UGC rules address university ragging; bribery by public officials falls squarely under the Prevention of Corruption Act.'
            },
            {
              label: 'POSH Act Section 4',
              isCorrect: false,
              rebuttal: 'POSH addresses workplace sexual harassment committees, not bribery at revenue windows.'
            }
          ]
        },
        {
          claimSpeaker: 'Clerk Mishra',
          claimText: '"Go ahead and complain! Nobody has to show citizens internal dispatch logs or explain which table your permit is sitting on!"',
          options: [
            {
              label: 'Article 22(1) — Detention Lawyer Access',
              isCorrect: false,
              rebuttal: 'Article 22 applies to police custody arrests; the fundamental statutory tool to inspect stalled files is RTI!'
            },
            {
              label: 'RTI Act Sec. 6(1) & 7(1) — Right to Daily File Movement Log',
              isCorrect: true,
              citationId: 'rti-sec-6',
              rebuttal: 'BUREAUCRATIC WALL BROKEN! Under Section 6(1) of the RTI Act, any citizen for ₹10 can legally demand certified daily file movement sheets showing exactly who stalled the file!'
            },
            {
              label: 'BNSS Section 35 — Appearance Notice',
              isCorrect: false,
              rebuttal: 'BNSS Sec. 35 regulates police arrest notices, not administrative transparency.'
            }
          ]
        },
        {
          claimSpeaker: 'Clerk Mishra',
          claimText: '"Even if an RTI lands here, government officers never get fined personally—the department just ignores it!"',
          options: [
            {
              label: 'RTI Act Section 20 — ₹250/Day Personal Salary Penalty',
              isCorrect: true,
              citationId: 'rti-sec-20',
              rebuttal: 'ACCOUNTABILITY LOCKED! Under Section 20 RTI Act, the Information Commission deducts ₹250 per day (up to ₹25,000) directly from the officer\'s OWN personal salary plus marks their service book!'
            },
            {
              label: 'IT Act Section 66E',
              isCorrect: false,
              rebuttal: 'IT Act 66E governs cyber visual privacy violations, not administrative transparency penalties.'
            },
            {
              label: 'BNSS Section 175(3)',
              isCorrect: false,
              rebuttal: 'BNSS Sec. 175(3) authorizes Judicial Magistrates to order police investigations.'
            }
          ]
        }
      ]
    },
    stage3: {
      challenges: [
        {
          statement: '"A citizen\'s statutory application can be delayed arbitrarily past published Citizen Charter limits without any written justification!"',
          options: [
            {
              label: 'Violation: Article 14 & State Public Services Guarantee Act',
              isCorrect: true,
              citationId: 'art-14',
              explanation: 'OBJECTION SUSTAINED! Arbitrary state inaction violates Article 14 and triggers automatic daily penalties/appeals under Public Services Guarantee statutes!'
            },
            {
              label: 'Violation: UGC Regulations 2023',
              isCorrect: false,
              explanation: 'UGC Regs 2023 govern college student grievances rather than municipal licenses.'
            },
            {
              label: 'Violation: Article 22 (Magistrate 24-Hr Production)',
              isCorrect: false,
              explanation: 'Article 22 governs physical detention and arrest rather than administrative file delays.'
            }
          ]
        },
        {
          statement: '"Asking who held my license file on the central CPGRAMS portal counts as obstructing government work!"',
          options: [
            {
              label: 'Violation: BNSS Section 35',
              isCorrect: false,
              explanation: 'BNSS Sec. 35 applies to police arrest procedures, not citizen grievance speech.'
            },
            {
              label: 'Violation: Article 19(1)(a) — Citizen Right to Know & Petition',
              isCorrect: true,
              citationId: 'art-19',
              explanation: 'OBJECTION SUSTAINED! As reaffirmed in Union of India v. ADR, citizens hold a constitutional Right to Know under Article 19(1)(a) backed by transparent portals like CPGRAMS!'
            },
            {
              label: 'Violation: POSH Act Section 12',
              isCorrect: false,
              explanation: 'POSH covers workplace sexual harassment protections.'
            }
          ]
        },
        {
          statement: '"Since I only verbally suggested paying my assistant ₹5,000 and didn\'t sign a slip, no anti-corruption authority can register a case!"',
          options: [
            {
              label: 'Violation: Prevention of Corruption Act Sec. 7 & BSA Digital Proof',
              isCorrect: true,
              citationId: 'pca-sec-7',
              explanation: 'OBJECTION SUSTAINED! Attempting or demanding a bribe orally or through a tout violates Section 7 PC Act—Anti-Corruption Bureaus (ACB) routinely catch offenders via official trap operations!'
            },
            {
              label: 'Violation: Article 17 (Untouchability)',
              isCorrect: false,
              explanation: 'Article 17 abolishes untouchability and is not the statute governing bribery.'
            },
            {
              label: 'Violation: UGC Reg. 2009 Reg. 3',
              isCorrect: false,
              explanation: 'UGC Reg. 3 applies to college ragging.'
            }
          ]
        }
      ]
    },
    stage4: {
      promptSpeaker: 'Assistant Tout Outside Window #4',
      promptRole: 'Municipal Courtyard',
      promptText: '"Your business opening is next Monday. Clerk Mishra says settle in cash outside or wait forever. Which action route do you pick right now?"',
      choices: [
        {
          id: 'recommended',
          label: 'File Section 6(1) RTI on File Movement + Lodge CPGRAMS / Lokayukta Grievance',
          badge: 'RECOMMENDED CIVIC WEAPON',
          isTrap: false,
          consequence: 'WINNING PAPER TRAIL! Filing an RTI requesting daily officer movement notes coupled with a CPGRAMS ticket alerts Senior Department Secretaries—stalled files almost always clear rapidly once Sec. 20 salary penalties loom!',
          authority: 'Public Information Officer (RTI Sec. 6) & CPGRAMS / Lokayukta',
          citationId: 'rti-sec-6'
        },
        {
          id: 'parallel',
          label: 'Contact State Anti-Corruption Bureau (ACB) / CVC Vigilance Helpline to Report Demand',
          badge: 'ANTI-BRIBERY ENFORCEMENT',
          isTrap: false,
          consequence: 'DECISIVE ACTION! Vigilance & ACB units investigate public servants demanding speed money under PC Act Sec. 7, providing trap verification and departmental suspension.',
          authority: 'State Anti-Corruption Bureau (ACB) / CVC Vigilance',
          citationId: 'pca-sec-7'
        },
        {
          id: 'trap',
          label: 'Pay ₹5,000 "Speed Money" Cash to the Agent Outside Gate to Get Permit Quickly',
          badge: 'ILLEGAL TRAP',
          isTrap: true,
          consequence: 'TRAP TRIGGERED! Under the amended Section 8 of the Prevention of Corruption Act (2018), even a bribe-giver commits an offence punishable up to 7 years unless coerced AND reported to law enforcement within 7 days! Plus, paying invites endless repeat extortion.',
          trapLaw: 'Criminal Liability under Section 8 Prevention of Corruption Act (2018 Amendment)',
          citationId: 'pca-sec-7'
        }
      ]
    },
    stage5: {
      categoryTitle: 'Government Official Misconduct',
      portals: [
        { name: 'CPGRAMS Official Portal', url: 'https://pgportal.gov.in', phone: '1800-11-1555' },
        { name: 'RTI Online (Central/State)', url: 'https://rtionline.gov.in', phone: 'RTI Sec. 6(1)' },
        { name: 'Central Vigilance Commission (CVC)', url: 'https://cvc.gov.in', phone: '1964' }
      ],
      roadmapSteps: [
        { title: 'Lock Original Token Copy', detail: 'Scan original submission challan & citizen charter board photo with date.' },
        { title: 'Dispatch RTI Under Sec. 6(1)', detail: 'Use the generated RTI draft below asking for exact daily movement register & officer names.' },
        { title: 'Register CPGRAMS Ticket', detail: 'Upload scanned receipts to pgportal.gov.in so Head of Department tracks delay.' },
        { title: 'First Appeal at Day 30', detail: 'If file or info stalls past 30 days, trigger First Appellate Authority & Sec. 20 penalty notice.' }
      ]
    }
  },

  workplace_bullying: {
    id: 'workplace_bullying',
    shortLabel: 'Workplace Harassment & POSH',
    title: 'Corporate Boardroom: POSH & Coercion',
    subtitle: 'Corporate Office & ICC Room • POSH Act 2013 / Wages Protection',
    environment: 'office',
    protagonist: {
      name: 'Kavya Iyer',
      role: 'Senior Product Analyst',
      variant: 'student_female'
    },
    antagonist: {
      name: 'Manager / HR Lead',
      role: 'Department Supervisor',
      variant: 'corp_manager'
    },
    statutesSummary: ['POSH Act 2013 Sec. 4 & 11 (ICC)', 'POSH Act Sec. 12 (Interim Relief)', 'BSA 2023 Sec. 63 (Email/Chat Proof)', 'Article 21 (Safe Livelihood)'],
    stage1: {
      locationTag: 'Corporate Glass Conference Room • 06:45 PM',
      introLines: [
        {
          speaker: 'antagonist',
          name: 'Manager / HR Lead',
          role: 'Reporting Authority',
          mood: 'stern',
          text: '"Stop bringing up those late-night messages. We don\'t need any committee noise—sign this \'voluntary resignation with mutual confidentiality\' tonight or we withhold your pending salary!"'
        },
        {
          speaker: 'protagonist',
          name: 'Kavya Iyer (You)',
          role: 'Senior Analyst',
          mood: 'concerned',
          text: 'Never sign under duress and never hand over an unwitnessed device. Let me quickly preserve and examine 3 pieces of evidence right inside this office room.'
        }
      ],
      hotspots: [
        {
          id: 'clue_laptop',
          label: 'Work Laptop Mail Thread',
          shortTag: 'Email Headers',
          x: 24,
          y: 62,
          zoomOrigin: '24% 62%',
          title: 'Unwelcome Late-Night Messages & Threat Email',
          description: 'Official mail chain linking refusal of non-work favours directly to sudden retaliatory PIP / salary freeze threat.',
          legalRule: 'BSA 2023 Sec. 61 & 63: Preserved email headers & screenshots (forwarded/saved safely) are admissible electronic proof.',
          citationId: 'bsa-61'
        },
        {
          id: 'clue_charter',
          label: 'Office Compliance & Headcount Board',
          shortTag: 'POSH ICC Notice',
          x: 52,
          y: 32,
          zoomOrigin: '52% 32%',
          title: 'Company Workforce 45+ Employees Compliance Poster',
          description: 'Reception compliance notice proving company has over 10 employees, legally compelling an Internal Complaints Committee (ICC).',
          legalRule: 'POSH Act Sec. 4 & 26: Workplaces with 10+ staff MUST have a woman-led ICC with an external NGO member.',
          citationId: 'posh-sec-4'
        },
        {
          id: 'clue_salary',
          label: 'HR Policy & Salary Hold Slip',
          shortTag: 'Wages Notice',
          x: 78,
          y: 55,
          zoomOrigin: '78% 55%',
          title: 'Retaliatory Salary Freeze & Coerced Resignation Form',
          description: 'Draft resignation letter stamped "Immediate" alongside withheld earned monthly payslip.',
          legalRule: 'POSH Sec. 12 & Payment of Wages: Coercive retaliation during grievance is strictly illegal.',
          citationId: 'posh-sec-12'
        }
      ],
      readyLine: 'Electronic email headers saved safely, workforce threshold confirmed, and retaliatory notice logged. Shield ready!'
    },
    stage2: {
      rounds: [
        {
          claimSpeaker: 'HR Lead',
          claimText: '"Harassment complaints are handled casually by me behind closed doors. Our company doesn\'t have an external committee, and inquiries take years anyway!"',
          options: [
            {
              label: 'POSH Act Sec. 4 & 11 — Mandatory ICC & 90-Day Inquiry Limit',
              isCorrect: true,
              citationId: 'posh-sec-4',
              rebuttal: 'SHIELD ENGAGED! Under Section 4 POSH Act, every workplace with 10+ staff MUST constitute an ICC chaired by a senior woman plus an external NGO member—and Section 11 mandates finishing inquiries within 90 days!'
            },
            {
              label: 'UGC Regulations 2009 Reg. 7',
              isCorrect: false,
              rebuttal: 'UGC 2009 covers university anti-ragging committees, not corporate workplace committees.'
            },
            {
              label: 'BNSS Section 173 Zero FIR',
              isCorrect: false,
              rebuttal: 'BNSS 173 governs police FIR registration; statutory workplace inquiries are created by POSH Sec. 4.'
            }
          ]
        },
        {
          claimSpeaker: 'Manager',
          claimText: '"Even if a panel sits later, you still have to work right beside my desk every single morning until the verdict comes out!"',
          options: [
            {
              label: 'RTI Act Section 6(1)',
              isCorrect: false,
              rebuttal: 'RTI covers public records in government offices, not private workplace interim transfer protections.'
            },
            {
              label: 'POSH Act Sec. 12 — Mandatory Interim Transfer / Paid Leave',
              isCorrect: true,
              citationId: 'posh-sec-12',
              rebuttal: 'PROTECTION DEPLOYED! Under Section 12 POSH Act, upon written request, the ICC can grant immediate transfer of the respondent OR up to 3 months additional paid leave so you never face daily intimidation!'
            },
            {
              label: 'Prevention of Corruption Act Sec. 7',
              isCorrect: false,
              rebuttal: 'PCA applies to bribery in public office, not workplace interim safety relief.'
            }
          ]
        },
        {
          claimSpeaker: 'HR Lead',
          claimText: '"Employees lose constitutional protections the moment they sign a private corporate offer letter—your dignity & livelihood are entirely at management\'s mercy!"',
          options: [
            {
              label: 'Article 21 — Safe Work Environment & Right to Livelihood',
              isCorrect: true,
              citationId: 'art-21',
              rebuttal: 'CONSTITUTIONAL DEFENSE! Since Vishaka v. State of Rajasthan, Supreme Court rulings ground workplace dignity and freedom from hostile coercion directly in Article 21 & 14!'
            },
            {
              label: 'BNSS Section 35',
              isCorrect: false,
              rebuttal: 'BNSS Sec. 35 applies to police criminal arrest safeguards.'
            },
            {
              label: 'RTI Act Section 20',
              isCorrect: false,
              rebuttal: 'RTI Sec. 20 applies to defaulting Public Information Officers.'
            }
          ]
        }
      ]
    },
    stage3: {
      challenges: [
        {
          statement: '"Exported corporate emails, Slack/Teams messages, and timestamps won\'t count before any committee or Labour Court—company servers wipe everything!"',
          options: [
            {
              label: 'Violation: BSA 2023 Sec. 61 & 63 (Electronic Records)',
              isCorrect: true,
              citationId: 'bsa-61',
              explanation: 'OBJECTION SUSTAINED! Under BSA Sec. 61 & 63, contemporaneously preserved screenshots, message exports, and email metadata are valid admissible records!'
            },
            {
              label: 'Violation: UGC Regulations 2023',
              isCorrect: false,
              explanation: 'UGC Regs 2023 apply to university student grievances, not digital evidence admissibility.'
            },
            {
              label: 'Violation: BNSS Section 175(3)',
              isCorrect: false,
              explanation: 'BNSS 175(3) authorizes Judicial Magistrates to order police investigations.'
            }
          ]
        },
        {
          statement: '"An employer with 45 employees faces zero legal trouble for failing to form an Internal Complaints Committee (ICC)!"',
          options: [
            {
              label: 'Violation: Article 22 (Detention Notice)',
              isCorrect: false,
              explanation: 'Article 22 governs arrest detention; failure to establish an ICC violates the POSH Act!'
            },
            {
              label: 'Violation: POSH Act Section 4 & Section 26 (Penalties & License Revocation)',
              isCorrect: true,
              citationId: 'posh-sec-4',
              explanation: 'OBJECTION SUSTAINED! Under Section 26 POSH Act, employers failing to constitute an ICC face ₹50,000 statutory fines and cancellation of business registration upon repeat breach!'
            },
            {
              label: 'Violation: RTI Act Section 7(1)',
              isCorrect: false,
              explanation: 'RTI timelines bind public authorities, not private employer ICC formation.'
            }
          ]
        },
        {
          statement: '"Withholding earned monthly salary to force an employee into withdrawing a harassment grievance is valid corporate discipline!"',
          options: [
            {
              label: 'Violation: Article 14 & Wage/Retaliation Protections',
              isCorrect: true,
              citationId: 'art-14',
              explanation: 'OBJECTION SUSTAINED! Earned wages cannot be withheld as punitive coercion; Labour Commissioners and Civil/Labour Courts set aside coerced resignations and award back-wages!'
            },
            {
              label: 'Violation: UGC Regulation 3',
              isCorrect: false,
              explanation: 'UGC Reg. 3 defines student ragging, not unpaid employment wages.'
            },
            {
              label: 'Violation: IT Act Section 66E',
              isCorrect: false,
              explanation: 'IT Act 66E covers non-consensual intimate images.'
            }
          ]
        }
      ]
    },
    stage4: {
      promptSpeaker: 'HR Director',
      promptRole: 'Glass Conference Room',
      promptText: '"Your resignation sheet sits on the table beside a confidential settlement offer. Choose how you act before leaving the room tonight."',
      choices: [
        {
          id: 'recommended',
          label: 'File Written POSH Complaint with ICC Presiding Officer + Request Interim Transfer (Sec. 12) + Log on SHe-Box',
          badge: 'RECOMMENDED STATUTORY ROUTE',
          isTrap: false,
          consequence: 'OPTIMAL PROTECTION! Submitting a written complaint within 3 months triggers mandatory 90-day ICC inquiry, interim workplace relief under Sec. 12, and government oversight via Ministry WCD SHe-Box.',
          authority: 'Internal Complaints Committee (ICC) / Ministry WCD SHe-Box',
          citationId: 'posh-sec-4'
        },
        {
          id: 'parallel',
          label: 'Approach District Local Complaints Committee (LCC) & Labour Commissioner (If ICC Missing/Biased)',
          badge: 'EXTERNAL OVERSIGHT ROUTE',
          isTrap: false,
          consequence: 'POWERFUL ESCALATION! Where an employer has no ICC or senior management is implicated, Section 6 empowers the District Magistrate\'s Local Complaints Committee (LCC) to intervene directly alongside Labour Commissioner wage claims.',
          authority: 'District Local Complaints Committee (LCC) & Labour Commissioner',
          citationId: 'posh-sec-12'
        },
        {
          id: 'trap',
          label: 'Sign Coerced "Voluntary Resignation & Silence NDA" + Hand Over Cleared Work Laptop',
          badge: 'COERCION TRAP',
          isTrap: true,
          consequence: 'TRAP TRIGGERED! Handing back your device without independent BSA Sec. 63 backups wipes crucial email header evidence, while signing an unchallenged "voluntary resignation" severely complicates statutory claims for unfair dismissal and withheld dues!',
          trapLaw: 'Loss of Electronic Proof (BSA Sec. 63) & Unfair Settlement Coercion',
          citationId: 'bsa-61'
        }
      ]
    },
    stage5: {
      categoryTitle: 'Workplace Harassment / POSH',
      portals: [
        { name: 'Ministry WCD SHe-Box Portal', url: 'https://shebox.wcd.gov.in', phone: '181 / 1091' },
        { name: 'National Commission for Women', url: 'http://ncwapps.nic.in', phone: '7827170170' },
        { name: 'NALSA Free Legal Aid', url: 'https://nalsa.gov.in', phone: '15100' }
      ],
      roadmapSteps: [
        { title: 'Backup Electronic Proof', detail: 'Save work harassment emails, call logs & payslips off-device per BSA Sec. 63.' },
        { title: 'Written ICC Submission', detail: 'File within 3 months to ICC Chairperson requesting Sec. 12 interim transfer/paid leave.' },
        { title: 'Log SHe-Box / LCC Backup', detail: 'If no active ICC exists, lodge immediately with District Officer\'s LCC & shebox.wcd.gov.in.' },
        { title: 'Labour Wage Recovery', detail: 'Notice employer / Labour Commissioner separately for any unlawfully withheld earned salary.' }
      ]
    }
  },

  threats_intimidation: {
    id: 'threats_intimidation',
    shortLabel: 'Cyber Extortion & Online Threats',
    title: 'Cyber Desk: Online Blackmail & Intimidation',
    subtitle: 'Police Cyber Cell • IT Act Sec. 66E / BNS 351 / BNSS 173',
    environment: 'police',
    protagonist: {
      name: 'Riya Kapoor',
      role: 'Student / Citizen Complainant',
      variant: 'student_female'
    },
    antagonist: {
      name: 'Harasser / Desk Skeptic',
      role: 'Extortion Caller / Skeptical Officer',
      variant: 'senior_student'
    },
    statutesSummary: ['IT Act 2000 Sec. 66E / 67', 'BNS Sec. 351 (Criminal Intimidation)', 'BNSS Sec. 173 (Zero FIR)', 'BSA 2023 Sec. 63 (Electronic URL Proof)'],
    stage1: {
      locationTag: 'Hostel Study / Cyber Station • 09:30 PM',
      introLines: [
        {
          speaker: 'antagonist',
          name: 'Anonymous Extortionist',
          role: 'Blackmail Caller',
          mood: 'stern',
          text: '"Send ₹20,000 via UPI before midnight or these manipulated screenshots hit every college group. Block me and I will delete the chat thread anyway so nobody believes you!"'
        },
        {
          speaker: 'protagonist',
          name: 'Riya Kapoor (You)',
          role: 'Citizen / Victim',
          mood: 'concerned',
          text: 'Never pay extortionists—paying once never stops them, and deleting chats destroys proof. First, let me secure 3 verifiable digital & legal clues immediately.'
        }
      ],
      hotspots: [
        {
          id: 'clue_profile',
          label: 'Profile URL & Payment QR Trace',
          shortTag: 'Cyber URL',
          x: 24,
          y: 62,
          zoomOrigin: '24% 62%',
          title: 'Exact Social Handle URL & UPI ID Record',
          description: 'Full uncropped screen recording showing exact browser/app URL, attacker ID, and UPI VPA handle requested for extortion.',
          legalRule: 'BSA 2023 Sec. 63: Full URL headers and UPI strings allow Cyber Cell bank-KYC tracing.',
          citationId: 'bsa-61'
        },
        {
          id: 'clue_helpline',
          label: 'Cyber Crime 1930 Compliance Poster',
          shortTag: 'Helpline 1930',
          x: 52,
          y: 28,
          zoomOrigin: '52% 28%',
          title: 'National Cybercrime Portal & 1930 Emergency Notice',
          description: 'Official MHA directory enabling anonymous / remote online FIR intake via cybercrime.gov.in and urgent takedown.',
          legalRule: 'IT Act Sec. 66E / BNS 351: Punishes electronic privacy violations and extortion threats.',
          citationId: 'it-sec-66e'
        },
        {
          id: 'clue_call',
          label: 'Saved Call Log & Threat Audio Note',
          shortTag: 'Threat Log',
          x: 78,
          y: 52,
          zoomOrigin: '78% 52%',
          title: 'Contemporaneous Call Log & Written Timeline',
          description: 'Exported message backup and phone call log timestamp establishing explicit extortion threat.',
          legalRule: 'BNSS Sec. 173: Station MUST register Zero FIR immediately regardless of attacker location.',
          citationId: 'bnss-173'
        }
      ],
      readyLine: 'Profile URLs, UPI trace string, and threat backups secured without tipping off the extortionist.'
    },
    stage2: {
      rounds: [
        {
          claimSpeaker: 'Extortionist / Skeptic',
          claimText: '"Online messages or edited images can\'t put anyone in jail—Indian law doesn\'t treat digital blackmail like real crime!"',
          options: [
            {
              label: 'IT Act Sec. 66E & BNS Sec. 351 — Cyber Privacy & Criminal Intimidation',
              isCorrect: true,
              citationId: 'it-sec-66e',
              rebuttal: 'SHIELD ACTIVATED! Under IT Act Sec. 66E/67 and BNS Sec. 351, electronic extortion, stalking, and non-consensual sharing carry strict imprisonment up to 3–7 years!'
            },
            {
              label: 'UGC Regulations 2023',
              isCorrect: false,
              rebuttal: 'UGC Regs 2023 handle academic admit card/fee grievances rather than criminal cyber extortion.'
            },
            {
              label: 'RTI Act Section 6(1)',
              isCorrect: false,
              rebuttal: 'RTI obtains public records from government offices, not criminal extortion prosecution.'
            }
          ]
        },
        {
          claimSpeaker: 'Station Duty Officer',
          claimText: '"The extortion handle operates from another state! Come back when you find out where the sender lives!"',
          options: [
            {
              label: 'POSH Act Section 4',
              isCorrect: false,
              rebuttal: 'POSH applies to workplace sexual harassment committees.'
            },
            {
              label: 'BNSS Section 173 — Universal Zero FIR Across Jurisdictions',
              isCorrect: true,
              citationId: 'bnss-173',
              rebuttal: 'REFUSAL SHATTERED! Under Section 173 BNSS, cyber victims do NOT need to locate the culprit first—police MUST lodge a Zero FIR wherever you report!'
            },
            {
              label: 'Prevention of Corruption Act Sec. 7',
              isCorrect: false,
              rebuttal: 'PCA Sec. 7 governs bribery by public servants.'
            }
          ]
        },
        {
          claimSpeaker: 'Extortionist',
          claimText: '"Police won\'t accept exported chat files or screenshots unless we confess in person!"',
          options: [
            {
              label: 'BSA 2023 Sec. 61 & 63 — Valid Electronic Evidence Certificate',
              isCorrect: true,
              citationId: 'bsa-61',
              rebuttal: 'EVIDENCE LOCKED! Uncropped screenshots, exported chat archives, and platform URLs preserved on your phone satisfy Section 63 BSA 2023!'
            },
            {
              label: 'Article 15 — Anti-Discrimination',
              isCorrect: false,
              rebuttal: 'Article 15 bars state discrimination; digital admissibility lives in BSA Sec. 61 & 63.'
            },
            {
              label: 'RTI Act Section 20',
              isCorrect: false,
              rebuttal: 'RTI Sec. 20 penalizes public information officers.'
            }
          ]
        }
      ]
    },
    stage3: {
      challenges: [
        {
          statement: '"Police have no legal duty to trace UPI handles or request emergency social platform content takedowns!"',
          options: [
            {
              label: 'Violation: IT Act Sec. 66E / BNS 351 & 1930 Cyber Cell Mandate',
              isCorrect: true,
              citationId: 'it-sec-66e',
              explanation: 'OBJECTION SUSTAINED! Reporting on cybercrime.gov.in / 1930 directs jurisdictional Cyber Cells to trace bank-verified UPI accounts and issue statutory takedown notices!'
            },
            {
              label: 'Violation: UGC Reg. 7',
              isCorrect: false,
              explanation: 'UGC Reg. 7 applies to campus ragging reports.'
            },
            {
              label: 'Violation: Article 22(1)',
              isCorrect: false,
              explanation: 'Article 22 governs arrest notification rights.'
            }
          ]
        },
        {
          statement: '"Threats sent exclusively via social media never count under constitutional dignity & personal liberty!"',
          options: [
            {
              label: 'Violation: RTI Act Section 7(1)',
              isCorrect: false,
              explanation: 'RTI deals with government file requests.'
            },
            {
              label: 'Violation: Article 21 — Right to Privacy & Psychological Safety',
              isCorrect: true,
              citationId: 'art-21',
              explanation: 'OBJECTION SUSTAINED! Supreme Court jurisprudence protects informational privacy and freedom from pervasive psychological terror under Article 21!'
            },
            {
              label: 'Violation: PC Act Sec. 8',
              isCorrect: false,
              explanation: 'PC Act Sec. 8 addresses bribery offenses.'
            }
          ]
        },
        {
          statement: '"If a local police station tells a cyber harassment survivor to \'just delete social media\' and refuses an FIR, citizens have no judicial oversight!"',
          options: [
            {
              label: 'Violation: BNSS Section 175(3) (Judicial Magistrate Order)',
              isCorrect: true,
              citationId: 'bnss-175',
              explanation: 'OBJECTION SUSTAINED! Victims can escalate refused FIRs to the District SP/DCP and petition a Judicial Magistrate under BNSS Sec. 175(3)!'
            },
            {
              label: 'Violation: POSH Act Sec. 12',
              isCorrect: false,
              explanation: 'POSH Sec. 12 provides workplace interim leave/transfer.'
            },
            {
              label: 'Violation: UGC Regs 2023',
              isCorrect: false,
              explanation: 'UGC Regs 2023 govern college student grievance committees.'
            }
          ]
        }
      ]
    },
    stage4: {
      promptSpeaker: 'Trusted Friend & Legal Aid Counselor',
      promptRole: 'Late-Night Escalation Decision',
      promptText: '"The countdown expires in 2 hours. Choose carefully how you defend yourself tonight."',
      choices: [
        {
          id: 'recommended',
          label: 'File Online Report on cybercrime.gov.in (Women/Child Anonymous Option) + Call 1930 / 112',
          badge: 'RECOMMENDED CYBER SHIELD',
          isTrap: false,
          consequence: 'OPTIMAL MOVE! Filing online preserves platform takedown speed, generates a national tracking acknowledgement, and alerts jurisdictional Cyber Cells without forcing immediate confrontation.',
          authority: 'National Cyber Crime Reporting Portal (cybercrime.gov.in)',
          citationId: 'it-sec-66e'
        },
        {
          id: 'parallel',
          label: 'Register Universal Zero FIR at Nearest Police Station under BNSS 173 with BSA Export',
          badge: 'CRIMINAL PROSECUTION',
          isTrap: false,
          consequence: 'DECISIVE ACTION! Handing over uncropped screenshots and attacker UPI IDs triggers mandatory police tracing and account freezing under criminal law.',
          authority: 'Local Police Station (SHO) / State Cyber Cell',
          citationId: 'bnss-173'
        },
        {
          id: 'trap',
          label: 'Pay ₹20,000 Extortion Demand Silently & Delete Every Chat Thread + Deactivate Account',
          badge: 'DEVASTATING TRAP',
          isTrap: true,
          consequence: 'TRAP TRIGGERED! Extortionists NEVER delete material after payment—they only raise future money demands! Worse, deleting chats and wiping your account destroys the primary URL/timestamp chain required by police under Section 63 BSA 2023!',
          trapLaw: 'Loss of Digital Trace (BSA Sec. 63) & Continued Extortion Escalation',
          citationId: 'bsa-61'
        }
      ]
    },
    stage5: {
      categoryTitle: 'Online Harassment & Cyber Extortion',
      portals: [
        { name: 'National Cyber Crime Portal', url: 'https://cybercrime.gov.in', phone: '1930' },
        { name: 'StopNCII (Hash Takedown Tool)', url: 'https://stopncii.org', phone: 'Women 181 / 1091' },
        { name: 'National Emergency / Police', url: 'https://112.gov.in', phone: '112' }
      ],
      roadmapSteps: [
        { title: 'Save URLs & UPI Strings', detail: 'Take full screen captures showing profile URL, phone numbers, and chat timeline per BSA Sec. 63.' },
        { title: 'File on cybercrime.gov.in', detail: 'Use the "Report Women/Child Related Crime" section if preferring confidentiality, or call 1930.' },
        { title: 'Submit Zero FIR Copy', detail: 'Take printed evidence & pre-filled BNSS 173 complaint below to nearest Police Station / Cyber Cell.' },
        { title: 'Platform Takedown Shield', detail: 'Report non-consensual leaks via StopNCII / platform safety tools ONLY after preserving evidence.' }
      ]
    }
  }
};

import { analyzeSituation, generateLocalTailoredAssessment } from '../../utils/situationAnalyzer';

/**
 * Resolve ANY typed Homepage input or category ID into a fully playable 5-stage Quest scenario!
 */
export function resolveDynamicScenario({ selectedCategory, customDescription = '', initialAnalysis = null }) {
  const cleanDesc = (customDescription || '').trim();

  // Use initialAnalysis if already resolved via Bedrock/API, otherwise analyze
  let analysis = initialAnalysis;
  if (!analysis) {
    if (cleanDesc.length > 5) {
      analysis = generateLocalTailoredAssessment(cleanDesc);
    } else {
      analysis = analyzeSituation(cleanDesc, selectedCategory);
    }
  }

  // Map analyzed domain to best matching playable preset
  let matchedKey = 'govt_misconduct'; // Default to civil / govt desk rather than college ragging!
  if (analysis?.id === 'theft_property') {
    matchedKey = 'police_misconduct';
  } else if (analysis?.id === 'residential_harassment') {
    matchedKey = 'police_misconduct';
  } else if (analysis?.id === 'pet_theft_cruelty') {
    matchedKey = 'police_misconduct';
  } else if (analysis?.id === 'sexual_assault_harassment' || analysis?.id === 'police_misconduct') {
    matchedKey = 'police_misconduct';
  } else if (analysis?.id === 'academic_misconduct' || analysis?.id === 'college_staff_misuse') {
    matchedKey = 'college_staff_misuse';
  } else if (analysis?.id === 'govt_misconduct' || analysis?.id === 'general_civic_grievance' || analysis?.id === 'general_harassment_grievance') {
    matchedKey = 'govt_misconduct';
  } else if (analysis?.id === 'workplace_wage_disputes' || analysis?.id === 'workplace_bullying') {
    matchedKey = 'workplace_bullying';
  } else if (analysis?.id === 'cybercrime_extortion' || analysis?.id === 'threats_intimidation') {
    matchedKey = 'threats_intimidation';
  } else if (analysis?.id === 'discrimination_equality' || analysis?.id === 'discrimination') {
    matchedKey = 'police_misconduct';
  } else if (analysis?.id === 'college_ragging' || selectedCategory?.id === 'college_ragging') {
    matchedKey = 'college_ragging';
  } else if (analysis?.id && QUEST_PRESETS[analysis.id]) {
    matchedKey = analysis.id;
  }

  // Deep clone preset cleanly
  const basePreset = QUEST_PRESETS[matchedKey] || QUEST_PRESETS.govt_misconduct;
  const scenario = JSON.parse(JSON.stringify(basePreset));

  // Dynamically tailor the scenario to user's exact analyzed domain
  if (analysis?.questConfig) {
    const q = analysis.questConfig;
    scenario.title = q.title || scenario.title;
    scenario.subtitle = q.subtitle || scenario.subtitle;
    if (q.protagonist) scenario.protagonist = q.protagonist;
    if (q.antagonist) scenario.antagonist = q.antagonist;
    if (q.statutesSummary) scenario.statutesSummary = q.statutesSummary;
    if (q.environment) scenario.environment = q.environment;
    if (q.stage1Clues) {
      scenario.stage1.hotspots = q.stage1Clues;
    }

    if (analysis.id === 'residential_harassment') {
      scenario.stage1.introLines[0] = {
        speaker: 'antagonist',
        name: q.antagonist.name,
        role: q.antagonist.role,
        mood: 'stern',
        text: '"This is private society premises. You cannot enter with your guests or vehicles without our clearance, and complaints to police will be ignored as civil matters."'
      };
      scenario.stage2.rounds[0].claimSpeaker = q.antagonist.name;
      scenario.stage2.rounds[0].claimText = '"Security staff cannot be charged with criminal offenses for managing entry gates or confronting residents!"';
      scenario.stage2.rounds[0].options[0] = {
        label: 'BNS 2023 Section 351 & 126 — Criminal Intimidation & Restraint',
        isCorrect: true,
        citationId: 'bnss-173',
        rebuttal: 'SHIELD UP! BNS Section 351 (Criminal Intimidation) and Section 126 (Wrongful Restraint) apply universally to any person—private guards have zero statutory immunity to intimidate or block residents!'
      };
    } else if (analysis.id === 'pet_theft_cruelty' || analysis.id === 'theft_property') {
      scenario.stage1.introLines[0] = {
        speaker: 'antagonist',
        name: 'Sub-Inspector Tiwari',
        role: 'Duty Desk Officer',
        mood: 'stern',
        text: '"We do not register FIRs for lost or stolen articles unless you bring proof of who took it. File an online lost slip and go home."'
      };
      scenario.stage2.rounds[0].claimSpeaker = 'Sub-Inspector Tiwari';
      scenario.stage2.rounds[0].claimText = '"Theft requires eye-witnesses at the exact crime spot before a station diary entry can be logged!"';
      scenario.stage2.rounds[0].options[0] = {
        label: 'BNSS Section 173 — Mandatory Zero FIR for Cognizable Offenses',
        isCorrect: true,
        citationId: 'bnss-173',
        rebuttal: 'SHIELD UP! Under Section 173 BNSS 2023, theft is a cognizable offense—the duty officer MUST register an immediate FIR and cannot deflect with lost property slips!'
      };
    } else if (analysis.id === 'sexual_assault_harassment') {
      scenario.stage1.introLines[0] = {
        speaker: 'antagonist',
        name: q.antagonist.name,
        role: q.antagonist.role,
        mood: 'stern',
        text: '"This incident falls under another police jurisdiction. Go to that station or resolve it mutually—we cannot register an FIR here tonight."'
      };
      scenario.stage2.rounds[0].claimSpeaker = q.antagonist.name;
      scenario.stage2.rounds[0].claimText = '"Without an eyewitness from the spot, no criminal complaint can be registered under law!"';
      scenario.stage2.rounds[0].options[0] = {
        label: 'BNSS Section 173 — Mandatory Zero FIR & Woman Officer Mandate',
        isCorrect: true,
        citationId: 'bnss-173',
        rebuttal: 'SHIELD UP! Under Section 173 BNSS 2023, the police station MUST register a Zero FIR immediately—refusal by a public servant is a criminal offense under Section 199 BNS!'
      };
    }
  }

  // If the user typed custom text on the Homepage or Custom Issue, customize narrative & dialogue!
  if (cleanDesc.length > 6) {
    scenario.isAdaptedCustom = true;
    scenario.customSituationText = cleanDesc;

    // Weave user's scrubbed description cleanly into Stage 1 Dialogue so it feels truly personalized!
    scenario.stage1.introLines[1] = {
      speaker: 'protagonist',
      name: `${scenario.protagonist.name} (You)`,
      role: scenario.protagonist.role,
      mood: 'concerned',
      text: `Reported incident: "${cleanDesc.slice(0, 160)}${cleanDesc.length > 160 ? '...' : ''}". Panic won't win this case—I need to inspect the 3 critical evidence items right here in this scene first.`
    };
  }

  return scenario;
}
