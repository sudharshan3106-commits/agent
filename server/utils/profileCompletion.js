/**
 * Deterministic Profile Completion Calculator (Server side)
 */

function calculateProfileCompletion(data = {}) {
  const {
    profile = {},
    education = [],
    skills = [],
    projects = [],
    experience = [],
    certifications = [],
    achievements = [],
    careerGoals = null,
    jobPreferences = null,
  } = data;

  let total = 0;

  // 1. Personal Info (15%)
  if (profile.full_name && profile.email) {
    let score = 8;
    if (profile.phone && profile.phone.trim().length > 5) score += 2;
    if (profile.city || profile.state) score += 2;
    if (profile.bio && profile.bio.trim().length > 10) score += 3;
    total += Math.min(15, score);
  }

  // 2. Education (15%)
  if (Array.isArray(education) && education.length > 0) {
    if (education.some((e) => e.degree && e.institution)) {
      total += 15;
    }
  }

  // 3. Skills (15%)
  if (Array.isArray(skills) && skills.length > 0) {
    if (skills.length >= 3) {
      total += 15;
    } else {
      total += Math.round((skills.length / 3) * 15);
    }
  }

  // 4. Projects (15%)
  if (Array.isArray(projects) && projects.length > 0) {
    if (projects.some((p) => p.title && p.title.trim().length > 0)) {
      total += 15;
    }
  }

  // 5. Experience (10%)
  if (Array.isArray(experience) && experience.length > 0) {
    if (experience.some((ex) => ex.company && (ex.role || ex.job_title))) {
      total += 10;
    }
  }

  // 6. Certifications (10%)
  if (Array.isArray(certifications) && certifications.length > 0) {
    if (certifications.some((c) => c.name && c.issuing_organization)) {
      total += 10;
    }
  }

  // 7. Achievements (5%)
  if (Array.isArray(achievements) && achievements.length > 0) {
    if (achievements.some((a) => a.title)) {
      total += 5;
    }
  }

  // 8. Career Goals (5%)
  if (careerGoals && careerGoals.target_role && careerGoals.target_role.trim().length > 0) {
    total += 5;
  }

  // 9. Job Preferences (5%)
  if (
    jobPreferences &&
    (jobPreferences.work_mode ||
      (Array.isArray(jobPreferences.preferred_locations) && jobPreferences.preferred_locations.length > 0))
  ) {
    total += 5;
  }

  // 10. Resume (5%)
  if (profile.resume_url || profile.resume_filename) {
    total += 5;
  }

  return Math.min(100, Math.max(0, total));
}

module.exports = {
  calculateProfileCompletion,
};
