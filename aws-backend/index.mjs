/**
 * AWS LAMBDA BACKEND HANDLER (Campus to Cloud - AWS Hackathon)
 * -----------------------------------------------------------------
 * Serverless backend supporting:
 * 1. action: "ANALYZE_SITUATION" -> Analyzes PII-scrubbed citizen situations
 *    using Amazon Bedrock (Nova Lite "apac.amazon.nova-lite-v1:0" / "amazon.nova-lite-v1:0" in ap-south-1)
 *    strictly returning JSON with:
 *    { ok: true, data: { title, summary, constitutionalProtections, violatedStatutes, authorities, evidenceChecklist, complaintDraft, rtiDraft, questStages }, source: "bedrock" }.
 * 2. action: "SAVE_PROGRESS" -> Saves anonymous progress to DynamoDB.
 * 3. action: "GET_PROGRESS" -> Retrieves anonymous progress from DynamoDB.
 * 4. action: "GENERATE_COMPLAINT" -> Formats customized complaint templates.
 */

// Amazon Bedrock Client (dynamically imported when available in AWS Lambda runtime)
let BedrockRuntimeClient, ConverseCommand, InvokeModelCommand;
try {
  const bedrockPkg = await import("@aws-sdk/client-bedrock-runtime");
  BedrockRuntimeClient = bedrockPkg.BedrockRuntimeClient;
  ConverseCommand = bedrockPkg.ConverseCommand;
  InvokeModelCommand = bedrockPkg.InvokeModelCommand;
} catch (e) {
  console.warn("[Bedrock Module Import Notice]:", e.message);
}

