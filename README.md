# RIGHTS QUEST — Techfest "Campus to Cloud" AWS Hackathon (IIT Bombay)

> **Empowering citizens across India with constitutional awareness, statutory protections, and actionable grievance roadmaps.**

---

## 🏛️ Project Summary

**Rights Quest** is a legal and constitutional awareness platform designed to assist people facing harassment, misconduct, or injustice in India. 

The platform features two distinct user journeys:
1. **Mode A (Learn Normally):** For users in distress or looking for fast, structured legal information across 7 critical dimensions with verified government portals and instant formal complaint templates.
2. **Mode B (Enter The Rights Quest):** A 5-stage interactive, story-driven game with animated environments, fictional scenarios, realistic decision branches, a complaint preparation desk, and an action roadmap.
3. **Emergency Crisis Hub:** Direct one-click access to Indian national emergency services (112, 1098, 1091, 1930, 1800-180-5522).

---

## 🚀 Beginner Quick-Start Guide (Run on Localhost)

If you are new to coding, follow these simple steps to run the website on your laptop:

### Step 1: Open Terminal / Command Prompt
- On Windows, press the `Win` key, type **PowerShell** or **Command Prompt**, and press `Enter`.

### Step 2: Navigate to the Project Folder
Type the following command and press `Enter`:
```bash
cd "C:\Users\umral\.gemini\antigravity\scratch\rights-quest"
```

### Step 3: Start the Local Development Server
Type:
```bash
npm run dev
```

