// JARVIS SYSTEM ENGINE LOGIC
const API_BASE = 'http://localhost:5000/api';

document.addEventListener("DOMContentLoaded", () => {
  // Initialize dashboard
  initClock();
  initSystemLogs();
  initAgentRoster();
  initHologramCore();
  initWorkspaces();
});

// 1. CLOCK & TELEMETRY CLOCK
function initClock() {
  const clockEl = document.getElementById("clock-display");
  setInterval(() => {
    const now = new Date();
    let hrs = now.getHours();
    let mins = now.getMinutes();
    let secs = now.getSeconds();
    const ampm = hrs >= 12 ? 'PM' : 'AM';
    hrs = hrs % 12;
    hrs = hrs ? hrs : 12; // 0 becomes 12
    mins = mins < 10 ? '0' + mins : mins;
    secs = secs < 10 ? '0' + secs : secs;
    clockEl.textContent = `${hrs}:${mins}:${secs} ${ampm}`;
  }, 1000);
}

// 2. CONSOLE FEED SYSTEM
const logFeed = [];
function addLog(text, sender = "CommandCenter") {
  const feedEl = document.getElementById("terminal-feed-logs");
  if (!feedEl) return;

  const now = new Date();
  const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds().toString().padStart(2, '0')}`;
  
  const line = document.createElement("div");
  line.className = "terminal-line";
  line.innerHTML = `[${timeStr}] <span class="cyan-text">${sender}</span>: ${text}`;
  
  feedEl.appendChild(line);
  feedEl.scrollTop = feedEl.scrollHeight;

  // Cache logs
  logFeed.push({ time: timeStr, sender, text });
}

function initSystemLogs() {
  addLog("Primary diagnostics check... NOMINAL.");
  addLog("Secure firewalls active on port 443.");
  addLog("12 specialized agents synchronized.");
  addLog("Ready for operator instruction.");
  
  // Simulate minor status check telemetry periodically
  const statuses = [
    "CPU usage stabilized at 12.4%. Core temperature: 41.5°C.",
    "Synchronized vector store metrics. Index health: 100%.",
    "Optimizing agent response caching parameters.",
    "Refreshed threat prevention signatures.",
    "Productivity cache synced with client storage ledger.",
    "Uptime verified. Current latency is 24ms."
  ];
  
  setInterval(() => {
    const randomMsg = statuses[Math.floor(Math.random() * statuses.length)];
    addLog(randomMsg, "CoreTelemetry");
  }, 15000);
}

// 3. AGENT ROSTER SETUP
let currentActiveAgentId = 1;

function initAgentRoster() {
  const rosterEl = document.getElementById("agent-roster");
  rosterEl.innerHTML = "";

  AGENT_DATA.agents.forEach(agent => {
    const item = document.createElement("div");
    item.className = `agent-item ${agent.id === 1 ? 'active' : ''}`;
    item.id = `agent-tab-${agent.id}`;
    
    // Status color selection
    let statusClass = "online";
    if (agent.status === "Busy") statusClass = "busy";
    if (agent.status === "Offline") statusClass = "offline";

    item.innerHTML = `
      <div class="agent-item-icon" style="box-shadow: 0 0 10px ${agent.color}40; border-color: ${agent.color}40">${agent.icon}</div>
      <div class="agent-item-info">
        <h4>${agent.name}</h4>
        <p>${agent.role}</p>
      </div>
      <div class="agent-status-indicator">
        <span class="status-dot ${statusClass}"></span>
        <span class="status-tag" style="color: ${agent.color}">${agent.status}</span>
      </div>
    `;

    item.addEventListener("click", () => {
      routeToAgent(agent.id);
    });

    rosterEl.appendChild(item);
  });
}

function routeToAgent(agentId) {
  // Update roster active class
  document.querySelectorAll(".agent-item").forEach(el => el.classList.remove("active"));
  document.getElementById(`agent-tab-${agentId}`).classList.add("active");

  // Show/Hide Panels
  document.querySelectorAll(".workspace-panel").forEach(panel => panel.classList.remove("active"));
  
  const targetAgent = AGENT_DATA.agents.find(a => a.id === agentId);
  currentActiveAgentId = agentId;

  // Map agent ID to workspace HTML element id
  const idMap = {
    1: "workspace-cc",
    2: "workspace-research",
    3: "workspace-software",
    4: "workspace-uiux",
    5: "workspace-content",
    6: "workspace-business",
    7: "workspace-finance",
    8: "workspace-learning",
    9: "workspace-automation",
    10: "workspace-cybersecurity",
    11: "workspace-productivity",
    12: "workspace-ai"
  };

  const targetPanel = document.getElementById(idMap[agentId]);
  if (targetPanel) {
    targetPanel.classList.add("active");
  }

  // Update Header Badge Info
  const badgeIcon = document.querySelector("#active-agent-badge .badge-icon");
  const badgeTitle = document.getElementById("workspace-title");
  const badgeSubtitle = document.getElementById("workspace-subtitle");
  
  badgeIcon.textContent = targetAgent.icon;
  badgeIcon.style.boxShadow = `0 0 12px ${targetAgent.color}40`;
  badgeIcon.style.borderColor = targetAgent.color;
  badgeTitle.textContent = targetAgent.name;
  badgeSubtitle.textContent = targetAgent.role;

  // Toggle "Back to CC" button
  const btnBack = document.getElementById("btn-back-to-cc");
  if (agentId === 1) {
    btnBack.style.display = "none";
  } else {
    btnBack.style.display = "block";
    btnBack.style.borderColor = targetAgent.color;
    btnBack.style.color = targetAgent.color;
  }

  addLog(`Workspace routed to: ${targetAgent.name}`, "Router");
}

// Back to Command Center button binding
document.getElementById("btn-back-to-cc").addEventListener("click", () => {
  routeToAgent(1);
});


// 4. CENTRAL CORE HOLOGRAM ANIMATION
function initHologramCore() {
  const canvas = document.getElementById("core-hologram");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  
  let angle = 0;
  let pulseSize = 0;
  let pulseDirection = 1;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    
    // Rotating outer ring
    ctx.strokeStyle = "rgba(0, 240, 255, 0.4)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(cx, cy, 80, angle, angle + Math.PI * 1.5);
    ctx.stroke();

    // Secondary reverse ring
    ctx.strokeStyle = "rgba(189, 0, 255, 0.3)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, 65, -angle * 1.5, -angle * 1.5 + Math.PI * 0.8);
    ctx.stroke();
    
    // Dashed inner ring
    ctx.strokeStyle = "rgba(0, 240, 255, 0.25)";
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    ctx.arc(cx, cy, 50, -angle, -angle + Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Central pulsing sphere
    const pulseRadius = 30 + pulseSize;
    const gradient = ctx.createRadialGradient(cx, cy, 5, cx, cy, pulseRadius);
    gradient.addColorStop(0, "rgba(0, 240, 255, 0.9)");
    gradient.addColorStop(0.4, "rgba(0, 240, 255, 0.4)");
    gradient.addColorStop(0.8, "rgba(189, 0, 255, 0.15)");
    gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(cx, cy, pulseRadius, 0, Math.PI * 2);
    ctx.fill();

    // Data Telemetry markings
    ctx.fillStyle = "rgba(0, 240, 255, 0.7)";
    ctx.font = "8px Orbitron";
    ctx.fillText("JARVIS", cx - 18, cy + 3);
    
    // Rotate and Pulse logic
    angle += 0.012;
    pulseSize += 0.15 * pulseDirection;
    if (pulseSize > 6 || pulseSize < 0) {
      pulseDirection *= -1;
    }
    
    requestAnimationFrame(draw);
  }
  
  draw();

  canvas.addEventListener("click", () => {
    addLog("Hologram click event: Ping sent to 12-agent loop.", "CentralCore");
    // Trigger temporary fast animation rotation
    angle += 1.5;
  });
}


// 5. COMMAND CENTER CHAT ENGINE
const chatInput = document.getElementById("chat-input");
const sendBtn = document.getElementById("chat-send-btn");
const chatHistory = document.getElementById("chat-history");

sendBtn.addEventListener("click", processChatInput);
chatInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") processChatInput();
});

// Load persisted chat history from backend on startup
async function loadChatHistory() {
  try {
    const res = await fetch(`${API_BASE}/chat`);
    if (!res.ok) return; // Silently fail if backend is offline
    const logs = await res.json();
    chatHistory.innerHTML = '';
    logs.forEach(log => {
      const cssClass = log.sender === 'OPERATOR' ? 'user' : (log.sender === 'SYSTEM CORE' ? 'system' : 'jarvis');
      appendMessage(cssClass, log.sender, log.message);
    });
  } catch (e) {
    console.warn('Backend offline. Running in local simulation mode.');
  }
}

function processChatInput() {
  const val = chatInput.value.trim();
  if (!val) return;

  // Append user message immediately for responsiveness
  appendMessage("user", "OPERATOR", val);
  chatInput.value = "";

  // Send to backend and handle live response
  sendChatToBackend(val);
}

function appendMessage(cssClass, sender, text) {
  const msg = document.createElement("div");
  msg.className = `chat-msg ${cssClass}`;
  
  // Format line breaks and markdown
  let formattedText = text
    .replace(/\n/g, "<br>")
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/### (.*?)(<br>|$)/g, "<h3>$1</h3>")
    .replace(/## (.*?)(<br>|$)/g, "<h2>$1</h2>")
    .replace(/\* (.*?)(<br>|$)/g, "<li>$1</li>");

  msg.innerHTML = `
    <div class="msg-sender">${sender}</div>
    <div class="msg-content">${formattedText}</div>
  `;
  
  chatHistory.appendChild(msg);
  chatHistory.scrollTop = chatHistory.scrollHeight;
}

// Preset Prompts execution
function triggerPreset(presetName) {
  appendMessage("user", "OPERATOR", `Execute task command: ${presetName}`);
  sendChatToBackend(presetName);
}

// Live backend chat call
async function sendChatToBackend(prompt) {
  addLog(`Sending command to backend: "${prompt}"`, "CommandCenter");
  try {
    const res = await fetch(`${API_BASE}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    });
    if (!res.ok) throw new Error('Backend error');
    const data = await res.json();

    // Run the pipeline visualizer and agent status updates
    await runCollabPipeline(data.activeAgents, data.collaboration);

    // Render the backend-generated response
    appendMessage("jarvis", "JARVIS OPERATING SYSTEM", data.message);
    resetAgentStatuses();
    addLog(`Backend response delivered. ${data.activeAgents.length} agents engaged.`, "CommandCenter");
  } catch (e) {
    // Fallback to client-side simulation if backend is offline
    console.warn('Backend offline, falling back to client simulation.');
    simulateJarvisResponse(prompt);
  }
}