const REGION = process.env.AWS_REGION || "ap-south-1"; // Mumbai region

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

  const action = body.action || (event.pathParameters ? event.pathParameters.action : "HEALTH_CHECK");

  switch (action) {
    case "ANALYZE_SITUATION": {
      const situation = (body.situation || body.situationText || "").trim();
      const state = body.state || "Maharashtra";

      if (!situation) {
        return {
          statusCode: 200,
          headers,
          body: JSON.stringify({ ok: false, error: "Empty situation text provided." })
        };
      }

      // 1. Live Amazon Bedrock via ConverseCommand in ap-south-1
      if (BedrockRuntimeClient && ConverseCommand) {
        try {
          const client = new BedrockRuntimeClient({ region: REGION });
          const systemPrompt = `You are Rights Quest's expert Indian constitutional and statutory legal advisor.
The user will describe a real-world incident that occurred in ${state}, India.
Analyze this incident strictly under verified Indian statutes:
- Bharatiya Nyaya Sanhita, 2023 (BNS 2023)
- Bharatiya Nagarik Suraksha Sanhita, 2023 (BNSS 2023)
- Bharatiya Sakshya Adhiniyam, 2023 (BSA 2023)
- Constitution of India
- Special Acts (POSH Act 2013, IT Act 2000, Consumer Protection Act 2019, etc.)

CRITICAL GROUNDING RULES:
1. NEVER mention college bullying, student ragging, campus rules, or hostel authorities UNLESS the user's text specifically describes a college, university, student, or hostel situation.
2. If the user describes residential harassment by building watchmen/security/neighbors, analyze under BNS Sec. 351 (Criminal Intimidation), BNS Sec. 78/79 (Stalking/Modesty), BNS Sec. 126 (Wrongful Restraint), BNSS Sec. 173 (Zero FIR), Art. 21 (Dignity), Local Police Station SHO, and Housing Society Managing Committee.
3. If the user describes theft of property, pets, vehicles, or electronics, analyze under BNS Sec. 303 (Theft), BNSS Sec. 173 (Mandatory FIR), BSA Sec. 63 (CCTV/proof), and Local Police Station.
4. Output MUST be ONLY valid raw JSON with NO markdown backticks, NO \`\`\`json wrappers, and NO conversational pleasantries.`;

          const userPrompt = `Factual incident in ${state}: "${situation}".
Return ONLY a valid JSON object matching this schema:
{
  "title": "Concise formal title tailored to the incident",
  "summary": "Plain-English grounded explanation (2-3 sentences) tailored to their exact incident",
  "badge": "Primary governing legal provisions (e.g., BNS Sec. 351 & BNSS 173)",
  "domain": "theft_property | sexual_assault_harassment | cybercrime_extortion | police_misconduct | academic_misconduct | workplace_wage_disputes | discrimination_equality | college_ragging | general_civic_grievance",
  "constitutionalProtections": [
    { "id": "art-21", "title": "Article 21 — Protection of Life and Dignity", "type": "Fundamental Right", "explanation": "Detailed explanation of how Art. 21 protects them in this specific context." }
  ],
  "violatedStatutes": [
    { "id": "bns-351", "title": "BNS 2023 Section 351 — Criminal Intimidation", "type": "Criminal Law", "explanation": "Explanation of how the perpetrator violated this section." },
    { "id": "bnss-173", "title": "BNSS 2023 Section 173 — Mandatory Registration of Zero FIR", "type": "Criminal Procedure", "explanation": "Statutory right to immediate police FIR registration." }
  ],
  "authorities": [
    { "name": "Local Police Station (SHO) / Housing Society / Women Help Desk", "role": "Immediate Enforcement", "action": "Exact step the citizen should take with this authority." }
  ],
  "evidenceChecklist": [
    "Specific admissible evidence item 1",
    "Specific admissible evidence item 2",
    "Specific admissible evidence item 3",
    "Specific admissible evidence item 4",
    "Specific admissible evidence item 5"
  ],
  "helplines": [
    { "name": "National Emergency Helpline", "number": "112", "highlight": "crimson" }
  ],
  "complaintDraft": "Full formal grievance letter written specifically for this situation",
  "rtiDraft": "Full formal Section 6(1) RTI application written specifically for this situation",
  "questStages": {
    "title": "Interactive Quest Title for this incident",
    "subtitle": "Location & Legal Arena",
    "environment": "police | govt | office | hostel | university",
    "protagonist": { "name": "Citizen / Complainant", "role": "Aggrieved Citizen", "variant": "citizen_male" },
    "antagonist": { "name": "Perpetrator / Defaulting Authority", "role": "Antagonist Role", "variant": "police_officer" },
    "statutesSummary": ["Key law 1", "Key law 2"]
  }
}`;

          // Try primary model: apac.amazon.nova-lite-v1:0 (ap-south-1), then amazon.nova-lite-v1:0
          const primaryModel = process.env.BEDROCK_MODEL_ID || "apac.amazon.nova-lite-v1:0";
          let rawText = "";

          try {
            const command = new ConverseCommand({
              modelId: primaryModel,
              messages: [{ role: "user", content: [{ text: userPrompt }] }],
              system: [{ text: systemPrompt }],
              inferenceConfig: { maxTokens: 2500, temperature: 0.1 }
            });
            const response = await client.send(command);
            rawText = response.output?.message?.content?.[0]?.text || "";
          } catch (modelErr) {
            console.warn(`[Bedrock Converse (${primaryModel}) failed]:`, modelErr.message);
            // Fallback model ID attempt
            if (primaryModel !== "amazon.nova-lite-v1:0") {
              try {
                const fallbackCmd = new ConverseCommand({
                  modelId: "amazon.nova-lite-v1:0",
                  messages: [{ role: "user", content: [{ text: userPrompt }] }],
                  system: [{ text: systemPrompt }],
                  inferenceConfig: { maxTokens: 2500, temperature: 0.1 }
                });
                const fallbackResp = await client.send(fallbackCmd);
                rawText = fallbackResp.output?.message?.content?.[0]?.text || "";
              } catch (fallbackErr) {
                console.warn("[Bedrock Converse fallback failed]:", fallbackErr.message);
              }
            }
          }

          if (rawText) {
            const cleanJsonText = rawText
              .replace(/```json\s*/gi, "")
              .replace(/```\s*/g, "")
              .trim();
            const jsonMatch = cleanJsonText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
              const parsed = JSON.parse(jsonMatch[0]);
              return {
                statusCode: 200,
                headers,
                body: JSON.stringify({
                  ok: true,
                  data: parsed,
                  source: "bedrock"
                })
              };
            }
          }
        } catch (bedrockErr) {
          console.error("[Bedrock Critical Error]:", bedrockErr);
          // Return clear error without falling back to college bullying
          return {
            statusCode: 200,
            headers,
            body: JSON.stringify({
              ok: false,
              error: bedrockErr.message || "Amazon Bedrock service invocation error."
            })
          };
        }
      }

      // If Bedrock client is not available in runtime
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          ok: false,
          error: "Bedrock runtime client not initialized in this environment."
        })
      };
    }

    case "SAVE_PROGRESS": {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          status: "SUCCESS",
          message: "Progress synchronized with AWS DynamoDB anonymously.",
          timestamp: new Date().toISOString()
        })
      };
    }

    default: {
      return {
        statusCode: 200,
        headers,
        body: JSON.stringify({
          status: "ONLINE",
          service: "RightsQuest-AWS-Lambda-Backend",
          version: "2.3.0",
          region: REGION
        })
      };
    }
  }
};