### Step 4: Open in Your Browser
Once the terminal displays:
```
  VITE v5.4.11  ready in ... ms

  ➜  Local:   http://localhost:5173/
```
Open your web browser (Chrome, Edge, or Brave) and visit:
👉 **[http://localhost:5173](http://localhost:5173)**

---

## 🎮 How to Test the Main Features

### 1. Test Mode Selection:
- Click the main glowing button: **"Are you facing any issues?"**
- You will see the two large cards:
  - **Option A:** "Get Help — What Should I Do Next?"
  - **Option B:** "Enter The Rights Quest"

### 2. Test The Interactive 5-Stage Story Game (Mode B):
- Click **"Enter The Rights Quest"**.
- Select **"College Bullying & Ragging"** (or Police Misconduct / Govt Misconduct).
- **Stage 1 (The Story):** Meet Aarav, inspect the hostel corridor incident narrative, and click on material facts.
- **Stage 2 (The Law):** Switch between **Section A (Your Rights & Protections)** and **Section B (Rules/Laws Violated)**.
- **Stage 3 (Choose Your Path):** Explore the 3 branching routes and learn the legal pros and cons of each choice.
- **Stage 4 (Build Your Case):** Select authorities, review timeline events, toggle evidence items, and generate a printable formal complaint draft.
- **Stage 5 (Action Roadmap):** View the illuminated journey map, check off completed milestones, and click **Print / Save Roadmap PDF**.

### 3. Test Direct Help (Mode A):
- Click **"Get Help Directly"** in the top navigation bar.
- Choose any category (e.g., Police Misconduct or Workplace Bullying).
- Review all 7 structured sections with verified Indian laws (CrPC/BNSS, IPC/BNS, POSH Act, RTI Act).
- Click **"Copy Draft"** to copy the ready-to-use representation letter.

### 4. Test Immediate Emergency Hub:
- Click the red **"Get Help Now"** button in the navbar.
- Verify that 112, 1098, 1091, 1930, and 1800-180-5522 are accessible immediately without needing to play the game.

### 5. Test Grammar Assistant ("Other" Category):
- Select **"Other — Describe your issue"**.
- Enter a short sentence with typing shortcuts (e.g., `i went to tehsil office for rti`).
- Click **"Fix Spelling & Grammar"** to review the side-by-side comparison preserving your facts.

---

## ☁️ AWS Cloud Integration (Campus to Cloud)

The frontend is completely decoupled from the backend and configured in **one single file**:

📁 `src/config/awsConfig.js`

```javascript
export const AWS_CONFIG = {
  // 1. Set to true once your AWS Lambda Function is deployed:
  isLiveAwsEnabled: false,

  // 2. AWS Region (Mumbai is closest to IIT Bombay):
  region: "ap-south-1",

  // 3. Your AWS Lambda Function URL or API Gateway URL:
  lambdaEndpoint: "https://your-api-id.lambda-url.ap-south-1.on.aws",

  // 4. DynamoDB Table for anonymous progress:
  dynamoDbTable: "RightsQuest_AnonymousSessions"
};
```

When `isLiveAwsEnabled` is `false`, the platform automatically uses a realistic local mock (`src/services/mockAwsService.js`) with persistent storage and realistic server latency, ensuring full offline functionality.

### Deploying on AWS Amplify:
1. Push this project to GitHub.
2. In the AWS Management Console, go to **AWS Amplify Hosting**.
3. Select your repository and branch.
4. Amplify will automatically detect Vite and run `npm run build`.

---

## 📁 Project File Structure

```
rights-quest/
├── index.html                   # HTML entry point with Google Fonts (Outfit & Plus Jakarta Sans)
├── package.json                 # Dependencies (React 18, Tailwind, Lucide Icons)
├── tailwind.config.js           # Theme configuration (Navy, Blue, Purple & Glowing effects)
├── vite.config.js               # Vite builder configuration
├── src/
│   ├── main.jsx                 # React root mount
│   ├── App.jsx                  # Main view coordinator & state manager
│   ├── index.css                # Global Tailwind CSS and glassmorphism styling
│   ├── config/
│   │   └── awsConfig.js         # Single AWS backend configuration file
│   ├── services/
│   │   └── mockAwsService.js    # Local AWS Lambda & DynamoDB mock layer
│   ├── data/
│   │   ├── categories.js        # 9 issue categories & national emergency lines
│   │   ├── scenarios.js         # 3 rich fictional scenarios for Mode B
│   │   └── legalArticles.js     # Structured Indian legal guides for Mode A
│   └── components/
│       ├── Navbar.jsx           # Top header with emergency callout
│       ├── Footer.jsx           # Legal disclaimer & national resources
│       ├── DisclaimerBanner.jsx # Zero-data privacy guarantee banner
│       ├── HomeHero.jsx         # Hero section with primary CTA
│       ├── ModeSelector.jsx     # Option A vs Option B selection cards
│       ├── CategoryPicker.jsx   # 9 selectable categories & "Other" input
│       ├── GrammarModal.jsx     # Spelling & grammar review modal
│       ├── EmergencyModal.jsx   # 24x7 Emergency Helplines modal
│       ├── ModeA/
│       │   └── LearnNormally.jsx # 7-part structured legal reference & draft generator
│       └── ModeB/
│           ├── QuestGame.jsx        # Stage coordinator (1 to 5) & AWS session sync
│           ├── StageProgressNav.jsx # Connected 5-stage progress indicator
│           ├── Stage1Story.jsx      # Stage 1: Incident narrative & fact cards
│           ├── Stage2Rights.jsx     # Stage 2: Section A (Rights) & Section B (Violations)
│           ├── Stage3ChoosePath.jsx # Stage 3: Branching decision pathways
│           ├── Stage4BuildCase.jsx  # Stage 4: Interactive complaint desk & draft generator
│           └── Stage5Roadmap.jsx    # Stage 5: Connected milestone roadmap & celebration
```

---

## ⚖️ Legal & Privacy Disclaimer

*Rights Quest* is an educational technology demonstration for the Techfest "Campus to Cloud" AWS Hackathon at IIT Bombay. It provides general information based on public statutes, Supreme Court guidelines, and university regulations. It does **not** provide formal legal counsel or advocate-client representation. The platform operates on a **zero-data privacy** principle: no personal identities, addresses, phone numbers, or passwords are requested or stored.