// Extracted pipeline visualizer (shared by live and simulated flows)
async function runCollabPipeline(activeAgents, collaboration) {
  const graphContainer = document.getElementById("collab-graph-container");
  const pipelineEl = document.getElementById("collab-pipeline");
  graphContainer.style.display = "block";
  pipelineEl.innerHTML = "";
  updateAgentStatuses(activeAgents);

  for (let i = 0; i < collaboration.length; i++) {
    const step = collaboration[i];
    if (i > 0) {
      const arrow = document.createElement("div");
      arrow.className = "collab-arrow";
      arrow.textContent = "➔";
      pipelineEl.appendChild(arrow);
    }
    const node = document.createElement("div");
    node.className = "collab-node active-route";
    node.textContent = step.step;
    pipelineEl.appendChild(node);
    addLog(`Active pipeline task: ${step.action}`, step.step);
    await new Promise(r => setTimeout(r, 700));
    node.classList.remove("active-route");
    node.style.borderColor = "var(--neon-purple)";
    node.style.color = "var(--text-main)";
  }
}

// Fallback client-side simulation (used when backend is offline)
async function simulateJarvisResponse(prompt) {
  addLog(`[OFFLINE MODE] Simulating response: "${prompt}"`, "CommandCenter");
  
  let matchedPreset = null;
  for (let key in AGENT_DATA.presetPrompts) {
    if (prompt.toLowerCase().includes(key.toLowerCase())) {
      matchedPreset = AGENT_DATA.presetPrompts[key];
      break;
    }
  }

  let activeAgents = [1, 2, 3];
  let collaboration = [
    { step: "Research Agent", action: "Scanning local corpus index for matching semantic strings." },
    { step: "Software Agent", action: "Constructing custom sandbox scripts to audit context." }
  ];
  let objective = `Custom query execution: "${prompt}"`;
  let analysis = `### Query Categorization\nThe input prompt "${prompt}" was categorized under dynamic custom operations.\n\n### Reasoning Details\nExecuting custom script triggers. System latency is nominal at 24ms.`;
  let actionPlan = ["Step 1: Parse input intent.", "Step 2: Fetch related schemas.", "Step 3: Render data grids."];
  let deliverables = { "Custom response block": "Formatted action deliverables listing next steps." };
  let nextSteps = ["Test workspace sliders.", "Audit port scanner to identify vulnerability states."];

  if (matchedPreset) {
    activeAgents = matchedPreset.agents;
    collaboration = matchedPreset.collaboration;
    objective = matchedPreset.objective;
    analysis = matchedPreset.analysis;
    actionPlan = matchedPreset.actionPlan;
    deliverables = matchedPreset.deliverables;
    nextSteps = matchedPreset.nextSteps;
  }

  await runCollabPipeline(activeAgents, collaboration);

  let responseString = `
**OBJECTIVE**
${objective}

**ASSIGNED AGENTS**
${activeAgents.map(id => AGENT_DATA.agents.find(a => a.id === id).name).join(", ")}

**ANALYSIS**
${analysis}

**ACTION PLAN**
${actionPlan.map((p, idx) => `${idx + 1}. ${p}`).join("\n")}

**DELIVERABLES**
${Object.entries(deliverables).map(([key, val]) => `* **${key}**: ${val}`).join("\n")}

**NEXT STEPS**
${nextSteps.map(step => `* ${step}`).join("\n")}
`;
  appendMessage("jarvis", "JARVIS OPERATING SYSTEM", responseString);
  resetAgentStatuses();
}

