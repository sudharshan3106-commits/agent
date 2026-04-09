// ============================================================
// app.js — Dashboard Controller & Chart Engine
// ============================================================

const AppDashboard = (() => {
  let weatherCharts = {};
  let radarChart = null;
  let selectedFireId = FireData.ACTIVE_FIRES[0].id;

  // ── Initialization ─────────────────────────────────────────
  function init() {
    buildFireList();
    buildSatellitePanel();
    buildResourceInventory();
    renderKPICards();
    buildHistoricalPanel();

    // Subscribe to state bus
    StateBus.on((key, value) => {
      if (key === 'satellite')  updateSatellitePanel(value);
      if (key === 'weather')    updateWeatherPanel(value);
      if (key === 'fire')       updateFireAnalysis(value);
      if (key === 'resources')  updateResourceAllocation(value);
      if (key === 'threats')    updateKPICards(value);
      if (key === 'alerts')     updateAlertFeed(value);
      if (key === 'strategy')   updateStrategicAdvice(value);
    });

    // Select first fire
    showFireDetail(selectedFireId);
  }

  // ── KPI Cards ──────────────────────────────────────────────
  function renderKPICards() {
    const totalArea = FireData.ACTIVE_FIRES.reduce((s, f) => s + f.area, 0);
    const totalFRP  = FireData.ACTIVE_FIRES.reduce((s, f) => s + f.frp, 0);
    updateEl('kpi-fires', FireData.ACTIVE_FIRES.length);
    updateEl('kpi-area', totalArea.toLocaleString() + ' ac');
    updateEl('kpi-frp',  totalFRP.toFixed(0) + ' MW');
    updateEl('kpi-resources', '37');
    updateEl('kpi-coverage', '68%');
    updateEl('kpi-threat', 'HIGH');
  }

  function updateKPICards(summary) {
    updateEl('kpi-fires', summary.activeFires);
    updateEl('kpi-threat', summary.overallThreatLevel);
    updateEl('kpi-resources', summary.resourcesDeployed);
    updateEl('kpi-coverage', summary.impact?.coveragePercent + '%');

    const threatEl = document.getElementById('kpi-threat');
    if (threatEl) {
      threatEl.className = 'kpi-value threat-' + summary.overallThreatLevel.toLowerCase();
    }

    const overlay = document.getElementById('emergency-overlay');
    if (overlay) {
      if (summary.overallThreatLevel === 'CRITICAL') {
        overlay.classList.add('active');
      } else {
        overlay.classList.remove('active');
      }
    }

    // Update cycle indicator
    updateEl('cycle-count', `Cycle #${summary.cycleCount}`);
    updateEl('last-cycle', 'Just now');
  }

  // ── Fire List Sidebar ──────────────────────────────────────
  function buildFireList() {
    const container = document.getElementById('fire-list');
    if (!container) return;
    container.innerHTML = '';

    FireData.ACTIVE_FIRES.forEach(fire => {
      const w = FireData.WEATHER[fire.id];
      const ros = FireData.computeSpreadRate(fire.id);
      const threat = FireData.getThreatIndex(fire.id);

      const card = document.createElement('div');
      card.className = `fire-card severity-${fire.severity}`;
      card.id = `fire-card-${fire.id}`;
      card.innerHTML = `
        <div class="fire-card-header">
          <span class="fire-card-name">${fire.name.split('—')[0].trim()}</span>
          <span class="severity-badge ${fire.severity}">${fire.severity.toUpperCase()}</span>
        </div>
        <div class="fire-card-sub">${fire.name.split('—')[1]?.trim() || ''}</div>
        <div class="fire-card-stats">
          <div class="fcs"><span class="fcs-label">FRP</span><span class="fcs-val">${fire.frp.toFixed(0)} MW</span></div>
          <div class="fcs"><span class="fcs-label">Spread</span><span class="fcs-val">${ros} km/h</span></div>
          <div class="fcs"><span class="fcs-label">Contained</span><span class="fcs-val">${fire.containment}%</span></div>
        </div>
        <div class="threat-bar-wrap">
          <span class="threat-bar-label">Threat</span>
          <div class="threat-bar-track"><div class="threat-bar-fill" style="width:${Math.min(100, threat/10)}%"></div></div>
          <span class="threat-bar-val">${threat}</span>
        </div>`;
      card.onclick = () => onFireSelect(fire.id);
      container.appendChild(card);
    });
  }

  // ── Fire Detail Panel ──────────────────────────────────────
  function showFireDetail(fireId) {
    selectedFireId = fireId;
    const fire = FireData.ACTIVE_FIRES.find(f => f.id === fireId);
    const w    = FireData.WEATHER[fireId];
    const t    = FireData.TERRAIN[fireId];
    const ros  = FireData.computeSpreadRate(fireId);
    const threat = FireData.getThreatIndex(fireId);

    // Header
    updateEl('detail-name', fire.name);
    updateEl('detail-id', fire.id);
    updateEl('detail-started', new Date(fire.started).toLocaleString());

    // Spread metrics
    updateEl('detail-ros', ros + ' km/h');
    updateEl('detail-threat', threat);
    updateEl('detail-area', fire.area.toLocaleString() + ' ac');
    updateEl('detail-perimeter', fire.perimeter + ' mi');
    updateEl('detail-containment', fire.containment + '%');

    const intensity = threat > 700 ? 'EXTREME' : threat > 450 ? 'HIGH' : threat > 250 ? 'MODERATE' : 'LOW';
    const intEl = document.getElementById('detail-intensity');
    if (intEl) {
      intEl.textContent = intensity;
      intEl.className = `intensity-badge intensity-${intensity.toLowerCase()}`;
    }

    // Weather block
    updateEl('detail-wind', `${w.windSpeed} km/h ${w.windDirLabel}`);
    updateEl('detail-humidity', w.humidity + '%');
    updateEl('detail-temp', w.temp.toFixed(1) + '°C');
    updateEl('detail-kbdi', w.kbdi + ' / 800');

    const kbdiBar = document.getElementById('kbdi-bar');
    if (kbdiBar) kbdiBar.style.width = (w.kbdi / 800 * 100) + '%';

    const redFlag = document.getElementById('redFlag-badge');
    if (redFlag) {
      redFlag.style.display = w.redFlag ? 'inline-flex' : 'none';
    }

    // Spread velocity breakdown
    const windF = 1 + (w.windSpeed / 20) * 1.8;
    const slopeF = 1 + (t.slope / 90) * 2.2;
    const moistF = Math.max(0.1, 1 - (w.humidity / 35));

    updateEl('factor-wind-val', windF.toFixed(1) + 'x');
    updateEl('factor-slope-val', slopeF.toFixed(1) + 'x');
    updateEl('factor-moisture-val', moistF.toFixed(1) + 'x');

    const fillW = document.getElementById('factor-wind');
    const fillS = document.getElementById('factor-slope');
    const fillM = document.getElementById('factor-moisture');
    if (fillW) fillW.style.width = Math.min(100, (windF / 4) * 100) + '%';
    if (fillS) fillS.style.width = Math.min(100, (slopeF / 4) * 100) + '%';
    if (fillM) fillM.style.width = Math.min(100, moistF * 100) + '%';

    // Terrain block
    updateEl('detail-elevation', t.elevation + ' m');
    updateEl('detail-slope', t.slope + '°');

    // Spotting probability
    const spotProb = Math.min(95, Math.round(
      (w.windSpeed / 60) * 40 + (t.canopyCover / 100) * 30 + (w.kbdi / 800) * 30
    ));
    updateEl('detail-spotting', spotProb + '%');
    const spotBar = document.getElementById('spotting-bar');
    if (spotBar) spotBar.style.width = spotProb + '%';

    // 12h forecast chart
    renderForecastChart(fireId, w.forecast12h);

    // Historical analogues
    renderAnalogues(fireId);

    // Highlight card
    document.querySelectorAll('.fire-card').forEach(c => c.classList.remove('active'));
    const card = document.getElementById(`fire-card-${fireId}`);
    if (card) card.classList.add('active');
  }

  // ── Weather Forecast Chart ─────────────────────────────────
  function renderForecastChart(fireId, forecastData) {
    const canvas = document.getElementById('forecast-chart');
    if (!canvas) return;

    if (weatherCharts[fireId]) weatherCharts[fireId].destroy();

    const labels = ['0h', '+2h', '+4h', '+6h', '+8h', '+10h', '+12h'];
    weatherCharts[fireId] = new Chart(canvas, {
      type: 'line',
      data: {
        labels,
        datasets: [{
          label: 'Wind Speed (km/h)',
          data: forecastData,
          borderColor: '#ff6600',
          backgroundColor: 'rgba(255, 102, 0, 0.15)',
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#ff6600',
          pointRadius: 4,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: '#a0a8c0', font: { size: 11 } } },
        },
        scales: {
          x: { ticks: { color: '#a0a8c0' }, grid: { color: '#ffffff08' } },
          y: { ticks: { color: '#a0a8c0' }, grid: { color: '#ffffff08' }, beginAtZero: false },
        },
      },
    });
  }

  // ── Satellite Panel ────────────────────────────────────────
  function buildSatellitePanel() {
    updateSatellitePanel({ passes: FireData.SATELLITE_PASSES, thermals: [], nextPassMin: 24 });
  }

  function updateSatellitePanel(data) {
    const container = document.getElementById('satellite-list');
    if (!container) return;
    container.innerHTML = '';

    (data.passes || FireData.SATELLITE_PASSES).forEach(p => {
      const item = document.createElement('div');
      item.className = 'sat-item';
      item.innerHTML = `
        <div class="sat-name">${p.sat}</div>
        <div class="sat-meta">
          <span class="sat-time">${p.time}</span>
          <span class="sat-conf conf-${p.confidence > 90 ? 'high' : p.confidence > 75 ? 'med' : 'low'}">${p.confidence}%</span>
        </div>
        <div class="sat-frp">FRP: <b>${p.frp?.toFixed(1) || '—'} MW</b> · Hotspots: <b>${p.hotspots}</b></div>`;
      container.appendChild(item);
    });

    updateEl('next-pass', data.nextPassMin + ' min');
  }

  // ── Historical Analogues ───────────────────────────────────
  function buildHistoricalPanel() {
    renderAnalogues(selectedFireId);
  }

  function renderAnalogues(fireId) {
    const container = document.getElementById('historical-list');
    if (!container) return;

    const analogues = FireData.HISTORICAL_FIRES.map(h => ({
      ...h,
      similarity: FireData.computeSimilarity(fireId, h),
    })).sort((a, b) => b.similarity - a.similarity).slice(0, 4);

    container.innerHTML = '';
    analogues.forEach(h => {
      const item = document.createElement('div');
      item.className = 'hist-item';
      item.innerHTML = `
        <div class="hist-header">
          <span class="hist-name">${h.name}</span>
          <span class="hist-sim-badge" style="background:${h.similarity > 80 ? '#ff1a1a33' : h.similarity > 60 ? '#ff660033' : '#ffaa0033'};
            color:${h.similarity > 80 ? '#ff4444' : h.similarity > 60 ? '#ff8800' : '#ffcc44'}">${h.similarity}% match</span>
        </div>
        <div class="hist-stats">
          <span>${h.area.toLocaleString()} ac</span>
          <span>${h.duration} days</span>
          <span class="hist-outcome outcome-${h.outcome}">${h.outcome}</span>
        </div>`;
      container.appendChild(item);
    });

    renderRadarChart(fireId, analogues[0] || null);
  }

  function renderRadarChart(fireId, bestMatch) {
    const canvas = document.getElementById('radar-chart');
    if (!canvas || !bestMatch) return;

    if (radarChart) radarChart.destroy();

    const currentW = FireData.WEATHER[fireId];
    if (!currentW) return;

    const normalize = (v, max) => Math.min(100, Math.max(0, (v / max) * 100));

    radarChart = new Chart(canvas, {
      type: 'radar',
      data: {
        labels: ['Wind Speed', 'Temperature', 'Dryness (KBDI)', 'Low Humidity'],
        datasets: [
          {
            label: 'Current Incident',
            data: [
              normalize(currentW.windSpeed, 80),
              normalize(currentW.temp, 50),
              normalize(currentW.kbdi, 800),
              normalize(100 - currentW.humidity, 100)
            ],
            backgroundColor: 'rgba(255, 102, 0, 0.2)',
            borderColor: '#ff6600',
            pointBackgroundColor: '#ff6600',
            borderWidth: 2,
          },
          {
            label: `Analogue: ${bestMatch.name}`,
            data: [
              normalize(bestMatch.conditions.wind, 80),
              normalize(bestMatch.conditions.temp, 50),
              normalize(bestMatch.conditions.kbdi, 800),
              normalize(100 - bestMatch.conditions.humidity, 100)
            ],
            backgroundColor: 'rgba(79, 195, 247, 0.2)',
            borderColor: '#4fc3f7',
            pointBackgroundColor: '#4fc3f7',
            borderWidth: 2,
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: {
            angleLines: { color: '#ffffff15' },
            grid: { color: '#ffffff15' },
            pointLabels: { color: '#8a94b8', font: { size: 10, family: 'Inter' } },
            ticks: { display: false, min: 0, max: 100 }
          }
        },
        plugins: {
          legend: { labels: { color: '#e8ecf7', font: { size: 10 } }, position: 'bottom' }
        }
      }
    });
  }

  // ── Resource Inventory ─────────────────────────────────────
  function buildResourceInventory() {
    const container = document.getElementById('resource-inventory');
    if (!container) return;
    container.innerHTML = '';

    for (const [key, res] of Object.entries(FireData.RESOURCES)) {
      const item = document.createElement('div');
      item.className = 'res-inv-item';
      item.id = `res-${key}`;
      item.innerHTML = `
        <div class="res-icon">${res.icon}</div>
        <div class="res-info">
          <div class="res-label">${res.label}</div>
          <div class="res-count"><span class="avail">${res.available}</span> / ${res.total} available</div>
          <div class="res-bar-track"><div class="res-bar-fill" style="width:${res.available/res.total*100}%;background:${res.color}"></div></div>
        </div>`;
      container.appendChild(item);
    }
  }

  // ── Resource Allocation Table ──────────────────────────────
  function updateResourceAllocation(data) {
    const tbody = document.getElementById('dispatch-tbody');
    if (!tbody) return;
    tbody.innerHTML = '';

    data.dispatch.forEach((d, i) => {
      const resStr = d.resources.map(r => `${r.icon}${r.count}`).join(' ');
      const row = document.createElement('tr');
      row.innerHTML = `
        <td><span class="priority-badge">#${i+1}</span></td>
        <td class="dispatch-name">${d.fireName.split('—')[0].trim()}</td>
        <td class="dispatch-res">${resStr}</td>
        <td><span class="threat-index-cell">${d.priority}</span></td>
        <td style="min-width:120px">
          <div style="display:flex; align-items:center; gap:6px;">
            <span class="boost-cell">+${d.estimatedContainmentBoost}%</span>
            <div style="flex:1; height:4px; background:#ffffff10; border-radius:4px; overflow:hidden;">
              <div style="width:${Math.min(100, d.estimatedContainmentBoost * 2.5)}%; height:100%; background:var(--safe);"></div>
            </div>
          </div>
        </td>
        <td>
          <button class="popup-btn" style="margin:0;padding:4px 8px;font-size:10px" 
            onclick="socket.emit('command', { command: 'UPDATE_CONTAINMENT', payload: { id: '${d.fireId}', boost: ${d.estimatedContainmentBoost} } })">
            DEPLOY
          </button>
        </td>`;
      tbody.appendChild(row);
    });

    // Update impact
    const imp = data.impact;
    updateEl('impact-structures', imp.structuresSaved.toLocaleString());
    updateEl('impact-lives', imp.livesSaved);
    updateEl('impact-coverage', imp.coveragePercent + '%');

    // Update map resource markers
    MapEngine.updateResourceMarkers(data.dispatch);

    // Coverage gaps
    const gapContainer = document.getElementById('resource-gaps');
    if (gapContainer && data.gaps?.length) {
      gapContainer.innerHTML = data.gaps.map(g =>
        `<span class="gap-badge">${g.icon} ${g.label}: ${g.remaining} unallocated</span>`
      ).join('');
    }
  }

  // ── Alert Feed ─────────────────────────────────────────────
  function updateAlertFeed(alerts) {
    const feed = document.getElementById('alert-feed');
    if (!feed) return;
    feed.innerHTML = '';

    [...alerts].reverse().slice(0, 12).forEach(a => {
      const item = document.createElement('div');
      item.className = `alert-item alert-${a.level}`;
      const t = a.time ? new Date(a.time).toLocaleTimeString() : '';
      item.innerHTML = `
        <div class="alert-dot"></div>
        <div class="alert-content">
          <div class="alert-msg">${a.msg}</div>
          <div class="alert-time">${t}</div>
        </div>`;
      feed.appendChild(item);
    });
  }

  // ── Fire Analysis Update from Agent ───────────────────────
  function updateFireAnalysis(fireAnalysis) {
    // Update fire cards with new spread rates
    fireAnalysis.forEach(fa => {
      const rosEl = document.querySelector(`#fire-card-${fa.fireId} .fcs-val`);
      // Re-render detail panel if this is selected fire
      if (fa.fireId === selectedFireId) {
        const fire = FireData.ACTIVE_FIRES.find(f => f.id === fa.fireId);
        const intEl = document.getElementById('detail-intensity');
        if (intEl) {
          intEl.textContent = fa.intensity;
          intEl.className = `intensity-badge intensity-${fa.intensity.toLowerCase()}`;
        }
        updateEl('detail-ros', fa.spreadRateKmh + ' km/h');
        updateEl('detail-threat', fa.threatIndex);
        updateEl('detail-spotting', fa.spotProbability + '%');
        const spotBar = document.getElementById('spotting-bar');
        if (spotBar) spotBar.style.width = fa.spotProbability + '%';

        renderAnalogues(fa.fireId);
      }
    });
  }

  function updateWeatherPanel(weatherResult) {
    if (selectedFireId && weatherResult?.conditions?.[selectedFireId]) {
      const w = weatherResult.conditions[selectedFireId];
      updateEl('detail-wind', `${Math.round(w.windSpeed)} km/h ${w.windDirLabel}`);
      updateEl('detail-humidity', Math.round(w.humidity) + '%');
      updateEl('detail-temp', w.temp.toFixed(1) + '°C');
      updateEl('detail-kbdi', Math.round(w.kbdi) + ' / 800');
      const kbdiBar = document.getElementById('kbdi-bar');
      if (kbdiBar) kbdiBar.style.width = (w.kbdi / 800 * 100) + '%';
      renderForecastChart(selectedFireId, w.forecast12h);
    }
  }

  function updateStrategicAdvice(advice) {
    if (!advice || advice.fireId !== selectedFireId) return;
    const panel = document.getElementById('strategic-advisor');
    if (!panel) return;

    panel.style.display = 'block';
    updateEl('strat-title', advice.title);
    updateEl('strat-summary', advice.summary);

    const points = document.getElementById('strat-points');
    if (points) {
      points.innerHTML = advice.points.map(p => `<li>${p}</li>`).join('');
    }
  }

  // ── Utilities ──────────────────────────────────────────────
  function updateEl(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  return { init, showFireDetail, buildFireList };
})();

// ── Boot Sequence ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Init map
  MapEngine.init();

  // Init dashboard
  AppDashboard.init();

  // Live clock
  setInterval(() => {
    const el = document.getElementById('live-clock');
    if (el) el.textContent = new Date().toLocaleTimeString();
  }, 1000);
});
