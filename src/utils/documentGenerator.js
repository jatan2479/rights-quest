/**
 * JURISDICTION-AWARE OFFICIAL COMPLAINT & RTI DRAFT GENERATOR
 * -----------------------------------------------------------------
 * Generates official Zero FIR complaints and RTI Act 2005 follow-up
 * requests customized to the citizen's State and District.
 */

export const INDIAN_JURISDICTIONS = [
  { state: 'Maharashtra', city: 'Mumbai', policeHQ: 'Commissioner of Police, Greater Mumbai', ombudsman: 'State Lokayukta, Maharashtra', dlsa: 'Mumbai District Legal Services Authority' },
  { state: 'Maharashtra', city: 'Pune', policeHQ: 'Commissioner of Police, Pune City', ombudsman: 'State Lokayukta, Maharashtra', dlsa: 'Pune District Legal Services Authority' },
  { state: 'Delhi (NCT)', city: 'New Delhi', policeHQ: 'Commissioner of Police, Delhi Police HQ', ombudsman: 'Lokayukta, NCT of Delhi', dlsa: 'New Delhi Legal Services Authority' },
  { state: 'Karnataka', city: 'Bengaluru', policeHQ: 'Commissioner of Police, Bengaluru City', ombudsman: 'Karnataka Lokayukta', dlsa: 'Bengaluru Urban DLSA' },
  { state: 'Tamil Nadu', city: 'Chennai', policeHQ: 'Commissioner of Police, Greater Chennai', ombudsman: 'Lok Ayukta, Tamil Nadu', dlsa: 'Chennai District Legal Services Authority' },
  { state: 'Uttar Pradesh', city: 'Lucknow', policeHQ: 'Director General of Police / Police Commissionerate Lucknow', ombudsman: 'Lokayukta, Uttar Pradesh', dlsa: 'Lucknow DLSA' },
  { state: 'Uttar Pradesh', city: 'Gautam Buddha Nagar (Noida)', policeHQ: 'Commissioner of Police, Gautam Buddha Nagar', ombudsman: 'Lokayukta, Uttar Pradesh', dlsa: 'GB Nagar DLSA' },
  { state: 'West Bengal', city: 'Kolkata', policeHQ: 'Commissioner of Police, Kolkata Police', ombudsman: 'West Bengal Lokayukta', dlsa: 'Kolkata DLSA' },
  { state: 'Telangana', city: 'Hyderabad', policeHQ: 'Commissioner of Police, Hyderabad City', ombudsman: 'Telangana Lokayukta', dlsa: 'Hyderabad DLSA' },
  { state: 'Gujarat', city: 'Ahmedabad', policeHQ: 'Commissioner of Police, Ahmedabad City', ombudsman: 'Gujarat Lokayukta', dlsa: 'Ahmedabad DLSA' }
];