function updateAgentStatuses(activeAgentIds) {
  activeAgentIds.forEach(id => {
    const tab = document.getElementById(`agent-tab-${id}`);
    if (!tab) return;
    const dot = tab.querySelector(".status-dot");
    const tag = tab.querySelector(".status-tag");
    
    dot.className = "status-dot busy";
    tag.textContent = "Active";
    tag.style.color = "var(--neon-purple)";
  });
}

function resetAgentStatuses() {
  AGENT_DATA.agents.forEach(agent => {
    const tab = document.getElementById(`agent-tab-${agent.id}`);
    if (!tab) return;
    const dot = tab.querySelector(".status-dot");
    const tag = tab.querySelector(".status-tag");
    
    let statusClass = "online";
    if (agent.status === "Busy") statusClass = "busy";
    if (agent.status === "Offline") statusClass = "offline";
    
    dot.className = `status-dot ${statusClass}`;
    tag.textContent = agent.status;
    tag.style.color = agent.color;
  });
}


// 6. DYNAMIC AGENT WORKSPACES BINDINGS

function initWorkspaces() {
  // Software Agent workspace load
  initSoftwareWorkspace();
  // UI/UX Sandbox sliders binding
  initUIUXWorkspace();
  // Content generator binding
  generateContentDraft();
  // Business strategy node default load
  selectRoadmapNode(1);
  // Forecast chart load
  calculateFinanceForecast();
  // Quizzes load
  initLearningWorkspace();
  // Automation nodes loader
  initAutomationWorkspace();
  // Security ports database load
  initSecurityWorkspace();
  // Productivity task lists loader — now connected to backend
  initProductivityWorkspace();
  // RAG tokenizer sliders binding
  initRAGWorkspace();
  // Load persistent chat history from backend
  loadChatHistory();
}

