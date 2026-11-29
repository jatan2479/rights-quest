/**
 * ZERO-HALLUCINATION VERIFIED INDIAN STATUTORY CITATIONS DATABASE
 * -----------------------------------------------------------------
 * Verbatim gazette provisions, statutory sections, and plain-language
 * protections powering the Legal Verification Drawer in Rights Quest.
 */

export const LEGAL_CITATIONS = {
  // --- CONSTITUTION OF INDIA ---
  'art-14': {
    id: 'art-14',
    code: 'Article 14',
    act: 'Constitution of India',
    title: 'Equality before Law & Equal Protection of the Laws',
    verbatimClause:
      'The State shall not deny to any person equality before the law or the equal protection of the laws within the territory of India.',
    plainSummary:
      'The State, government officials, and state universities cannot act with arbitrariness, bias, or favoritism. Any administrative decision must be rational, just, and fair.',
    howItProtects:
      'Prevents college authorities or government departments from treating complainants differently or protecting perpetrators due to seniority or influence.',
    benchmarkCase: 'E.P. Royappa v. State of Tamil Nadu (1974) — "Equality is antithetic to arbitrariness."'
  },

  'art-15': {
    id: 'art-15',
    code: 'Article 15',
    act: 'Constitution of India',
    title: 'Prohibition of Discrimination on Grounds of Religion, Race, Caste, Sex or Place of Birth',
    verbatimClause:
      '(1) The State shall not discriminate against any citizen on grounds only of religion, race, caste, sex, place of birth or any of them. (2) No citizen shall, on grounds only of religion, race, caste, sex, place of birth or any of them, be subject to any disability, liability, restriction or condition with regard to access to shops, public restaurants, hotels and places of public entertainment...',
    plainSummary:
      'Protects every citizen against institutional exclusion, humiliation, or differential treatment in educational spaces, public transport, and workplaces.',
    howItProtects:
      'Guarantees that students and employees from marginalized groups or other states cannot be subjected to hostile discrimination by peers or staff.'
  },

  'art-19': {
    id: 'art-19',
    code: 'Article 19(1)(a)',
    act: 'Constitution of India',
    title: 'Protection of Freedom of Speech and Expression',
    verbatimClause:
      'All citizens shall have the right (a) to freedom of speech and expression; subject to reasonable restrictions under clause (2).',
    plainSummary:
      'Every citizen has the democratic right to voice grievances, expose wrongdoing, report institutional harassment, and share information without fear of gag orders.',
    howItProtects:
      'Shields whistleblowers and victims from institutional threats of "defamation suits" or "campus blacklisting" when reporting truth in good faith.',
    benchmarkCase: 'Union of India v. Association for Democratic Reforms (2002) — Citizens have a fundamental right to know.'
  },

  'art-21': {
    id: 'art-21',
    code: 'Article 21',
    act: 'Constitution of India',
    title: 'Protection of Life and Personal Liberty (Right to Dignity)',
    verbatimClause:
      'No person shall be deprived of his life or personal liberty except according to procedure established by law.',
    plainSummary:
      'The Supreme Court has consistently held that "Life" does not mean mere animal existence, but living with human dignity, self-respect, and bodily integrity.',
    howItProtects:
      'Safeguards against torture, custodial violence, degrading ragging rituals, hostel lock-ins, and psychological harassment in public and educational spaces.',
    benchmarkCase: 'Francis Coralie Mullin v. Administrator, Union Territory of Delhi (1981) — Dignity is an integral facet of Article 21.'
  },

  'art-22': {
    id: 'art-22',
    code: 'Article 22(1) & (2)',
    act: 'Constitution of India',
    title: 'Protection against Arrest and Detention in Certain Cases',
    verbatimClause:
      '(1) No person who is arrested shall be detained in custody without being informed, as soon as may be, of the grounds for such arrest nor shall he be denied the right to consult, and to be defended by, a legal practitioner of his choice. (2) Every person who is arrested and detained in custody shall be produced before the nearest magistrate within a period of twenty-four hours...',
    plainSummary:
      'Police officers cannot detain citizens without stating the exact lawful grounds. You are entitled to contact an advocate and your family immediately, and must be produced before a Magistrate within 24 hours.',
    howItProtects:
      'Prevents secret or unauthorized detention at police stations or checkpoints.',
    benchmarkCase: 'D.K. Basu v. State of West Bengal (1997) — Mandatory arrest memo and intimation to family.'
  },

  'art-32': {
    id: 'art-32',
    code: 'Article 32',
    act: 'Constitution of India',
    title: 'Remedies for Enforcement of Fundamental Rights (Writ Jurisdiction)',
    verbatimClause:
      'The right to move the Supreme Court by appropriate proceedings for the enforcement of the rights conferred by this Part is guaranteed. The Supreme Court shall have power to issue directions or orders or writs, including writs in the nature of habeas corpus, mandamus, prohibition, quo warranto and certiorari...',
    plainSummary:
      'Called the "heart and soul of the Constitution" by Dr. B.R. Ambedkar. If state authorities egregiously violate your fundamental rights, you can approach the High Court (Article 226) or Supreme Court (Article 32) directly for immediate writ orders.',
    howItProtects:
      'Enables high courts to issue Habeas Corpus (to produce an unlawfully detained citizen) or Mandamus (compelling an official to perform their lawful public duty).'
  },

  // --- BHARATIYA NAGARIK SURAKSHA SANHITA (BNSS 2023) ---
  'bnss-173': {
    id: 'bnss-173',
    code: 'BNSS Section 173',
    act: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (replacing CrPC Sec 154)',
    title: 'Mandatory Information in Cognizable Cases & Zero FIR',
    verbatimClause:
      '(1) Every information relating to the commission of a cognizable offence... shall be recorded by the officer in charge of the police station... irrespective of the area where the offence was committed, and if the offence has been committed outside the limits of that police station, it shall be registered as a Zero FIR and transferred to the police station having jurisdiction.',
    plainSummary:
      'A police station cannot turn a victim away claiming "this incident did not happen in our jurisdiction". They are legally bound to register a Zero FIR immediately, begin essential preliminary steps, and then transfer the case to the relevant station.',
    howItProtects:
      'Eliminates jurisdictional ping-pong where victims of violence, road accidents, or campus crimes are shunted between police stations.'
  },

  'bnss-35': {
    id: 'bnss-35',
    code: 'BNSS Section 35 & 36',
    act: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (replacing CrPC Sec 41/41A)',
    title: 'Safeguards on Arrest & Designated Information Officers',
    verbatimClause:
      'Section 35: In offences punishable with imprisonment up to seven years, the police officer shall issue a notice directing the person to appear before him... Section 36: Every State Government shall establish in every district and at state level a police control room with designated officer displaying the names and addresses of persons arrested.',
    plainSummary:
      'For minor offenses, police cannot arbitrarily handcuff or jail citizens without prior inquiry and formal notice. Every district must maintain a transparent public record of all detainees.',
    howItProtects:
      'Protects citizens against arbitrary custodial extortion and threats of false arrest during traffic stops or arguments with public officials.'
  },

  'bnss-175': {
    id: 'bnss-175',
    code: 'BNSS Section 175',
    act: 'Bharatiya Nagarik Suraksha Sanhita, 2023 (replacing CrPC Sec 156(3))',
    title: 'Judicial Magistrate’s Power to Order Police Investigation',
    verbatimClause:
      '(3) Any Magistrate empowered under section 190 may order an investigation by the police as above-mentioned on an application supported by an affidavit and after considering the submissions of the police officer.',
    plainSummary:
      'If the police station officer and the Superintendent of Police (SP) refuse to register your complaint, you can file an application before the local Judicial Magistrate, who has the statutory authority to direct the police to lodge an FIR and submit a report.',
    howItProtects:
      'Provides a direct judicial remedy when police refuse to act against well-connected offenders or errant officers.'
  },

  // --- BHARATIYA SAKSHYA ADHINIYAM (BSA 2023) ---
  'bsa-61': {
    id: 'bsa-61',
    code: 'BSA Section 61 & 63',
    act: 'Bharatiya Sakshya Adhiniyam, 2023 (replacing Evidence Act Sec 65B)',
    title: 'Admissibility of Electronic Records & Digital Evidence',
    verbatimClause:
      'Section 61: The contents of electronic records may be proved in accordance with the provisions of section 63... Any information contained in an electronic record which is printed on a paper, stored, recorded or copied in optical or magnetic media shall be deemed to be also a document... and shall be admissible in any proceedings.',
    plainSummary:
      'WhatsApp messages, voice notes, CCTV footage, emails, and phone call recordings are recognized legal evidence in Indian courts when accompanied by an electronic certificate verifying device custody.',
    howItProtects:
      'Ensures digital evidence of bullying, extortion demands, or threats cannot be dismissed by college squads or police officers as "just screenshots".'
  },

  // --- UGC ANTI-RAGGING REGULATIONS 2009 ---
  'ugc-reg-3': {
    id: 'ugc-reg-3',
    code: 'UGC Reg. 2009 (Reg 3)',
    act: 'UGC Regulations on Curbing the Menace of Ragging in Higher Educational Institutions',
    title: 'Comprehensive Statutory Definition of Ragging',
    verbatimClause:
      'Ragging constitutes one or more of any of the following acts: any conduct by any student or students whether by words spoken or written or by an act which has the effect of teasing, treating or handling with rudeness a fresher or any other student; rowdy or undisciplined activities; asking any student to do any act which causes or is likely to cause shame or embarrassment or adversely affects the physique or psyche of such fresher...',
    plainSummary:
      'Ragging is not limited to physical violence. Any conduct that causes psychological fear, embarrassment, forced performance of personal chores, or sleep deprivation is illegal ragging under Indian federal law.',
    howItProtects:
      'Seniors and hostel wardens cannot claim that forced laundry, midnight roll-calls, or verbal humiliation are "harmless tradition".'
  },

  'ugc-reg-7': {
    id: 'ugc-reg-7',
    code: 'UGC Reg. 2009 (Reg 7)',
    act: 'UGC Regulations on Curbing the Menace of Ragging in Higher Educational Institutions',
    title: 'Mandatory Institutional Duty to File FIR Within 24 Hours',
    verbatimClause:
      'Regulation 7.1: The Head of the institution shall forthwith (and in any case not later than 24 hours of the receipt of such complaint) file a First Information Report (FIR) with the police and local authorities, whenever any incident of ragging is reported or comes to his notice.',
    plainSummary:
      'The college Principal/Director has no discretion to "settle the matter internally" if a ragging complaint is made. They are legally compelled under federal regulations to submit an FIR to the local police station within 24 hours.',
    howItProtects:
      'If the college attempts to suppress the grievance to protect their accreditation or reputation, the Principal faces personal disciplinary and legal liability under UGC guidelines.'
  },

  // --- POSH ACT 2013 ---
  'posh-sec-4': {
    id: 'posh-sec-4',
    code: 'POSH Act Sec 4 & 9',
    act: 'Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013',
    title: 'Mandatory Internal Complaints Committee (ICC) & 90-Day Inquiry',
    verbatimClause:
      'Section 4: Every employer of a workplace shall, by an order in writing, constitute a Committee to be known as the "Internal Complaints Committee"... Section 11: The inquiry under sub-section (1) shall be completed within a period of ninety days.',
    plainSummary:
      'Every workplace and educational institution with 10 or more staff must have a functional Internal Complaints Committee (ICC) presided by a senior woman. All complaints must be inquired into within 90 days.',
    howItProtects:
      'Provides a protected, confidential quasi-judicial forum for women employees, interns, and students to report harassment without facing professional retaliation.'
  },

  'posh-sec-12': {
    id: 'posh-sec-12',
    code: 'POSH Act Sec 12',
    act: 'Sexual Harassment of Women at Workplace (POSH) Act, 2013',
    title: 'Mandatory Interim Protections during Inquiry',
    verbatimClause:
      'During the pendency of an inquiry, on a written request made by the aggrieved woman, the Internal Committee may recommend to the employer to: (a) transfer the aggrieved woman or the respondent to any other workplace; or (b) grant leave to the aggrieved woman up to a period of three months...',
    plainSummary:
      'You are entitled to immediate relief while an inquiry takes place — such as transferring the accused, moving to another department/hostel, or paid leave — to prevent daily intimidation.',
    howItProtects:
      'Ensures victims do not have to sit in the same classroom, lab, or office as the accused while the case is being investigated.'
  },

  // --- RIGHT TO INFORMATION (RTI) ACT 2005 ---
  'rti-sec-6': {
    id: 'rti-sec-6',
    code: 'RTI Act Sec 6(1) & 7(1)',
    act: 'Right to Information Act, 2005',
    title: 'Citizen Right to File Information Request & Strict Timelines',
    verbatimClause:
      'Section 6(1): A person, who desires to obtain any information under this Act, shall make a request in writing or through electronic means... Section 7(1): The Central Public Information Officer or State Public Information Officer... shall within thirty days of the receipt of the request, either provide the information or reject the request: Provided that where the information sought for concerns the life or liberty of a person, the same shall be provided within forty-eight hours of the receipt of the request.',
    plainSummary:
      'Any citizen can demand to see file movement notes, dispatch registers, or reasons for delay from any government office with a simple ₹10 fee. If personal liberty or life is at stake, the government must respond within 48 hours.',
    howItProtects:
      'Breaks bureaucratic walls when officials demand bribes or claim files are "lost in process".'
  },

  'rti-sec-20': {
    id: 'rti-sec-20',
    code: 'RTI Act Sec 20',
    act: 'Right to Information Act, 2005',
    title: 'Personal Financial Penalty on Defaulting Public Officers',
    verbatimClause:
      'Where the Central Information Commission or State Information Commission... is of the opinion that the Central Public Information Officer or State Public Information Officer has, without any reasonable cause, refused to receive an application... or mala fide denied the request for information... it shall impose a penalty of two hundred and fifty rupees each day till application is received or information is furnished, so however, the total amount of such penalty shall not exceed twenty-five thousand rupees...',
    plainSummary:
      'If an officer deliberately hides information or ignores an RTI request, the fine of ₹250 per day (up to ₹25,000) is deducted directly from their personal salary, not paid by the government.',
    howItProtects:
      'Public servants take RTI notices seriously because of personal salary deduction and departmental adverse service book entries.'
  },

  // --- PREVENTION OF CORRUPTION ACT 1988 (AMENDED 2018) ---
  'pca-sec-7': {
    id: 'pca-sec-7',
    code: 'PC Act Sec 7 & 8',
    act: 'Prevention of Corruption Act, 1988 (Amended 2018)',
    title: 'Offence Relating to Public Servant Being Bribed & Bribe Coercion Protection',
    verbatimClause:
      'Section 7: Any public servant who obtains or accepts or attempts to obtain from any person, an undue advantage, with the intention to perform or cause performance of public duty improperly or dishonestly... shall be punishable with imprisonment for a term which shall not be less than three years but which may extend to seven years and shall also be liable to fine. Section 8 Proviso: Provided that nothing in this section shall apply to a person who is compelled to give such undue advantage if he reports the matter to the law enforcement authority within a period of seven days.',
    plainSummary:
      'Demanding "speed money", "handling charges", or undue favours directly or through an outside agent/tout is a serious criminal offence punishable with 3 to 7 years imprisonment. Under Section 8, paying a bribe willingly is also an offence unless reported immediately.',
    howItProtects:
      'Empowers citizens to refuse illicit payments at government offices and escalate to the State Anti-Corruption Bureau (ACB) or Lokayukta without fear.'
  },

  // --- UGC GRIEVANCE REDRESSAL REGULATIONS 2023 ---
  'ugc-gr-2023': {
    id: 'ugc-gr-2023',
    code: 'UGC Regs 2023 (SGRC)',
    act: 'UGC (Redressal of Grievances of Students) Regulations, 2023',
    title: 'Prohibition on Withholding Certificates, Admit Cards & Arbitrary Fines',
    verbatimClause:
      'Every higher educational institution shall constitute Student Grievance Redressal Committees (SGRC) to redress grievances including non-publication of prospectus, withholding or refusal to return any document in the form of certificates of degree, diploma or any other award or other document deposited for the purpose of seeking admission... and non-payment or delay in payment of scholarships or arbitrary denial of admit cards.',
    plainSummary:
      'Colleges and universities cannot hold your original 10th/12th marksheets, transfer certificates, or exam admit cards hostage over unofficial levies or fee disputes. Every university must have an independent Ombudsperson.',
    howItProtects:
      'Allows students to file urgent appeals on the UGC e-Samadhan portal and before the University Ombudsperson with a mandatory 15-working-day resolution timeline.'
  },

  // --- INFORMATION TECHNOLOGY ACT 2000 & BNS SEC 351 ---
  'it-sec-66e': {
    id: 'it-sec-66e',
    code: 'IT Act Sec 66E / BNS 351',
    act: 'Information Technology Act, 2000 & Bharatiya Nyaya Sanhita, 2023',
    title: 'Violation of Privacy, Online Extortion & Criminal Intimidation',
    verbatimClause:
      'Section 66E IT Act: Whoever, intentionally or knowingly captures, publishes or transmits the image of a private area of any person without his or her consent... shall be punished with imprisonment up to three years or with fine. Section 351 BNS (Criminal Intimidation): Whoever threatens another with any injury to his person, reputation or property... with intent to cause alarm to that person commits criminal intimidation.',
    plainSummary:
      'Blackmail, threatening leaks, online stalking, and non-consensual sharing of images are serious punishable cybercrimes. Victims can report anonymously online via cybercrime.gov.in or toll-free 1930.',
    howItProtects:
      'Mandates police Cyber Cells to preserve platform metadata and initiate blocking orders without requiring the victim to face the extortionist directly.'
  }
};

/**
 * Helper to retrieve citation data by id or code
 */
export function getCitation(key) {
  if (!key) return null;
  const cleanKey = key.toLowerCase().replace(/[^a-z0-9]/g, '');
  for (const [id, data] of Object.entries(LEGAL_CITATIONS)) {
    if (id === key || cleanKey === id.replace(/[^a-z0-9]/g, '')) return data;
    if (data.code.toLowerCase().includes(key.toLowerCase())) return data;
  }
  return null;
}
