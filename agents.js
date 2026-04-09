// ============================================================
// agents.js — Multi-Agent Intelligence (Remote Integration)
// Frontend receiver for the Backend Agent Pipeline
// ============================================================

const socket = io();

// ── Shared State Bus (Receiver) ──────────────────────────────
const StateBus = {
  data: {
    satellite: null,
    weather: null,
    fire: null,
    resources: null,
    threats: {},
    alerts: [],
    cycleCount: 0,
  },
  listeners: [],
  emit(key, value) {
    this.data[key] = value;
    this.listeners.forEach(fn => fn(key, value));
  },
  on(fn) { this.listeners.push(fn); },
};

// ── WebSocket Event Handlers ────────────────────────────────
socket.on('connect', () => {
  AgentUI.log('Terminal connected to Backend Spatio-Temporal Cluster', 'system');
  AgentUI.update('CoordinatorAgent', 'done');
});

socket.on('initial_state', (state) => {
  // Sync initial data from server
  FireData.ACTIVE_FIRES = state.fires;
  FireData.WEATHER = state.weather;
  AppDashboard.buildFireList();
  MapEngine.drawFireMarkers();
});

socket.on('simulator_update', (state) => {
  StateBus.data.cycleCount = state.cycleCount;
  
  // Sync client data structures
  FireData.ACTIVE_FIRES = state.fires;
  FireData.WEATHER = state.weather;

  // Run local analysis agents on top of backend data
  localAnalysisLoop(state);
});

socket.on('agent_log', (log) => {
  AgentUI.log(log.msg, log.level || 'info');
  const statusItems = ['SatelliteAgent', 'WeatherAgent', 'FireAgent', 'ResourceAgent'];
  const target = statusItems.find(s => s.startsWith(log.agent)) || 'CoordinatorAgent';
  AgentUI.update(target, 'running');
  setTimeout(() => AgentUI.update(target, 'done'), 1500);
});

// ── Local "Thin" Agents ──────────────────────────────────────
async function localAnalysisLoop(state) {
  // Sync map visualizations
  MapEngine.drawFireMarkers();
  MapEngine.drawWindVectors();

  // FireAgent (Local trajectory compute)
  const fireAnalysis = FireData.ACTIVE_FIRES.map(fire => {
    const ros = FireData.computeSpreadRate(fire.id);
    const trajectory = FireData.getSpreadTrajectory(fire.id);
    const threat = FireData.getThreatIndex(fire.id);
    return {
      fireId: fire.id,
      fireName: fire.name,
      spreadRateKmh: ros,
      trajectory,
      threatIndex: threat,
      intensity: threat > 700 ? 'EXTREME' : threat > 450 ? 'HIGH' : 'MODERATE'
    };
  });
  StateBus.emit('fire', fireAnalysis);

  // ResourceAgent (Local optimization)
  const resourceResult = ResourceOptimizer.optimize(
    FireData.ACTIVE_FIRES,
    FireData.WEATHER,
    FireData.TERRAIN,
    FireData.RESOURCES,
  );
  StateBus.emit('resources', { ...resourceResult, impact: ResourceOptimizer.estimateImpact(resourceResult.dispatch) });

  // StrategicAgent (AI Insights)
  const strategicAdvice = generateStrategicAdvice(fireAnalysis, resourceResult);
  StateBus.emit('strategy', strategicAdvice);

  // Update KPI Summary
  const avgThreat = fireAnalysis.reduce((s,f) => s + f.threatIndex, 0) / fireAnalysis.length;
  StateBus.emit('threats', {
    activeFires: state.fires.length,
    overallThreatLevel: avgThreat > 600 ? 'CRITICAL' : 'HIGH',
    resourcesDeployed: 24 + Math.floor(Math.random()*10),
    impact: ResourceOptimizer.estimateImpact(resourceResult.dispatch),
    cycleCount: state.cycleCount
  });
}

