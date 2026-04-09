// ============================================================
// data.js — Simulated Big Data Engine
// MODIS/VIIRS, Weather, Terrain, Historical Fire Behavior
// ============================================================

const FireData = (() => {

  // ── Active Fires (lat, lng, metadata) ──────────────────────
  const ACTIVE_FIRES = [
    {
      id: 'FIRE-ALPHA-7',
      name: 'Alpha-7 — Sequoia Complex',
      lat: 36.48, lng: -118.74,
      frp: 842.3,           // Fire Radiative Power (MW)
      area: 12400,          // acres
      perimeter: 68.2,      // miles
      containment: 12,      // %
      severity: 'extreme',
      started: '2026-04-07T14:22:00Z',
      fuel: 'timber',
      slope: 38,            // degrees
    },
    {
      id: 'FIRE-BRAVO-3',
      name: 'Bravo-3 — Rim Fire',
      lat: 37.82, lng: -119.95,
      frp: 514.7,
      area: 7820,
      perimeter: 44.1,
      containment: 28,
      severity: 'high',
      started: '2026-04-08T09:10:00Z',
      fuel: 'chaparral',
      slope: 22,
    },
    {
      id: 'FIRE-CHARLIE-1',
      name: 'Charlie-1 — Mojave Border',
      lat: 35.12, lng: -117.21,
      frp: 287.5,
      area: 3200,
      perimeter: 28.8,
      containment: 45,
      severity: 'moderate',
      started: '2026-04-08T18:30:00Z',
      fuel: 'grass',
      slope: 8,
    },
    {
      id: 'FIRE-DELTA-9',
      name: 'Delta-9 — Cascade Foothills',
      lat: 40.65, lng: -122.40,
      frp: 673.1,
      area: 9100,
      perimeter: 55.7,
      containment: 7,
      severity: 'high',
      started: '2026-04-07T21:05:00Z',
      fuel: 'mixed conifer',
      slope: 31,
    },
    {
      id: 'FIRE-ECHO-2',
      name: 'Echo-2 — Napa Valley',
      lat: 38.51, lng: -122.28,
      frp: 189.4,
      area: 1840,
      perimeter: 18.9,
      containment: 62,
      severity: 'moderate',
      started: '2026-04-09T03:45:00Z',
      fuel: 'shrubland',
      slope: 14,
    },
  ];

  // ── MODIS/VIIRS Satellite Passes ───────────────────────────
  const SATELLITE_PASSES = [
    { sat: 'MODIS Terra',  time: '10:42 UTC', confidence: 98, frp: 842.3, hotspots: 247 },
    { sat: 'VIIRS NPP',    time: '10:11 UTC', confidence: 95, frp: 514.7, hotspots: 183 },
    { sat: 'MODIS Aqua',   time: '09:58 UTC', confidence: 91, frp: 673.1, hotspots: 209 },
    { sat: 'VIIRS NOAA-20',time: '09:33 UTC', confidence: 87, frp: 287.5, hotspots: 94 },
    { sat: 'Landsat-9',    time: '08:55 UTC', confidence: 99, frp: 189.4, hotspots: 61 },
  ];

  // ── Weather Conditions per Fire ────────────────────────────
  const WEATHER = {
    'FIRE-ALPHA-7': {
      windSpeed: 42,    // km/h
      windDir: 225,     // degrees (SW)
      windDirLabel: 'SW',
      humidity: 11,     // %
      temp: 38,         // °C
      kbdi: 724,        // Keetch-Byram Drought Index (max 800)
      redFlag: true,
      forecast12h: [42, 48, 55, 61, 58, 52, 46],  // wind speed per 2h
    },
    'FIRE-BRAVO-3': {
      windSpeed: 28,
      windDir: 270,
      windDirLabel: 'W',
      humidity: 16,
      temp: 34,
      kbdi: 612,
      redFlag: true,
      forecast12h: [28, 31, 35, 33, 29, 25, 22],
    },
    'FIRE-CHARLIE-1': {
      windSpeed: 18,
      windDir: 315,
      windDirLabel: 'NW',
      humidity: 23,
      temp: 31,
      kbdi: 498,
      redFlag: false,
      forecast12h: [18, 19, 21, 20, 18, 16, 14],
    },
    'FIRE-DELTA-9': {
      windSpeed: 35,
      windDir: 200,
      windDirLabel: 'SSW',
      humidity: 14,
      temp: 36,
      kbdi: 681,
      redFlag: true,
      forecast12h: [35, 40, 47, 52, 49, 43, 38],
    },
    'FIRE-ECHO-2': {
      windSpeed: 22,
      windDir: 245,
      windDirLabel: 'WSW',
      humidity: 19,
      temp: 29,
      kbdi: 441,
      redFlag: false,
      forecast12h: [22, 24, 26, 25, 23, 21, 19],
    },
  };

  // ── Terrain Data ───────────────────────────────────────────
  const TERRAIN = {
    'FIRE-ALPHA-7': { elevation: 2340, slope: 38, aspect: 'NE', fuelModel: 'TU5', canopyCover: 72 },
    'FIRE-BRAVO-3': { elevation: 1820, slope: 22, aspect: 'N',  fuelModel: 'SH7', canopyCover: 45 },
    'FIRE-CHARLIE-1':{ elevation: 920,  slope: 8,  aspect: 'W',  fuelModel: 'GR4', canopyCover: 12 },
    'FIRE-DELTA-9': { elevation: 2110, slope: 31, aspect: 'S',  fuelModel: 'TL8', canopyCover: 61 },
    'FIRE-ECHO-2':  { elevation: 680,  slope: 14, aspect: 'SW', fuelModel: 'SH3', canopyCover: 28 },
  };

  // ── Historical Fire Analogues ──────────────────────────────
  const HISTORICAL_FIRES = [
    {
      id: 'HIST-001', name: 'Camp Fire 2018',
      location: [39.81, -121.44], area: 153336, duration: 17,
      conditions: { wind: 80, humidity: 9, temp: 39, kbdi: 751 },
      similarity: 0, outcome: 'catastrophic',
    },
    {
      id: 'HIST-002', name: 'Dixie Fire 2021',
      location: [40.07, -121.31], area: 963309, duration: 104,
      conditions: { wind: 35, humidity: 11, temp: 38, kbdi: 734 },
      similarity: 0, outcome: 'extreme',
    },
    {
      id: 'HIST-003', name: 'Caldor Fire 2021',
      location: [38.66, -120.49], area: 221835, duration: 68,
      conditions: { wind: 48, humidity: 13, temp: 37, kbdi: 698 },
      similarity: 0, outcome: 'extreme',
    },
    {
      id: 'HIST-004', name: 'Creek Fire 2020',
      location: [37.22, -119.27], area: 379895, duration: 79,
      conditions: { wind: 55, humidity: 10, temp: 40, kbdi: 744 },
      similarity: 0, outcome: 'extreme',
    },
    {
      id: 'HIST-005', name: 'Thomas Fire 2017',
      location: [34.52, -119.28], area: 281893, duration: 40,
      conditions: { wind: 65, humidity: 8, temp: 35, kbdi: 712 },
      similarity: 0, outcome: 'catastrophic',
    },
  ];

  // ── Resource Inventory ─────────────────────────────────────
  const RESOURCES = {
    airTankers:    { total: 6, available: 3, label: 'Air Tankers',    icon: '✈️', color: '#4fc3f7' },
    helicopters:   { total: 12, available: 7, label: 'Helicopters',   icon: '🚁', color: '#81c784' },
    groundCrews:   { total: 28, available: 14, label: 'Ground Crews', icon: '👷', color: '#ffb74d' },
    dozers:        { total: 10, available: 4, label: 'Dozers',        icon: '🚜', color: '#e57373' },
    waterTenders:  { total: 18, available: 9, label: 'Water Tenders', icon: '🚒', color: '#ba68c8' },
  };

  // ── Rothermel Spread Model Constants ──────────────────────
  const FUEL_MODELS = {
    'TU5': { ros_base: 4.2, heat: 18500, extinction: 0.25 },  // Timber-Understory
    'SH7': { ros_base: 7.8, heat: 20000, extinction: 0.30 },  // Shrub
    'GR4': { ros_base: 12.1, heat: 16000, extinction: 0.15 }, // Grass
    'TL8': { ros_base: 3.6, heat: 17000, extinction: 0.20 },  // Timber Litter
    'SH3': { ros_base: 5.9, heat: 19000, extinction: 0.28 },  // Low Shrub
  };

  // Compute Rothermel spread rate (chains/hr → km/hr)
  function computeSpreadRate(fireId) {
    const w = WEATHER[fireId];
    const t = TERRAIN[fireId];
    const fm = FUEL_MODELS[t.fuelModel];
    if (!fm) return 0;

    const windFactor = 1 + (w.windSpeed / 20) * 1.8;
    const slopeFactor = 1 + (t.slope / 90) * 2.2;
    const moistureFactor = Math.max(0.1, 1 - (w.humidity / 35));
    const ros = fm.ros_base * windFactor * slopeFactor * moistureFactor;
    return Math.round(ros * 10) / 10; // km/hr
  }

  // Compute similarity between current conditions and historical fire
  function computeSimilarity(fireId, histFire) {
    const w = WEATHER[fireId];
    const diff = Math.abs(w.windSpeed - histFire.conditions.wind) / 80 +
                 Math.abs(w.humidity  - histFire.conditions.humidity) / 30 +
                 Math.abs(w.temp      - histFire.conditions.temp) / 45 +
                 Math.abs(w.kbdi      - histFire.conditions.kbdi) / 800;
    return Math.round((1 - diff / 4) * 100);
  }

  // Compute 12-hour spread trajectory rings
  function getSpreadTrajectory(fireId) {
    const fire = ACTIVE_FIRES.find(f => f.id === fireId);
    const w    = WEATHER[fireId];
    const ros  = computeSpreadRate(fireId);
    const rings = [];

    for (let h = 2; h <= 12; h += 2) {
      const dist = ros * h;           // km
      const angleRad = ((w.windDir + 180) % 360) * Math.PI / 180;
      rings.push({
        hour: h,
        radiusKm: dist,
        centerLat: fire.lat + (dist * 0.5 / 111) * Math.cos(angleRad),
        centerLng: fire.lng + (dist * 0.5 / (111 * Math.cos(fire.lat * Math.PI/180))) * Math.sin(angleRad),
        intensity: h <= 4 ? 'extreme' : h <= 8 ? 'high' : 'moderate',
      });
    }
    return rings;
  }

  // Compute threat index for optimizer (0–1000)
  function getThreatIndex(fireId) {
    const fire = ACTIVE_FIRES.find(f => f.id === fireId);
    const w    = WEATHER[fireId];
    const ros  = computeSpreadRate(fireId);
    return Math.round(
      (fire.frp / 10) * 0.3 +
      ros * 25 * 0.3 +
      (100 - fire.containment) * 4 * 0.2 +
      w.kbdi * 0.15 +
      (100 - w.humidity) * 3 * 0.05
    );
  }

  return {
    ACTIVE_FIRES,
    SATELLITE_PASSES,
    WEATHER,
    TERRAIN,
    HISTORICAL_FIRES,
    RESOURCES,
    FUEL_MODELS,
    computeSpreadRate,
    computeSimilarity,
    getSpreadTrajectory,
    getThreatIndex,
  };
})();
