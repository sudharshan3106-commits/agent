const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const cors = require('cors');

// ============================================================
// PyroSentinel Backend Server
// ============================================================

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: '*' } });

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const PORT = process.env.PORT || 3000;

// ── Shared Simulation Data (Mirrored from former data.js) ───
let ACTIVE_FIRES = [
  { id: 'FIRE-ALPHA-7', name: 'Alpha-7', lat: 36.48, lng: -118.74, frp: 842, area: 12400, containment: 12, severity: 'extreme' },
  { id: 'FIRE-BRAVO-3', name: 'Bravo-3', lat: 37.82, lng: -119.95, frp: 514, area: 7820, containment: 28, severity: 'high' },
];

let WEATHER = {
  'FIRE-ALPHA-7': { windSpeed: 42, windDir: 225, humidity: 11, temp: 38, kbdi: 724 },
  'FIRE-BRAVO-3': { windSpeed: 28, windDir: 270, humidity: 16, temp: 34, kbdi: 612 },
};

// ── Agent Simulation Logic ──────────────────────────────────
class BackendAgentManager {
  constructor() {
    this.cycleCount = 0;
    this.lastUpdate = Date.now();
  }

  async runStep() {
    this.cycleCount++;
    console.log(`[Cycle #${this.cycleCount}] Running agents...`);

    // 1. Weather Shifting
    ACTIVE_FIRES.forEach(f => {
      const w = WEATHER[f.id];
      if (w) {
        w.windSpeed += (Math.random() * 4 - 2);
        w.humidity += (Math.random() * 2 - 1);
        w.kbdi += 1;
      }
    });

    // 2. Fire Spread (Simulated)
    ACTIVE_FIRES.forEach(f => {
      f.area += (f.frp / 100);
      f.frp += (Math.random() * 10 - 5);
      if (f.frp < 0) f.frp = 10;
    });

    // 3. Emit Update
    const state = {
      fires: ACTIVE_FIRES,
      weather: WEATHER,
      cycleCount: this.cycleCount,
      timestamp: new Date().toISOString()
    };

    io.emit('simulator_update', state);
    io.emit('agent_log', { agent: 'Coordinator', msg: `Cycle #${this.cycleCount} complete. System state optimized.`, level: 'info' });
  }

  start() {
    setInterval(() => this.runStep(), 15000); // Step every 15s
  }
}

const manager = new BackendAgentManager();
manager.start();

// ── API Endpoints ───────────────────────────────────────────
app.get('/api/state', (req, res) => {
  res.json({ fires: ACTIVE_FIRES, weather: WEATHER });
});

app.post('/api/command', (req, res) => {
  const { command, payload } = req.body;
  console.log(`[Command Received] ${command}`, payload);
  
  if (command === 'ADD_FIRE') {
    ACTIVE_FIRES.push(payload);
    WEATHER[payload.id] = { windSpeed: 20, windDir: 180, humidity: 20, temp: 30, kbdi: 400 };
  }

  io.emit('agent_log', { agent: 'ResourceAgent', msg: `Manual command executed: ${command}`, level: 'warning' });
  res.sendStatus(200);
});

// ── Socket Connections ──────────────────────────────────────
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);
  socket.emit('agent_log', { agent: 'System', msg: 'Secure link established to PyroSentinel Backend.', level: 'success' });
  socket.emit('initial_state', { fires: ACTIVE_FIRES, weather: WEATHER });

  socket.on('command', (data) => {
    const { command, payload } = data;
    console.log(`[Socket Command] ${command}`, payload);

    if (command === 'ADD_FIRE') {
      ACTIVE_FIRES.push(payload);
      WEATHER[payload.id] = { 
        windSpeed: 20 + Math.random() * 10, 
        windDir: Math.floor(Math.random() * 360), 
        humidity: 20, 
        temp: 30, 
        kbdi: 400,
        windDirLabel: 'S',
        forecast12h: [20, 22, 25, 24, 21, 19, 18]
      };
      io.emit('simulator_update', { fires: ACTIVE_FIRES, weather: WEATHER, cycleCount: manager.cycleCount, timestamp: new Date().toISOString() });
      io.emit('agent_log', { agent: 'Coordinator', msg: `New incident detected: ${payload.name}. Deploying agents.`, level: 'warning' });
    }

    if (command === 'UPDATE_CONTAINMENT') {
      const fire = ACTIVE_FIRES.find(f => f.id === payload.id);
      if (fire) {
        fire.containment = Math.min(100, fire.containment + payload.boost);
        io.emit('simulator_update', { 
           fires: ACTIVE_FIRES, 
           weather: WEATHER, 
           cycleCount: manager.cycleCount, 
           timestamp: new Date().toISOString() 
        });
        io.emit('agent_log', { 
          agent: 'ResourceAgent', 
          msg: `Resources deployed to ${fire.name}. Containment increased by ${payload.boost}%.`, 
          level: 'success' 
        });
      }
    }
  });
});

server.listen(PORT, () => {
  console.log(`PyroSentinel Backend running on http://localhost:${PORT}`);
});
