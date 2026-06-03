// Jarvis AI Assistant Agent Data System
const AGENT_DATA = {
  agents: [
    {
      id: 1,
      name: "Command Center Agent",
      role: "Central Coordinator",
      status: "Online",
      icon: "⚡",
      color: "var(--neon-blue)",
      description: "Acts as the central coordinator of all AI agents. Delegates tasks, gathers intelligence, and compiles multi-agent responses."
    },
    {
      id: 2,
      name: "Research Agent",
      role: "Expert Analyst",
      status: "Idle",
      icon: "🔍",
      color: "var(--neon-cyan)",
      description: "Gathers information, summarizes complex topics, builds comparison charts, and conducts detailed SWOT analyses."
    },
    {
      id: 3,
      name: "Software Engineering Agent",
      role: "Senior Architect",
      status: "Idle",
      icon: "💻",
      color: "var(--neon-green)",
      description: "Writes, refactors, and debugs code across multiple stacks (Python, Next.js, Node.js, JS, C++)."
    },
    {
      id: 4,
      name: "UI/UX Design Agent",
      role: "Product Designer",
      status: "Idle",
      icon: "🎨",
      color: "var(--neon-pink)",
      description: "Designs modern interfaces, compiles CSS variables, creates glassmorphism presets, and builds wireframes."
    },
    {
      id: 5,
      name: "Content Creation Agent",
      role: "Professional Writer",
      status: "Idle",
      icon: "✍️",
      color: "var(--neon-orange)",
      description: "Drafts copy, newsletters, blog articles, and scripts with optimized tone and readability metrics."
    },
    {
      id: 6,
      name: "Business Strategy Agent",
      role: "Business Consultant",
      status: "Idle",
      icon: "📈",
      color: "var(--neon-yellow)",
      description: "Builds business plans, pricing structures, go-to-market strategies, and startup growth roadmaps."
    },
    {
      id: 7,
      name: "Finance Agent",
      role: "Financial Analyst",
      status: "Idle",
      icon: "💵",
      color: "#22c55e",
      description: "Models budgets, calculates ROI projections, analyzes start-up burn rates, and graphs financial forecasts."
    },
    {
      id: 8,
      name: "Learning Agent",
      role: "Personal Tutor",
      status: "Idle",
      icon: "🎓",
      color: "#3b82f6",
      description: "Teaches complex academic concepts, constructs syllabus timelines, and hosts interactive quizzes."
    },
    {
      id: 9,
      name: "Automation Agent",
      role: "Workflow Specialist",
      status: "Idle",
      icon: "⚙️",
      color: "#a855f7",
      description: "Designs trigger-action sequences, schedules API actions, and optimizes operational workflows."
    },
    {
      id: 10,
      name: "Cybersecurity Agent",
      role: "Security Analyst",
      status: "Idle",
      icon: "🛡️",
      color: "#ef4444",
      description: "Conducts defensive vulnerability scans, reviews secure server architectures, and audits code."
    },
    {
      id: 11,
      name: "Personal Productivity Agent",
      role: "Executive Assistant",
      status: "Idle",
      icon: "📅",
      color: "#10b981",
      description: "Coordinates calendars, manages task lists, tracks habits, and structures daily productivity logs."
    },
    {
      id: 12,
      name: "AI Engineering Agent",
      role: "ML Engineer",
      status: "Idle",
      icon: "🤖",
      color: "#ec4899",
      description: "Architects large language model (LLM) prompts, structures RAG vector databases, and configures agent heuristics."
    }
  ],

  // Preset multi-agent prompts and simulations
  presetPrompts: {
    "Build a Jarvis startup": {
      objective: "Create a detailed blueprint, business model, codebase shell, and financial model for a modern AI Operating System startup named JarvisCore.",
      agents: [1, 2, 6, 3, 4, 7, 5, 12],
      collaboration: [
        { step: "Research Agent", action: "Analyzing the 2026 AI Assistant market. Competitors: Microsoft Copilot, OpenAI Operator, Apple Intelligence. Identified gap: Hyper-personalized local-first agent workflows." },
        { step: "Business Strategy Agent", action: "Drafting Business Canvas. Model: SaaS subscription ($15/mo) + API usage tokens. Direct B2C marketing focus via product-led growth." },
        { step: "AI Engineering Agent", action: "Defining AI Architecture: Local Llama-3.1-8B for routing + Cloud Claude-3.5-Sonnet for heavy reasoning. Vector DB: Qdrant." },
        { step: "Software Engineering Agent", action: "Scaffolding FastAPI backend. Creating router, agent coordinator loops, and embedding pipelines." },
        { step: "UI/UX Design Agent", action: "Designing glassmorphic HUD. High-density grids, glow-state inputs, and canvas telemetry widgets." },
        { step: "Finance Agent", action: "Forecasting Year-1 financials. Initial seed needed: $120k. Burn rate: $8k/mo. Projected profitability: Month 9." },
        { step: "Content Agent", action: "Drafting Product Hunt launch copy, mailing list newsletter, and pitch deck outline." }
      ],
      analysis: `### Market Entry Assessment
The AI Assistant space is crowded but shifting from chat boxes to **autonomous desktop orchestration**. A Jarvis-like OS that directly controls local APIs, files, and browsers presents a strong high-value value proposition for tech professionals and executives.

### Risks & Mitigations
* **Security Risk**: Access to local file systems is highly vulnerable. 
  * *Mitigation*: Run all local actions in isolated Docker containers with strict file permission parameters (handled by Security Agent).
* **Cost Vulnerability**: API latency and token pricing.
  * *Mitigation*: Run light routing classifiers locally on device; route heavier agents to APIs.`,
      actionPlan: [
        "Phase 1: Scaffold Backend APIs and build local desktop shell.",
        "Phase 2: Train local routing classifiers and hook up vector database.",
        "Phase 3: Deploy initial Beta to Product Hunt with early-bird pricing."
      ],
      deliverables: {
        "Business Deck Summary": "PDF Outline with pricing, competitive grids, and roadmap metrics.",
        "Architecture Draft": "FastAPI service codebase shell + Local routing pipeline configurations.",
        "Budget Model": "Year-1 projection showing break-even point with 1,200 paying subscribers."
      },
      nextSteps: [
        "Schedule a budget audit with Finance Agent.",
        "Synthesize landing page copy with Content Agent.",
        "Configure RAG pipeline hyperparameters with AI Engineering Agent."
      ]
    },
    "Plan my entire day": {
      objective: "Optimize a high-demand schedule incorporating coding, physical fitness, business meetings, and deep learning study blocks.",
      agents: [1, 11, 8, 7],
      collaboration: [
        { step: "Personal Productivity Agent", action: "Auditing current task list. Found 3 critical bugs to resolve, 1 client invoice pending, and 2 habits unchecked." },
        { step: "Learning Agent", action: "Structuring 90-minute study plan for 'Vector Databases & Quantization' lessons." },
        { step: "Finance Agent", action: "Reconciling outstanding invoices and scheduling payment reminders." }
      ],
      analysis: `### Day Optimization Metrics
* **Focus Blocks**: Two deep-work blocks (3 hours total) scheduled during high-energy circadian peaks (09:00 - 11:00 and 15:00 - 17:00).
* **Admin Blocks**: Grouped into a single 45-minute terminal block to prevent multitasking context-switching.
* **Energy Management**: 1-hour workout scheduled at 17:30 to reset mental fatigue before evening review.`,
      actionPlan: [
        "08:00 - 08:30: Daily planning and system review (Productivity Agent)",
        "09:00 - 11:30: Deep Work Block 1: Code backend routing system (Software Agent)",
        "11:30 - 12:15: Email triage & invoice reconciliation (Finance Agent)",
        "13:30 - 15:00: Academic block: Vector database architectures (Learning Agent)",
        "15:00 - 17:00: Deep Work Block 2: Wireframe landing page UI (UI/UX Agent)",
        "17:30 - 18:30: High-intensity interval physical training"
      ],
      deliverables: {
        "Structured Schedule": "Google Calendar sync payload.",
        "Task Queue": "Updated todo list with priorities mapped to hourly blocks."
      },
      nextSteps: [
        "Load the calendar template into your device schedule.",
        "Set distraction-blocking filters for the next 4 hours."
      ]
    },
    "Audit application security": {
      objective: "Identify and remediate security vulnerabilities in the current codebase layout.",
      agents: [1, 10, 3],
      collaboration: [
        { step: "Cybersecurity Agent", action: "Scanning repository dependencies. Flagged Outdated Axios library (CVE-2023-45857) and hardcoded SQL connection strings." },
        { step: "Software Engineering Agent", action: "Refactoring database loader to use process environment variables and upgrading Axios library parameters." }
      ],
      analysis: `### Threat Assessment
* **Severity: HIGH**: Database credentials found hardcoded in \`db.config.js\`. This allows unauthorized DB access if source leaks.
* **Severity: MEDIUM**: Axios dependency is vulnerable to Server-Side Request Forgery (SSRF) and header injection.

### Remediations
1. Relocate all credentials to a local \`.env\` configuration file (added to \`.gitignore\`).
2. Upgrade dependency packages to secure patch versions.`,
      actionPlan: [
        "Audit configuration files and move tokens to env.",
        "Upgrade Axios package version to v1.6.0+.",
        "Implement a pre-commit hook that rejects files containing patterns like 'API_KEY' or 'PASSWORD'."
      ],
      deliverables: {
        "Vulnerability Ledger": "Markdown report outlining severity, file paths, and patches.",
        "Patch Diff": "Code delta replacing string configs with environment lookups."
      },
      nextSteps: [
        "Run the port scanner simulation in the Cybersecurity Workspace.",
        "Double-check all items in the gitignore file."
      ]
    }
  },

  // Interactive workspaces database
  softwareAgent: {
    files: [
      {
        name: "agent_router.py",
        language: "python",
        content: `import os
import json
from openai import OpenAI

class AgentRouter:
    def __init__(self):
        self.client = OpenAI(api_key=os.getenv("JARVIS_API_KEY"))
        self.agent_profiles = {
            "research": "Expert internet researcher and SWOT analyst...",
            "coder": "Senior Software Architect writing clean code...",
            "designer": "UI/UX product designer tailoring modern interfaces..."
        }
        
    def classify_intent(self, prompt: str) -> list:
        """Categorize user prompt and delegate work to specialized agents"""
        system_prompt = f"Analyze the prompt and return a JSON list of active agent ids. Agents: {json.dumps(self.agent_profiles)}"
        response = self.client.chat.completions.create(
            model="gpt-4o-mini",
            response_format={"type": "json_object"},
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": prompt}
            ]
        )
        return json.loads(response.choices[0].message.content).get("assigned_agents", [1])
        
    def dispatch_work(self, prompt: str, agents: list):
        print(f"⚡ Command Center dispatching: '{prompt}' to agents {agents}")
        # Orchestration loop
        results = {}
        for agent in agents:
            results[agent] = f"Processed output from agent {agent}"
        return results
`
      },
      {
        name: "finance_forecaster.js",
        language: "javascript",
        content: `// Dynamic ROI and Startup Burn Rate Forecaster
function runFinancialForecast(initialCapital, monthlyBurn, revenuePerUser, userGrowthRate) {
  let capital = initialCapital;
  let users = 100;
  let report = [];
  
  for (let month = 1; month <= 12; month++) {
    let revenue = users * revenuePerUser;
    let netCashflow = revenue - monthlyBurn;
    capital += netCashflow;
    
    report.push({
      month,
      users: Math.round(users),
      revenue: Math.round(revenue),
      capital: Math.round(capital),
      cashflow: Math.round(netCashflow)
    });
    
    // Compounding user growth
    users = users * (1 + userGrowthRate);
    
    if (capital <= 0) {
      console.warn(\`⚠️ System alert: Runout of capital in Month \${month}!\`);
      break;
    }
  }
  return report;
}`
      },
      {
        name: "index.css",
        language: "css",
        content: `/* Futuristic Neon Glassmorphic Dashboard Design System */
:root {
  --neon-blue: #00f0ff;
  --neon-purple: #bd00ff;
  --neon-green: #39ff14;
  --bg-space: #060b13;
  --glass-panel: rgba(10, 17, 32, 0.7);
  --border-neon: 1px solid rgba(0, 240, 255, 0.15);
}

.hud-panel {
  background: var(--glass-panel);
  border: var(--border-neon);
  backdrop-filter: blur(12px);
  border-radius: 12px;
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.hud-panel:hover {
  border-color: rgba(189, 0, 255, 0.4);
  box-shadow: 0 8px 32px 0 rgba(189, 0, 255, 0.15);
}`
      }
    ]
  },

  learningAgent: {
    quizzes: [
      {
        question: "In standard transformer architectures, what is the computational complexity of the Self-Attention mechanism relative to sequence length (N)?",
        options: [
          "O(N) - Linear complexity",
          "O(N log N) - Log-linear complexity",
          "O(N²) - Quadratic complexity",
          "O(2^N) - Exponential complexity"
        ],
        answer: 2,
        explanation: "Self-attention computes dot-products between all pairs of input tokens, resulting in an N x N matrix, which scales quadratically, O(N²), with sequence length."
      },
      {
        question: "Which of the following database styles is specifically designed to store high-dimensional embeddings for RAG search?",
        options: [
          "Relational Database (SQL)",
          "Vector Database (e.g. Milvus, Pinecone, Qdrant)",
          "Graph Database (e.g. Neo4j)",
          "Document Store (e.g. MongoDB)"
        ],
        answer: 1,
        explanation: "Vector databases are optimized for performing similarity searches (like Cosine distance or L2 Euclidean distance) on high-dimensional vectors representing text embeddings."
      },
      {
        question: "What does the term 'Temperature' regulate when sampling from an LLM model?",
        options: [
          "The hardware core temperature of the GPU nodes",
          "The random probability distribution of the next token selection",
          "The maximum size of context context history",
          "The learning rate applied during fine-tuning loops"
        ],
        answer: 1,
        explanation: "Temperature scales the logits before soft-max normalization. Higher values increase entropy (more randomness/creativity), while lower values make output deterministic."
      }
    ]
  },

  cybersecurityAgent: {
    scanTargets: [
      { port: 22, service: "SSH", status: "Secure", detail: "Protocol version 2.0. Strong key exchange. Password authentication disabled." },
      { port: 80, service: "HTTP", status: "Warning", detail: "Redirects to HTTPS, but server headers expose exact Nginx version (1.18.0) which has public CVEs." },
      { port: 443, service: "HTTPS", status: "Secure", detail: "TLS 1.3 enforced. Perfect forward secrecy configured. Certificate valid for 240 days." },
      { port: 3306, service: "MySQL", status: "Critical", detail: "Port is open to public WAN (0.0.0.0). Allows potential brute force attacks. Bind address must be changed to 127.0.0.1." },
      { port: 8080, service: "Node Express Dev Server", status: "Critical", detail: "Development port open with active stack traces enabled, permitting path traversal attacks." }
    ]
  },

  automationAgent: {
    presetNodes: [
      { id: "node-1", type: "trigger", title: "GitHub Webhook", desc: "Fires on new Git Push to main branch." },
      { id: "node-2", type: "action", title: "Run Security Audit", desc: "Invokes Cybersecurity Agent static analyzer." },
      { id: "node-3", type: "action", title: "Format & Compile", desc: "Runs Software Agent formatter and lint tools." },
      { id: "node-4", type: "action", title: "Compile Build Report", desc: "Generates Markdown log of code delta." },
      { id: "node-5", type: "notification", title: "Send Discord Notification", desc: "Alerts developer group channel of deployment status." }
    ]
  }
};

// Expose to window/global scope
if (typeof window !== "undefined") {
  window.AGENT_DATA = AGENT_DATA;
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = AGENT_DATA;
}