// 2. RESEARCH AGENT
function runResearchScanner() {
  const topic = document.getElementById("research-topic").value.trim();
  const reportView = document.getElementById("research-report-view");
  if (!topic) {
    reportView.innerHTML = `<div class="placeholder-text" style="color: var(--neon-red)">Error: Please supply a research topic.</div>`;
    return;
  }

  addLog(`Initiating market evaluation for: "${topic}"`, "ResearchAgent");
  
  reportView.innerHTML = `
    <div style="animation: fadeIn 0.4s ease">
      <h3 style="font-family: 'Orbitron'; font-size: 1rem; color: var(--neon-cyan); margin-bottom: 10px;">Market Analysis: ${topic}</h3>
      <p style="font-size: 0.8rem; line-height: 1.4; color: var(--text-main)">
        Market demand is expanding at an estimated CAGR of 14.8%. The target demographic is shifting focus toward automated telemetry integration and low-latency API architectures.
      </p>
      
      <div class="swot-grid">
        <div class="swot-card s">
          <h5>STRENGTHS</h5>
          <ul>
            <li>High cost-efficiency</li>
            <li>First-mover local features</li>
          </ul>
        </div>
        <div class="swot-card w">
          <h5>WEAKNESSES</h5>
          <ul>
            <li>Higher API integration costs</li>
            <li>Extended deployment latency</li>
          </ul>
        </div>
        <div class="swot-card o">
          <h5>OPPORTUNITIES</h5>
          <ul>
            <li>Untapped developer markets</li>
            <li>Direct SaaS API partnerships</li>
          </ul>
        </div>
        <div class="swot-card t">
          <h5>THREATS</h5>
          <ul>
            <li>Rapid scaling of cloud giants</li>
            <li>Potential security licensing rules</li>
          </ul>
        </div>
      </div>
    </div>
  `;
}

// 3. SOFTWARE ENGINEERING
let activeFileIndex = 0;
function initSoftwareWorkspace() {
  const fileListEl = document.getElementById("code-file-list");
  fileListEl.innerHTML = "";

  AGENT_DATA.softwareAgent.files.forEach((file, idx) => {
    const li = document.createElement("li");
    li.className = `file-item ${idx === activeFileIndex ? 'active' : ''}`;
    li.innerHTML = `<span>📄</span> ${file.name}`;
    li.addEventListener("click", () => {
      activeFileIndex = idx;
      document.querySelectorAll(".file-item").forEach(el => el.classList.remove("active"));
      li.classList.add("active");
      loadCodeFile(file);
    });
    fileListEl.appendChild(li);
  });

  loadCodeFile(AGENT_DATA.softwareAgent.files[activeFileIndex]);
}

function loadCodeFile(file) {
  document.getElementById("active-file-name").textContent = file.name;
  const editorBody = document.getElementById("code-editor-body");
  
  // Basic custom syntax highlighting markup
  let code = file.content
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
    
  editorBody.innerHTML = code;
  addLog(`Loaded source code file: ${file.name}`, "SoftwareAgent");
}

function copyCodeWorkspace() {
  const codeText = AGENT_DATA.softwareAgent.files[activeFileIndex].content;
  navigator.clipboard.writeText(codeText).then(() => {
    addLog(`Copied ${AGENT_DATA.softwareAgent.files[activeFileIndex].name} to clipboard.`, "SoftwareAgent");
    alert("Code copied successfully!");
  });
}

// 4. UI/UX DESIGN SANDBOX
function initUIUXWorkspace() {
  const radiusSld = document.getElementById("slider-radius");
  const blurSld = document.getElementById("slider-blur");
  const glowSld = document.getElementById("slider-glow");
  const opacitySld = document.getElementById("slider-opacity");

  const updatePreview = () => {
    const radius = radiusSld.value;
    const blur = blurSld.value;
    const glow = glowSld.value;
    const opacity = opacitySld.value / 100;

    document.getElementById("val-radius").textContent = `${radius}px`;
    document.getElementById("val-blur").textContent = `${blur}px`;
    document.getElementById("val-glow").textContent = `${glow}px`;
    document.getElementById("val-opacity").textContent = opacity;

    // Apply styles to sandbox preview card
    const card = document.getElementById("sandbox-card");
    card.style.borderRadius = `${radius}px`;
    card.style.backdropFilter = `blur(${blur}px)`;
    card.style.webkitBackdropFilter = `blur(${blur}px)`;
    card.style.background = `rgba(14, 26, 47, ${opacity})`;
    card.style.border = `1px solid rgba(0, 240, 255, ${opacity * 0.4})`;
    card.style.boxShadow = `0 8px 32px 0 rgba(0, 0, 0, 0.3), 0 0 ${glow}px rgba(0, 240, 255, ${opacity * 0.5})`;

    // Generate output CSS
    const cssCode = `.glassmorphic-card {
  background: rgba(14, 26, 47, ${opacity});
  border-radius: ${radius}px;
  backdrop-filter: blur(${blur}px);
  border: 1px solid rgba(0, 240, 255, ${parseFloat((opacity * 0.4).toFixed(2))});
  box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3), 
              0 0 ${glow}px rgba(0, 240, 255, ${parseFloat((opacity * 0.5).toFixed(2))});
}`;
    document.getElementById("sandbox-css-code").textContent = cssCode;
  };

  [radiusSld, blurSld, glowSld, opacitySld].forEach(slider => {
    slider.addEventListener("input", updatePreview);
  });

  // Run initial call
  updatePreview();
}

