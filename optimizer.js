// ============================================================
// optimizer.js — Resource Allocation Optimization Engine
// Greedy Weighted Threat-Priority Algorithm
// ============================================================

const ResourceOptimizer = (() => {

  // Resource effectiveness matrix: [resourceType][fuelModel] → effectiveness (0–1)
  const EFFECTIVENESS = {
    airTankers:   { TU5: 0.95, SH7: 0.88, GR4: 0.70, TL8: 0.90, SH3: 0.82 },
    helicopters:  { TU5: 0.80, SH7: 0.75, GR4: 0.85, TL8: 0.78, SH3: 0.80 },
    groundCrews:  { TU5: 0.70, SH7: 0.72, GR4: 0.88, TL8: 0.68, SH3: 0.76 },
    dozers:       { TU5: 0.85, SH7: 0.70, GR4: 0.76, TL8: 0.80, SH3: 0.72 },
    waterTenders: { TU5: 0.60, SH7: 0.65, GR4: 0.70, TL8: 0.58, SH3: 0.68 },
  };

  // Accessibility penalty based on slope (high slope = harder to access)
  function accessibilityFactor(slope) {
    if (slope < 15) return 1.0;
    if (slope < 25) return 0.85;
    if (slope < 35) return 0.70;
    return 0.55;
  }

  // ROI score: (containment_potential) / (resources_used)
  function computeROI(resourceType, fire, weather, terrain, threatIndex) {
    const eff = EFFECTIVENESS[resourceType]?.[terrain.fuelModel] ?? 0.7;
    const access = accessibilityFactor(terrain.slope);
    const urgency = (100 - fire.containment) / 100;
    const windPenalty = Math.max(0.3, 1 - (weather.windSpeed / 100));
    const roi = (eff * access * urgency * windPenalty * threatIndex) / 100;
    return Math.round(roi * 100) / 100;
  }

  // Main greedy optimizer — allocate resources across all fires
  function optimize(fires, weather, terrain, resources) {
    // Step 1: Score each fire
    const scored = fires.map(fire => ({
      fire,
      threatIndex: FireData.getThreatIndex(fire.id),
      spreadRate: FireData.computeSpreadRate(fire.id),
      weather: weather[fire.id],
      terrain: terrain[fire.id],
    })).sort((a, b) => b.threatIndex - a.threatIndex);

    // Step 2: Deep copy available resources
    const avail = {};
    const dispatch = [];

    for (const [type, res] of Object.entries(resources)) {
      avail[type] = res.available;
    }

    // Step 3: Greedy assignment — highest threat gets first pick
    for (const entry of scored) {
      const { fire, threatIndex, weather: w, terrain: t } = entry;
      const assignment = { fireId: fire.id, fireName: fire.name, resources: [], totalROI: 0, priority: 0 };

      for (const resType of Object.keys(avail)) {
        if (avail[resType] <= 0) continue;

        const roi = computeROI(resType, fire, w, t, threatIndex);
        const count = Math.min(avail[resType], recommendCount(resType, fire, threatIndex));

        if (count > 0 && roi > 0.1) {
          assignment.resources.push({
            type: resType,
            label: resources[resType].label,
            icon: resources[resType].icon,
            count,
            roi,
            effectiveness: Math.round(EFFECTIVENESS[resType]?.[t.fuelModel] * 100) ?? 70,
          });
          assignment.totalROI += roi * count;
          avail[resType] -= count;
        }
      }

      assignment.priority = threatIndex;
      assignment.estimatedContainmentBoost = Math.min(
        35,
        Math.round(assignment.totalROI * 8)
      );
      dispatch.push(assignment);
    }

    // Step 4: Coverage gap analysis
    const gaps = [];
    for (const [type, count] of Object.entries(avail)) {
      if (count > 0) {
        gaps.push({ type, label: resources[type].label, icon: resources[type].icon, remaining: count });
      }
    }

    return { dispatch, gaps, scored };
  }

  // Recommend how many of each resource type per fire based on threat
  function recommendCount(resType, fire, threatIndex) {
    if (threatIndex > 700) {
      return resType === 'airTankers' ? 2 : resType === 'groundCrews' ? 4 : resType === 'helicopters' ? 3 : 2;
    } else if (threatIndex > 400) {
      return resType === 'airTankers' ? 1 : resType === 'groundCrews' ? 3 : resType === 'helicopters' ? 2 : 1;
    } else {
      return resType === 'groundCrews' ? 2 : 1;
    }
  }

  // Estimate lives & structures saved (simplified model)
  function estimateImpact(dispatch) {
    let structuresSaved = 0;
    let livesSaved = 0;
    let coverage = 0;

    for (const d of dispatch) {
      const boost = d.estimatedContainmentBoost;
      structuresSaved += Math.round(boost * 14.2);
      livesSaved += Math.round(boost * 0.8);
      coverage += boost;
    }

    return {
      structuresSaved,
      livesSaved,
      coveragePercent: Math.min(95, Math.round(coverage / dispatch.length)),
    };
  }

  return { optimize, estimateImpact };
})();
