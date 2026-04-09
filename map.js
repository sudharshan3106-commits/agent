// ============================================================
// map.js — Leaflet Map Engine
// Fire markers, spread trajectories, wind vectors, terrain
// ============================================================

const MapEngine = (() => {
  let map, spreadLayers = {}, fireLayers = {}, windLayers = [], resourceMarkers = [];
  let selectedFireId = null;

  const SEVERITY_COLORS = {
    extreme: '#ff1a1a',
    high:    '#ff6600',
    moderate:'#ffaa00',
    low:     '#ffee00',
  };

  const INTENSITY_OPACITY = {
    EXTREME: 0.55,
    HIGH:    0.40,
    MODERATE:0.28,
    LOW:     0.15,
  };

  function init() {
    map = L.map('map', {
      center: [37.8, -120.2],
      zoom: 7,
      zoomControl: false,
    });

    // Dark basemap
    L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
      attribution: '© OpenStreetMap © CARTO',
      subdomains: 'abcd',
      maxZoom: 19,
    }).addTo(map);

    // Zoom control (top-right)
    L.control.zoom({ position: 'topright' }).addTo(map);

    // Draw initial fire markers
    drawFireMarkers();

    // Draw initial wind vectors
    drawWindVectors();

    // Legend
    addLegend();

    return map;
  }

  function drawFireMarkers() {
    // Clear existing
    Object.values(fireLayers).forEach(l => map.removeLayer(l));
    fireLayers = {};

    FireData.ACTIVE_FIRES.forEach(fire => {
      const color = SEVERITY_COLORS[fire.severity] || '#ffaa00';
      const size = Math.max(16, Math.min(40, fire.frp / 30));

      // Pulsing fire icon via DivIcon
      const icon = L.divIcon({
        className: '',
        html: `<div class="fire-marker" style="--color:${color};--size:${size}px">
                 <div class="fire-pulse"></div>
                 <div class="fire-core">🔥</div>
               </div>`,
        iconSize: [size + 20, size + 20],
        iconAnchor: [(size + 20) / 2, (size + 20) / 2],
      });

      const marker = L.marker([fire.lat, fire.lng], { icon })
        .bindPopup(buildFirePopup(fire), { maxWidth: 320, className: 'fire-popup' })
        .on('click', () => { selectedFireId = fire.id; onFireSelect(fire.id); });

      marker.addTo(map);
      fireLayers[fire.id] = marker;
    });
  }

  function buildFirePopup(fire) {
    const w = FireData.WEATHER[fire.id];
    const ros = FireData.computeSpreadRate(fire.id);
    const threat = FireData.getThreatIndex(fire.id);
    return `
      <div class="popup-card">
        <div class="popup-title">${fire.name}</div>
        <div class="popup-row"><span>FRP</span><b>${fire.frp.toFixed(1)} MW</b></div>
        <div class="popup-row"><span>Area</span><b>${fire.area.toLocaleString()} acres</b></div>
        <div class="popup-row"><span>Contained</span><b>${fire.containment}%</b></div>
        <div class="popup-row"><span>Spread Rate</span><b>${ros} km/h</b></div>
        <div class="popup-row"><span>Wind</span><b>${w.windSpeed} km/h ${w.windDirLabel}</b></div>
        <div class="popup-row"><span>Humidity</span><b>${w.humidity}%</b></div>
        <div class="popup-row"><span>Threat Index</span><b class="threat-val">${threat}</b></div>
        <button class="popup-btn" onclick="onFireSelect('${fire.id}')">Analyze Fire →</button>
      </div>`;
  }

  function drawSpreadTrajectory(fireId) {
    // Clear old rings for this fire
    if (spreadLayers[fireId]) {
      spreadLayers[fireId].forEach(l => map.removeLayer(l));
    }
    spreadLayers[fireId] = [];

    const trajectory = FireData.getSpreadTrajectory(fireId);
    const fire = FireData.ACTIVE_FIRES.find(f => f.id === fireId);
    const w = FireData.WEATHER[fireId];

    // Draw elliptical rings (approximated as circles offset by wind)
    trajectory.forEach((ring, i) => {
      setTimeout(() => {
        const color = ring.hour <= 4 ? '#ff1a1a' : ring.hour <= 8 ? '#ff6600' : '#ff9900';
        const opacity = 0.55 - i * 0.08;

        const circle = L.circle([ring.centerLat, ring.centerLng], {
          radius: ring.radiusKm * 1000,
          color,
          fillColor: color,
          fillOpacity: opacity * 0.3,
          weight: 2,
          opacity: opacity,
          dashArray: i > 0 ? '6,4' : null,
        }).addTo(map);

        // Label
        const label = L.marker([ring.centerLat, ring.centerLng], {
          icon: L.divIcon({
            className: '',
            html: `<div class="ring-label fade-in">+${ring.hour}h</div>`,
            iconSize: [40, 20],
            iconAnchor: [20, 10],
          }),
          interactive: false,
        }).addTo(map);

        spreadLayers[fireId].push(circle, label);
      }, i * 180); // Stagger the rendering for an outward-spreading animation effect
    });

    // Wind arrow from fire origin
    const angleRad = (w.windDir - 90) * Math.PI / 180;
    const arrowLen = 0.3;
    const destLat = fire.lat + arrowLen * Math.cos((w.windDir - 180) * Math.PI / 180);
    const destLng = fire.lng + arrowLen * Math.sin((w.windDir - 180) * Math.PI / 180);

    const windArrow = L.polyline([[fire.lat, fire.lng], [destLat, destLng]], {
      color: '#4fc3f7',
      weight: 3,
      opacity: 0.9,
    }).addTo(map);

    const arrowHead = L.marker([destLat, destLng], {
      icon: L.divIcon({
        className: '',
        html: `<div class="wind-arrow-head" style="transform:rotate(${w.windDir}deg)">▲</div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      }),
      interactive: false,
    }).addTo(map);

    spreadLayers[fireId].push(windArrow, arrowHead);
  }

  function drawWindVectors() {
    windLayers.forEach(l => map.removeLayer(l));
    windLayers = [];

    FireData.ACTIVE_FIRES.forEach(fire => {
      const w = FireData.WEATHER[fire.id];
      const gridStep = 0.4;
      for (let dlat = -0.6; dlat <= 0.6; dlat += gridStep) {
        for (let dlng = -0.8; dlng <= 0.8; dlng += gridStep) {
          const lat = fire.lat + dlat;
          const lng = fire.lng + dlng;
          const marker = L.marker([lat, lng], {
            icon: L.divIcon({
              className: '',
              html: `<div style="transform:rotate(${w.windDir}deg);opacity:0.8"><div class="wind-barb wind-barb-flow" style="animation-duration:${Math.max(0.5, 3.5 - (w.windSpeed / 15))}s; animation-delay:-${Math.random()*2}s">↑</div></div>`,
              iconSize: [12, 12],
              iconAnchor: [6, 6],
            }),
            interactive: false,
          }).addTo(map);
          windLayers.push(marker);
        }
      }
    });

    // Initial visibility check
    const windBtn = document.getElementById('btn-wind');
    if (windBtn && !windBtn.classList.contains('active')) {
      toggleWindLayer(false);
    }
  }

  function clearSpread(fireId) {
    if (spreadLayers[fireId]) {
      spreadLayers[fireId].forEach(l => map.removeLayer(l));
      spreadLayers[fireId] = [];
    }
  }

  function clearAllSpreads() {
    Object.keys(spreadLayers).forEach(clearSpread);
  }

  function focusFire(fireId) {
    const fire = FireData.ACTIVE_FIRES.find(f => f.id === fireId);
    if (!fire) return;
    map.setView([fire.lat, fire.lng], 9, { animate: true });
    setTimeout(() => drawSpreadTrajectory(fireId), 400);
  }

  function addLegend() {
    const legend = L.control({ position: 'bottomleft' });
    legend.onAdd = () => {
      const div = L.DomUtil.create('div', 'map-legend');
      div.innerHTML = `
        <div class="legend-title">Spread Trajectory</div>
        <div class="legend-item"><span class="legend-swatch" style="background:#ff1a1a"></span>0–4h (Extreme)</div>
        <div class="legend-item"><span class="legend-swatch" style="background:#ff6600"></span>4–8h (High)</div>
        <div class="legend-item"><span class="legend-swatch" style="background:#ff9900"></span>8–12h (Moderate)</div>
        <div class="legend-item"><span class="legend-swatch" style="background:#4fc3f7"></span>Wind Direction</div>
      `;
      return div;
    };
    legend.addTo(map);
  }

  function updateResourceMarkers(dispatch) {
    resourceMarkers.forEach(m => map.removeLayer(m));
    resourceMarkers = [];

    dispatch.forEach(d => {
      const fire = FireData.ACTIVE_FIRES.find(f => f.id === d.fireId);
      if (!fire) return;

      const icons = d.resources.map(r => r.icon).join('');
      const marker = L.marker([fire.lat + 0.05, fire.lng + 0.08], {
        icon: L.divIcon({
          className: '',
          html: `<div class="resource-marker">${icons}<br><span>${d.resources.reduce((s,r)=>s+r.count,0)}</span></div>`,
          iconSize: [60, 40],
          iconAnchor: [30, 20],
        }),
        interactive: false,
      }).addTo(map);
      resourceMarkers.push(marker);
    });
  }

  function toggleWindLayer(visible) {
    windLayers.forEach(l => {
      if (visible) map.addLayer(l);
      else map.removeLayer(l);
    });
  }

  function toggleResourceLayer(visible) {
    resourceMarkers.forEach(l => {
      if (visible) map.addLayer(l);
      else map.removeLayer(l);
    });
  }

  return { init, drawFireMarkers, drawSpreadTrajectory, focusFire, clearAllSpreads, updateResourceMarkers, drawWindVectors, toggleWindLayer, toggleResourceLayer };
})();

// Global handler for fire selection (called from popup)
function onFireSelect(fireId) {
  // Highlight card
  document.querySelectorAll('.fire-card').forEach(c => c.classList.remove('active'));
  const card = document.getElementById(`fire-card-${fireId}`);
  if (card) card.classList.add('active');

  // Update fire detail panel
  AppDashboard.showFireDetail(fireId);

  // Focus map
  MapEngine.focusFire(fireId);
}