// 5. CONTENT CREATOR
const contentTemplates = {
  newsletter: `Subject: Introducing JarvisCore - The Autonomous Local AI OS 🚀

Hello Developers,

We are thrilled to launch the beta release of JarvisCore, the first desktop-native AI assistant architecture. Operating locally with isolated Docker containers, JarvisCore delegates tasks dynamically to 12 cognitive agents.

Key Features:
* Dynamic Routing (LLM Classifiers)
* Sandboxed Executions for Software Audits
* Zero cloud caching for high-security compliance

Get started today by configuring your variables!

Best,
The Jarvis Core Team`,
  
  blog: `# Unifying Multi-Agent Systems: A Deep-Dive into Local Routing
  
Modern generative LLMs are shifting from single-turn chat outputs toward autonomous, cooperative multi-agent execution graphs.

In this layout, we describe the Command Center router:
1. Intent Classification: Sorting input text arrays using token parameters.
2. Parallel Task Allocation: Triggering independent subprocesses.
3. State Reconciling: Gathering outputs into a coherent payload.

Using localized systems increases data privacy tenfold.`,
  
  social: `1/12 Multi-agent coordination is changing the way we write code. Today we launch JarvisCore, an OS framework with 12 specialized agents working in sync. Thread 👇

2/12 Agent 1 (Command Center) parses the query, plans routes, and delegates scripts.

3/12 Security is handled locally by Agent 10 using isolated sandboxes. No credential leakage.

4/12 Check our repository to deploy the setup: github.com/jarvis/core`
};

function generateContentDraft() {
  const type = document.getElementById("content-template-select").value;
  const textarea = document.getElementById("content-editor-textarea");
  const readIndicator = document.getElementById("read-time-indicator");

  textarea.value = contentTemplates[type];
  
  // Calculate read time
  const words = contentTemplates[type].split(/\s+/).length;
  const minutes = Math.ceil(words / 180);
  readIndicator.textContent = `${minutes} min read`;
  
  addLog(`Synthesized template: ${type}`, "ContentAgent");
}

function copyContentText() {
  const textarea = document.getElementById("content-editor-textarea");
  navigator.clipboard.writeText(textarea.value).then(() => {
    addLog("Content copy success.", "ContentAgent");
    alert("Draft text copied!");
  });
}

// 6. BUSINESS ROADMAP
const roadmapData = {
  1: {
    title: "Phase 1: Ideation & System Scoping",
    kpis: "Define Agent framework. Formulate system routing prompts. Scaffolding codebase layout.",
    target: "Target Date: Q1 2026",
    deliverables: ["Agent Prompts Blueprint", "System design charts"]
  },
  2: {
    title: "Phase 2: Market Validation & Beta Testing",
    kpis: "Identify developer needs. Measure accuracy ratings of classification models.",
    target: "Target Date: Q2 2026",
    deliverables: ["Product Hunt Launch Pre-Campaign", "1,000 developer waitlist registrations"]
  },
  3: {
    title: "Phase 3: Minimum Viable Product (MVP) Launch",
    kpis: "Release core routing engines. Track user retention metrics. Establish SaaS pricing models.",
    target: "Target Date: Q3 2026",
    deliverables: ["V1.0 API Engine Deployment", "SaaS Stripe payment bindings"]
  },
  4: {
    title: "Phase 4: Scaling operations & Seed Funding",
    kpis: "Close seed funding round. Expand documentation logs. Launch corporate enterprise licenses.",
    target: "Target Date: Q4 2026",
    deliverables: ["Enterprise security integration models", "Seed fundraising deck completion"]
  }
};

function selectRoadmapNode(id) {
  document.querySelectorAll(".roadmap-node").forEach(node => node.classList.remove("active"));
  document.getElementById(`rn-${id}`).classList.add("active");

  const detailsView = document.getElementById("roadmap-details-view");
  const data = roadmapData[id];

  detailsView.innerHTML = `
    <h5>${data.title}</h5>
    <p style="font-size:0.8rem; color:var(--neon-yellow); margin-bottom: 8px;">${data.target}</p>
    <p style="font-size:0.78rem; line-height: 1.4; margin-bottom: 10px;"><strong>Key Focus:</strong> ${data.kpis}</p>
    <h6 style="font-size: 0.72rem; color: var(--text-title); margin-bottom: 4px;">PROJECTED DELIVERABLES:</h6>
    <ul style="font-size:0.75rem; color:var(--text-muted)">
      ${data.deliverables.map(d => `<li>${d}</li>`).join("")}
    </ul>
  `;
}

