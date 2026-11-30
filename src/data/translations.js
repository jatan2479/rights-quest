/**
 * TRILINGUAL DICTIONARY (English, हिंदी, मराठी)
 * -----------------------------------------------------------------
 * Full site-wide translations with warm, natural civic language.
 */

export const TRANSLATIONS = {
  en: {
    // Navbar
    portalBadge: 'Citizen Legal Portal',
    portalSub: 'Educational Guidance — Not Legal Counsel',
    home: 'Home',
    directHelp: 'Direct Help',
    theRightsQuest: 'The Rights Quest',
    emergencyShort: '112 / 1930',
    emergencyTitle: 'Emergency Helplines: 112 / 1930 / 1800-180-5522',

    // Hero
    heroTag: 'Civic Rights & Legal Literacy Initiative',
    heroHeadline: 'Know what the law says. Take the right next step.',
    heroSubtitle:
      'Rights Quest is an open educational platform helping Indian citizens navigate campus ragging, police misconduct, withheld certificates, official corruption, and administrative injustice.',
    heroFeature1:
      'Grounded in verified Indian law: Constitutional Articles (14, 19, 21), UGC Regulations, BNSS 2023, and D.K. Basu safeguards.',
    heroFeature2:
      'Clear actionable next steps: Identify the right authority, understand your timelines, and prepare formal complaint & RTI letters.',
    heroFeature3:
      'Private by design: No logins, no tracking, and personal phone numbers or IDs are automatically hidden before analysis.',

    // Hero Situation Box
    describeTitle: 'Describe your situation',
    describeSubtitle: 'Please avoid entering real names, Aadhaar, or phone numbers — this is an educational guide.',
    commonSituationsLabel: 'Common situations',
    typeFreelyLabel: 'Tell us what happened in your own words',
    typePlaceholder: 'E.g., I am a first-year student. Seniors locked the hostel door and are threatening us...',
    privacyNotice: 'Your privacy is protected — personal numbers are automatically hidden',
    redactedCount: 'hidden',
    btnDirectMode: 'Get Step-by-Step Guidance',
    btnQuestMode: 'Play The Rights Quest (5 Stages)',
    analyzingBtn: 'Reviewing Indian laws for your situation...',
    analyzingOverlayBadge: 'Preparing Legal Guidance',
    analyzingOverlayTitle: 'Reviewing Applicable Indian Laws',
    analyzingOverlayDesc:
      'Matching your situation with constitutional protections, BNS/BNSS provisions, competent authorities, and helpful evidence...',
    analyzingOverlayFooter: 'Grounded in Indian Statutory Law',
    emergencyPrompt: 'In immediate danger?',
    emergencyLink: '112 / 1930 Emergency Lines →',

    quickChips: [
      {
        id: 'ragging',
        label: 'College Ragging',
        categoryId: 'college_ragging',
        law: 'UGC Regs 2009',
        prompt: 'First-year student subjected to late-night hostel summons, intimidation, and verbal harassment by senior students.'
      },
      {
        id: 'police',
        label: 'FIR Refusal',
        categoryId: 'police_misconduct',
        law: 'BNSS Sec. 173',
        prompt: 'Police station officer refusing to register an FIR for a reported cognisable incident.'
      },
      {
        id: 'admit_card',
        label: 'Withheld Admit Card',
        categoryId: 'college_staff_misuse',
        law: 'UGC GR Regs 2023',
        prompt: 'College management arbitrarily withholding examination admit card and original marksheets.'
      },
      {
        id: 'bribery',
        label: 'Bribery / Inaction',
        categoryId: 'govt_misconduct',
        law: 'RTI Act 2005',
        prompt: 'Government office clerk deliberately delaying issuance of a statutory certificate and demanding unofficial fees.'
      }
    ],

    // Voice Input
    speakButton: 'Speak Your Problem',
    listening: 'Listening (Speak now)...',
    voiceNotSupported: 'Voice input is not supported in this browser. Please use Chrome, Edge, or Brave.',
    voiceMicDenied: 'Microphone access denied. Please enable microphone permissions in your browser.',
    voicePaused: 'Voice input paused. You can also type your situation directly.',

    // Footer: Helplines, Portals & Disclaimer
    helplinesHeading: 'National Emergency Helplines',
    helplinesSub: '24x7 Toll-Free Indian Emergency Numbers',
    helplinesList: [
      { title: 'National Emergency', desc: 'Police, Fire, and Medical Services (24x7 Immediate Dispatch)', number: '112', highlight: 'crimson' },
      { title: 'National Cyber Crime Reporting Helpline', desc: 'Financial fraud, online extortion, and cyber harassment reporting', number: '1930', highlight: 'saffron' },
      { title: 'National Anti-Ragging Helpline', desc: 'University Grants Commission (UGC) 24x7 Toll-Free Campus Support', number: '1800-180-5522', highlight: 'navy' },
      { title: 'National Legal Aid Helpline (NALSA)', desc: 'Free legal counseling, representation & DLSA advocate assistance', number: '15100', highlight: 'navy' },
      { title: 'Women Helpline', desc: 'Emergency response for domestic violence, distress, & public safety', number: '181 / 1091', highlight: 'crimson' },
      { title: 'Childline', desc: 'Ministry of Women & Child Development 24-hour child protection', number: '1098', highlight: 'crimson' },
      { title: 'Tele-MANAS', desc: 'National tele-mental health assistance & psychological counseling', number: '14416 / 1800-891-4416', highlight: 'saffron' }
    ],
    portalsHeading: 'Verified Official Redressal Portals',
    portalsSub: 'Direct Statutory Portals for Filing Complaints & Grievances',
    visitPortal: 'Visit Portal',
    portalsList: [
      {
        name: "CPGRAMS (Prime Minister's Public Grievance Portal)",
        url: 'https://pgportal.gov.in',
        desc: 'Centralized administrative grievance redressal for inaction, delayed public services & corruption.'
      },
      {
        name: 'UGC National Anti-Ragging Portal',
        url: 'https://antiragging.in',
        desc: 'Mandatory nationwide 24-hour compliance and complaint escalation for higher education campuses.'
      },
      {
        name: 'National Cybercrime Reporting Portal',
        url: 'https://cybercrime.gov.in',
        desc: 'Official reporting for financial fraud, online extortion, cyberstalking, and identity theft.'
      },
      {
        name: 'NALSA Free Legal Services Portal',
        url: 'https://nalsa.gov.in',
        desc: 'Free legal aid advocates and counseling for eligible citizens under Legal Services Authorities Act.'
      }
    ],
    disclaimerHeading: 'Legal Disclaimer',
    disclaimerText:
      'RIGHTS QUEST is an educational civic literacy platform. It provides structured guidance based on Indian constitutional and statutory provisions. It does not constitute formal legal counsel. Formal advocacy representation requires a licensed advocate or the District Legal Services Authority (DLSA).',
    copyright: '© 2026 RIGHTS QUEST • Constitutional & Legal Awareness',

    // Stepper (HowItWorks)
    stepperTag: 'How It Works',
    stepperHeading: 'From incident to action — four clear steps',
    stepperSub: 'Whether you choose Direct Help or The Rights Quest, you receive structured legal guidance at every stage.',
    stepperCollapse: 'Collapse',
    stepperExpand: 'Details',
    stepperSteps: [
      {
        idx: 0,
        num: '01',
        heading: 'Describe What Happened',
        body: 'Type or speak your situation in your own words. Any phone numbers, Aadhaar IDs, or email addresses are automatically hidden before processing.',
        detail: 'Your privacy is protected — personal numbers are automatically hidden'
      },
      {
        idx: 1,
        num: '02',
        heading: 'Applicable Laws',
        body: 'Your issue is matched against verified Indian statutes — Constitution Articles 14, 19, 21, 22; BNSS 2023; UGC Regulations; POSH Act; RTI Act — with clear explanations.',
        detail: 'Grounded in Indian constitutional & statutory law'
      },
      {
        idx: 2,
        num: '03',
        heading: 'Who to Contact',
        body: 'You receive a clear list of the exact authorities with jurisdiction in your case — from campus committees to Police Complaints Authorities to CPGRAMS — plus an evidence checklist.',
        detail: 'Jurisdiction-aware authorities & helpful evidence checklist'
      },
      {
        idx: 3,
        num: '04',
        heading: 'Download Complaint',
        body: 'Prepare a city-specific formal Complaint (Zero FIR under BNSS Sec. 173) or RTI Act 2005 application addressed to the right authority. Copy or save as PDF in one click.',
        detail: 'CPGRAMS · UGC e-Samadhan · Cybercrime Portal · NALSA Free Legal Aid'
      }
    ],

    // Direct Help (LearnNormally)
    browseCategoryLabel: 'Common legal categories',
    whatSituationHeading: 'What situation are you facing?',
    whatSituationSub:
      'Select any category to read your constitutional protections, identify violated rules, view authorities to approach, and download an official complaint letter.',
    yourJurisdiction: 'Your Jurisdiction:',
    jurisdictionNote: 'Tailors complaint drafts to your police & legal aid office.',
    viewLaw: 'View Law',
    privacyDirectoryNote: 'Educational guidance mode. No private data is logged or shared.',
    backToIssues: 'Back to All Categories',
    jurisdictionPrefix: 'Jurisdiction:',
    statutoryGuideLabel: 'Statutory Reference Guide',
    statementOfFacts: 'Tell us what happened in your own words',
    statementPlaceholder:
      'E.g., An officer demanded cash to clear my trade permit, or college authorities withheld my exam admit card over unverified fees...',
    identifiersRedacted: 'personal details hidden',
    analyzingStatutes: 'Reviewing Indian statutes for your situation...',

    allIssues: [
      {
        num: '01',
        id: 'college_ragging',
        title: 'College Bullying & Ragging',
        law: 'UGC Anti-Ragging Regulations 2009',
        desc: 'Student mistreatment, hostel summons, intimidation, or campus harassment.'
      },
      {
        num: '02',
        id: 'police_misconduct',
        title: 'Police Misconduct & FIR Refusal',
        law: 'BNSS 2023 Sec. 173 (Zero FIR) & D.K. Basu',
        desc: 'Unlawful detention, refusal to register FIR, custodial abuse, or extortion.'
      },
      {
        num: '03',
        id: 'govt_misconduct',
        title: 'Government Official Misconduct',
        law: 'Prevention of Corruption Act & RTI Act 2005',
        desc: 'Bribery demands, deliberate inaction, harassment, or administrative injustice.'
      },
      {
        num: '04',
        id: 'college_staff_misuse',
        title: 'Withheld Admit Cards / Degrees',
        law: 'UGC Grievance Redressal Regs 2023',
        desc: 'Arbitrary withholding of examination hall tickets, degrees, or attendance coercion.'
      },
      {
        num: '05',
        id: 'workplace_bullying',
        title: 'Workplace Harassment / POSH',
        law: 'POSH Act 2013 & Industrial Disputes Act',
        desc: 'Sexual harassment at work, unpaid wages, toxic hostility, or unlawful termination.'
      },
      {
        num: '06',
        id: 'public_service_issues',
        title: 'Public Service & Civic Issues',
        law: 'Consumer Protection Act 2019 & NFSA',
        desc: 'Defective municipal services, denied ration, contaminated water, or civic neglect.'
      },
      {
        num: '07',
        id: 'discrimination',
        title: 'Discrimination & Unequal Treatment',
        law: 'Constitution Articles 14, 15, 17 & SC/ST Act',
        desc: 'Exclusion or harassment based on caste, religion, gender, disability, or origin.'
      },
      {
        num: '08',
        id: 'threats_intimidation',
        title: 'Online Harassment & Extortion',
        law: 'IT Act 2000 Sec. 66 & BNS Sec. 351',
        desc: 'Cyberstalking, blackmail, non-consensual image sharing, or criminal threats.'
      },
      {
        num: '09',
        id: 'other_issue',
        title: 'Custom Issue — Describe Yours',
        law: 'Direct Factual Assessment & Zero-FIR Match',
        desc: 'Type or speak what happened to generate tailored constitutional rights and complaint drafts.'
      }
    ],

    // Direct Help 4 Tabs
    tabRightsLaws: '1. Your Rights & Laws',
    tabAuthorities: '2. Who to Approach',
    tabEvidence: '3. Evidence Checklist',
    tabComplaint: '4. Complaint & RTI Draft',

    partAConstitutionLabel: 'Constitutional Guarantees',
    partAConstitutionTitle: 'Fundamental Protections Under the Constitution of India',
    partBStatutesLabel: 'Governing Statutes & Penal Provisions',
    partBStatutesTitle: 'Rules, Enactments or Regulations Potentially Violated',
    authoritiesLabel: 'Competent Forums & Officers',
    authoritiesTitle: 'Authorities with Jurisdiction in Your Case',
    evidenceLabel: 'Admissible Evidence Portfolio',
    evidenceTitle: 'Recommended Evidence to Gather & Preserve',
    evidenceReadySuffix: 'items ready',
    complaintLabel: 'Ready-To-File Official Templates',
    complaintTitle: 'Jurisdiction-Aware Complaint & RTI Application',
    tabComplaintDraft: 'Formal Complaint / Zero FIR Draft',
    tabRtiDraft: 'RTI Act 2005 Follow-Up Draft',
    copyDraft: 'Copy Draft',
    copiedSuccess: 'Copied to Clipboard!',
    printPdf: 'Print / Save as PDF',
    switchToQuestBtn: 'Play The Rights Quest',

    // Quest Game
    questStages: [
      { id: 1, num: '01', label: 'The Incident' },
      { id: 2, num: '02', label: 'Your Rights' },
      { id: 3, num: '03', label: 'Strategic Choice' },
      { id: 4, num: '04', label: 'Build The Case' },
      { id: 5, num: '05', label: 'Action Roadmap' }
    ],
    questExit: 'Exit Quest',
    questSwitchDirect: 'Direct Help',
    questSelectScenario: 'Select Playable Indian Scenario',
    questAdaptedBadge: 'Adapted to Your Situation',
    questContinue: 'Continue Dialogue',
    questCluesFound: 'Clues Found',
    questAllCluesFound: 'All Clues Documented',
    questInvokeShield: 'Invoke Legal Shield',
    questNextStage: 'Proceed to Next Stage',
    questFinishQuest: 'Complete Action Roadmap'
  },

  hi: {
    // Navbar
    portalBadge: 'नागरिक कानूनी सहायता पोर्टल',
    portalSub: 'शैक्षिक मार्गदर्शन — औपचारिक कानूनी सलाह नहीं',
    home: 'होम',
    directHelp: 'सीधी सहायता',
    theRightsQuest: 'द राइट्स क्वेस्ट',
    emergencyShort: '112 / 1930',
    emergencyTitle: 'आपातकालीन हेल्पलाइन: 112 / 1930 / 1800-180-5522',

    // Hero
    heroTag: 'नागरिक अधिकार और कानूनी साक्षरता पहल',
    heroHeadline: 'कानून क्या कहता है जानें। सही अगला कदम उठाएं।',
    heroSubtitle:
      'राइट्स क्वेस्ट एक खुला शैक्षिक मंच है जो भारतीय नागरिकों को कॉलेज रैगिंग, पुलिस कदाचार, प्रमाण पत्र रोके जाने, भ्रष्टाचार और प्रशासनिक अन्याय से निपटने में मदद करता है।',
    heroFeature1:
      'सत्यापित भारतीय कानूनों पर आधारित: संवैधानिक अनुच्छेद (14, 19, 21), UGC नियम, BNSS 2023 और डी.के. बसु दिशानिर्देश।',
    heroFeature2:
      'स्पष्ट और व्यावहारिक कदम: सही प्राधिकरण की पहचान करें, समय-सीमा समझें और औपचारिक शिकायत व RTI पत्र तैयार करें।',
    heroFeature3:
      'पूरी गोपनीयता: कोई लॉगिन नहीं, कोई ट्रैकिंग नहीं — व्यक्तिगत फोन नंबर और पहचान स्वतः हटा दिए जाते हैं।',

    // Hero Situation Box
    describeTitle: 'अपनी स्थिति बताएं',
    describeSubtitle: 'कृपया असली नाम, आधार या फोन नंबर न डालें — यह एक शैक्षिक मार्गदर्शिका है।',
    commonSituationsLabel: 'सामान्य परिस्थितियां',
    typeFreelyLabel: 'अपने शब्दों में बताएं कि क्या हुआ',
    typePlaceholder: 'उदा. मैं प्रथम वर्ष का छात्र हूँ। सीनियर्स ने हॉस्टल का दरवाज़ा बंद कर दिया है और धमकी दे रहे हैं...',
    privacyNotice: 'आपकी गोपनीयता सुरक्षित है — व्यक्तिगत नंबर स्वतः हटा दिए जाते हैं',
    redactedCount: 'हटाए गए',
    btnDirectMode: 'चरण-दर-चरण मार्गदर्शन पाएं',
    btnQuestMode: 'द राइट्स क्वेस्ट खेलें (5 चरण)',
    analyzingBtn: 'आपकी स्थिति के लिए भारतीय कानून देखे जा रहे हैं...',
    analyzingOverlayBadge: 'कानूनी मार्गदर्शन तैयार हो रहा है',
    analyzingOverlayTitle: 'लागू भारतीय कानूनों की समीक्षा',
    analyzingOverlayDesc:
      'आपकी स्थिति के अनुसार संवैधानिक सुरक्षा, BNS/BNSS धाराएं, सक्षम अधिकारी और आवश्यक साक्ष्यों का मिलान किया जा रहा है...',
    analyzingOverlayFooter: 'भारतीय वैधानिक कानूनों पर आधारित',
    emergencyPrompt: 'तत्काल खतरे में हैं?',
    emergencyLink: '112 / 1930 आपातकालीन लाइनें →',

    quickChips: [
      {
        id: 'ragging',
        label: 'कॉलेज रैगिंग',
        categoryId: 'college_ragging',
        law: 'UGC नियम 2009',
        prompt: 'प्रथम वर्ष के छात्र को देर रात हॉस्टल में बुलाया गया, डराया गया और सीनियर्स द्वारा मौखिक उत्पीड़न किया गया।'
      },
      {
        id: 'police',
        label: 'FIR इनकार',
        categoryId: 'police_misconduct',
        law: 'BNSS धारा 173',
        prompt: 'पुलिस स्टेशन के अधिकारी ने संज्ञेय अपराध के लिए FIR दर्ज करने से मना कर दिया।'
      },
      {
        id: 'admit_card',
        label: 'एडमिट कार्ड रोकना',
        categoryId: 'college_staff_misuse',
        law: 'UGC नियम 2023',
        prompt: 'कॉलेज प्रबंधन ने मनमाने ढंग से परीक्षा प्रवेश पत्र और मूल अंकतालिकाएं रोक ली हैं।'
      },
      {
        id: 'bribery',
        label: 'रिश्वत / लापरवाही',
        categoryId: 'govt_misconduct',
        law: 'RTI अधिनियम 2005',
        prompt: 'सरकारी कार्यालय का क्लर्क वैधानिक प्रमाण पत्र जारी करने में जानबूझकर देरी कर रहा है और अवैध शुल्क मांग रहा है।'
      }
    ],

    // Voice Input
    speakButton: 'बोलकर बताएं',
    listening: 'सुन रहा है (अब बोलें)...',
    voiceNotSupported: 'इस ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। कृपया Chrome, Edge या Brave का उपयोग करें।',
    voiceMicDenied: 'माइक्रोफ़ोन की अनुमति अस्वीकृत है। कृपया ब्राउज़र सेटिंग्स में अनुमति दें।',
    voicePaused: 'वॉइस इनपुट रुका है। आप सीधे टाइप भी कर सकते हैं।',

    // Footer: Helplines, Portals & Disclaimer
    helplinesHeading: 'राष्ट्रीय आपातकालीन हेल्पलाइन',
    helplinesSub: '24x7 टोल-फ्री भारतीय आपातकालीन नंबर',
    helplinesList: [
      { title: 'राष्ट्रीय आपातकालीन सेवा', desc: 'पुलिस, अग्निशमन और चिकित्सा सेवाएं (24x7 तत्काल सहायता)', number: '112', highlight: 'crimson' },
      { title: 'राष्ट्रीय साइबर क्राइम हेल्पलाइन', desc: 'वित्तीय धोखाधड़ी, ऑनलाइन ब्लैकमेल और साइबर उत्पीड़न की रिपोर्टिंग', number: '1930', highlight: 'saffron' },
      { title: 'राष्ट्रीय एंटी-रैगिंग हेल्पलाइन', desc: 'विश्वविद्यालय अनुदान आयोग (UGC) 24x7 टोल-फ्री कैंपस सहायता', number: '1800-180-5522', highlight: 'navy' },
      { title: 'राष्ट्रीय कानूनी सहायता (NALSA)', desc: 'मुफ्त कानूनी परामर्श, प्रतिनिधित्व और DLSA वकील सहायता', number: '15100', highlight: 'navy' },
      { title: 'महिला हेल्पलाइन', desc: 'घरेलू हिंसा, संकट और सार्वजनिक सुरक्षा के लिए तत्काल सहायता', number: '181 / 1091', highlight: 'crimson' },
      { title: 'चाइल्डलाइन', desc: 'महिला एवं बाल विकास मंत्रालय 24-घंटे बाल संरक्षण सेवा', number: '1098', highlight: 'crimson' },
      { title: 'टेली-मानस (Tele-MANAS)', desc: 'राष्ट्रीय मानसिक स्वास्थ्य सहायता और परामर्श सेवा', number: '14416 / 1800-891-4416', highlight: 'saffron' }
    ],
    portalsHeading: 'सत्यापित आधिकारिक निवारण पोर्टल',
    portalsSub: 'शिकायत दर्ज करने के लिए सीधे सरकारी पोर्टल',
    visitPortal: 'पोर्टल पर जाएं',
    portalsList: [
      {
        name: 'CPGRAMS (प्रधानमंत्री लोक शिकायत पोर्टल)',
        url: 'https://pgportal.gov.in',
        desc: 'सरकारी निष्क्रियता, विलंबित सेवाओं और भ्रष्टाचार के खिलाफ केंद्रीकृत शिकायत निवारण।'
      },
      {
        name: 'UGC राष्ट्रीय एंटी-रैगिंग पोर्टल',
        url: 'https://antiragging.in',
        desc: 'उच्च शिक्षण संस्थानों में 24 घंटे अनिवार्य अनुपालन और शिकायत निवारण।'
      },
      {
        name: 'राष्ट्रीय साइबर अपराध रिपोर्टिंग पोर्टल',
        url: 'https://cybercrime.gov.in',
        desc: 'वित्तीय धोखाधड़ी, ऑनलाइन धमकी, साइबर स्टॉकिंग और पहचान की चोरी की आधिकारिक रिपोर्टिंग।'
      },
      {
        name: 'NALSA मुफ्त कानूनी सेवा पोर्टल',
        url: 'https://nalsa.gov.in',
        desc: 'कानूनी सेवा प्राधिकरण अधिनियम के तहत पात्र नागरिकों के लिए मुफ्त वकील और परामर्श।'
      }
    ],
    disclaimerHeading: 'कानूनी अस्वीकरण',
    disclaimerText:
      'राइट्स क्वेस्ट एक शैक्षिक नागरिक जागरूकता मंच है। यह भारतीय संवैधानिक और वैधानिक प्रावधानों पर आधारित मार्गदर्शन प्रदान करता है, न कि औपचारिक कानूनी सलाह। औपचारिक कानूनी प्रतिनिधित्व के लिए लाइसेंस प्राप्त अधिवक्ता या जिला विधिक सेवा प्राधिकरण (DLSA) से संपर्क करें।',
    copyright: '© 2026 RIGHTS QUEST • संवैधानिक और कानूनी जागरूकता',

    // Stepper (HowItWorks)
    stepperTag: 'यह कैसे काम करता है',
    stepperHeading: 'घटना से कार्रवाई तक — चार आसान चरण',
    stepperSub: 'चाहे आप सीधी सहायता चुनें या द राइट्स क्वेस्ट, आपको हर चरण पर सटीक कानूनी मार्गदर्शन मिलता है।',
    stepperCollapse: 'संक्षिप्त करें',
    stepperExpand: 'विवरण देखें',
    stepperSteps: [
      {
        idx: 0,
        num: '01',
        heading: 'क्या हुआ बताएं',
        body: 'अपनी स्थिति अपने शब्दों में लिखें या बोलें। किसी भी फोन नंबर, आधार या ईमेल पते को प्रोसेसिंग से पहले स्वतः छुपा दिया जाता है।',
        detail: 'आपकी गोपनीयता सुरक्षित है — व्यक्तिगत नंबर स्वतः हटा दिए जाते हैं'
      },
      {
        idx: 1,
        num: '02',
        heading: 'लागू कानून',
        body: 'आपकी समस्या का मिलान सत्यापित भारतीय कानूनों — संविधान के अनुच्छेद 14, 19, 21, 22; BNSS 2023; UGC नियम; POSH और RTI अधिनियम से किया जाता है।',
        detail: 'भारतीय संवैधानिक और वैधानिक कानूनों पर आधारित'
      },
      {
        idx: 2,
        num: '03',
        heading: 'किससे संपर्क करें',
        body: 'आपको अपने मामले के अधिकार क्षेत्र वाले सटीक अधिकारियों की सूची मिलती है — कैंपस समिति से लेकर पुलिस शिकायत प्राधिकरण और CPGRAMS तक — साथ ही सबूतों की चेकलिस्ट।',
        detail: 'सक्षम अधिकारी और उपयोगी साक्ष्य चेकलिस्ट'
      },
      {
        idx: 3,
        num: '04',
        heading: 'शिकायत डाउनलोड करें',
        body: 'सही अधिकारी को संबोधित शहर-विशिष्ट औपचारिक शिकायत (BNSS धारा 173 के तहत ज़ीरो FIR) या RTI 2005 आवेदन तैयार करें। एक क्लिक में कॉपी या PDF सहेजें।',
        detail: 'CPGRAMS · UGC ई-समाधान · साइबर क्राइम पोर्टल · NALSA कानूनी सहायता'
      }
    ],

    // Direct Help (LearnNormally)
    browseCategoryLabel: 'सामान्य कानूनी श्रेणियां',
    whatSituationHeading: 'आप किस समस्या का सामना कर रहे हैं?',
    whatSituationSub:
      'अपने संवैधानिक अधिकार पढ़ने, उल्लंघन किए गए नियमों की पहचान करने, संपर्क करने योग्य अधिकारियों को देखने और आधिकारिक शिकायत पत्र डाउनलोड करने के लिए कोई भी श्रेणी चुनें।',
    yourJurisdiction: 'आपका क्षेत्राधिकार:',
    jurisdictionNote: 'शिकायत प्रारूप को आपके स्थानीय पुलिस और कानूनी सहायता कार्यालय के अनुसार तैयार करता है।',
    viewLaw: 'कानून देखें',
    privacyDirectoryNote: 'शैक्षणिक मार्गदर्शन मोड। कोई भी निजी डेटा सहेजा या साझा नहीं किया जाता।',
    backToIssues: 'सभी श्रेणियों पर वापस जाएं',
    jurisdictionPrefix: 'क्षेत्राधिकार:',
    statutoryGuideLabel: 'वैधानिक संदर्भ मार्गदर्शिका',
    statementOfFacts: 'अपने शब्दों में बताएं कि क्या हुआ',
    statementPlaceholder:
      'उदा. किसी अधिकारी ने परमिट जारी करने के लिए रिश्वत मांगी, या कॉलेज ने परीक्षा एडमिट कार्ड रोक लिया...',
    identifiersRedacted: 'व्यक्तिगत विवरण हटाए गए',
    analyzingStatutes: 'आपकी स्थिति के लिए भारतीय कानून देखे जा रहे हैं...',

    allIssues: [
      {
        num: '01',
        id: 'college_ragging',
        title: 'कॉलेज बुलिंग और रैगिंग',
        law: 'UGC एंटी-रैगिंग नियम 2009',
        desc: 'छात्रों के साथ दुर्व्यवहार, हॉस्टल में बुलाकर धमकाना या कैंपस उत्पीड़न।'
      },
      {
        num: '02',
        id: 'police_misconduct',
        title: 'पुलिस कदाचार और FIR से इनकार',
        law: 'BNSS 2023 धारा 173 (ज़ीरो FIR) व डी.के. बसु',
        desc: 'गैर-कानूनी हिरासत, FIR लिखने से मना करना, हिरासत में दुर्व्यवहार या वसूली।'
      },
      {
        num: '03',
        id: 'govt_misconduct',
        title: 'सरकारी अधिकारी द्वारा कदाचार',
        law: 'भ्रष्टाचार निवारण अधिनियम व RTI अधिनियम 2005',
        desc: 'रिश्वत की मांग, जानबूझकर काम टालना, उत्पीड़न या प्रशासनिक अन्याय।'
      },
      {
        num: '04',
        id: 'college_staff_misuse',
        title: 'एडमिट कार्ड / डिग्री रोकना',
        law: 'UGC शिकायत निवारण नियम 2023',
        desc: 'परीक्षा हॉल टिकट, मूल डिग्री मनमाने ढंग से रोकना या उपस्थिति के नाम पर दबाव।'
      },
      {
        num: '05',
        id: 'workplace_bullying',
        title: 'कार्यस्थल पर उत्पीड़न / POSH',
        law: 'POSH अधिनियम 2013 व औद्योगिक विवाद अधिनियम',
        desc: 'कार्यस्थल पर यौन उत्पीड़न, बकाया वेतन रोकना, मानसिक दबाव या अवैध बर्खास्तगी।'
      },
      {
        num: '06',
        id: 'public_service_issues',
        title: 'जन सेवा और नागरिक समस्याएं',
        law: 'उपभोक्ता संरक्षण अधिनियम 2019 व NFSA',
        desc: 'नगर निगम की खराब सेवाएं, राशन से इनकार, दूषित पानी या नागरिक लापरवाही।'
      },
      {
        num: '07',
        id: 'discrimination',
        title: 'भेदभाव और असमान व्यवहार',
        law: 'संविधान अनुच्छेद 14, 15, 17 व SC/ST अधिनियम',
        desc: 'जाति, धर्म, लिंग, दिव्यांगता या क्षेत्र के आधार पर बहिष्कार या उत्पीड़न।'
      },
      {
        num: '08',
        id: 'threats_intimidation',
        title: 'ऑनलाइन उत्पीड़न और ब्लैकमेल',
        law: 'IT अधिनियम 2000 धारा 66 व BNS धारा 351',
        desc: 'साइबर स्टॉकिंग, जबरन वसूली, बिना सहमति तस्वीरें साझा करना या आपराधिक धमकी।'
      },
      {
        num: '09',
        id: 'other_issue',
        title: 'अन्य समस्या — स्वयं लिखें',
        law: 'प्रत्यक्ष तथ्यात्मक आकलन व ज़ीरो-FIR मिलान',
        desc: 'अपने साथ हुई घटना लिखें या बोलें और सटीक संवैधानिक अधिकार व शिकायत पत्र प्राप्त करें।'
      }
    ],

    // Direct Help 4 Tabs
    tabRightsLaws: '1. आपके अधिकार और कानून',
    tabAuthorities: '2. किससे संपर्क करें',
    tabEvidence: '3. साक्ष्य चेकलिस्ट',
    tabComplaint: '4. शिकायत व RTI प्रारूप',

    partAConstitutionLabel: 'संवैधानिक सुरक्षा',
    partAConstitutionTitle: 'भारत के संविधान के तहत मौलिक अधिकार',
    partBStatutesLabel: 'प्रभावी कानून और दंड प्रावधान',
    partBStatutesTitle: 'संभावित रूप से उल्लंघन किए गए नियम या अधिनियम',
    authoritiesLabel: 'सक्षम मंच और अधिकारी',
    authoritiesTitle: 'आपके मामले में अधिकार क्षेत्र वाले अधिकारी',
    evidenceLabel: 'स्वीकार्य साक्ष्य संग्रह',
    evidenceTitle: 'एकत्रित और सुरक्षित रखने योग्य महत्वपूर्ण सबूत',
    evidenceReadySuffix: 'तैयार हैं',
    complaintLabel: 'दायर करने के लिए तैयार आधिकारिक प्रारूप',
    complaintTitle: 'क्षेत्राधिकार-विशिष्ट शिकायत व RTI आवेदन',
    tabComplaintDraft: 'औपचारिक शिकायत / ज़ीरो FIR प्रारूप',
    tabRtiDraft: 'RTI अधिनियम 2005 अनुवर्ती प्रारूप',
    copyDraft: 'प्रारूप कॉपी करें',
    copiedSuccess: 'क्लिपबोर्ड में कॉपी हो गया!',
    printPdf: 'प्रिंट / PDF सहेजें',
    switchToQuestBtn: 'द राइट्स क्वेस्ट खेलें',

    // Quest Game
    questStages: [
      { id: 1, num: '01', label: 'घटना' },
      { id: 2, num: '02', label: 'आपके अधिकार' },
      { id: 3, num: '03', label: 'सही निर्णय' },
      { id: 4, num: '04', label: 'केस तैयार कराएं' },
      { id: 5, num: '05', label: 'कार्ययोजना' }
    ],
    questExit: 'बाहर निकलें',
    questSwitchDirect: 'सीधी सहायता',
    questSelectScenario: 'भारतीय परिदृश्य चुनें',
    questAdaptedBadge: 'आपकी स्थिति के अनुसार',
    questContinue: 'संवाद जारी रखें',
    questCluesFound: 'सबूत मिले',
    questAllCluesFound: 'सभी सबूत दर्ज हुए',
    questInvokeShield: 'कानूनी सुरक्षा लागू करें',
    questNextStage: 'अगले चरण पर जाएं',
    questFinishQuest: 'कार्ययोजना पूरी करें'
  },

  mr: {
    // Navbar
    portalBadge: 'नागरिक कायदेशीर मदत पोर्टल',
    portalSub: 'शैक्षणिक मार्गदर्शन — औपचारिक कायदेशीर सल्ला नाही',
    home: 'मुख्यपृष्ठ',
    directHelp: 'थेट मदत',
    theRightsQuest: 'द राइट्स क्वेस्ट',
    emergencyShort: '112 / 1930',
    emergencyTitle: 'आपत्कालीन हेल्पलाइन: 112 / 1930 / 1800-180-5522',

    // Hero
    heroTag: 'नागरिक हक्क आणि कायदेशीर साक्षरता उपक्रम',
    heroHeadline: 'कायदा काय सांगतो ते जाणून घ्या. योग्य पुढचे पाऊल उचला.',
    heroSubtitle:
      'राइट्स क्वेस्ट हे एक खुले शैक्षणिक व्यासपीठ आहे जे भारतीय नागरिकांना कॉलेज रॅगिंग, पोलीस गैरवर्तन, रोखलेली प्रमाणपत्रे, भ्रष्टाचार आणि प्रशासकीय अन्यायावर मात करण्यास मदत करते.',
    heroFeature1:
      'सत्यापित भारतीय कायद्यांवर आधारित: संवैधानिक कलमे (14, 19, 21), UGC नियम, BNSS 2023 आणि डी.के. बसू मार्गदर्शक तत्त्वे.',
    heroFeature2:
      'स्पष्ट आणि उपयुक्त पावले: योग्य अधिकाऱ्याची ओळख करा, कायदेशीर मुदत समजून घ्या आणि अधिकृत तक्रार व RTI अर्ज तयार करा.',
    heroFeature3:
      'पूर्ण गोपनीयता: कोणतेही लॉगिन नाही, ट्रॅकिंग नाही — वैयक्तिक फोन नंबर आणि ओळख आपोआप लपवली जाते.',

    // Hero Situation Box
    describeTitle: 'तुमची परिस्थिती सांगा',
    describeSubtitle: 'कृपया खरी नावे, आधार किंवा फोन नंबर टाकू नका — ही एक शैक्षणिक मार्गदर्शिका आहे.',
    commonSituationsLabel: 'सामान्य परिस्थिती',
    typeFreelyLabel: 'तुमच्या शब्दांत सांगा की काय घडले',
    typePlaceholder: 'उदा. मी प्रथम वर्षाचा विद्यार्थी आहे. सिनियर्सनी हॉस्टेलचा दरवाजा बंद करून आम्हाला धमकावले आहे...',
    privacyNotice: 'तुमची गोपनीयता सुरक्षित आहे — वैयक्तिक क्रमांक आपोआप लपवले जातात',
    redactedCount: 'लपवले',
    btnDirectMode: 'टप्प्याटप्प्याने मार्गदर्शन मिळवा',
    btnQuestMode: 'द राइट्स क्वेस्ट खेळा (५ टप्पे)',
    analyzingBtn: 'तुमच्या परिस्थितीसाठी भारतीय कायदे तपासत आहोत...',
    analyzingOverlayBadge: 'कायदेशीर मार्गदर्शन तयार होत आहे',
    analyzingOverlayTitle: 'लागू भारतीय कायद्यांची तपासणी',
    analyzingOverlayDesc:
      'तुमच्या परिस्थितीनुसार संवैधानिक संरक्षण, BNS/BNSS कलमे, सक्षम अधिकारी आणि आवश्यक पुराव्यांची पडताळणी सुरू आहे...',
    analyzingOverlayFooter: 'भारतीय वैधानिक कायद्यांवर आधारित',
    emergencyPrompt: 'तातडीच्या धोक्यात आहात?',
    emergencyLink: '112 / 1930 आपत्कालीन हेल्पलाइन →',

    quickChips: [
      {
        id: 'ragging',
        label: 'कॉलेज रॅगिंग',
        categoryId: 'college_ragging',
        law: 'UGC नियम 2009',
        prompt: 'प्रथम वर्षाच्या विद्यार्थ्याला रात्री उशिरा हॉस्टेलमध्ये बोलावून सिनियर्सनी धमकावले आणि त्रास दिला.'
      },
      {
        id: 'police',
        label: 'FIR नोंदवण्यास नकार',
        categoryId: 'police_misconduct',
        law: 'BNSS कलम 173',
        prompt: 'पोलीस ठाण्यातील अधिकाऱ्याने दखलपात्र गुन्ह्याची FIR नोंदवून घेण्यास नकार दिला आहे.'
      },
      {
        id: 'admit_card',
        label: 'हॉल तिकीट रोखणे',
        categoryId: 'college_staff_misuse',
        law: 'UGC नियम 2023',
        prompt: 'कॉलेज व्यवस्थापनाने मनमानीपणे परीक्षेचे हॉल तिकीट आणि मूळ गुणपत्रिका रोखून धरल्या आहेत.'
      },
      {
        id: 'bribery',
        label: 'लाचखोरी / दिरंगाई',
        categoryId: 'govt_misconduct',
        law: 'RTI कायदा 2005',
        prompt: 'सरकारी कार्यालयातील लिपिक कायदेशीर प्रमाणपत्र देण्यास जाणीवपूर्वक उशीर करत आहे आणि पैशांची मागणी करत आहे.'
      }
    ],

    // Voice Input
    speakButton: 'आवाज देऊन सांगा',
    listening: 'ऐकत आहे (आता बोला)...',
    voiceNotSupported: 'या ब्राउझरमध्ये व्हॉइस इनपुट उपलब्ध नाही. कृपया Chrome, Edge किंवा Brave वापरा.',
    voiceMicDenied: 'मायक्रोफोनची परवानगी नाकारली आहे. कृपया ब्राउझर सेटिंग्जमध्ये परवानगी द्या.',
    voicePaused: 'व्हॉइस इनपुट थांबले आहे. तुम्ही थेट टाइप देखील करू शकता.',

    // Footer: Helplines, Portals & Disclaimer
    helplinesHeading: 'राष्ट्रीय आपत्कालीन हेल्पलाइन',
    helplinesSub: '२४x७ टोल-फ्री भारतीय आपत्कालीन क्रमांक',
    helplinesList: [
      { title: 'राष्ट्रीय आपत्कालीन सेवा', desc: 'पोलीस, अग्निशमन आणि वैद्यकीय सेवा (२४x७ तात्काळ मदत)', number: '112', highlight: 'crimson' },
      { title: 'राष्ट्रीय सायबर गुन्हे हेल्पलाइन', desc: 'आर्थिक फसवणूक, ऑनलाइन ब्लॅकमेल आणि सायबर छळवणुकीची तक्रार', number: '1930', highlight: 'saffron' },
      { title: 'राष्ट्रीय अँटी-रॅगिंग हेल्पलाइन', desc: 'विद्यापीठ अनुदान आयोग (UGC) २४x७ टोल-फ्री कॅम्पस मदत', number: '1800-180-5522', highlight: 'navy' },
      { title: 'राष्ट्रीय कायदेशीर मदत (NALSA)', desc: 'मोफत कायदेशीर सल्ला, वकील सहाय्य आणि DLSA मार्गदर्शन', number: '15100', highlight: 'navy' },
      { title: 'महिला हेल्पलाइन', desc: 'घरगुती हिंसाचार, संकट आणि सार्वजनिक सुरक्षिततेसाठी तात्काळ मदत', number: '181 / 1091', highlight: 'crimson' },
      { title: 'चाइल्डलाइन', desc: 'महिला व बालविकास मंत्रालय २४ तास बाल संरक्षण सेवा', number: '1098', highlight: 'crimson' },
      { title: 'टेली-मानस (Tele-MANAS)', desc: 'राष्ट्रीय मानसिक आरोग्य सहाय्य आणि समुपदेशन सेवा', number: '14416 / 1800-891-4416', highlight: 'saffron' }
    ],
    portalsHeading: 'सत्यापित अधिकृत तक्रार निवारण पोर्टल',
    portalsSub: 'तक्रार नोंदवण्यासाठी थेट सरकारी पोर्टल्स',
    visitPortal: 'पोर्टल पहा',
    portalsList: [
      {
        name: 'CPGRAMS (पंतप्रधान लोक तक्रार पोर्टल)',
        url: 'https://pgportal.gov.in',
        desc: 'सरकारी दिरंगाई, प्रलंबित सेवा आणि भ्रष्टाचाराविरुद्ध केंद्रीय तक्रार निवारण.'
      },
      {
        name: 'UGC राष्ट्रीय अँटी-रॅगिंग पोर्टल',
        url: 'https://antiragging.in',
        desc: 'उच्च शिक्षण संस्थांमध्ये २४ तास अनिवार्य पालन आणि तक्रार निवारण.'
      },
      {
        name: 'राष्ट्रीय सायबर गुन्हे रिपोर्टिंग पोर्टल',
        url: 'https://cybercrime.gov.in',
        desc: 'आर्थिक फसवणूक, ऑनलाइन धमक्या, सायबर स्टॉकिंग आणि ओळख चोरीची अधिकृत तक्रार.'
      },
      {
        name: 'NALSA मोफत कायदेशीर सेवा पोर्टल',
        url: 'https://nalsa.gov.in',
        desc: 'कायदेशीर सेवा प्राधिकरण कायद्यांतर्गत पात्र नागरिकांसाठी मोफत वकील आणि सल्ला.'
      }
    ],
    disclaimerHeading: 'कायदेशीर अस्वीकरण',
    disclaimerText:
      'राइट्स क्वेस्ट हे एक शैक्षणिक नागरिक साक्षरता व्यासपीठ आहे. ते भारतीय संवैधानिक आणि वैधानिक तरतुदींवर आधारित मार्गदर्शन पुरवते, औपचारिक कायदेशीर सल्ला नाही. औपचारिक कायदेशीर प्रतिनिधित्वासाठी परवानाधारक वकील किंवा जिल्हा विधिक सेवा प्राधिकरण (DLSA) यांच्याशी संपर्क साधावा.',
    copyright: '© 2026 RIGHTS QUEST • संवैधानिक आणि कायदेशीर जनजागृती',

    // Stepper (HowItWorks)
    stepperTag: 'हे कसे कार्य करते',
    stepperHeading: 'घटनेपासून कारवाईपर्यंत — चार स्पष्ट टप्पे',
    stepperSub: 'तुम्ही थेट मदत निवडा किंवा द राइट्स क्वेस्ट, तुम्हाला प्रत्येक टप्प्यावर योग्य कायदेशीर मार्गदर्शन मिळते.',
    stepperCollapse: 'संक्षिप्त करा',
    stepperExpand: 'तपशील पहा',
    stepperSteps: [
      {
        idx: 0,
        num: '01',
        heading: 'काय घडले ते सांगा',
        body: 'तुमची परिस्थिती तुमच्या शब्दांत लिहा किंवा बोला. प्रक्रियेपूर्वी कोणतेही फोन नंबर, आधार किंवा ईमेल पत्ते आपोआप लपवले जातात.',
        detail: 'तुमची गोपनीयता सुरक्षित आहे — वैयक्तिक क्रमांक आपोआप लपवले जातात'
      },
      {
        idx: 1,
        num: '02',
        heading: 'लागू कायदे',
        body: 'तुमची समस्या सत्यापित भारतीय कायद्यांशी — संविधानाचे कलम 14, 19, 21, 22; BNSS 2023; UGC नियम; POSH आणि RTI कायदा यांच्याशी जुळवली जाते.',
        detail: 'भारतीय संवैधानिक आणि वैधानिक कायद्यांवर आधारित'
      },
      {
        idx: 2,
        num: '03',
        heading: 'कोणाशी संपर्क साधावा',
        body: 'तुमच्या प्रकरणातील अधिकार क्षेत्र असलेल्या योग्य अधिकाऱ्यांची यादी मिळते — कॉलेज समितीपासून पोलीस तक्रार प्राधिकरण आणि CPGRAMS पर्यंत — तसेच पुराव्यांची यादी.',
        detail: 'सक्षम अधिकारी आणि उपयुक्त पुरावा यादी'
      },
      {
        idx: 3,
        num: '04',
        heading: 'तक्रार डाउनलोड करा',
        body: 'योग्य अधिकाऱ्याला उद्देशून शहर-विशिष्ट औपचारिक तक्रार (BNSS कलम 173 अंतर्गत झिरो FIR) किंवा RTI 2005 अर्ज तयार करा. एका क्लिकवर कॉपी किंवा PDF सेव्ह करा.',
        detail: 'CPGRAMS · UGC ई-समाधान · सायबर क्राइम पोर्टल · NALSA मोफत कायदेशीर मदत'
      }
    ],

    // Direct Help (LearnNormally)
    browseCategoryLabel: 'सामान्य कायदेशीर श्रेणी',
    whatSituationHeading: 'तुम्ही कोणत्या समस्येचा सामना करत आहात?',
    whatSituationSub:
      'तुमचे संवैधानिक हक्क वाचण्यासाठी, उल्लंघन झालेले नियम ओळखण्यासाठी, संपर्क साधायचे अधिकारी पाहण्यासाठी आणि अधिकृत तक्रार पत्र डाउनलोड करण्यासाठी कोणतीही श्रेणी निवडा.',
    yourJurisdiction: 'तुमचे कार्यक्षेत्र:',
    jurisdictionNote: 'तुमच्या स्थानिक पोलीस आणि कायदेशीर मदत कार्यालयानुसार तक्रार मसुदा तयार करतो.',
    viewLaw: 'कायदा पहा',
    privacyDirectoryNote: 'शैक्षणिक मार्गदर्शन मोड. कोणताही खाजगी डेटा साठवला किंवा शेअर केला जात नाही.',
    backToIssues: 'सर्व श्रेणींकडे परत जा',
    jurisdictionPrefix: 'कार्यक्षेत्र:',
    statutoryGuideLabel: 'वैधानिक संदर्भ मार्गदर्शिका',
    statementOfFacts: 'तुमच्या शब्दांत सांगा की काय घडले',
    statementPlaceholder:
      'उदा. अधिकाऱ्याने परवान्यासाठी लाच मागितली, किंवा कॉलेजने परीक्षेचे हॉल तिकीट रोखून धरले...',
    identifiersRedacted: 'वैयक्तिक तपशील लपवले',
    analyzingStatutes: 'तुमच्या परिस्थितीसाठी भारतीय कायदे तपासत आहोत...',

    allIssues: [
      {
        num: '01',
        id: 'college_ragging',
        title: 'कॉलेज रॅगिंग आणि छळवणूक',
        law: 'UGC अँटी-रॅगिंग नियम 2009',
        desc: 'विद्यार्थ्यांशी गैरवर्तन, हॉस्टेलमध्ये बोलावून धमकावणे किंवा कॅम्पसमधील छळ.'
      },
      {
        num: '02',
        id: 'police_misconduct',
        title: 'पोलीस गैरवर्तन आणि FIR नकार',
        law: 'BNSS 2023 कलम 173 (झिरो FIR) व डी.के. बसू',
        desc: 'बेकायदेशीर अटक, FIR नोंदवण्यास नकार, कोठडीतील छळ किंवा खंडणी.'
      },
      {
        num: '03',
        id: 'govt_misconduct',
        title: 'सरकारी अधिकाऱ्याचे गैरवर्तन',
        law: 'भ्रष्टाचार प्रतिबंधक कायदा व RTI कायदा 2005',
        desc: 'लाचेची मागणी, जाणीवपूर्वक काम अडवणे, छळ किंवा प्रशासकीय अन्याय.'
      },
      {
        num: '04',
        id: 'college_staff_misuse',
        title: 'हॉल तिकीट / पदवी रोखणे',
        law: 'UGC तक्रार निवारण नियम 2023',
        desc: 'परीक्षेचे हॉल तिकीट, मूळ प्रमाणपत्रे मनमानीपणे रोखणे किंवा उपस्थितीवरून दबाव.'
      },
      {
        num: '05',
        id: 'workplace_bullying',
        title: 'कामाच्या ठिकाणी छळ / POSH',
        law: 'POSH कायदा 2013 व औद्योगिक विवाद कायदा',
        desc: 'कामाच्या ठिकाणी लैंगिक छळ, थकित पगार रोखणे, मानसिक त्रास किंवा बेकायदेशीर कामावरून काढणे.'
      },
      {
        num: '06',
        id: 'public_service_issues',
        title: 'सार्वजनिक सेवा आणि नागरी समस्या',
        law: 'ग्राहक संरक्षण कायदा 2019 व NFSA',
        desc: 'महापालिकेच्या निकृष्ट सेवा, रेशन नाकारणे, दूषित पाणी किंवा नागरी दुर्लक्ष.'
      },
      {
        num: '07',
        id: 'discrimination',
        title: 'भेदभाव आणि असमान वागणूक',
        law: 'संविधान कलम 14, 15, 17 व SC/ST कायदा',
        desc: 'जात, धर्म, लिंग, दिव्यांगत्व किंवा प्रांतावर आधारित बहिष्कार किंवा छळ.'
      },
      {
        num: '08',
        id: 'threats_intimidation',
        title: 'ऑनलाइन छळ आणि खंडणी',
        law: 'IT कायदा 2000 कलम 66 व BNS कलम 351',
        desc: 'सायबर स्टॉकिंग, ब्लॅकमेल, परवानगीशिवाय फोटो शेअर करणे किंवा गुन्हेगारी धमक्या.'
      },
      {
        num: '09',
        id: 'other_issue',
        title: 'इतर समस्या — स्वतः लिहा',
        law: 'थेट तथ्यात्मक मूल्यांकन व झिरो-FIR जुळणी',
        desc: 'तुमच्यासोबत घडलेली घटना लिहा किंवा बोला आणि अचूक संवैधानिक हक्क व तक्रार मसुदा मिळवा.'
      }
    ],

    // Direct Help 4 Tabs
    tabRightsLaws: '१. तुमचे हक्क आणि कायदे',
    tabAuthorities: '२. कोणाशी संपर्क साधावा',
    tabEvidence: '३. पुराव्यांची यादी',
    tabComplaint: '४. तक्रार व RTI मसुदा',

    partAConstitutionLabel: 'संवैधानिक संरक्षण',
    partAConstitutionTitle: 'भारतीय संविधानांतर्गत मूलभूत हक्क',
    partBStatutesLabel: 'लागू कायदे आणि दंडात्मक तरतुदी',
    partBStatutesTitle: 'संभाव्य उल्लंघन झालेले नियम किंवा कायदे',
    authoritiesLabel: 'सक्षम मंच आणि अधिकारी',
    authoritiesTitle: 'तुमच्या प्रकरणात अधिकार क्षेत्र असलेले अधिकारी',
    evidenceLabel: 'ग्राह्य पुराव्यांचा संग्रह',
    evidenceTitle: 'गोळा आणि जतन करण्याजोगे महत्त्वाचे पुरावे',
    evidenceReadySuffix: 'तयार आहेत',
    complaintLabel: 'दाखल करण्यासाठी तयार अधिकृत मसुदे',
    complaintTitle: 'कार्यक्षेत्रानुसार तक्रार व RTI अर्ज',
    tabComplaintDraft: 'औपचारिक तक्रार / झिरो FIR मसुदा',
    tabRtiDraft: 'RTI कायदा 2005 पाठपुरावा मसुदा',
    copyDraft: 'मसुदा कॉपी करा',
    copiedSuccess: 'क्लिपबोर्डवर कॉपी झाले!',
    printPdf: 'प्रिंट / PDF सेव्ह करा',
    switchToQuestBtn: 'द राइट्स क्वेस्ट खेळा',

    // Quest Game
    questStages: [
      { id: 1, num: '01', label: 'घटना' },
      { id: 2, num: '02', label: 'तुमचे हक्क' },
      { id: 3, num: '03', label: 'योग्य निर्णय' },
      { id: 4, num: '04', label: 'केस तयार करा' },
      { id: 5, num: '05', label: 'पुढील पावले' }
    ],
    questExit: 'बाहेर पडा',
    questSwitchDirect: 'थेट मदत',
    questSelectScenario: 'भारतीय प्रसंग निवडा',
    questAdaptedBadge: 'तुमच्या परिस्थितीनुसार',
    questContinue: 'संवाद पुढे सुरू ठेवा',
    questCluesFound: 'सापडलेले पुरावे',
    questAllCluesFound: 'सर्व पुरावे नोंदवले गेले',
    questInvokeShield: 'कायदेशीर संरक्षण वापरा',
    questNextStage: 'पुढच्या टप्प्यावर जा',
    questFinishQuest: 'कार्ययोजना पूर्ण करा'
  }
};
