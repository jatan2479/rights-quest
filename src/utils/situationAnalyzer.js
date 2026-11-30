/**
 * SITUATION-TO-LAW ANALYZER & DYNAMIC LEGAL DOMAIN CLASSIFIER
 * -------------------------------------------------------------
 * Maps user-described factual situations (PII-scrubbed) dynamically to:
 * - Domain classification & precision matching
 * - Constitutional fundamental rights & benchmark case laws
 * - Statutory criminal provisions (BNS 2023, BNSS 2023, BSA 2023) & Special Acts
 * - Appropriate administrative, police, and judicial authorities + Helplines
 * - Evidence checklists required under BSA 2023
 * - Dynamic 5-stage Quest scenario configuration for interactive play
 *
 * Ensures NO unrelated clauses (e.g. hostel/ragging rules) ever appear
 * when user describes non-college matters like sexual assault, police inaction,
 * bribery, cybercrime, or workplace harassment.
 */

export const LEGAL_DOMAINS = {
  domestic_violence: {
    id: 'domestic_violence',
    domainName: 'Domestic Violence, Cruelty & Matrimonial Harassment',
    title: 'Protection from Domestic Violence & Matrimonial Abuse',
    badge: 'PWDVA 2005 & BNS Sec. 85',
    summary: 'Comprehensive legal protections under the Protection of Women from Domestic Violence Act (PWDVA) 2005, Section 85 of Bharatiya Nyaya Sanhita (BNS 2023 - Cruelty by Husband or Relatives of Husband), Section 173 BNSS Zero FIR, and Dowry Prohibition Act. Victims are entitled to protection orders, residence orders, monetary relief, and custody orders through Protection Officers and Magistrates.',
    keywords: [
      'domestic violence', 'domestic abuse', 'husband', 'in-laws', 'in laws', 
      'dowry', 'marital', 'spouse', 'wife beating', 'cruelty by husband', 
      'beaten by husband', 'inlaws', 'taunted for dowry', 'saas', 'sasural', 'mother in law', 'father in law'
    ],
    constitutionalRights: [
      {
        id: 'art-21',
        title: 'Article 21 — Right to Life, Dignity and Freedom from Cruelty',
        type: 'Fundamental Right',
        explanation: 'The Supreme Court in several landmark rulings held that right to live with human dignity strictly encompasses the right to be free from physical, emotional, and economic abuse within shared households.'
      },
      {
        id: 'art-14',
        title: 'Article 14 — Equality and Equal Protection of Laws',
        type: 'Fundamental Right',
        explanation: 'Guarantees equal protection and shields aggrieved spouses from arbitrary abandonment, economic deprivation, or coercive marital exploitation.'
      },
      {
        id: 'art-15',
        title: 'Article 15(3) — Special Constitutional Protections for Women',
        type: 'Constitutional Standard',
        explanation: 'Enables specialized affirmative legislation including PWDVA 2005 and designated protection infrastructure for women.'
      }
    ],
    statutoryViolations: [
      {
        id: 'bns-85',
        title: 'BNS 2023 Section 85 (Cruelty by Husband or Relatives of Husband)',
        type: 'Criminal Law',
        explanation: 'Punishes subjecting a woman to cruelty (conduct likely to drive to suicide, cause grave injury, or harassment regarding unlawful dowry demands) with imprisonment up to 3 years and fine (replaces IPC 498A).'
      },
      {
        id: 'pwdva-2005',
        title: 'Protection of Women from Domestic Violence Act (PWDVA), 2005',
        type: 'Special Civil & Relief Legislation',
        explanation: 'Provides swift civil remedies within 60 days: Protection Orders (Sec. 18), Residence Orders in shared household (Sec. 19), Monetary Relief & Maintenance (Sec. 20), and Custody Orders (Sec. 21).'
      },
      {
        id: 'bns-84',
        title: 'BNS 2023 Section 84 & 86 (Dowry Death & Unlawful Dowry Demand)',
        type: 'Criminal Law',
        explanation: 'Strict criminal consequences for demanding dowry or abetting harassment connected with demands for property or valuable security.'
      },
      {
        id: 'bnss-173',
        title: 'BNSS 2023 Section 173 (Mandatory Zero FIR & Woman Officer Mandate)',
        type: 'Criminal Procedure',
        explanation: 'Every police station is legally required to record information of cognizable cruelty or violence immediately; statements must be recorded by a woman officer.'
      }
    ],
    authorities: [
      {
        name: 'Protection Officer (District Women & Child Development Department)',
        role: 'Statutory PWDVA Authority',
        action: 'Mandated under PWDVA to prepare Domestic Incident Report (DIR), facilitate shelter, legal aid, and move magistrate for emergency protection orders.'
      },
      {
        name: 'Local Police Station (SHO) / Women’s Help Desk',
        role: 'Immediate Law Enforcement',
        action: 'Mandatory Zero FIR registration under BNS Sec. 85 and BNSS Sec. 173. Immediate dispatch and medical examination coordination.'
      },
      {
        name: 'Women Helpline (181 / 1091) & Sakhi One Stop Centre',
        role: '24x7 Emergency Rescue & Shelter',
        action: 'Provides emergency rescue, medical aid, temporary shelter, psycho-social counseling, and legal assistance under one roof.'
      },
      {
        name: 'Judicial Magistrate First Class (JMFC / Mahila Court)',
        role: 'Judicial Forum',
        action: 'Passes ex-parte emergency protection orders, restraining respondent from entering shared household or contacting the victim.'
      }
    ],
    evidenceChecklist: [
      'Preserve photos/videos of physical injuries, damaged property, or Medico-Legal Examination (MLC) certificates from government hospital.',
      'Export and backup all threatening WhatsApp chats, call recordings, emails, or dowry demand messages with date-time stamps under BSA Sec. 63.',
      'Bank transaction statements, UPI transfers, or receipts demonstrating financial dowry transfers or complete economic deprivation.',
      'Marriage certificate, wedding photos, and proof of residence in the shared household (utility bills, Aadhaar, rent agreement).',
      'Names, addresses, and statements of neighbors, relatives, or domestic workers who witnessed abuse or heard altercations.'
    ],
    helplines: [
      { name: 'Women Helpline (Domestic & Public Violence)', number: '181 / 1091', highlight: 'crimson' },
      { name: 'National Emergency Response (Police)', number: '112', highlight: 'crimson' },
      { name: 'National Commission for Women (NCW)', number: '7827170170', highlight: 'saffron' },
      { name: 'NALSA Free Legal Aid Hotline', number: '15100', highlight: 'navy' }
    ],
    questConfig: {
      id: 'domestic_violence',
      shortLabel: 'Domestic Violence & PWDVA',
      title: 'Family & Protection Desk: PWDVA & BNS Cruelty Protections',
      subtitle: 'Protection Officer & Magistrate Chamber • PWDVA 2005 / BNS Sec. 85',
      environment: 'govt',
      protagonist: {
        name: 'Sunita Sharma',
        role: 'Aggrieved Woman / Complainant',
        variant: 'citizen_female'
      },
      antagonist: {
        name: 'Hostile In-Laws / Abusive Spouse',
        role: 'Respondent Asserting Unilateral Power',
        variant: 'police_officer'
      },
      statutesSummary: ['PWDVA 2005 (Protection Orders)', 'BNS 2023 Sec. 85 (Cruelty by Relatives)', 'BNSS Sec. 173 (Zero FIR by Woman Officer)', 'Article 21 (Dignity)']
    }
  },

  residential_harassment: {
    id: 'residential_harassment',
    domainName: 'Residential Harassment, Watchman Coercion & Housing Rights',
    title: 'Residential Harassment & Criminal Intimidation by Security / Staff',
    badge: 'BNS Sec. 351, 126 & BNSS Sec. 173',
    summary: 'Strict protections against residential harassment, wrongful restraint, stalking, and criminal intimidation by building watchmen, security guards, neighbors, or housing society staff. Private guards and managing committees possess zero legal immunity to intimidate residents, deny legitimate access to shared amenities, or obstruct peaceful dwelling.',
    keywords: [
      'watchman', 'guard', 'security', 'building', 'society', 
      'apartment', 'neighbor', 'neighbour', 'flat'
    ],
    constitutionalRights: [
      {
        id: 'art-21',
        title: 'Article 21 — Right to Life, Peaceful Dwelling & Personal Liberty',
        type: 'Fundamental Right',
        explanation: 'Guarantees freedom from harassment, intimidation, stalking, or unlawful restraint inside or around one\'s residence.'
      },
      {
        id: 'art-14',
        title: 'Article 14 — Equality and Protection Against Arbitrary Power',
        type: 'Fundamental Right',
        explanation: 'Prohibits arbitrary coercion, bias, or abuse of position by private housing staff or managing committees.'
      }
    ],
    statutoryViolations: [
      {
        id: 'bns-351',
        title: 'BNS 2023 Section 351 (Criminal Intimidation)',
        type: 'Criminal Law',
        explanation: 'Threatening any person with injury to their person, reputation, or property is punishable with imprisonment up to 2 years.'
      },
      {
        id: 'bns-126',
        title: 'BNS 2023 Section 126 (Wrongful Restraint)',
        type: 'Criminal Law',
        explanation: 'Obstructing any person from proceeding in any direction they have a right to proceed (e.g. blocking society gates, elevators, or parking).'
      },
      {
        id: 'bns-78',
        title: 'BNS 2023 Section 78 & 79 (Stalking & Word/Gesture Outraging Modesty)',
        type: 'Special Criminal Law',
        explanation: 'Covers predatory surveillance, inappropriate remarks, or lewd gestures towards residents.'
      },
      {
        id: 'bnss-173',
        title: 'BNSS 2023 Section 173 (Mandatory Zero FIR)',
        type: 'Criminal Procedure',
        explanation: 'Police cannot refuse an FIR or dismiss residential threats as a "private dispute".'
      }
    ],
    authorities: [
      {
        name: 'Local Police Station (SHO) / Patrol Beat Officer',
        role: 'Immediate Law Enforcement',
        action: 'Submit formal complaint under BNS Sec. 351 & 126 for FIR or immediate police intervention.'
      },
      {
        name: 'Housing Society Managing Committee / Secretary',
        role: 'Internal Housing Authority',
        action: 'Serve written grievance demanding immediate removal/suspension of security personnel and preservation of society DVR.'
      },
      {
        name: 'Women Helpline 181 / National Emergency 112',
        role: '24x7 Emergency Assistance',
        action: 'Call 112 for immediate police patrol dispatch if feeling unsafe or threatened.'
      },
      {
        name: 'Registrar of Co-operative Housing Societies',
        role: 'Regulatory Oversight',
        action: 'Escalate if the society committee protects errant staff or refuses to act.'
      }
    ],
    evidenceChecklist: [
      'Request written preservation of building / gate CCTV footage before 7–15 day DVR loop overwrites.',
      'Record date, exact timestamp, and gate/wing location of every encounter or threatening interaction.',
      'Keep unedited audio or video recordings made on your smartphone documenting abusive conduct.',
      'Collect statements or contact details of neighboring residents or domestic staff who witnessed the conduct.',
      'Copy of formal written complaint served to the Society Managing Committee with delivery acknowledgment.'
    ],
    helplines: [
      { name: 'National Emergency Response (Police)', number: '112', highlight: 'crimson' },
      { name: 'Women Helpline (Domestic & Public Violence)', number: '181 / 1091', highlight: 'crimson' },
      { name: 'NALSA Free Legal Aid Hotline', number: '15100', highlight: 'navy' }
    ],
    questConfig: {
      id: 'residential_harassment',
      shortLabel: 'Residential Harassment',
      title: 'Building Entrance: Watchman Harassment & Intimidation',
      subtitle: 'Residential Gate & Police Desk • BNS Sec. 351 / BNSS Sec. 173',
      environment: 'police',
      protagonist: { name: 'Resident / Complainant', role: 'Apartment Resident', variant: 'citizen_female' },
      antagonist: { name: 'Security Guard / Defaulting Staff', role: 'Building Watchman', variant: 'police_officer' },
      statutesSummary: ['BNS Sec. 351 (Criminal Intimidation)', 'BNS Sec. 126 (Wrongful Restraint)', 'BNSS Sec. 173 (Zero FIR)', 'Article 21 (Dignity)']
    }
  },

  theft_property: {
    id: 'theft_property',
    domainName: 'Theft, Stolen Property & Burglary',
    title: 'Theft & Stolen Property Redressal',
    badge: 'BNS Sec. 303 & BNSS Sec. 173',
    summary: 'Theft is a cognizable criminal offense under Bharatiya Nyaya Sanhita (BNS 2023) Section 303. Under Section 173 BNSS 2023, the local police station is statutorily mandated to register an immediate FIR and provide a signed copy to the complainant free of charge.',
    keywords: [
      'theft', 'stolen', 'stealing', 'stole', 'burglary', 'robbery', 'snatched', 
      'purse', 'wallet', 'bike', 'motorcycle', 'scooter', 'car stolen', 'laptop', 
      'phone stolen', 'mobile stolen', 'pickpocket', 'jewellery', 'housebreak'
    ],
    constitutionalRights: [
      {
        id: 'art-21',
        title: 'Article 21 — Protection of Life, Liberty & Property Security',
        type: 'Fundamental Right',
        explanation: 'Encompasses the right to security of person and property against unlawful trespass and deprivation without procedure established by law.'
      },
      {
        id: 'art-14',
        title: 'Article 14 — Equal Protection Under Law & Administrative Duty',
        type: 'Fundamental Right',
        explanation: 'Police cannot arbitrarily discriminate by refusing to register an FIR or downgrading cognizable theft into a mere non-cognizable lost slip.'
      }
    ],
    statutoryViolations: [
      {
        id: 'bns-303',
        title: 'BNS 2023 Section 303 (Theft & Stolen Property)',
        type: 'Criminal Law',
        explanation: 'Punishes dishonestly taking any movable property out of the possession of any person without consent with imprisonment up to 3 years or fine.'
      },
      {
        id: 'bnss-173',
        title: 'BNSS 2023 Section 173 (Mandatory FIR Registration)',
        type: 'Criminal Procedure',
        explanation: 'Any officer in charge of a police station is legally required to record information relating to cognizable crimes and deliver a free copy of the FIR.'
      },
      {
        id: 'bns-199',
        title: 'BNS 2023 Section 199 (Public Servant Disobeying Law)',
        type: 'Criminal Law',
        explanation: 'Punishes police personnel refusing to register information of cognizable offenses with imprisonment up to 2 years.'
      }
    ],
    authorities: [
      {
        name: 'Local Police Station (SHO) / Duty Officer',
        role: 'Immediate Law Enforcement',
        action: 'Mandatory registration of formal FIR under BNSS Sec. 173 with immediate General Diary (GD) number.'
      },
      {
        name: 'Superintendent of Police (SP / DCP) / Police Commissioner',
        role: 'Supervisory Police Head',
        action: 'Send complaint via registered post or email under BNSS Sec. 173(4) if station duty desk refuses to register an FIR.'
      },
      {
        name: 'Judicial Magistrate First Class (JMFC Court)',
        role: 'Judicial Authority',
        action: 'Application under BNSS Sec. 175(3) directing police to investigate and produce seized articles upon recovery.'
      }
    ],
    evidenceChecklist: [
      'Original purchase invoice, bill, warranty card, IMEI number, or serial number of stolen property.',
      'Exact date, timestamp, and street location where property was last seen.',
      'Descriptions of suspect, vehicle license number, or direction of getaway.',
      'Request preservation of nearby commercial or traffic CCTV footage within 24–48 hours.',
      'Bank statement or SIM card deactivation acknowledgment slip (for phone theft).'
    ],
    helplines: [
      { name: 'National Emergency Response (Police)', number: '112', highlight: 'crimson' },
      { name: 'NALSA Free Legal Aid Hotline', number: '15100', highlight: 'navy' }
    ],
    questConfig: {
      id: 'theft_property',
      shortLabel: 'Theft & Stolen Property',
      title: 'Station Counter: Theft FIR & Property Recovery',
      subtitle: 'Police Duty Desk • BNS Sec. 303 / BNSS Sec. 173',
      environment: 'police',
      protagonist: {
        name: 'Deepak Rao',
        role: 'Complainant / Citizen',
        variant: 'citizen_male'
      },
      antagonist: {
        name: 'Sub-Inspector Tiwari',
        role: 'Duty Officer Attempting Delay',
        variant: 'police_officer'
      },
      statutesSummary: ['BNS Sec. 303 (Theft)', 'BNSS Sec. 173 (Mandatory FIR)', 'BSA 2023 Sec. 63 (CCTV Proof)', 'Article 14 & 21 (State Protection)'],
      stage1Clues: [
        {
          id: 'clue_invoice',
          label: 'Original Purchase Bill & IMEI',
          shortTag: 'Ownership Proof',
          x: 24,
          y: 62,
          zoomOrigin: '24% 62%',
          title: 'Documented Proof of Ownership & Serial ID',
          description: 'Original receipt and device IMEI / chassis document proving rightful ownership.',
          legalRule: 'Section 61 BSA 2023: Primary documentary evidence proving property ownership.',
          citationId: 'bsa-61'
        },
        {
          id: 'clue_cctv_theft',
          label: 'Traffic Intersection CCTV Camera',
          shortTag: 'CCTV Footage',
          x: 52,
          y: 35,
          zoomOrigin: '52% 35%',
          title: 'Street Camera Overlooking Crime Spot',
          description: 'Preserved street camera showing suspicious activity and getaway timeline.',
          legalRule: 'Section 63 BSA 2023: Digital electronic evidence admissible in court.',
          citationId: 'bsa-61'
        },
        {
          id: 'clue_fir_book',
          label: 'Station FIR Register & Mandate',
          shortTag: 'BNSS 173 Right',
          x: 78,
          y: 48,
          zoomOrigin: '78% 48%',
          title: 'Section 173 Mandatory FIR Directive',
          description: 'Official statutory mandate barring duty officers from turning away theft complainants with mere informal lost receipts.',
          legalRule: 'BNSS Sec. 173(1): Mandatory FIR registration for cognizable offenses.',
          citationId: 'bnss-173'
        }
      ]
    }
  },

  sexual_assault_harassment: {
    id: 'sexual_assault_harassment',
    domainName: 'Sexual Assault, Harassment & Outraging Modesty',
    title: 'Sexual Harassment & Assault Protection',
    badge: 'BNS Sec. 63–79 & Zero FIR',
    summary: 'Strict protections under Bharatiya Nyaya Sanhita (BNS 2023) Sections 63–79, Section 173 BNSS Zero FIR, POSH Act 2013, and Supreme Court directives. Police stations are legally mandated to register Zero FIR immediately with a woman officer recording the statement.',
    keywords: [
      'rape', 'assault', 'sexual', 'molest', 'molestation', 'outrag', 'modesty', 
      'groping', 'touch', 'touched', 'stalking', 'stalked', 'posh', 'harassment',
      'harassed', 'creepy', 'lewd', 'inappropriate touch', 'forced', 'consent',
      'victim', 'woman', 'girl', 'eve teasing', 'indecent', 'voyeurism'
    ],
    constitutionalRights: [
      {
        id: 'art-21',
        title: 'Article 21 — Right to Bodily Integrity, Privacy & Dignity',
        type: 'Fundamental Right',
        explanation: 'The Supreme Court in Bodhisattwa Gautam and Justice K.S. Puttaswamy held that bodily integrity, personal autonomy, and privacy are inalienable fundamental rights under Article 21.'
      },
      {
        id: 'art-14',
        title: 'Article 14 — Equal Protection Under Law & Gender Equality',
        type: 'Fundamental Right',
        explanation: 'Guarantees equal protection and protects victims from arbitrary institutional neglect, victim-blaming, or compromise pressure by authorities.'
      },
      {
        id: 'art-15',
        title: 'Article 15(3) — Special Protective Provisions for Women',
        type: 'Constitutional Protection',
        explanation: 'Empowers the State to create affirmative protections, shelters, one-stop crisis centres, and specialized procedural safeguards for women.'
      }
    ],
    statutoryViolations: [
      {
        id: 'bns-74',
        title: 'BNS 2023 Section 74 & 75 (Outraging Modesty & Sexual Harassment)',
        type: 'Criminal Law',
        explanation: 'Punishes assault, criminal force, unwelcome physical contact, or sexually colored remarks with rigorous imprisonment up to 3 to 5 years (replaces IPC 354 & 354A).'
      },
      {
        id: 'bns-63',
        title: 'BNS 2023 Section 63 & 64 (Rape & Aggravated Sexual Assault)',
        type: 'Criminal Law',
        explanation: 'Non-bailable, cognizable offense with minimum rigorous imprisonment of 10 years extending to life, requiring mandatory immediate investigation and forensic protocol.'
      },
      {
        id: 'bnss-173',
        title: 'BNSS 2023 Section 173 (Mandatory Zero FIR & Woman Officer Mandate)',
        type: 'Criminal Procedure',
        explanation: 'Any police station must record information of sexual offences immediately irrespective of jurisdiction, and the statement MUST be recorded by a woman police officer or woman officer.'
      },
      {
        id: 'posh-act',
        title: 'POSH Act 2013 / Section 354D BNS (Stalking & Campus/Workplace Safety)',
        type: 'Special Legislation',
        explanation: 'Mandates zero tolerance, immediate interim protection orders, and criminal consequences for following, monitoring electronic activity, or workplace/campus overtures.'
      }
    ],
    authorities: [
      {
        name: 'Local Police Station (SHO) / Women’s Help Desk',
        role: 'Immediate Law Enforcement',
        action: 'Mandatory registration of Zero FIR under BNSS Sec. 173 by a woman officer. Refusal is punishable under Section 199 BNS.'
      },
      {
        name: 'Women & Child Helpline (181 / 1091)',
        role: 'Emergency Rescue & Legal Aid',
        action: '24x7 emergency response, immediate police dispatch, ambulance coordination, and One Stop Centre (Sakhi) admission.'
      },
      {
        name: 'District One Stop Centre (Sakhi Centre) / DLSA',
        role: 'Integrated Support & Legal Aid',
        action: 'Provides free medical aid, legal counsel, counseling, and temporary shelter under one roof.'
      },
      {
        name: 'National Commission for Women (NCW)',
        role: 'Apex Statutory Commission',
        action: 'Direct intervention portal (ncw.nic.in) to monitor police investigation and prevent institutional cover-ups.'
      }
    ],
    evidenceChecklist: [
      'Preserve unwashed clothes and seek an immediate Medico-Legal Examination (MLC) at the nearest government hospital.',
      'Export and backup all WhatsApp chats, text messages, call records, and social media screenshots showing threats or contact.',
      'Record the exact date, time, and location, including nearby landmarks, taxi/cab booking rides, or GPS timelines.',
      'Identify potential witnesses or persons spoken to immediately after the incident (admissible as res gestae under BSA 2023).',
      'Request preservation of nearby commercial or public CCTV footage within 24–48 hours before automated loop overwriting.'
    ],
    helplines: [
      { name: 'Women Helpline (Domestic & Public Violence)', number: '181 / 1091', highlight: 'crimson' },
      { name: 'National Emergency Response (Police / Medical)', number: '112', highlight: 'crimson' },
      { name: 'National Legal Aid Helpline (NALSA)', number: '15100', highlight: 'navy' }
    ],
    questConfig: {
      id: 'sexual_assault_harassment',
      shortLabel: 'Assault & Safety Rights',
      title: 'Duty Desk: Urgent Zero FIR & Woman Safety',
      subtitle: 'Police Station Women’s Desk • BNS Sec. 63–79 / BNSS Sec. 173',
      environment: 'police',
      protagonist: {
        name: 'Pooja Kashyap',
        role: 'Aggrieved Citizen / Survivor',
        variant: 'citizen_female'
      },
      antagonist: {
        name: 'Sub-Inspector Tiwari',
        role: 'Duty Officer Attempting Delay',
        variant: 'police_officer'
      },
      statutesSummary: ['BNS Sec. 74/75 (Modesty & Harassment)', 'BNSS Sec. 173 (Zero FIR by Woman Officer)', 'Article 21 (Bodily Integrity & Dignity)', 'BSA Sec. 63 (Digital & Forensic Proof)'],
      stage1Clues: [
        {
          id: 'clue_mlc',
          label: 'Hospital MLC & Medical Slip',
          shortTag: 'MLC Report',
          x: 24,
          y: 62,
          zoomOrigin: '24% 62%',
          title: 'Emergency Medico-Legal Case (MLC) Record',
          description: 'Documented medical examination slip from government hospital casualty noting physical trauma, injury marks, and exact timestamp.',
          legalRule: 'Section 53 BNSS & BSA 2023: Primary expert forensic evidence documenting contemporaneous injuries.',
          citationId: 'bsa-61'
        },
        {
          id: 'clue_woman_desk',
          label: 'Women Help Desk Board',
          shortTag: 'Woman Officer Mandate',
          x: 52,
          y: 35,
          zoomOrigin: '52% 35%',
          title: 'Mandatory Woman Officer Statement Placard',
          description: 'Official statutory circular mandating that statements of female complainants must be recorded by a woman police officer.',
          legalRule: 'BNSS Sec. 173(1) Proviso: Absolute statutory requirement for recording sexual harassment information.',
          citationId: 'bnss-173'
        },
        {
          id: 'clue_cctv_assault',
          label: 'Thana CCTV & Station Diary',
          shortTag: 'Zero FIR Log',
          x: 78,
          y: 48,
          zoomOrigin: '78% 48%',
          title: 'Station Diary Refusal & Zero FIR Right',
          description: 'Officer attempting to deflect to another jurisdiction rather than opening the General Diary for Zero FIR.',
          legalRule: 'Section 199 BNS: Failure by a public servant to record information is a punishable criminal offense.',
          citationId: 'bnss-173'
        }
      ]
    }
  },

  police_misconduct: {
    id: 'police_misconduct',
    domainName: 'Police Misconduct, Illegal Detention & FIR Refusal',
    title: 'Police Misconduct & Custodial Safeguards',
    badge: 'BNSS Sec. 173 & D.K. Basu Guidelines',
    summary: 'Safeguards under BNSS Section 173 (Zero FIR), Section 35/36 (arrest notices & control rooms), Articles 21 & 22 of the Constitution, and Supreme Court D.K. Basu arrest safeguards. Police officers cannot refuse FIRs for cognizable offenses or detain citizens without a legal memo.',
    keywords: [
      'police', 'fir', 'zero fir', 'thana', 'constable', 'inspector', 'sho', 'custody', 
      'detain', 'detained', 'detention', 'arrest', 'arrested', 'handcuff', 'keys', 
      'checkpoint', 'traffic', 'lockup', 'brutality', 'torture', 'beating', 'beat', 
      'illegal confinement', 'threatened to jail', 'false fir', 'panchnama'
    ],
    constitutionalRights: [
      {
        id: 'art-21',
        title: 'Article 21 — Protection of Life and Personal Liberty',
        type: 'Fundamental Right',
        explanation: 'Prohibits custodial brutality, torture, and unlawful deprivation of liberty without procedure established by law.'
      },
      {
        id: 'art-22',
        title: 'Article 22(1) & (2) — Grounds of Arrest & Magistrate Production',
        type: 'Fundamental Right',
        explanation: 'Mandatory right to know reason of arrest, contact an advocate and family immediately, and production before a Magistrate within 24 hours.'
      }
    ],
    statutoryViolations: [
      {
        id: 'bnss-173',
        title: 'BNSS 2023 Section 173 — Mandatory Zero FIR Registration',
        type: 'Criminal Procedure',
        explanation: 'Police cannot reject a cognizable complaint citing territorial limits. Must log Zero FIR immediately and transfer.'
      },
      {
        id: 'bnss-35',
        title: 'BNSS 2023 Section 35 & 36 — Arrest Notice & Public Detainee Board',
        type: 'Criminal Procedure',
        explanation: 'Codifies D.K. Basu safeguards: written arrest memo, intimation to nominated person, and district control room display.'
      },
      {
        id: 'bns-199',
        title: 'BNS 2023 Section 199 — Public Servant Disobeying Law',
        type: 'Criminal Law',
        explanation: 'Imprisonment up to 2 years for any police officer who intentionally refuses to record cognizable complaint.'
      }
    ],
    authorities: [
      {
        name: 'Superintendent of Police (SP / DCP) / Police Commissioner',
        role: 'Supervisory Law Enforcement Head',
        action: 'Under BNSS Sec. 173(4), send complaint by registered post/email if local police station refuses FIR.'
      },
      {
        name: 'State Police Complaints Authority (PCA)',
        role: 'Independent Police Oversight Body',
        action: 'Inquires into police extortion, misconduct, custodial abuse, and refusal to register complaints.'
      },
      {
        name: 'Judicial Magistrate First Class (JMFC Court)',
        role: 'Judicial Authority',
        action: 'Filing an application under BNSS Section 175(3) directing police to register FIR and preserve CCTV footage.'
      },
      {
        name: 'National / State Human Rights Commission (NHRC/SHRC)',
        role: 'Human Rights Tribunal',
        action: 'Online complaint on hrcnet.nic.in for custodial violence and human rights abuses.'
      }
    ],
    evidenceChecklist: [
      'Note exact date, time, checkpoint or station address, and police vehicle registration number.',
      'Record officer uniform badge name, belt number, and designation.',
      'Preserve phone call logs to relatives, SMS alerts, or live location timestamps.',
      'Seek preservation of station CCTV cameras ordered under Paramvir Singh Saini (SC 2020).',
      'Obtain an independent government hospital MLC if physical force or abuse was used.'
    ],
    helplines: [
      { name: 'National Emergency Helpline', number: '112', highlight: 'crimson' },
      { name: 'NALSA Free Legal Aid Hotline', number: '15100', highlight: 'navy' },
      { name: 'NHRC Rights Violation Helpline', number: '14433', highlight: 'saffron' }
    ],
    questConfig: {
      id: 'police_misconduct',
      shortLabel: 'Police Misconduct & FIR',
      title: 'Station Duty Desk: FIR Refusal & Detention',
      subtitle: 'Local Police Station • BNSS Sec. 173 Zero FIR / D.K. Basu',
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
      statutesSummary: ['BNSS Sec. 173 (Zero FIR)', 'Constitution Article 21 & 22(1)', 'BNSS Sec. 35/36 & D.K. Basu', 'BNS Sec. 199 (Officer Liability)'],
      stage1Clues: [
        {
          id: 'clue_cctv',
          label: 'Ceiling Duty-Room CCTV Dome',
          shortTag: 'CCTV Feed',
          x: 22,
          y: 24,
          zoomOrigin: '22% 24%',
          title: 'Station Entrance & Duty Counter CCTV Camera',
          description: 'Active camera overlooking the Thana desk. Station audio-video footage must be preserved for 18 months under Paramvir Singh Saini (SC 2020).',
          legalRule: 'Supreme Court Mandate: Station CCTV preservation can be demanded by judicial application.',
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
          description: 'The duty desk register sits slammed shut. Officer refused to assign a GD entry number to your written complaint.',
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
          description: 'Chest nameplate ("SI R.K. Tiwari") and personal keys seized without a lawful Seizure Memo / Panchnama.',
          legalRule: 'D.K. Basu Guidelines & Article 22(1): Mandatory officer identification, family intimation, and memo.',
          citationId: 'art-22'
        }
      ]
    }
  },

  govt_misconduct: {
    id: 'govt_misconduct',
    domainName: 'Bribery, Public Corruption & Government Inaction',
    title: 'Government Official Misconduct & Anti-Corruption',
    badge: 'Prevention of Corruption Act & RTI Act',
    summary: 'Remedies under Prevention of Corruption Act 1988 (Section 7), Right to Information (RTI) Act 2005, Central Vigilance Commission (CVC), Lokayukta, and CPGRAMS portal against bribe demands, administrative delay, and corruption.',
    keywords: [
      'bribe', 'bribery', 'speed money', 'clerk', 'tehsil', 'municipal', 'ration', 
      'passport', 'license', 'licence', 'govt', 'government', 'rti', 'cpgrams', 
      'collector', 'revenue', 'public servant', 'corrupt', 'corruption', 'permit', 
      'water connection', 'electricity meter', 'civic negligence', 'unofficial fee', 'kharcha'
    ],
    constitutionalRights: [
      {
        id: 'art-14',
        title: 'Article 14 — Protection from Arbitrary State Action',
        type: 'Fundamental Right',
        explanation: 'State administrative decisions must be rational, transparent, and non-discriminatory; arbitrary stalling violates Article 14.'
      },
      {
        id: 'art-19',
        title: 'Article 19(1)(a) — Right to Know (Basis of RTI Act)',
        type: 'Fundamental Right',
        explanation: 'Encompasses the right of citizens to inspect public records and know how administrative powers are exercised.'
      }
    ],
    statutoryViolations: [
      {
        id: 'pca-7',
        title: 'Prevention of Corruption Act 1988 (amended 2018) — Section 7',
        type: 'Criminal Anti-Corruption Law',
        explanation: 'Criminalizes any public servant demanding or accepting undue advantage; punishable with 3 to 7 years imprisonment.'
      },
      {
        id: 'rti-sec-6',
        title: 'Right to Information Act 2005 — Section 6 & 20',
        type: 'Transparency Law',
        explanation: 'Requires PIOs to provide certified file records within 30 days; imposes personal penalty of ₹250/day up to ₹25,000 for intentional delay.'
      },
      {
        id: 'citizen-charter',
        title: 'State Public Services Guarantee Acts',
        type: 'State Legislation',
        explanation: 'Guarantees time-bound delivery of government permits and certificates with mandatory compensatory fines paid to the citizen for delay.'
      }
    ],
    authorities: [
      {
        name: 'Central Public Grievance Portal (CPGRAMS - pgportal.gov.in)',
        role: 'Centralized Administrative Forum',
        action: 'Direct online grievance escalation forwarded to the Secretary of the Ministry with time-bound action tracking.'
      },
      {
        name: 'State Lokayukta / Anti-Corruption Bureau (ACB)',
        role: 'Anti-Corruption Watchdog',
        action: 'Investigates persistent bribe demands and conducts official trap operations to prosecute corrupt officials.'
      },
      {
        name: 'Public Information Officer (PIO) & First Appellate Authority',
        role: 'RTI Transparency Officer',
        action: 'Mandated to furnish file movement history and reason for delay within 30 days under RTI Act.'
      }
    ],
    evidenceChecklist: [
      'Original application acknowledgment receipt with date stamp and token number.',
      'Chronological diary of visits, window numbers, and names/designations of staff encountered.',
      'Audio or text communications showing implicit or explicit demands for unofficial payment.',
      'Copy of Citizen Charter specifying the statutory delivery timeframe for your service.',
      'Certified copy of filed RTI application under Section 6(1) for file movement inspection.'
    ],
    helplines: [
      { name: 'CPGRAMS Public Grievance Portal', number: '1800-11-4000', highlight: 'navy' },
      { name: 'Anti-Corruption Bureau (Toll-Free)', number: '1064', highlight: 'saffron' },
      { name: 'National Emergency 112', number: '112', highlight: 'crimson' }
    ],
    questConfig: {
      id: 'govt_misconduct',
      shortLabel: 'Bribery & Public Corruption',
      title: 'Revenue Chamber: Bribe Demand & Stalled Files',
      subtitle: 'Municipal Revenue Window #4 • Prevention of Corruption Act / RTI',
      environment: 'govt',
      protagonist: {
        name: 'Sunil Verma',
        role: 'Small Business Applicant',
        variant: 'citizen_male'
      },
      antagonist: {
        name: 'Head Clerk Saxena',
        role: 'Senior Licensing Official',
        variant: 'govt_clerk'
      },
      statutesSummary: ['Prevention of Corruption Act Sec. 7', 'RTI Act 2005 Sec. 6(1) & 20', 'Article 14 (Anti-Arbitrariness)', 'Citizen Services Guarantee'],
      stage1Clues: [
        {
          id: 'clue_token',
          label: 'Application Stamped Slip',
          shortTag: 'Token #418',
          x: 26,
          y: 65,
          zoomOrigin: '26% 65%',
          title: 'Submission Receipt & Expired 30-Day Window',
          description: 'Dated stamp proving complete documentation was deposited 45 days ago, well past the 21-day Citizen Charter statutory limit.',
          legalRule: 'Public Services Guarantee Act & Art. 14: Willful administrative delay beyond charter violates statutory mandate.',
          citationId: 'art-14'
        },
        {
          id: 'clue_charter',
          label: 'Wall Citizen Charter Board',
          shortTag: 'Charter Rule',
          x: 54,
          y: 32,
          zoomOrigin: '54% 32%',
          title: 'Citizen Charter Timeframe Placard',
          description: 'Official department board establishing that trade and civic permits must be cleared within 21 days without unofficial fees.',
          legalRule: 'Section 20 RTI Act: Concealment or delay of public records attracts ₹250/day personal fine on PIO.',
          citationId: 'rti-sec-6'
        },
        {
          id: 'clue_cash',
          label: 'Unmarked Cash Drawer & Envelope',
          shortTag: 'Bribe Demand',
          x: 76,
          y: 52,
          zoomOrigin: '76% 52%',
          title: 'Clerk’s Unofficial "Processing Charge" Demand',
          description: 'Verbal demand for ₹8,000 cash "speed money" to move the physical paper to the Director’s approval desk.',
          legalRule: 'Section 7 Prevention of Corruption Act: Demanding undue advantage is a non-bailable criminal offense.',
          citationId: 'pca-7'
        }
      ]
    }
  },

  cybercrime_extortion: {
    id: 'cybercrime_extortion',
    domainName: 'Cybercrime, Digital Blackmail, Extortion & Stalking',
    title: 'Cybercrime, Digital Extortion & Online Safety',
    badge: 'IT Act Sec. 66E/67 & BNS Sec. 308/351',
    summary: 'Direct remedies under Information Technology Act 2000 (Sections 66E, 67, 67A), BNS Section 308 (Extortion), BNS Section 351 (Criminal Intimidation), and National Cybercrime Reporting Portal (1930 Helpline).',
    keywords: [
      'cyber', 'online', 'instagram', 'whatsapp', 'telegram', 'blackmail', 'extort', 
      'extortion', 'morphed', 'nude', 'private photo', 'video call', 'leak', 
      'leaked', 'hacked', 'hack', 'upi scam', 'fraud', 'bank fraud', 'online threat', 
      'cyberstalking', 'deepfake', 'loan app', 'harassing calls'
    ],
    constitutionalRights: [
      {
        id: 'art-21',
        title: 'Article 21 — Right to Privacy and Informational Autonomy',
        type: 'Fundamental Right',
        explanation: 'Supreme Court in K.S. Puttaswamy declared privacy of personal communications and informational dignity as integral parts of Article 21.'
      }
    ],
    statutoryViolations: [
      {
        id: 'it-66e',
        title: 'IT Act 2000 Section 66E — Privacy Violation',
        type: 'Cyber Law',
        explanation: 'Punishes intentionally capturing, publishing, or transmitting images of private areas of any person without consent with up to 3 years imprisonment.'
      },
      {
        id: 'it-67',
        title: 'IT Act 2000 Section 67 & 67A — Obscene & Sexually Explicit Content',
        type: 'Cyber Law',
        explanation: 'Publishing or transmitting sexually explicit electronic material attracts rigorous imprisonment up to 5 years and fine up to ₹10 Lakhs.'
      },
      {
        id: 'bns-308',
        title: 'BNS 2023 Section 308 (Extortion & Threat of Injury)',
        type: 'Criminal Law',
        explanation: 'Intentionally putting any person in fear of injury or reputation damage to dishonestly induce payment (replaces IPC 384/385).'
      }
    ],
    authorities: [
      {
        name: 'National Cyber Crime Reporting Portal (cybercrime.gov.in)',
        role: 'Centralized Federal Portal',
        action: 'Report financial fraud or cyber harassment without visiting a physical station. Immediate transaction freeze coordination.'
      },
      {
        name: 'National Cyber Crime Helpline (1930)',
        role: '24x7 Financial & Extortion Response',
        action: 'Direct integration with banks to freeze unauthorized UPI/wallet fund transfers within the golden hour.'
      },
      {
        name: 'District Cyber Crime Police Station / Local Cyber Cell',
        role: 'Specialized Investigation',
        action: 'Issues Section 94 BNSS notices to intermediaries (Meta, Google, Telegram) to preserve IP logs and take down links.'
      }
    ],
    evidenceChecklist: [
      'Export complete WhatsApp/Telegram chat history (.txt and media) without editing.',
      'Capture uncropped full-screen screenshots displaying sender phone number, handle, and timestamps.',
      'Save transaction reference numbers (UTR, UPI Transaction ID) for financial extortion.',
      'Record suspect bank account details, UPI VPA, or profile URLs.',
      'Do not pay ransom demands—financial compliance encourages exponential extortion.'
    ],
    helplines: [
      { name: 'National Cyber Crime Helpline', number: '1930', highlight: 'saffron' },
      { name: 'National Emergency Helpline', number: '112', highlight: 'crimson' },
      { name: 'Women Cyber Safety Helpline', number: '1091 / 181', highlight: 'crimson' }
    ],
    questConfig: {
      id: 'cybercrime_extortion',
      shortLabel: 'Cyber Extortion & Blackmail',
      title: 'Digital Crime Desk: Online Blackmail & Freeze',
      subtitle: 'Cyber Crime Investigation Unit • IT Act 66E / 1930 Portal',
      environment: 'police',
      protagonist: {
        name: 'Aditi Nair',
        role: 'Citizen Targeted by Extortion',
        variant: 'citizen_female'
      },
      antagonist: {
        name: 'Anonymous Extortionist',
        role: 'Online Blackmail Operator',
        variant: 'senior_student'
      },
      statutesSummary: ['IT Act Sec. 66E (Privacy)', 'IT Act Sec. 67A (Explicit Material)', 'BNS Sec. 308 (Extortion)', 'BSA Sec. 63 (Digital Hash)'],
      stage1Clues: [
        {
          id: 'clue_chat',
          label: 'Encrypted Chat & Threat Audio',
          shortTag: 'Chat Logs',
          x: 25,
          y: 60,
          zoomOrigin: '25% 60%',
          title: 'Exported Chat File with Timestamps & UPI ID',
          description: 'Uncropped screenshots of extortion threat demanding ₹25,000 via UPI within 2 hours or threatening morphed image circulation.',
          legalRule: 'Section 63 BSA 2023: Raw digital files with unedited metadata constitute admissible primary evidence.',
          citationId: 'bsa-61'
        },
        {
          id: 'clue_upi',
          label: 'Transaction Freeze Protocol Note',
          shortTag: '1930 Freeze',
          x: 52,
          y: 35,
          zoomOrigin: '52% 35%',
          title: 'National Cyber Crime 1930 Golden Hour Alert',
          description: 'Notice detailing the 1930 helpline banking gateway that locks beneficiary bank accounts instantly upon reporting.',
          legalRule: 'National Cyber Financial Reporting System: Intermediary freeze prevents money siphoning.',
          citationId: 'bnss-173'
        },
        {
          id: 'clue_takedown',
          label: 'Platform Intermediary Notice',
          shortTag: 'Takedown Rule',
          x: 77,
          y: 50,
          zoomOrigin: '77% 50%',
          title: 'IT Rules 2021 Statutory Takedown Mandate',
          description: 'Mandate requiring social media platforms to remove non-consensual intimate or morphed imagery within 24 hours of notice.',
          legalRule: 'Rule 3(2)(b) IT Rules 2021: Mandatory removal within 24 hours of report without court order.',
          citationId: 'art-21'
        }
      ]
    }
  },

  academic_misconduct: {
    id: 'academic_misconduct',
    domainName: 'Withheld Academic Documents, Admit Cards & College Misuse',
    title: 'Withheld Admit Cards & Academic Rights',
    badge: 'UGC Grievance Regs 2023 & Art. 14',
    summary: 'Protections under UGC (Redressal of Grievances of Students) Regulations 2023, UGC Notifications prohibiting certificate retention, and constitutional doctrines of Natural Justice against arbitrary withholding of hall tickets, marks, or degrees.',
    keywords: [
      'admit card', 'hall ticket', 'degree', 'marksheet', 'certificate', 'original certificate', 
      'withheld', 'withholding', 'fees', 'fine', 'fines', 'attendance shortage', 
      'detained from exam', 'college staff', 'principal', 'dean', 'registrar', 
      'university management', 'sgrc', 'ombudsperson', 'exam hall'
    ],
    constitutionalRights: [
      {
        id: 'art-14',
        title: 'Article 14 — Arbitrariness & Principles of Natural Justice',
        type: 'Fundamental Right',
        explanation: 'Educational institutions cannot act whimsically or penalize students without affording a fair hearing (Audi Alteram Partem).'
      }
    ],
    statutoryViolations: [
      {
        id: 'ugc-cert-retention',
        title: 'UGC Notification on Non-Retention of Original Certificates',
        type: 'Statutory Directive',
        explanation: 'Strictly prohibits higher educational institutions from keeping original marks sheets or degrees as coercive security deposits.'
      },
      {
        id: 'ugc-gr-2023',
        title: 'UGC (Redressal of Grievances of Students) Regulations, 2023',
        type: 'Statutory Regulation',
        explanation: 'Mandates every college to maintain an operational Student Grievance Redressal Committee (SGRC) and access to University Ombudsperson.'
      }
    ],
    authorities: [
      {
        name: 'Student Grievance Redressal Committee (SGRC) & Principal',
        role: 'Internal Statutory Committee',
        action: 'Mandated under UGC 2023 norms to hear student appeals within 15 days.'
      },
      {
        name: 'University Ombudsperson / Chancellor (Governor)',
        role: 'Independent Appellate Authority',
        action: 'Appellate judicial officer empowered to overturn unlawful college decrees and order immediate release of admit cards.'
      },
      {
        name: 'UGC e-Samadhan Portal (samadhan.ugc.ac.in)',
        role: 'Federal Higher Education Regulator',
        action: 'Centralized complaint tracking holding university affiliations accountable.'
      }
    ],
    evidenceChecklist: [
      'Fee payment receipts, admission slips, and examination registration acknowledgments.',
      'Official attendance records and medical leave applications submitted in writing.',
      'Written notice or email from the college declaring withholding of hall ticket/certificate.',
      'Copy of University Examination Ordinance demonstrating the rule being misapplied.',
      'Formal stamped representation submitted to the Principal/Dean.'
    ],
    helplines: [
      { name: 'UGC e-Samadhan Student Portal', number: '1800-180-5522', highlight: 'navy' },
      { name: 'NALSA Free Legal Aid Hotline', number: '15100', highlight: 'navy' },
      { name: 'National Emergency 112', number: '112', highlight: 'crimson' }
    ],
    questConfig: {
      id: 'academic_misconduct',
      shortLabel: 'Withheld Admit Card & Degree',
      title: 'Dean’s Office: Withheld Admit Card & Exam Coercion',
      subtitle: 'University Administrative Wing • UGC Regulations 2023 / Art. 14',
      environment: 'university',
      protagonist: {
        name: 'Sneha Patel',
        role: 'Final-Semester Degree Student',
        variant: 'student_female'
      },
      antagonist: {
        name: 'Dean Mukhopadhyay',
        role: 'Administrative Dean',
        variant: 'college_dean'
      },
      statutesSummary: ['UGC Student Grievance Regs 2023', 'UGC Non-Retention Directive', 'Article 14 (Doctrine of Fairness)', 'Right to Education & Livelihood'],
      stage1Clues: [
        {
          id: 'clue_fees',
          label: 'Fee Clearance Receipt & Bank Statement',
          shortTag: 'Zero Dues Proof',
          x: 23,
          y: 62,
          zoomOrigin: '23% 62%',
          title: 'Official Clearance Stamp & Zero-Dues Receipt',
          description: 'Document proving all prescribed statutory tuition fees were paid in full, contradicting the college’s arbitrary fine claim.',
          legalRule: 'UGC 2023 Directive: Coercive unapproved monetary fines cannot be levied as examination conditions.',
          citationId: 'art-14'
        },
        {
          id: 'clue_circular',
          label: 'UGC Certificate Retention Ban',
          shortTag: 'UGC Gazette',
          x: 52,
          y: 34,
          zoomOrigin: '52% 34%',
          title: 'National UGC Directive Against Document Retention',
          description: 'Statutory gazette notification stating that holding original academic certificates hostage is an unlawful act.',
          legalRule: 'Section 12 UGC Act: Colleges face loss of grants and de-recognition for holding documents hostage.',
          citationId: 'ugc-reg-7'
        },
        {
          id: 'clue_sgrc',
          label: 'SGRC Grievance Notice & Email Draft',
          shortTag: 'SGRC Appeal',
          x: 77,
          y: 52,
          zoomOrigin: '77% 52%',
          title: 'Student Grievance Redressal Committee Appeal',
          description: 'Formal written representation citing 15-day statutory hearing obligation before the University Ombudsperson.',
          legalRule: 'UGC Regs 2023 Reg. 5: SGRC is legally bound to adjudicate complaints within 15 working days.',
          citationId: 'art-14'
        }
      ]
    }
  },

  discrimination_equality: {
    id: 'discrimination_equality',
    domainName: 'Caste, Religious, Gender or Disability Discrimination',
    title: 'Constitutional Equality & Anti-Discrimination',
    badge: 'Articles 14, 15, 17 & SC/ST Act',
    summary: 'Constitutional protections under Articles 14, 15, 16, 17 of the Constitution of India, Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act 1989, and Rights of Persons with Disabilities Act 2016.',
    keywords: [
      'caste', 'dalit', 'adivasi', 'sc', 'st', 'untouchability', 'casteist', 'slur', 
      'quota', 'reservation', 'discriminated', 'discrimination', 'bias', 'religion', 
      'muslim', 'hindu', 'christian', 'minority', 'gender bias', 'disability', 
      'wheelchair', 'pwd', 'blind', 'deaf', 'handicapped', 'excluded', 'segregated'
    ],
    constitutionalRights: [
      {
        id: 'art-14',
        title: 'Article 14 — Equality before Law and Equal Protection',
        type: 'Fundamental Right',
        explanation: 'Absolute bar against disparate or arbitrary institutional treatment without legitimate constitutional classification.'
      },
      {
        id: 'art-15',
        title: 'Article 15 — Prohibition of Discrimination on Caste/Sex/Religion',
        type: 'Fundamental Right',
        explanation: 'Bars public institutions and shops/hotels from discriminating against citizens on grounds of religion, race, caste, or sex.'
      },
      {
        id: 'art-17',
        title: 'Article 17 — Complete Abolition of Untouchability',
        type: 'Absolute Fundamental Right',
        explanation: 'Enforcing any disability or social exclusion arising out of untouchability is an offense punishable by law.'
      }
    ],
    statutoryViolations: [
      {
        id: 'sc-st-act',
        title: 'SC/ST (Prevention of Atrocities) Act, 1989 — Section 3',
        type: 'Special Criminal Statute',
        explanation: 'Cognizable, non-bailable offense for intentionally insulting, intimidating, or causing humiliation to SC/ST persons.'
      },
      {
        id: 'pwd-act',
        title: 'Rights of Persons with Disabilities Act, 2016 — Section 3 & 46',
        type: 'Special Welfare Law',
        explanation: 'Mandates equal accessibility, non-discrimination in education, and reasonable accommodation in public spaces.'
      }
    ],
    authorities: [
      {
        name: 'District Magistrate & Special SC/ST Designated Court',
        role: 'Judicial & Administrative Authority',
        action: 'Immediate registration under Atrocities Act and disbursement of statutory compensation to victim.'
      },
      {
        name: 'National Commission for SC / ST / Minorities / Women',
        role: 'Constitutional Commission',
        action: 'Inquires into institutional bias and directs supervisory corrective action.'
      },
      {
        name: 'Chief Commissioner for Persons with Disabilities (CCPD)',
        role: 'Statutory Disability Body',
        action: 'Quasi-judicial authority ordering reasonable accommodations and penalties for inaccessible infrastructure.'
      }
    ],
    evidenceChecklist: [
      'Document the exact words spoken, circular issued, or discriminatory directive received.',
      'Record names and contact details of supporting witnesses present at the scene.',
      'Preserve any written communications showing disparate treatment compared to peers.',
      'Obtain copies of caste or disability certificates proving protected status.',
      'File a written report at the police station under the SC/ST Act or PwD Act.'
    ],
    helplines: [
      { name: 'National Helpline for Prevention of Atrocities (NHPA)', number: '14566', highlight: 'crimson' },
      { name: 'National Emergency 112', number: '112', highlight: 'crimson' },
      { name: 'NALSA Free Legal Aid Hotline', number: '15100', highlight: 'navy' }
    ],
    questConfig: {
      id: 'discrimination_equality',
      shortLabel: 'Anti-Discrimination & Equality',
      title: 'Institutional Hearing: Equality & Dignity Defense',
      subtitle: 'Administrative Oversight Panel • Articles 14, 15, 17 / SC/ST Act',
      environment: 'govt',
      protagonist: {
        name: 'Kavita Meena',
        role: 'Aggrieved Citizen / Researcher',
        variant: 'citizen_female'
      },
      antagonist: {
        name: 'Administrative Chairperson',
        role: 'Institutional Committee Head',
        variant: 'govt_clerk'
      },
      statutesSummary: ['Article 14 & 15 (Constitutional Equality)', 'Article 17 (Abolition of Untouchability)', 'SC/ST PoA Act 1989', 'PwD Act 2016'],
      stage1Clues: [
        {
          id: 'clue_circular_bias',
          label: 'Discriminatory Circular / Order',
          shortTag: 'Official Memo',
          x: 24,
          y: 62,
          zoomOrigin: '24% 62%',
          title: 'Documented Discriminatory Directive',
          description: 'Official notice or evaluation sheet displaying differential standards applied solely based on social background.',
          legalRule: 'Article 14 & 15: Disparate impact without reasonable nexus is unconstitutional and void.',
          citationId: 'art-14'
        },
        {
          id: 'clue_statute_book',
          label: 'SC/ST Atrocities Act Volume',
          shortTag: 'PoA Act 1989',
          x: 52,
          y: 35,
          zoomOrigin: '52% 35%',
          title: 'Section 3 Atrocities Act Safeguard',
          description: 'Statutory mandate criminalizing intentional humiliation and public insults against protected individuals.',
          legalRule: 'SC/ST Act 1989: Mandatory FIR registration without preliminary inquiry for atrocity offenses.',
          citationId: 'bnss-173'
        },
        {
          id: 'clue_equal_opp',
          label: 'Equal Opportunity Cell Charter',
          shortTag: 'EOC Charter',
          x: 78,
          y: 48,
          zoomOrigin: '78% 48%',
          title: 'Statutory Equal Opportunity Cell Mandate',
          description: 'Guidelines mandating institutional grievance mechanisms for marginalized students and staff.',
          legalRule: 'Article 15(4) & UGC Regulations: Mandatory institutional non-discrimination cells.',
          citationId: 'art-15'
        }
      ]
    }
  },

  workplace_wage_disputes: {
    id: 'workplace_wage_disputes',
    domainName: 'Workplace Bullying, Unpaid Wages, Illegal Termination & POSH',
    title: 'Workplace Rights, Wage Recovery & POSH Protections',
    badge: 'POSH Act 2013 & Labour Laws',
    summary: 'Protections under Payment of Wages Act 1936, Sexual Harassment of Women at Workplace (POSH) Act 2013, Industrial Disputes Act 1947, and State Shops and Establishments Acts against wage theft, illegal firing, and hostile workplaces.',
    keywords: [
      'workplace', 'office', 'boss', 'manager', 'hr', 'posh', 'icc', 'salary', 
      'wage', 'wages', 'unpaid', 'withheld salary', 'resign', 'resignation', 
      'forced resignation', 'termination', 'fired', 'appraisal', 'toxic', 
      'coworker', 'colleague', 'corporate', 'company', 'notice period', 'full and final', 'fnf'
    ],
    constitutionalRights: [
      {
        id: 'art-21',
        title: 'Article 21 — Right to Livelihood and Fair Working Conditions',
        type: 'Fundamental Right',
        explanation: 'The Supreme Court in Olga Tellis held that the right to livelihood is an integral facet of the right to life under Article 21.'
      }
    ],
    statutoryViolations: [
      {
        id: 'posh-act',
        title: 'Sexual Harassment of Women at Workplace (POSH) Act, 2013',
        type: 'Special Legislation',
        explanation: 'Mandates every organization with 10+ employees to operate an Internal Complaints Committee (ICC) to investigate within 90 days.'
      },
      {
        id: 'wages-act',
        title: 'Payment of Wages Act 1936 & Shops and Establishments Act',
        type: 'Labour Law',
        explanation: 'Prohibits unauthorized deductions and mandates timely payment of earned wages by designated day of every month.'
      }
    ],
    authorities: [
      {
        name: 'Internal Complaints Committee (ICC) / Local Complaints Committee (LCC)',
        role: 'Statutory Workplace Inquiry Body',
        action: 'Conducts time-bound inquiry under POSH Act with power to recommend interim transfer or leave.'
      },
      {
        name: 'Office of the District Labour Commissioner',
        role: 'Statutory Regulator',
        action: 'Conciliation proceedings and recovery certificates for withheld wages and unlawful termination.'
      },
      {
        name: 'National Commission for Women (NCW)',
        role: 'Statutory Commission',
        action: 'Online complaint portal for workplace harassment and employer inaction.'
      }
    ],
    evidenceChecklist: [
      'Offer letter, appointment contract, payslips, and bank statement showing salary credits.',
      'Timesheet logs, biometric attendance records, or login/logout records.',
      'Email communications, Slack/Teams chats, and appraisal documents.',
      'Copy of formal written demand notice sent to HR/management regarding unpaid dues.',
      'Copy of complaint filed with ICC or Labour Officer.'
    ],
    helplines: [
      { name: 'Ministry of Labour Helpline', number: '1800-11-4000', highlight: 'navy' },
      { name: 'Women Workplace Safety Helpline (NCW)', number: '7827170170', highlight: 'crimson' },
      { name: 'National Emergency 112', number: '112', highlight: 'crimson' }
    ],
    questConfig: {
      id: 'workplace_wage_disputes',
      shortLabel: 'Workplace & Wage Protection',
      title: 'Corporate Floor: Withheld Wages & Toxic Coercion',
      subtitle: 'Corporate HR & Meeting Suite • Payment of Wages Act / POSH Act',
      environment: 'office',
      protagonist: {
        name: 'Karan Malhotra',
        role: 'Employed Professional',
        variant: 'citizen_male'
      },
      antagonist: {
        name: 'VP Raghavan',
        role: 'Corporate Business Head',
        variant: 'corp_manager'
      },
      statutesSummary: ['Payment of Wages Act 1936', 'POSH Act 2013 (ICC)', 'Article 21 (Livelihood & Dignity)', 'Contract Enforcement'],
      stage1Clues: [
        {
          id: 'clue_pay',
          label: 'Unpaid Salary Slips & Bank Records',
          shortTag: 'FnF Dues',
          x: 24,
          y: 62,
          zoomOrigin: '24% 62%',
          title: 'Documented Salary Record & Timesheets',
          description: 'Official timesheets proving regular hours worked alongside 3 months of withheld salary slips.',
          legalRule: 'Payment of Wages Act Sec. 5: Wages must be paid by the 7th or 10th of every calendar month.',
          citationId: 'art-21'
        },
        {
          id: 'clue_contract',
          label: 'Appointment Letter & Notice Period',
          shortTag: 'Contract Terms',
          x: 52,
          y: 35,
          zoomOrigin: '52% 35%',
          title: 'Employment Contract & Relieving Letter Clause',
          description: 'Clauses verifying that resignation followed due notice and employer cannot arbitrarily withhold experience letter.',
          legalRule: 'Section 27 Indian Contract Act: Restraint of trade and coercive withholding of relieving papers is unlawful.',
          citationId: 'art-14'
        },
        {
          id: 'clue_icc_poster',
          label: 'Mandatory ICC Committee Notice',
          shortTag: 'POSH Charter',
          x: 78,
          y: 48,
          zoomOrigin: '78% 48%',
          title: 'Mandatory Internal Complaints Committee Board',
          description: 'Statutory mandate establishing independent inquiry committee for workplace hostility and harassment.',
          legalRule: 'POSH Act Sec. 4 & 26: Companies failing to operate an ICC face fine and business license cancellation.',
          citationId: 'bnss-173'
        }
      ]
    }
  },

  college_ragging: {
    id: 'college_ragging',
    domainName: 'College Bullying, Campus Harassment & Hostel Ragging',
    title: 'Anti-Ragging Protection & Campus Safety',
    badge: 'UGC Anti-Ragging Regs 2009',
    summary: 'Strict protections under UGC Anti-Ragging Regulations 2009, Bharatiya Nyaya Sanhita (BNS 2023), and Supreme Court mandates (Vishwa Jagriti Mission). College heads are mandated to lodge a police FIR within 24 hours of notice.',
    keywords: [
      'ragging', 'hostel', 'fresher', 'freshers', 'senior', 'seniors', 'warden', 
      'hostel block', 'dorm', 'bully', 'bullying', 'campus harassment', 'midnight summons',
      'hostel room', 'intro session', 'campus'
    ],
    constitutionalRights: [
      {
        id: 'art-21',
        title: 'Article 21 — Right to Dignity and Personal Liberty on Campus',
        type: 'Fundamental Right',
        explanation: 'Encompasses the right to live with dignity and self-respect, free from physical or psychological humiliation in educational spaces.'
      },
      {
        id: 'art-14',
        title: 'Article 14 — Equality before Law within Institutions',
        type: 'Fundamental Right',
        explanation: 'Ensures equal protection within educational spaces, barring arbitrary hierarchical coercion.'
      }
    ],
    statutoryViolations: [
      {
        id: 'ugc-reg-7',
        title: 'UGC Regulations on Curbing the Menace of Ragging, 2009 (Regulation 7)',
        type: 'Statutory Directive',
        explanation: 'Mandates the College Principal to file an FIR with the local police station within 24 hours of receiving any ragging complaint.'
      },
      {
        id: 'bns-127',
        title: 'BNS 2023 Section 127 (Wrongful Confinement)',
        type: 'Criminal Law',
        explanation: 'Restraining or locking students inside hostel rooms or corridors constitutes a cognizable criminal offense.'
      },
      {
        id: 'bns-351',
        title: 'BNS 2023 Section 351 (Criminal Intimidation)',
        type: 'Criminal Law',
        explanation: 'Threatening students with academic, bodily, or reputation injury to compel unlawful acts.'
      }
    ],
    authorities: [
      {
        name: 'College Anti-Ragging Committee & Head of Institution (Principal/Director)',
        role: 'Primary Campus Body',
        action: 'Mandated under UGC rules to hold an inquiry and act within 7 days.'
      },
      {
        name: 'UGC National Anti-Ragging Cell & 24x7 Toll-Free Helpline',
        role: 'Federal Independent Body',
        action: 'Call 1800-180-5522 or email helpline@antiragging.in to register an unsuppressible national case.'
      },
      {
        name: 'Jurisdictional Local Police Station (SHO)',
        role: 'Law Enforcement',
        action: 'Direct FIR registration under BNSS Sec. 173 for physical assault, confinement, or ongoing threats.'
      }
    ],
    evidenceChecklist: [
      'Written chronological record noting date, timestamp, and campus/hostel room numbers.',
      'Screenshots of threatening WhatsApp chats, group orders, or call logs.',
      'Names and room numbers of witnesses (maintain private encrypted backup).',
      'Medical report / MLC from hospital if physical assault or injury occurred.',
      'Copy of formal written complaint sent to Principal/Anti-Ragging Committee.'
    ],
    helplines: [
      { name: 'UGC National Anti-Ragging Helpline', number: '1800-180-5522', highlight: 'navy' },
      { name: 'National Emergency Helpline', number: '112', highlight: 'crimson' },
      { name: 'NALSA Free Legal Aid Hotline', number: '15100', highlight: 'navy' }
    ],
    questConfig: {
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
      stage1Clues: [
        {
          id: 'clue_phone',
          label: 'Glowing Phone Notification',
          shortTag: 'Chat Log',
          x: 24,
          y: 58,
          zoomOrigin: '24% 58%',
          title: 'WhatsApp Midnight Summons Broadcast',
          description: 'Timestamped screenshot of senior group order: "All freshers report to Room 304 by 11:30 PM or face canteen & social boycott."',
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
      ]
    }
  },

  general_civic_grievance: {
    id: 'general_civic_grievance',
    domainName: 'General Civic Grievance & Legal Awareness',
    title: 'Civic Grievance & Statutory Dispute Redressal',
    badge: 'Constitutional Rights & Public Forums',
    summary: 'Protections under Article 14, Article 21, and Article 39A (Free Legal Aid) of the Constitution of India, Legal Services Authorities Act 1987, and District Legal Services Authorities (DLSA) for citizens seeking formal legal dispute resolution.',
    keywords: [
      'dispute', 'civic', 'grievance', 'complaint', 'problem', 'injustice', 'cheated', 
      'tenant', 'landlord', 'rent', 'deposit', 'contract', 'agreement', 'neighbor', 
      'property', 'consumer', 'bill', 'notice', 'court', 'lawyer', 'advocate'
    ],
    constitutionalRights: [
      {
        id: 'art-14',
        title: 'Article 14 — Equality before Law and Equal Protection',
        type: 'Fundamental Right',
        explanation: 'Guarantees fairness and bars arbitrary administrative or public utility decisions.'
      },
      {
        id: 'art-21',
        title: 'Article 21 — Protection of Life, Dignity & Fair Procedure',
        type: 'Fundamental Right',
        explanation: 'Encompasses the right to live peacefully and protection against arbitrary coercion.'
      },
      {
        id: 'art-39a',
        title: 'Article 39A — Equal Justice and Free Legal Aid',
        type: 'Directive Principle & Fundamental Protection',
        explanation: 'Mandates the State to provide free legal aid through DLSA to ensure justice is not denied due to economic or social barriers.'
      }
    ],
    statutoryViolations: [
      {
        id: 'bnss-173',
        title: 'BNSS 2023 Section 173 — Mandatory Zero FIR / NCR Logging',
        type: 'Criminal Procedure',
        explanation: 'Mandates recording of cognizable criminal information or logging a Non-Cognizable Report (NCR) for civil/criminal disputes.'
      },
      {
        id: 'lsa-1987',
        title: 'Legal Services Authorities Act, 1987',
        type: 'Statutory Right',
        explanation: 'Entitles eligible citizens (women, children, workers, marginalized groups) to 100% free legal representation and counseling.'
      }
    ],
    authorities: [
      {
        name: 'District Legal Services Authority (DLSA) / Legal Aid Clinic',
        role: 'Free Legal Aid Office',
        action: 'Appoints pro bono advocates and conducts pre-litigation counseling within District Court premises.'
      },
      {
        name: 'National Legal Services Authority (NALSA Helpline 15100)',
        role: 'Apex Legal Aid Body',
        action: 'Toll-free 24x7 legal counseling and advocate assignment across all Indian States & UTs.'
      },
      {
        name: 'Jurisdictional Police Station / Local Civil Forum',
        role: 'Law Enforcement / Administration',
        action: 'Registration of complaint or referral to competent civil/consumer forum.'
      }
    ],
    evidenceChecklist: [
      'Chronological summary: date of commencement, sequence of events, and parties involved.',
      'Written agreements, invoices, rent receipts, payment challans, or communication history.',
      'Copy of formal notices or representations already served to the opposing party.',
      'Names and contact numbers of supporting witnesses.',
      'Exact monetary or administrative relief sought.'
    ],
    helplines: [
      { name: 'National Legal Aid Helpline (NALSA)', number: '15100', highlight: 'navy' },
      { name: 'National Emergency Helpline', number: '112', highlight: 'crimson' },
      { name: 'National Consumer Helpline', number: '1915', highlight: 'saffron' }
    ],
    questConfig: {
      id: 'general_civic_grievance',
      shortLabel: 'Civic Grievance & Rights',
      title: 'Dispute Desk: Facts, Documents & Legal Aid',
      subtitle: 'Public Redressal Window • Statutory Rights & Free Legal Aid',
      environment: 'govt',
      protagonist: {
        name: 'Aman Joshi',
        role: 'Aggrieved Citizen',
        variant: 'citizen_male'
      },
      antagonist: {
        name: 'Opposing Party / Authority',
        role: 'Respondent Asserting Unilateral Power',
        variant: 'govt_clerk'
      },
      statutesSummary: ['Article 14 & 21 (Fair Procedure)', 'Legal Services Authorities Act 1987', 'BNSS Sec. 173 (Zero FIR)', 'Consumer / Civil Remedies'],
      stage1Clues: [
        {
          id: 'clue_records',
          label: 'Chronological Record & Invoices',
          shortTag: 'Agreement Log',
          x: 24,
          y: 62,
          zoomOrigin: '24% 62%',
          title: 'Documented Timeline & Written Agreements',
          description: 'Preserved receipts, correspondence, and notices proving legitimate legal rights and payment history.',
          legalRule: 'Section 61 BSA 2023: Primary documentary evidence proving factual obligations.',
          citationId: 'bsa-61'
        },
        {
          id: 'clue_dlsa',
          label: 'DLSA Free Legal Aid Board',
          shortTag: 'DLSA Mandate',
          x: 52,
          y: 35,
          zoomOrigin: '52% 35%',
          title: 'District Legal Services Authority Charter',
          description: 'Official notice detailing free legal aid advocate assignment under Section 12 of the Legal Services Authorities Act.',
          legalRule: 'Article 39A & LSA Act 1987: Guaranteed free legal counsel for citizens.',
          citationId: 'art-14'
        },
        {
          id: 'clue_dispute_notice',
          label: 'Legal Notice Copy',
          shortTag: 'Notice Copy',
          x: 78,
          y: 48,
          zoomOrigin: '78% 48%',
          title: 'Formal Notice of Grievance',
          description: 'Written statement setting out clear facts and demanding time-bound rectification.',
          legalRule: 'Due Process & Doctrine of Fairness: Pre-requisite for civil or writ relief.',
          citationId: 'art-21'
        }
      ]
    }
  }
};

/**
 * Intelligent Situation Analyzer (Synchronous Local Keyword Matcher)
 * Analyzes anonymized user text (or selected category fallback) and returns
 * structured legal mapping for both Direct Help (Mode A) and The Rights Quest (Mode B).
 *
 * NOTE: Completely REMOVED the old hardcoded SC/ST / discrimination fallback for generic text.
 * Broad local keyword matcher covers:
 * - Theft/Property (BNS Sec. 303)
 * - Assault/Harassment (BNS Sec. 63–79/115)
 * - Cybercrime & Extortion (IT Act / BNS Sec. 308)
 * - Police Refusal & Misconduct (BNSS Sec. 173)
 * - Ragging (UGC Reg. 2009 - strictly genuine college/hostel ragging)
 * - General Criminal/Civic Remedies (BNSS Sec. 173 & RTI Act 2005)
 */
export function analyzeSituation(inputText = '', selectedCategory = null) {
  const cleanText = (inputText || '').trim();
  const textLower = cleanText.toLowerCase();

  // If no text provided, map from selectedCategory
  if (textLower.length < 3) {
    const catId = selectedCategory?.id;
    if (catId === 'police_misconduct') return LEGAL_DOMAINS.police_misconduct;
    if (catId === 'govt_misconduct') return LEGAL_DOMAINS.govt_misconduct;
    if (catId === 'college_staff_misuse') return LEGAL_DOMAINS.academic_misconduct;
    if (catId === 'threats_intimidation') return LEGAL_DOMAINS.cybercrime_extortion;
    if (catId === 'discrimination') return LEGAL_DOMAINS.discrimination_equality;
    if (catId === 'workplace_bullying') return LEGAL_DOMAINS.workplace_wage_disputes;
    if (catId === 'college_ragging') return LEGAL_DOMAINS.college_ragging;
    return LEGAL_DOMAINS.general_civic_grievance;
  }

  // Priority Domain Matching using Weighted Scoring
  // domestic_violence & residential_harassment are first so their high-signal keywords
  // always win before the generic assault/harassment scorer fires.
  const domainOrder = [
    'domestic_violence',
    'residential_harassment',
    'theft_property',
    'sexual_assault_harassment',
    'cybercrime_extortion',
    'police_misconduct',
    'govt_misconduct',
    'academic_misconduct',
    'workplace_wage_disputes',
    'discrimination_equality',
    'college_ragging',
    'general_civic_grievance'
  ];

  let bestMatch = null;
  let highestScore = 0;

  for (const domainKey of domainOrder) {
    const domain = LEGAL_DOMAINS[domainKey];
    if (!domain) continue; // guard: skip if key not defined
    let score = 0;

    for (const kw of domain.keywords) {
      if (textLower.includes(kw)) {
        const isMulti = kw.includes(' ');
        const isHighSignal = [
          'theft', 'stolen', 'robbery', 'rape', 'assault', 'bribe', 'cyber',
          'extort', 'fir', 'admit card', 'caste', 'salary', 'ragging',
          'domestic violence', 'dowry', 'husband', 'watchman', 'guard',
          'building', 'society', 'in-laws'
        ].includes(kw);
        score += isHighSignal ? 4 : (isMulti ? 3 : 1);
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = domain;
    }
  }

  // Fallback: when cleanText has content but no domain keyword matched,
  // use the local tailored assessment — NEVER fall back to selectedCategory
  // (which could be "College Ragging" for a completely unrelated custom query).
  if (!bestMatch || highestScore === 0) {
    if (cleanText.length >= 3) {
      return generateLocalTailoredAssessment(cleanText, 'Maharashtra');
    }
    bestMatch = LEGAL_DOMAINS.general_civic_grievance;
  }

  // Return a cloned, dynamic instance tailored to user's factual text
  const result = JSON.parse(JSON.stringify(bestMatch));
  result.userText = cleanText;

  // Personalize title and summary if user provided specific facts
  if (cleanText.length > 8) {
    result.customTitle = `${result.domainName} Assessment`;
    result.customSummary = `Grounded Indian legal analysis matching your factual description: "${cleanText.slice(0, 160)}${cleanText.length > 160 ? '...' : ''}". Identifies your exact constitutional shields, governing criminal sections, authorized redressal forums, and admissible evidence checklist.`;
  }

  return result;
}

/**
 * Dynamic Multi-Topic Fallback Generator
 * Generates an individualized legal assessment matching user text when Bedrock is offline.
 * NEVER mentions college bullying or ragging for non-college incidents!
 */
export function generateLocalTailoredAssessment(cleanText, state = 'Maharashtra') {
  const textLower = cleanText.toLowerCase();

  // Watchman / Security Guard / Residential Harassment
  if (textLower.includes('watchman') || textLower.includes('guard') || textLower.includes('security') || textLower.includes('building') || textLower.includes('society') || textLower.includes('apartment') || textLower.includes('neighbor') || textLower.includes('neighbour') || textLower.includes('flat')) {
    return {
      id: 'residential_harassment',
      domain: 'general_civic_grievance',
      domainName: 'Residential Harassment & Criminal Intimidation',
      title: 'Residential Harassment & Criminal Intimidation by Security / Staff',
      badge: 'BNS Sec. 351, 126 & BNSS Sec. 173',
      summary: `Legal protections regarding residential harassment, wrongful restraint, and criminal intimidation occurring within housing premises in ${state}. Guards, staff, and managing committees are strictly bound by criminal law and cannot abuse authority.`,
      customTitle: 'Residential Harassment & Criminal Intimidation by Security / Staff',
      customSummary: `Grounded Indian legal analysis matching your factual incident: "${cleanText.slice(0, 160)}${cleanText.length > 160 ? '...' : ''}". Identifies your constitutional right to safe dwelling, applicable BNS criminal sections, competent policing and housing authorities, and admissible evidence checklist.`,
      constitutionalProtections: [
        { id: 'art-21', title: 'Article 21 — Right to Life, Peaceful Dwelling & Personal Liberty', type: 'Fundamental Right', explanation: 'Guarantees freedom from harassment, intimidation, stalking, or unlawful restraint inside or around one\'s residence.' },
        { id: 'art-14', title: 'Article 14 — Equality and Protection Against Arbitrary Power', type: 'Fundamental Right', explanation: 'Prohibits arbitrary coercion, bias, or abuse of position by private housing staff or managing committees.' }
      ],
      constitutionalRights: [
        { id: 'art-21', title: 'Article 21 — Right to Life, Peaceful Dwelling & Personal Liberty', type: 'Fundamental Right', explanation: 'Guarantees freedom from harassment, intimidation, stalking, or unlawful restraint inside or around one\'s residence.' },
        { id: 'art-14', title: 'Article 14 — Equality and Protection Against Arbitrary Power', type: 'Fundamental Right', explanation: 'Prohibits arbitrary coercion, bias, or abuse of position by private housing staff or managing committees.' }
      ],
      violatedStatutes: [
        { id: 'bns-351', title: 'BNS 2023 Section 351 (Criminal Intimidation)', type: 'Criminal Law', explanation: 'Threatening any person with injury to their person, reputation, or property is punishable with imprisonment up to 2 years.' },
        { id: 'bns-126', title: 'BNS 2023 Section 126 (Wrongful Restraint)', type: 'Criminal Law', explanation: 'Obstructing any person from proceeding in any direction they have a right to proceed (e.g. blocking society gates or lifts).' },
        { id: 'bns-78', title: 'BNS 2023 Section 78 & 79 (Stalking & Word/Gesture Outraging Modesty)', type: 'Special Criminal Law', explanation: 'Covers predatory surveillance, inappropriate remarks, or lewd gestures towards residents.' },
        { id: 'bnss-173', title: 'BNSS 2023 Section 173 (Mandatory Zero FIR)', type: 'Criminal Procedure', explanation: 'Police cannot refuse an FIR or dismiss residential threats as a "private dispute".' }
      ],
      statutoryViolations: [
        { id: 'bns-351', title: 'BNS 2023 Section 351 (Criminal Intimidation)', type: 'Criminal Law', explanation: 'Threatening any person with injury to their person, reputation, or property is punishable with imprisonment up to 2 years.' },
        { id: 'bns-126', title: 'BNS 2023 Section 126 (Wrongful Restraint)', type: 'Criminal Law', explanation: 'Obstructing any person from proceeding in any direction they have a right to proceed (e.g. blocking society gates or lifts).' },
        { id: 'bns-78', title: 'BNS 2023 Section 78 & 79 (Stalking & Word/Gesture Outraging Modesty)', type: 'Special Criminal Law', explanation: 'Covers predatory surveillance, inappropriate remarks, or lewd gestures towards residents.' },
        { id: 'bnss-173', title: 'BNSS 2023 Section 173 (Mandatory Zero FIR)', type: 'Criminal Procedure', explanation: 'Police cannot refuse an FIR or dismiss residential threats as a "private dispute".' }
      ],
      authorities: [
        { name: `Station House Officer (Local Police Station, ${state})`, role: 'Law Enforcement', action: 'Submit formal complaint under BNS Sec. 351 & 126 for FIR or immediate police intervention.' },
        { name: 'Housing Society Managing Committee / Chairman', role: 'Internal Housing Authority', action: 'Serve written grievance demanding immediate removal/suspension of security personnel and preservation of society DVR.' },
        { name: 'Women Helpline 181 / National Emergency 112', role: '24x7 Emergency Assistance', action: 'Call 112 for immediate police patrol dispatch if feeling unsafe or threatened.' },
        { name: 'Registrar of Co-operative Housing Societies', role: 'Regulatory Oversight', action: 'Escalate if the society committee protects errant staff or refuses to act.' }
      ],
      evidenceChecklist: [
        'Request written preservation of building / gate CCTV footage before 7–15 day DVR loop overwrites.',
        'Record date, exact timestamp, and gate/wing location of every encounter or threatening interaction.',
        'Keep unedited audio or video recordings made on your smartphone documenting abusive conduct.',
        'Collect statements or contact details of neighboring residents or domestic staff who witnessed the conduct.',
        'Copy of formal written complaint served to the Society Managing Committee with delivery acknowledgment.'
      ],
      helplines: [
        { name: 'National Emergency Response (Police)', number: '112', highlight: 'crimson' },
        { name: 'Women Helpline (Domestic & Public Violence)', number: '181 / 1091', highlight: 'crimson' },
        { name: 'NALSA Free Legal Aid Hotline', number: '15100', highlight: 'navy' }
      ],
      questConfig: {
        id: 'residential_harassment',
        shortLabel: 'Residential Harassment',
        title: 'Building Entrance: Watchman Harassment & Intimidation',
        subtitle: `Residential Gate & Police Desk • BNS Sec. 351 / BNSS Sec. 173 • ${state}`,
        environment: 'police',
        protagonist: { name: 'Resident / Complainant', role: 'Apartment Resident', variant: 'citizen_female' },
        antagonist: { name: 'Security Guard / Defaulting Staff', role: 'Building Watchman', variant: 'police_officer' },
        statutesSummary: ['BNS Sec. 351 (Criminal Intimidation)', 'BNS Sec. 126 (Wrongful Restraint)', 'BNSS Sec. 173 (Zero FIR)', 'Article 21 (Dignity)']
      },
      source: 'local-dynamic-generator',
      userText: cleanText
    };
  }

  // Dog / Pet Theft / Animal Cruelty / Stolen Pets
  if (textLower.includes('dog') || textLower.includes('cat') || textLower.includes('pet') || textLower.includes('puppy') || textLower.includes('animal')) {
    return {
      id: 'pet_theft_cruelty',
      domain: 'theft_property',
      domainName: 'Pet Theft, Abduction & Animal Protection',
      title: 'Pet Theft, Abduction & Animal Welfare Protections',
      badge: 'BNS Sec. 303, 325 & Prevention of Cruelty to Animals Act',
      summary: `Pets are legally recognized under Indian law. Stealing, poisoning, or unlawfully abducting a companion animal constitutes cognizable theft under BNS 2023 Section 303, animal maiming under Section 325, and offenses under the Prevention of Cruelty to Animals Act 1960.`,
      customTitle: 'Pet Theft, Abduction & Animal Welfare Protections',
      customSummary: `Grounded Indian legal analysis matching your factual incident: "${cleanText.slice(0, 160)}${cleanText.length > 160 ? '...' : ''}". Identifies your criminal protections under BNS 303 & 325, mandatory FIR duties under BNSS 173, and actionable evidence checklist.`,
      constitutionalProtections: [
        { id: 'art-21', title: 'Article 21 — Right to Property Security & Emotional Well-being', type: 'Fundamental Right', explanation: 'Supreme Court jurisprudence protects companion animal guardianship and emotional integrity under Article 21.' },
        { id: 'art-51a', title: 'Article 51A(g) — Constitutional Duty of Compassion for Living Creatures', type: 'Fundamental Duty & Standard', explanation: 'Mandates every citizen and state institution to display compassion for living creatures and enforce anti-cruelty laws.' }
      ],
      constitutionalRights: [
        { id: 'art-21', title: 'Article 21 — Right to Property Security & Emotional Well-being', type: 'Fundamental Right', explanation: 'Supreme Court jurisprudence protects companion animal guardianship and emotional integrity under Article 21.' }
      ],
      violatedStatutes: [
        { id: 'bns-303', title: 'BNS 2023 Section 303 (Theft & Stolen Companion Animals)', type: 'Criminal Law', explanation: 'Taking away any companion animal out of lawful possession without consent is cognizable criminal theft punishable up to 3 years.' },
        { id: 'bns-325', title: 'BNS 2023 Section 325 (Maiming or Injuring Animals)', type: 'Criminal Law', explanation: 'Mischief by killing, poisoning, or maiming any animal is punishable with imprisonment up to 5 years.' },
        { id: 'pca-1960', title: 'Prevention of Cruelty to Animals (PCA) Act, 1960 — Section 11', type: 'Special Animal Protection Act', explanation: 'Strict penal penalties for capturing, confining, or causing unnecessary pain or suffering to animals.' },
        { id: 'bnss-173', title: 'BNSS 2023 Section 173 (Mandatory FIR Registration)', type: 'Criminal Procedure', explanation: 'Police cannot refuse an FIR for dog theft or downgrade it to a lost pet slip.' }
      ],
      statutoryViolations: [
        { id: 'bns-303', title: 'BNS 2023 Section 303 (Theft & Stolen Companion Animals)', type: 'Criminal Law', explanation: 'Taking away any companion animal out of lawful possession without consent is cognizable criminal theft punishable up to 3 years.' },
        { id: 'bns-325', title: 'BNS 2023 Section 325 (Maiming or Injuring Animals)', type: 'Criminal Law', explanation: 'Mischief by killing, poisoning, or maiming any animal is punishable with imprisonment up to 5 years.' },
        { id: 'bnss-173', title: 'BNSS 2023 Section 173 (Mandatory FIR Registration)', type: 'Criminal Procedure', explanation: 'Police cannot refuse an FIR for dog theft or downgrade it to a lost pet slip.' }
      ],
      authorities: [
        { name: `Jurisdictional Local Police Station (SHO, ${state})`, role: 'Law Enforcement', action: 'Lodge formal FIR under BNS Sec. 303 / 325 and BNSS Sec. 173 for tracking and recovery.' },
        { name: 'Animal Welfare Board of India (AWBI) / Local SPCA', role: 'Statutory Animal Welfare Body', action: 'Coordinate rescue operations and alert regional shelter networks.' },
        { name: 'Superintendent of Police (SP / DCP)', role: 'Supervisory Police Head', action: 'Petition under BNSS Sec. 173(4) if station officers refuse to lodge an FIR.' }
      ],
      evidenceChecklist: [
        'Pet adoption certificate, municipal registration badge, vaccination card, or veterinary microchip records.',
        'High-resolution photos showing distinctive markings, collar details, and coat colors.',
        'Exact date, timestamp, and location where pet was abducted or went missing.',
        'CCTV footage from nearby street cameras, housing society gates, or commercial shops.',
        'Witness statements or details of any suspicious vehicle or person observed near the spot.'
      ],
      helplines: [
        { name: 'National Emergency Response (Police)', number: '112', highlight: 'crimson' },
        { name: 'Animal Welfare Helpline / PETA India', number: '98201 22602', highlight: 'saffron' },
        { name: 'NALSA Free Legal Aid Hotline', number: '15100', highlight: 'navy' }
      ],
      questConfig: {
        id: 'pet_theft_cruelty',
        shortLabel: 'Pet Theft & Protection',
        title: 'Duty Desk: Dog Abduction & Animal Welfare FIR',
        subtitle: `Local Police Station • BNS Sec. 303 & 325 / BNSS Sec. 173 • ${state}`,
        environment: 'police',
        protagonist: { name: 'Pet Guardian / Citizen', role: 'Complainant', variant: 'citizen_male' },
        antagonist: { name: 'Sub-Inspector Tiwari', role: 'Duty Officer Attempting Delay', variant: 'police_officer' },
        statutesSummary: ['BNS Sec. 303 (Theft)', 'BNS Sec. 325 (Mischief to Animals)', 'BNSS Sec. 173 (Zero FIR)', 'PCA Act 1960']
      },
      source: 'local-dynamic-generator',
      userText: cleanText
    };
  }

  // General Criminal/Civil Harassment & Intimidation
  return {
    id: 'general_harassment_grievance',
    domain: 'general_civic_grievance',
    domainName: 'Criminal Intimidation & Statutory Grievance Redressal',
    title: 'Criminal Intimidation, Harassment & Citizen Rights Protection',
    badge: 'BNS Sec. 351, BNSS Sec. 173 & Art. 21',
    summary: `Remedies under Bharatiya Nyaya Sanhita (BNS 2023) Section 351 (Criminal Intimidation), Section 173 BNSS (Zero FIR), and Articles 14 & 21 of the Constitution of India in ${state}.`,
    customTitle: 'Criminal Intimidation, Harassment & Citizen Rights Protection',
    customSummary: `Grounded Indian legal analysis matching your factual incident: "${cleanText.slice(0, 160)}${cleanText.length > 160 ? '...' : ''}". Identifies your constitutional shields, applicable criminal provisions, competent authorities, and admissible evidence checklist.`,
    constitutionalProtections: [
      { id: 'art-21', title: 'Article 21 — Protection of Life, Dignity & Personal Liberty', type: 'Fundamental Right', explanation: 'Guarantees freedom from coercion, illegal harassment, or threat of bodily and reputation injury.' },
      { id: 'art-14', title: 'Article 14 — Equality and Protection Against Arbitrariness', type: 'Fundamental Right', explanation: 'Bars arbitrary administrative or private coercion and guarantees equal enforcement of criminal law.' }
    ],
    constitutionalRights: [
      { id: 'art-21', title: 'Article 21 — Protection of Life, Dignity & Personal Liberty', type: 'Fundamental Right', explanation: 'Guarantees freedom from coercion, illegal harassment, or threat of bodily and reputation injury.' },
      { id: 'art-14', title: 'Article 14 — Equality and Protection Against Arbitrariness', type: 'Fundamental Right', explanation: 'Bars arbitrary administrative or private coercion and guarantees equal enforcement of criminal law.' }
    ],
    violatedStatutes: [
      { id: 'bns-351', title: 'BNS 2023 Section 351 (Criminal Intimidation)', type: 'Criminal Law', explanation: 'Threatening any person with injury to their person, reputation, or property to compel action or cause alarm.' },
      { id: 'bnss-173', title: 'BNSS 2023 Section 173 (Mandatory Zero FIR)', type: 'Criminal Procedure', explanation: 'Every police station is legally required to record information of any cognizable crime immediately.' },
      { id: 'rti-sec-6', title: 'Right to Information Act 2005 Section 6(1)', type: 'Transparency Statute', explanation: 'Enables citizens to inspect daily administrative progress and officer notes within 30 days.' }
    ],
    statutoryViolations: [
      { id: 'bns-351', title: 'BNS 2023 Section 351 (Criminal Intimidation)', type: 'Criminal Law', explanation: 'Threatening any person with injury to their person, reputation, or property to compel action or cause alarm.' },
      { id: 'bnss-173', title: 'BNSS 2023 Section 173 (Mandatory Zero FIR)', type: 'Criminal Procedure', explanation: 'Every police station is legally required to record information of any cognizable crime immediately.' },
      { id: 'rti-sec-6', title: 'Right to Information Act 2005 Section 6(1)', type: 'Transparency Statute', explanation: 'Enables citizens to inspect daily administrative progress and officer notes within 30 days.' }
    ],
    authorities: [
      { name: `Station House Officer (Local Police Station, ${state})`, role: 'Law Enforcement', action: 'Lodge formal complaint or Zero FIR under Section 173 BNSS with mandatory GD entry receipt.' },
      { name: `District Legal Services Authority (DLSA, ${state})`, role: 'Free Legal Aid', action: 'Appoints pro bono advocates and legal counseling under Legal Services Authorities Act.' },
      { name: 'Superintendent of Police (SP / DCP)', role: 'Supervisory Police Head', action: 'Submit complaint via registered post under BNSS Sec. 173(4) if station officer refuses FIR.' }
    ],
    evidenceChecklist: [
      'Written chronological diary noting dates, timestamps, venues, and names of individuals involved.',
      'Unedited smartphone audio/video recordings and exported WhatsApp chats per BSA 2023 Sec. 63.',
      'Photographs, medical slips, or financial transaction logs directly connected to the dispute.',
      'Names and contact numbers of supporting eyewitnesses present during the incident.',
      'Copy of previous representations or complaints submitted with delivery acknowledgment receipts.'
    ],
    helplines: [
      { name: 'National Emergency Response', number: '112', highlight: 'crimson' },
      { name: 'NALSA Free Legal Aid Hotline', number: '15100', highlight: 'navy' }
    ],
    questConfig: {
      id: 'general_harassment_grievance',
      shortLabel: 'Harassment & Citizen Rights',
      title: 'Duty Desk: Criminal Intimidation & Rights Defense',
      subtitle: `Local Police Station • BNS Sec. 351 / BNSS Sec. 173 • ${state}`,
      environment: 'police',
      protagonist: { name: 'Complainant / Citizen', role: 'Aggrieved Citizen', variant: 'citizen_male' },
      antagonist: { name: 'Sub-Inspector Tiwari', role: 'Duty Officer Attempting Delay', variant: 'police_officer' },
      statutesSummary: ['BNS Sec. 351 (Criminal Intimidation)', 'BNSS Sec. 173 (Zero FIR)', 'Article 21 (Dignity)', 'BSA Sec. 63 (Proof)']
    },
    source: 'local-dynamic-generator',
    userText: cleanText
  };
}

/**
 * Live AWS Lambda + Bedrock Async Analyzer
 * Calls import.meta.env.VITE_API_URL with action: "ANALYZE_SITUATION"
 * Returns structured legal schema from Bedrock (Nova Lite),
 * or falls back to robust local keyword analysis if offline.
 */
export async function analyzeSituationAsync(inputText = '', state = 'Maharashtra', selectedCategory = null) {
  const cleanText = (inputText || '').trim();
  const apiUrl = import.meta.env.VITE_API_URL;

  if (apiUrl && cleanText.length > 3) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'ANALYZE_SITUATION',
          situation: cleanText,
          state
        })
      });

      if (response.ok) {
        const resJson = await response.json();
        const payload = resJson.data || resJson.analysis;
        if (payload && (payload.domain || payload.title || payload.constitutionalProtections)) {
          // Normalize payload to fit UI
          const normalized = {
            id: payload.domain || 'general_civic_grievance',
            domain: payload.domain || 'general_civic_grievance',
            domainName: payload.domain ? payload.domain.replace(/_/g, ' ').toUpperCase() : 'Legal Assessment',
            title: payload.title || 'Incident Legal Assessment',
            badge: payload.badge || 'Verified Indian Law',
            summary: payload.summary || '',
            customTitle: payload.title,
            customSummary: payload.summary,
            constitutionalProtections: payload.constitutionalProtections || payload.constitutionalRights || [],
            constitutionalRights: payload.constitutionalProtections || payload.constitutionalRights || [],
            violatedStatutes: payload.violatedStatutes || payload.statutoryViolations || [],
            statutoryViolations: payload.violatedStatutes || payload.statutoryViolations || [],
            authorities: payload.authorities || [],
            evidenceChecklist: payload.evidenceChecklist || [],
            helplines: payload.helplines || [],
            complaintDraft: payload.complaintDraft || null,
            rtiDraft: payload.rtiDraft || null,
            questStages: payload.questStages || null,
            questConfig: payload.questStages ? {
              id: payload.domain || 'general_civic_grievance',
              shortLabel: payload.title?.slice(0, 24) || 'Custom Legal Case',
              title: payload.questStages.title || payload.title,
              subtitle: payload.questStages.subtitle || `Statutory Arena • ${state}`,
              environment: payload.questStages.environment || 'police',
              protagonist: payload.questStages.protagonist || { name: 'Complainant', role: 'Citizen', variant: 'citizen_male' },
              antagonist: payload.questStages.antagonist || { name: 'Respondent', role: 'Opposing Authority', variant: 'police_officer' },
              statutesSummary: payload.questStages.statutesSummary || [payload.badge || 'Indian Law']
            } : null,
            source: resJson.source || 'bedrock',
            userText: cleanText
          };
          return normalized;
        }
      }
    } catch (err) {
      console.warn('[situationAnalyzer] Live AWS Lambda call failed, falling back to local grounded analyzer:', err);
    }
  }

  // Offline / local dynamic generator fallback (tailored to exact text, NEVER defaulting to college bullying)
  const localAnalysis = analyzeSituation(cleanText, selectedCategory);
  // If generic civic grievance was matched, run our smart multi-topic generator
  if (localAnalysis.id === 'general_civic_grievance' && cleanText.length > 5) {
    return generateLocalTailoredAssessment(cleanText, state);
  }
  return localAnalysis;
}

export default analyzeSituation;