// 7. FINANCE CALCULATIONS & CUSTOM CANVAS PLOTTER
function calculateFinanceForecast() {
  const initialCapital = parseFloat(document.getElementById("fin-capital").value) || 100000;
  const monthlyBurn = parseFloat(document.getElementById("fin-burn").value) || 8000;
  const revenuePerUser = parseFloat(document.getElementById("fin-rev-user").value) || 15;
  const growthRate = (parseFloat(document.getElementById("fin-growth").value) || 25) / 100;

  // Run forecast
  let capital = initialCapital;
  let users = 50;
  let history = [capital];
  let breakEvenMonth = -1;

  for (let month = 1; month <= 12; month++) {
    let revenue = users * revenuePerUser;
    let cashflow = revenue - monthlyBurn;
    capital += cashflow;
    history.push(capital);

    if (cashflow >= 0 && breakEvenMonth === -1) {
      breakEvenMonth = month;
    }

    users = users * (1 + growthRate);
  }

  // Draw chart in Canvas
  const canvas = document.getElementById("finance-chart");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw background grid lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      let y = 15 + i * 27;
      ctx.beginPath();
      ctx.moveTo(35, y);
      ctx.lineTo(canvas.width - 15, y);
      ctx.stroke();
    }

    // Plot data points
    const minVal = Math.min(...history, 0);
    const maxVal = Math.max(...history, initialCapital);
    const range = maxVal - minVal;

    ctx.strokeStyle = "rgba(57, 255, 20, 0.8)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();

    const getX = (idx) => 35 + idx * ((canvas.width - 50) / 12);
    const getY = (val) => canvas.height - 15 - ((val - minVal) / range) * (canvas.height - 30);

    ctx.moveTo(getX(0), getY(history[0]));
    for (let i = 1; i <= 12; i++) {
      ctx.lineTo(getX(i), getY(history[i]));
    }
    ctx.stroke();

    // Glow effect
    ctx.strokeStyle = "rgba(57, 255, 20, 0.25)";
    ctx.lineWidth = 6;
    ctx.stroke();

    // Chart labels
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    ctx.font = "8px Orbitron";
    ctx.fillText(`$${Math.round(maxVal / 1000)}k`, 5, 20);
    ctx.fillText(`$${Math.round(minVal / 1000)}k`, 5, canvas.height - 10);
    
    ctx.fillText("M1", getX(0) - 5, canvas.height - 2);
    ctx.fillText("M12", getX(12) - 10, canvas.height - 2);
  }

  // Populate stats
  const statsEl = document.getElementById("forecast-stats");
  const breakEvenText = breakEvenMonth > 0 ? `Month ${breakEvenMonth}` : "Never";
  const breakEvenColor = breakEvenMonth > 0 ? "green-text" : "red-text";
  const profitText = capital > initialCapital ? "NOMINAL" : "WARN: Deficit";
  const profitColor = capital > initialCapital ? "green-text" : "red-text";

  statsEl.innerHTML = `
    <div class="stat-metric">
      <div class="lbl">BREAK EVEN MONTH</div>
      <div class="v ${breakEvenColor}">${breakEvenText}</div>
    </div>
    <div class="stat-metric">
      <div class="lbl">YEAR-END CASH</div>
      <div class="v cyan-text">$${Math.round(capital).toLocaleString()}</div>
    </div>
    <div class="stat-metric">
      <div class="lbl">PROFITABILITY OUTLOOK</div>
      <div class="v ${profitColor}">${profitText}</div>
    </div>
  `;

  addLog(`Financial forecast recalculated. Year-end capital projection: $${Math.round(capital)}`, "FinanceAgent");
}

// 8. LEARNING AGENT CHECKPOINTS
let activeQuizIndex = 0;
function initLearningWorkspace() {
  const container = document.getElementById("quiz-container");
  const quiz = AGENT_DATA.learningAgent.quizzes[activeQuizIndex];
  
  container.innerHTML = `
    <div class="quiz-question-box" style="animation: fadeIn 0.4s ease">
      <span class="preview-badge" style="background: rgba(59, 130, 246, 0.1); color: #3b82f6;">CHECKPOINT ${activeQuizIndex + 1} / 3</span>
      <h5 style="margin-top:10px">${quiz.question}</h5>
      <div class="quiz-options-list">
        ${quiz.options.map((opt, idx) => `
          <button class="quiz-option-btn" onclick="submitQuizAnswer(${idx})">${opt}</button>
        `).join("")}
      </div>
      <div id="quiz-feedback-box"></div>
      
      <div class="quiz-footer">
        <span style="font-size:0.75rem; color:var(--text-muted)">Subject: Advanced ML Systems</span>
        <button class="action-btn" id="quiz-next-btn" style="display:none;" onclick="loadNextQuiz()">Next Checkpoint ➔</button>
      </div>
    </div>
  `;
}

function submitQuizAnswer(selectedIndex) {
  const quiz = AGENT_DATA.learningAgent.quizzes[activeQuizIndex];
  const buttons = document.querySelectorAll(".quiz-option-btn");
  
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === quiz.answer) {
      btn.classList.add("correct");
    } else if (idx === selectedIndex) {
      btn.classList.add("wrong");
    }
  });

  const feedbackBox = document.getElementById("quiz-feedback-box");
  feedbackBox.innerHTML = `
    <div class="quiz-explanation">
      <strong>${selectedIndex === quiz.answer ? "✓ CORRECT ANSWER!" : "✗ INCORRECT."}</strong><br>
      ${quiz.explanation}
    </div>
  `;

  document.getElementById("quiz-next-btn").style.display = "block";
  addLog(`Quiz checked. Answer verification score: ${selectedIndex === quiz.answer ? "100%" : "0%"}.`, "LearningAgent");
}

function loadNextQuiz() {
  activeQuizIndex = (activeQuizIndex + 1) % AGENT_DATA.learningAgent.quizzes.length;
  initLearningWorkspace();
}

// 9. AUTOMATION AGENT
let connectedNodeIds = new Set(["node-1", "node-2"]); // Default connected pipeline

