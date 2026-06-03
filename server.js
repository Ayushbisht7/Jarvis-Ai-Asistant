const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const { dbInit } = require('./database');
const AGENT_DATA = require('../agent-data');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

let db;

// Connect to SQLite Database and launch server
dbInit().then(database => {
  db = database;
  app.listen(PORT, () => {
    console.log(`⚡ J.A.R.V.I.S. Backend active on http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error('Failed to initialize SQLite Database:', err);
  process.exit(1);
});

// --- API ENDPOINTS ---

// 1. TODO LIST ENDPOINTS
app.get('/api/todos', async (req, res) => {
  try {
    const todos = await db.all('SELECT * FROM todos ORDER BY id ASC');
    // Convert 0/1 done values back to boolean for standard JS API compatibility
    const formattedTodos = todos.map(t => ({
      id: t.id,
      text: t.text,
      done: t.done === 1
    }));
    res.json(formattedTodos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/todos', async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Task text is required' });
  try {
    const result = await db.run('INSERT INTO todos (text, done) VALUES (?, 0)', [text]);
    res.status(201).json({ id: result.lastID, text, done: false });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/todos/:id', async (req, res) => {
  const { id } = req.params;
  const { done } = req.body;
  if (done === undefined) return res.status(400).json({ error: 'done parameter is required' });
  try {
    const doneVal = done ? 1 : 0;
    await db.run('UPDATE todos SET done = ? WHERE id = ?', [doneVal, id]);
    res.json({ id: parseInt(id), done });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/todos/:id', async (req, res) => {
  const { id } = req.params;
  try {
    await db.run('DELETE FROM todos WHERE id = ?', [id]);
    res.json({ success: true, message: `Task ${id} deleted` });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. HABIT TRACKER ENDPOINTS
app.get('/api/habits', async (req, res) => {
  try {
    const habits = await db.all('SELECT * FROM habits');
    // Convert SQLite 0/1 to boolean
    const formattedHabits = habits.map(h => ({
      id: h.id,
      name: h.name,
      dayIndex: h.day_index,
      completed: h.completed === 1
    }));
    res.json(formattedHabits);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/habits/toggle', async (req, res) => {
  const { name, dayIndex } = req.body;
  if (!name || dayIndex === undefined) {
    return res.status(400).json({ error: 'name and dayIndex parameters are required' });
  }
  try {
    // Check if the record already exists
    const record = await db.get('SELECT * FROM habits WHERE name = ? AND day_index = ?', [name, dayIndex]);
    let newCompletedVal = 1;

    if (record) {
      newCompletedVal = record.completed === 1 ? 0 : 1;
      await db.run('UPDATE habits SET completed = ? WHERE id = ?', [newCompletedVal, record.id]);
    } else {
      await db.run('INSERT INTO habits (name, day_index, completed) VALUES (?, ?, ?)', [name, dayIndex, newCompletedVal]);
    }

    res.json({ name, dayIndex, completed: newCompletedVal === 1 });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. CHAT LOGS & COMMAND COORDINATOR
app.get('/api/chat', async (req, res) => {
  try {
    const logs = await db.all('SELECT * FROM chat_history ORDER BY id ASC');
    res.json(logs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/chat', async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ error: 'Prompt is required' });

  const timestamp = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true });

  try {
    // 1. Save user message to database
    await db.run('INSERT INTO chat_history (sender, message, timestamp) VALUES (?, ?, ?)', [
      'OPERATOR', prompt, timestamp
    ]);

    // 2. Perform agent classification & orchestration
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
    let analysis = `### Query Categorization\nThe input prompt "${prompt}" was categorized under dynamic custom operations. Synthesizing responses using RAG lookup checks.\n\n### Reasoning Details\nExecuting custom script triggers. System latency is nominal at 24ms. No firewall blocks encountered.`;
    let actionPlan = ["Step 1: Parse input intent classifications.", "Step 2: Fetch related schemas.", "Step 3: Render data grids."];
    let deliverables = { "Custom response block": "Formatted action deliverables listing next steps." };
    let nextSteps = ["Test workspace sliders to configure custom styles.", "Audit port scanner to identify vulnerability states."];

    if (matchedPreset) {
      activeAgents = matchedPreset.agents;
      collaboration = matchedPreset.collaboration;
      objective = matchedPreset.objective;
      analysis = matchedPreset.analysis;
      actionPlan = matchedPreset.actionPlan;
      deliverables = matchedPreset.deliverables;
      nextSteps = matchedPreset.nextSteps;
    } else {
      // Dynamic generation of agents based on keywords
      const query = prompt.toLowerCase();
      if (query.includes("code") || query.includes("build") || query.includes("program")) {
        activeAgents = [1, 3, 4, 12];
        collaboration = [
          { step: "UI/UX Design Agent", action: "Constructing layout parameters." },
          { step: "Software Agent", action: "Compiling repository index shells." },
          { step: "AI Engineering Agent", action: "Calibrating LLM hyperparameters." }
        ];
      } else if (query.includes("finance") || query.includes("money") || query.includes("budget")) {
        activeAgents = [1, 7, 6];
        collaboration = [
          { step: "Finance Agent", action: "Loading ROI forecaster formulas." },
          { step: "Business Strategy Agent", action: "Assembling pricing templates." }
        ];
      } else if (query.includes("security") || query.includes("hacker") || query.includes("protect")) {
        activeAgents = [1, 10, 3];
        collaboration = [
          { step: "Cybersecurity Agent", action: "Scanning port databases for vulnerabilities." },
          { step: "Software Agent", action: "Scaffolding code validation loops." }
        ];
      }
    }

    // Format response string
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

    // 3. Save J.A.R.V.I.S. response to database
    const replyTimestamp = new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', second: '2-digit', hour12: true });
    await db.run('INSERT INTO chat_history (sender, message, timestamp) VALUES (?, ?, ?)', [
      'JARVIS OPERATING SYSTEM', responseString.trim(), replyTimestamp
    ]);

    // Return collaboration and formatted response
    res.json({
      sender: 'JARVIS OPERATING SYSTEM',
      message: responseString.trim(),
      timestamp: replyTimestamp,
      activeAgents,
      collaboration
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
