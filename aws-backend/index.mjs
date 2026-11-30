let BedrockRuntimeClient, ConverseCommand;
try {
  const bedrockPkg = await import("@aws-sdk/client-bedrock-runtime");
  BedrockRuntimeClient = bedrockPkg.BedrockRuntimeClient;
  ConverseCommand = bedrockPkg.ConverseCommand;
} catch (e) {
  console.warn("[Bedrock Import Notice]:", e.message);
}

const REGION = process.env.AWS_REGION || "ap-south-1";

export const handler = async (event) => {
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Requested-With"
  };

  if (event.requestContext?.http?.method === "OPTIONS" || event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: JSON.stringify({ message: "OK" }) };
  }

  let body = {};
  try {
    body = event.body ? (typeof event.body === "string" ? JSON.parse(event.body) : event.body) : {};
  } catch {
    body = {};
  }

  const action = body.action || "HEALTH_CHECK";

  if (action === "ANALYZE_SITUATION") {
    const situation = (body.situation || body.situationText || "").trim();
    const state = body.state || "Maharashtra";

    if (!situation) {
      return { statusCode: 200, headers, body: JSON.stringify({ ok: false, error: "Empty situation" }) };
    }

    if (BedrockRuntimeClient && ConverseCommand) {
      const client = new BedrockRuntimeClient({ region: REGION });
      const systemPrompt = `You are Rights Quest's expert Indian constitutional and statutory legal advisor.
Analyze the user's real-world incident in ${state}, India strictly under verified Indian laws:
- Bharatiya Nyaya Sanhita, 2023 (BNS 2023)
- Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS 2023)
- Bharatiya Sakshya Adhiniyam, 2023 (BSA 2023)
- Constitution of India
- Special Acts (Protection of Women from Domestic Violence Act 2005, POSH Act 2013, IT Act 2000, Consumer Protection Act 2019, Prevention of Cruelty to Animals Act 1960, etc.)

STRICT RULES:
1. Tailor EVERY SINGLE FIELD (title, summary, constitutionalProtections, violatedStatutes, authorities, evidenceChecklist, complaintDraft, rtiDraft, questStages) specifically to the exact facts described by the user.
2. NEVER mention SC/ST Act, Caste Discrimination, or College Ragging unless the user explicitly mentions caste/religion/disability discrimination or college ragging.
3. Return ONLY valid raw JSON with NO markdown backticks or extra text.`;

      const userPrompt = `Incident in ${state}, India: "${situation}".
Return ONLY a valid JSON object matching this exact structure:
{
  "title": "Specific Legal Title for this exact incident",
  "summary": "2-3 sentence plain-English legal summary tailored strictly to this incident",
  "badge": "Primary governing Indian laws (e.g., PWDVA 2005 & BNS Sec. 85)",
  "domain": "general_civic_grievance",
  "constitutionalProtections": [
    { "id": "art-21", "title": "Article 21 — Right to Life, Dignity & Personal Security", "type": "Fundamental Right", "explanation": "Exact explanation for this incident." },
    { "id": "art-14", "title": "Article 14 — Equality Before Law & State Protection", "type": "Fundamental Right", "explanation": "Exact explanation for this incident." }
  ],
  "violatedStatutes": [
    { "id": "statute-1", "title": "Exact Indian Act & Section 1", "type": "Criminal / Special Law", "explanation": "How it applies to this incident." },
    { "id": "bnss-173", "title": "BNSS 2023 Section 173 — Mandatory Registration of Zero FIR", "type": "Criminal Procedure", "explanation": "Mandatory police FIR duty." }
  ],
  "authorities": [
    { "name": "Primary Competent Authority 1", "role": "Immediate Enforcement", "action": "Exact step to take." },
    { "name": "Secondary Authority / Helpline 2", "role": "Support & Escalation", "action": "Exact step to take." }
  ],
  "evidenceChecklist": [
    "Specific evidence item 1",
    "Specific evidence item 2",
    "Specific evidence item 3",
    "Specific evidence item 4",
    "Specific evidence item 5"
  ],
  "helplines": [
    { "name": "National Emergency Helpline", "number": "112", "highlight": "crimson" }
  ],
  "complaintDraft": "Complete formal written complaint letter tailored 100% to this incident",
  "rtiDraft": "Complete Section 6(1) RTI application tailored 100% to this incident",
  "questStages": {
    "title": "Quest Title for this incident",
    "subtitle": "Location & Governing Law",
    "environment": "police",
    "protagonist": { "name": "Aggrieved Citizen", "role": "Complainant", "variant": "citizen_female" },
    "antagonist": { "name": "Respondent / Defaulting Authority", "role": "Opposing Party", "variant": "police_officer" },
    "statutesSummary": ["Primary Statute 1", "Primary Statute 2"]
  }
}`;

      // Models natively supported in ap-south-1 (Mumbai)
      const candidateModels = [
        process.env.BEDROCK_MODEL_ID,
        "anthropic.claude-3-haiku-20240307-v1:0",
        "anthropic.claude-3-sonnet-20240229-v1:0",
        "meta.llama3-8b-instruct-v1:0",
        "amazon.titan-text-express-v1"
      ].filter(Boolean);

      for (const modelId of candidateModels) {
        try {
          const command = new ConverseCommand({
            modelId,
            messages: [{ role: "user", content: [{ text: userPrompt }] }],
            system: [{ text: systemPrompt }],
            inferenceConfig: { maxTokens: 2500, temperature: 0.1 }
          });
          const response = await client.send(command);
          const rawText = response.output?.message?.content?.[0]?.text || "";
          const cleanJsonText = rawText.replace(/```json\s*/gi, "").replace(/```\s*/g, "").trim();
          const jsonMatch = cleanJsonText.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            return {
              statusCode: 200,
              headers,
              body: JSON.stringify({ ok: true, data: parsed, source: `bedrock:${modelId}` })
            };
          }
        } catch (err) {
          console.warn(`[Model ${modelId} skipped]:`, err.message);
        }
      }
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ ok: false, error: "No Bedrock model responded in region " + REGION })
    };
  }

  return {
    statusCode: 200,
    headers,
    body: JSON.stringify({ status: "ONLINE", service: "RightsQuest-AWS-Lambda-Backend", region: REGION })
  };
};