function initAutomationWorkspace() {
  const grid = document.getElementById("automation-nodes-grid");
  grid.innerHTML = "";

  AGENT_DATA.automationAgent.presetNodes.forEach(node => {
    const isConnected = connectedNodeIds.has(node.id);
    const card = document.createElement("div");
    card.className = `flow-node-card ${isConnected ? 'connected' : ''}`;
    card.id = `flow-node-${node.id}`;
    
    card.innerHTML = `
      <div class="node-type-tag">${node.type.toUpperCase()}</div>
      <h5>${node.title}</h5>
      <p>${node.desc}</p>
      <div class="node-status-check">${isConnected ? '● Connected' : '○ Offline'}</div>
    `;

    card.addEventListener("click", () => {
      if (connectedNodeIds.has(node.id)) {
        connectedNodeIds.delete(node.id);
        card.classList.remove("connected");
        card.querySelector(".node-status-check").textContent = "○ Offline";
      } else {
        connectedNodeIds.add(node.id);
        card.classList.add("connected");
        card.querySelector(".node-status-check").textContent = "● Connected";
      }
      updatePipelineSummary();
    });

    grid.appendChild(card);
  });

  updatePipelineSummary();
}

function updatePipelineSummary() {
  const listEl = document.getElementById("pipeline-connections-list");
  listEl.innerHTML = "";

  if (connectedNodeIds.size === 0) {
    listEl.innerHTML = "<div class='placeholder-text' style='margin: 0; text-align: left; font-size: 0.75rem;'>No pipelines selected. Click boxes to connect.</div>";
    return;
  }

  // Preserve order based on original list
  const flowSteps = [];
  AGENT_DATA.automationAgent.presetNodes.forEach(node => {
    if (connectedNodeIds.has(node.id)) {
      flowSteps.push(node.title);
    }
  });

  flowSteps.forEach((title, idx) => {
    const step = document.createElement("div");
    step.className = "pipeline-flow-step";
    step.innerHTML = `<span style="color: var(--neon-purple);">${idx + 1}.</span> ${title}`;
    listEl.appendChild(step);
  });

  addLog(`Pipeline updated. Connected steps count: ${connectedNodeIds.size}`, "AutomationAgent");
}

// 10. CYBERSECURITY PORT SCANNER
function initSecurityWorkspace() {
  const tbody = document.getElementById("cyber-port-table-body");
  tbody.innerHTML = "";
  
  AGENT_DATA.cybersecurityAgent.scanTargets.forEach(target => {
    let statusColor = "green-text";
    if (target.status === "Warning") statusColor = "gold-text";
    if (target.status === "Critical") statusColor = "red-text";

    tbody.innerHTML += `
      <tr>
        <td style="font-weight:700">${target.port}</td>
        <td>${target.service}</td>
        <td class="${statusColor}">${target.status.toUpperCase()}</td>
        <td style="color:var(--text-muted)">${target.detail}</td>
      </tr>
    `;
  });
}

async function runPortScanner() {
  const tbody = document.getElementById("cyber-port-table-body");
  tbody.innerHTML = "";
  
  addLog("Initiating full penetration scan on local ports.", "CybersecurityAgent");
  
  const statusIndicator = document.getElementById("threat-indicator-status");
  statusIndicator.textContent = "SCANNING SYSTEM...";
  statusIndicator.className = "threat-indicator gold-text";

  // Scan loop with delay to look cool
  for (let i = 0; i < AGENT_DATA.cybersecurityAgent.scanTargets.length; i++) {
    const target = AGENT_DATA.cybersecurityAgent.scanTargets[i];
    
    const row = document.createElement("tr");
    row.className = "scan-active";
    row.innerHTML = `
      <td style="font-weight:700">${target.port}</td>
      <td>${target.service}</td>
      <td class="gold-text">SCANNING...</td>
      <td style="color:var(--text-muted)">Testing handshake protocols...</td>
    `;
    tbody.appendChild(row);

    await new Promise(r => setTimeout(r, 600));

    let statusColor = "green-text";
    if (target.status === "Warning") statusColor = "gold-text";
    if (target.status === "Critical") statusColor = "red-text";

    row.className = "";
    row.innerHTML = `
      <td style="font-weight:700">${target.port}</td>
      <td>${target.service}</td>
      <td class="${statusColor}">${target.status.toUpperCase()}</td>
      <td style="color:var(--text-muted)">${target.detail}</td>
    `;
    
    addLog(`Audit complete on port ${target.port} (${target.service}). Status: ${target.status}`, "CybersecurityAgent");
  }

  // Update overall threat level
  statusIndicator.textContent = "THREAT SCORE: 72/100 (HIGH RISK)";
  statusIndicator.className = "threat-indicator red-text";

  const threatBox = document.getElementById("threat-indicator-box");
  const threatDesc = document.getElementById("threat-desc-text");
  
  threatBox.className = "alert-box high-threat";
  threatBox.querySelector(".alert-title").textContent = "LEVEL: HIGH WARNING";
  threatBox.querySelector(".alert-title").style.color = "var(--neon-red)";
  threatDesc.textContent = "Port 3306 (MySQL) and Port 8080 (Dev) found exposed to external WAN links. Deploy firewall rules immediately.";
}