export function generateJurisdictionDocuments({
  categoryTitle = 'Citizen Grievance & Rights Assessment',
  incidentText = '',
  jurisdiction = INDIAN_JURISDICTIONS[0],
  complainantName = '[Aggrieved Citizen / Complainant]',
  statutes = ['Constitution Article 21', 'BNSS Section 173 (Zero FIR)', 'BNS Section 351 (Criminal Intimidation)']
}) {
  const currentDate = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  const refCode = `RQ-${jurisdiction.city.substring(0, 3).toUpperCase()}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;

  // Filter statutes cleanly
  const nonArticleStatutes = statutes.filter(s => !s.toLowerCase().includes('article'));
  const fallbackStatutes = nonArticleStatutes.length > 0
    ? nonArticleStatutes.join(', ')
    : 'BNS 2023 Penal Sections & State Public Safeguards';

  // Document 1: Formal Complaint / Zero FIR Application
  const complaintDraft = `FORMAL GRIEVANCE & ZERO FIR APPLICATION UNDER BNSS SECTION 173
Reference Case Code: ${refCode}
Date of Filing: ${currentDate}

TO:
The Station House Officer (SHO) / Competent Disciplinary Authority,
${jurisdiction.city} Jurisdiction, ${jurisdiction.state}, India.
(Copy to: ${jurisdiction.policeHQ} & ${jurisdiction.dlsa})

SUBJECT: Formal Complaint / Application for Registration of Zero FIR under Section 173 of Bharatiya Nagarik Suraksha Sanhita (BNSS), 2023 regarding ${categoryTitle.toUpperCase()}.

RESPECTED SIR/MADAM,

I am submitting this formal written representation to register a documented criminal complaint / institutional grievance regarding an incident of ${categoryTitle} that transpired in ${jurisdiction.city}, ${jurisdiction.state}.

1. STATEMENT OF MATERIAL FACTS:
${incidentText ? incidentText : `The complainant was subjected to unlawful harassment and intimidation in violation of statutory protections in ${jurisdiction.city}.`}

2. APPLICABLE STATUTORY CITATIONS & LEGAL SAFEGUARDS:
- Fundamental Rights: ${statutes.filter(s => s.toLowerCase().includes('article')).join(', ') || 'Article 21 & Article 14 of the Constitution of India'}.
- Statutory Criminal Law: Section 173 BNSS 2023 (Mandatory registration of Zero FIR regardless of territorial jurisdiction).
- Relevant Penal & Regulatory Directives: ${fallbackStatutes}.

3. RELIEFS & ORDERS PRAYED FOR:
a) Immediate registration of a Zero FIR / Formal Inquiry in compliance with Section 173 BNSS and Supreme Court directives.
b) Provision of a certified copy of the registered complaint with GD / Diary Entry Number free of cost.
c) Immediate interim protective orders to guarantee personal safety and freedom from witness intimidation.

I affirm under solemn affirmation that the facts stated above are true to my personal knowledge, submitted in good faith for statutory enforcement.

Yours faithfully,
${complainantName}
Place: ${jurisdiction.city}, ${jurisdiction.state}
Date: ${currentDate}`;

  // Document 2: Formal RTI Act 2005 Follow-Up Draft
  const rtiDraft = `APPLICATION FOR INFORMATION UNDER SECTION 6(1) OF THE RIGHT TO INFORMATION ACT, 2005
Reference Tracking Code: RTI-${refCode}
Date of Application: ${currentDate}

TO:
The Public Information Officer (PIO) / First Appellate Authority,
Office of the ${jurisdiction.policeHQ} / Concerned Administrative Department,
${jurisdiction.city}, ${jurisdiction.state}, India.

1. FULL NAME OF APPLICANT: ${complainantName}
2. CITIZENSHIP: Citizen of India
3. SUBJECT MATTER OF INFORMATION: Status and daily file movement of representation filed regarding ${categoryTitle} (Ref Code: ${refCode}).

PARTICULARS OF INFORMATION SOUGHT:
1. Please provide certified daily progress report / file movement register entries of the grievance submitted on ${currentDate} regarding ${categoryTitle}.
2. Please provide the names, designations, and official contact details of the officers who processed or are presently holding the said file.
3. If no action or FIR registration has been initiated within statutory timelines (immediate Zero FIR / 30 days under citizen charters), please state the recorded reasons as per official records.
4. Please furnish certified copies of all preliminary inquiry notes, memos, or communications dispatched to the concerned parties.

STATUTORY NOTICE UNDER SECTION 7(1) & SECTION 20:
As per Section 7(1) of the RTI Act 2005, this information is to be provided within 30 days. Note that Section 20 stipulates a personal financial penalty of ₹250 per day (up to ₹25,000) on the Public Information Officer for willful default or unwarranted delay.

Enclosure: Application fee of ₹10/- (paid via Court Fee Stamp / Postal Order / UPI Portal).

Yours faithfully,
${complainantName}
Address / Jurisdiction: ${jurisdiction.city}, ${jurisdiction.state}
Date: ${currentDate}`;

  return {
    refCode,
    complaintDraft,
    rtiDraft,
    jurisdiction
  };
}