function generateStrategicAdvice(fireAnalysis, resourceResult) {
  const topFire = fireAnalysis[0]; // Already sorted by threat
  const w = FireData.WEATHER[topFire.fireId];
  const t = FireData.TERRAIN[topFire.fireId];
  
  const windF = 1 + (w.windSpeed / 20) * 1.8;
  const slopeF = 1 + (t.slope / 90) * 2.2;
  
  const advice = {
    fireId: topFire.fireId,
    title: `Strategic Directive for ${topFire.fireName}`,
    summary: `Trajectory predicted at ${topFire.spreadRateKmh} km/h, primarily driven by ${windF > slopeF ? 'High Velocity Wind' : 'Steep Topography Slope'}.`,
    points: [
      `Maintain ${topFire.spreadRateKmh} km/h containment line speed.`,
      `Anticipate spotting in NE quadrant based on ${w.windDirLabel} trends.`,
      `Shift Air Tankers to sectors where slope multi-factor exceeds ${slopeF.toFixed(1)}x.`
    ],
    riskLevel: topFire.threatIndex > 750 ? 'Severe' : 'Escalating',
    timestamp: new Date().toISOString()
  };
  return advice;
}

// ── Command Dispatcher ───────────────────────────────────────
function sendCommand() {
  const input = document.getElementById('cmd-input');
  const val = input.value.trim();
  if (!val) return;
  const lc = val.toLowerCase();

  AgentUI.log(`[USER] Executing: ${val}`);
  
  // Simple command parser
  if (lc.startsWith('add fire')) {
    const id = 'FIRE-USER-' + Date.now().toString(36).toUpperCase();
    const payload = {
      id,
      name: 'User-Detected Anomaly',
      lat: 38.0 + (Math.random() * 2 - 1),
      lng: -121.0 + (Math.random() * 2 - 1),
      frp: 300,
      area: 50,
      containment: 0,
      severity: 'high'
    };
    socket.emit('command', { command: 'ADD_FIRE', payload });
  } else if (lc.startsWith('deploy') || lc.startsWith('boost')) {
    const activeCard = document.querySelector('.fire-card.active');
    const fireId = activeCard ? activeCard.id.replace('fire-card-', '') : FireData.ACTIVE_FIRES[0].id;
    socket.emit('command', { command: 'UPDATE_CONTAINMENT', payload: { id: fireId, boost: 5 } });
    AgentUI.log(`Deploying emergency reinforcement to ${fireId}`, 'warning');
  } else {
    AgentUI.log('Unknown command. Try: "add fire" or "deploy"', 'error');
  }
  
  input.value = '';
}

// ── AgentUI Helpers (Mirrored) ───────────────────────────────
const AgentUI = {
  update(agentName, status) {
    const el = document.getElementById(`agent-${agentName}`);
    if (!el) return;
    el.className = `agent-status-item status-${status}`;
    const dot = el.querySelector('.agent-dot');
    const label = el.querySelector('.agent-label-status');
    if (dot) dot.className = `agent-dot dot-${status}`;
    if (label) label.textContent = status.toUpperCase();
  },
  log(msg, level = 'info') {
    const console = document.getElementById('agent-console');
    if (!console) return;

    const icons = {
      info: '🔹',
      warning: '⚠️',
      success: '✅',
      error: '🛑',
      system: '⚙️'
    };

    const line = document.createElement('div');
    line.className = `console-line log-${level}`;
    line.innerHTML = `<span class="console-icon">${icons[level] || '▶'}</span><span class="console-text">${msg}</span>`;
    
    // Add some color based on level
    if (level === 'warning') line.style.color = 'var(--high)';
    if (level === 'success') line.style.color = 'var(--safe)';
    if (level === 'error') line.style.color = 'var(--extreme)';
    if (level === 'info') line.style.color = '#a0a8c0';
    if (level === 'system') line.style.color = 'var(--purple)';

    console.appendChild(line);
    console.scrollTop = console.scrollHeight;
    while (console.children.length > 80) console.removeChild(console.firstChild);
  },
};
