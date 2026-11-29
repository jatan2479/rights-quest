/**
 * LIVE CLIENT-SIDE PII PRIVACY SCRUBBER
 * -----------------------------------------------------------------
 * Detects and redacts personal identifiers (Phone, Email, Aadhaar)
 * entirely inside the user's browser before any text is processed.
 */

export function scrubPII(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    return {
      scrubbedText: '',
      hasRedacted: false,
      redactedCounts: { phone: 0, email: 0, aadhaar: 0 },
      totalRedacted: 0
    };
  }

  let scrubbed = rawText;
  let phoneCount = 0;
  let emailCount = 0;
  let aadhaarCount = 0;

  // 1. Email Regex
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/gi;
  scrubbed = scrubbed.replace(emailRegex, () => {
    emailCount++;
    return '[REDACTED_EMAIL]';
  });

  // 2. Aadhaar Regex: 12 digits, often formatted as 4-4-4 (e.g., 2345 6789 0123 or 2345-6789-0123)
  const aadhaarRegex = /\b[2-9]\d{3}[\s-]?\d{4}[\s-]?\d{4}\b/g;
  scrubbed = scrubbed.replace(aadhaarRegex, (match) => {
    // Exclude simple years or sequential dummy text
    const digitsOnly = match.replace(/\D/g, '');
    if (digitsOnly.length === 12) {
      aadhaarCount++;
      return '[REDACTED_AADHAAR]';
    }
    return match;
  });

  // 3. Indian Phone Numbers Regex:
  // Starts with +91, 91, 0, or 6-9, followed by 10 digits with optional spaces/hyphens
  const phoneRegex = /(?:\+?91[\s-]?)?(?:0)?[6-9]\d{4}[\s-]?\d{5}\b/g;
  scrubbed = scrubbed.replace(phoneRegex, () => {
    phoneCount++;
    return '[REDACTED_PHONE]';
  });

  const totalRedacted = phoneCount + emailCount + aadhaarCount;

  return {
    scrubbedText: scrubbed,
    hasRedacted: totalRedacted > 0,
    redactedCounts: {
      phone: phoneCount,
      email: emailCount,
      aadhaar: aadhaarCount
    },
    totalRedacted
  };
}