// 11. PERSONAL PRODUCTIVITY — Connected to SQLite backend
async function initProductivityWorkspace() {
  const container = document.getElementById("todo-list-container");
  container.innerHTML = "<div class='placeholder-text' style='margin-top:20px;'>Loading tasks...</div>";

  let todos = [];
  try {
    const res = await fetch(`${API_BASE}/todos`);
    if (res.ok) todos = await res.json();
    else throw new Error();
  } catch {
    // Fallback local data when backend is offline
    todos = [
      { id: 1, text: "Refactor router intent parsing scripts", done: false },
      { id: 2, text: "Audit network credentials config files", done: true },
      { id: 3, text: "Study quantized model embeddings parameters", done: false }
    ];
  }

  container.innerHTML = "";
  todos.forEach(todo => {
    const li = document.createElement("li");
    li.className = `todo-item ${todo.done ? 'done' : ''}`;
    li.dataset.id = todo.id;
    li.innerHTML = `
      <label class="task-check-label">
        <input type="checkbox" ${todo.done ? 'checked' : ''} onchange="toggleTodo(${todo.id}, this.checked)">
        <span>${todo.text}</span>
      </label>
      <button class="todo-delete-btn" onclick="deleteTodo(${todo.id})">🗑️</button>
    `;
    container.appendChild(li);
  });

  // Load Habit Tracker Grid from backend
  await loadHabitGrid();
}

async function loadHabitGrid() {
  const habitGrid = document.getElementById("habit-grid-container");
  habitGrid.innerHTML = "";

  const habitNames = ["Workout", "Read AI", "Drink Water", "Clean Code"];
  const days = ["M", "T", "W", "T", "F", "S", "S"];

  let habitData = [];
  try {
    const res = await fetch(`${API_BASE}/habits`);
    if (res.ok) habitData = await res.json();
  } catch { /* use default state (all false) */ }

  // Build a lookup map: name+dayIndex -> completed
  const habitMap = {};
  habitData.forEach(h => { habitMap[`${h.name}__${h.dayIndex}`] = h.completed; });

  // Render header
  const corner = document.createElement("div");
  corner.className = "habit-row-header";
  habitGrid.appendChild(corner);
  days.forEach(day => {
    const cell = document.createElement("div");
    cell.className = "habit-day-lbl";
    cell.textContent = day;
    habitGrid.appendChild(cell);
  });

  // Render habit rows
  habitNames.forEach(habit => {
    const header = document.createElement("div");
    header.className = "habit-row-header";
    header.textContent = habit;
    habitGrid.appendChild(header);

    for (let d = 0; d < 7; d++) {
      const isCompleted = habitMap[`${habit}__${d}`] || false;
      const box = document.createElement("div");
      box.className = `habit-box ${isCompleted ? 'completed' : ''}`;
      box.addEventListener("click", async () => {
        box.classList.toggle("completed");
        addLog(`Updated Habit ledger: "${habit}" for day ${d + 1}`, "ProductivityAgent");
        try {
          await fetch(`${API_BASE}/habits/toggle`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name: habit, dayIndex: d })
          });
        } catch { /* silent fail */ }
      });
      habitGrid.appendChild(box);
    }
  });
}

async function toggleTodo(id, done) {
  addLog(`Task toggle sent to backend. ID: ${id} Done: ${done}`, "ProductivityAgent");
  try {
    await fetch(`${API_BASE}/todos/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ done })
    });
    initProductivityWorkspace();
  } catch { initProductivityWorkspace(); }
}

async function addTodoTask() {
  const input = document.getElementById("todo-input");
  const text = input.value.trim();
  if (!text) return;
  input.value = "";
  try {
    await fetch(`${API_BASE}/todos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    addLog(`New task saved to database: "${text}"`, "ProductivityAgent");
    initProductivityWorkspace();
  } catch {
    addLog(`Backend offline. Task not persisted: "${text}"`, "ProductivityAgent");
  }
}

async function deleteTodo(id) {
  try {
    await fetch(`${API_BASE}/todos/${id}`, { method: 'DELETE' });
    addLog(`Task removed from database. ID: ${id}`, "ProductivityAgent");
    initProductivityWorkspace();
  } catch { initProductivityWorkspace(); }
}

// 12. AI ENGINEERING (RAG TOKENIZER VISUALIZER)
function initRAGWorkspace() {
  const chunkSizeSlider = document.getElementById("slider-chunk-size");
  const overlapSlider = document.getElementById("slider-chunk-overlap");
  
  const refreshRAG = () => {
    const size = parseInt(chunkSizeSlider.value);
    const overlap = parseInt(overlapSlider.value);

    document.getElementById("val-chunk-size").textContent = `${size} chars`;
    document.getElementById("val-chunk-overlap").textContent = `${overlap} chars`;

    // Process chunk slicing
    const docText = document.getElementById("rag-source-doc").textContent.trim();
    const chunksContainer = document.getElementById("rag-chunks-container");
    chunksContainer.innerHTML = "";

    let start = 0;
    let index = 1;

    while (start < docText.length) {
      let end = start + size;
      let chunk = docText.substring(start, Math.min(end, docText.length));
      
      const chunkCard = document.createElement("div");
      chunkCard.className = "rag-chunk-card";
      chunkCard.innerHTML = `
        <div class="chunk-id">VEC-CHUNK-${index.toString().padStart(2, '0')} (Start: ${start}, End: ${Math.min(end, docText.length)})</div>
        <div style="color:var(--text-main)">"${chunk}"</div>
      `;
      chunksContainer.appendChild(chunkCard);

      start += (size - overlap);
      index++;
      
      // Prevent infinite loop if sliders are misaligned
      if (size <= overlap) {
        start += size; // Fail-safe
      }
    }
  };

  chunkSizeSlider.addEventListener("input", refreshRAG);
  overlapSlider.addEventListener("input", refreshRAG);

  // Initial draw
  refreshRAG();
}
