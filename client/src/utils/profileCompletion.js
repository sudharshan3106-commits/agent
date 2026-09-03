/**
 * Deterministic Profile Completion Calculator
 * 
 * Weights (Total 100%):
 * - Personal Information:  15%
 * - Education:             15%
 * - Skills:                15%
 * - Projects:              15%
 * - Experience:            10%
 * - Certifications:        10%
 * - Achievements:           5%
 * - Career Goal:            5%
 * - Job Preferences:        5%
 * - Resume Upload:          5%
 */

export const SECTION_WEIGHTS = {
  personalInfo: 15,
  education: 15,
  skills: 15,
  projects: 15,
  experience: 10,
  certifications: 10,
  achievements: 5,
  careerGoals: 5,
  jobPreferences: 5,
  resume: 5,
};

export function calculateProfileCompletion(data = {}) {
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

  const breakdown = {
    personalInfo: { id: 'personal', earned: 0, max: 15, label: 'Personal Information', completed: false },
    education: { id: 'education', earned: 0, max: 15, label: 'Education', completed: false },
    skills: { id: 'skills', earned: 0, max: 15, label: 'Skills', completed: false },
    projects: { id: 'projects', earned: 0, max: 15, label: 'Projects', completed: false },
    experience: { id: 'experience', earned: 0, max: 10, label: 'Experience', completed: false },
    certifications: { id: 'certifications', earned: 0, max: 10, label: 'Certifications', completed: false },
    achievements: { id: 'achievements', earned: 0, max: 5, label: 'Achievements', completed: false },
    careerGoals: { id: 'careerGoals', earned: 0, max: 5, label: 'Career Goal', completed: false },
    jobPreferences: { id: 'jobPreferences', earned: 0, max: 5, label: 'Job Preferences', completed: false },
    resume: { id: 'resume', earned: 0, max: 5, label: 'Resume', completed: false },
  };

  // 1. Personal Info (15%)
  if (profile.full_name && profile.email) {
    let score = 8;
    if (profile.phone && profile.phone.trim().length > 5) score += 2;
    if (profile.city || profile.state) score += 2;
    if (profile.bio && profile.bio.trim().length > 10) score += 3;
    breakdown.personalInfo.earned = Math.min(15, score);
    if (breakdown.personalInfo.earned >= 12) breakdown.personalInfo.completed = true;
  }

  // 2. Education (15%)
  if (Array.isArray(education) && education.length > 0) {
    const valid = education.filter((e) => e.degree && e.institution);
    if (valid.length > 0) {
      breakdown.education.earned = 15;
      breakdown.education.completed = true;
    }
  }

  // 3. Skills (15%) - at least 3 skills
  if (Array.isArray(skills) && skills.length > 0) {
    if (skills.length >= 3) {
      breakdown.skills.earned = 15;
      breakdown.skills.completed = true;
    } else {
      breakdown.skills.earned = Math.round((skills.length / 3) * 15);
    }
  }

  // 4. Projects (15%) - at least 1 project with title
  if (Array.isArray(projects) && projects.length > 0) {
    const valid = projects.filter((p) => p.title && p.title.trim().length > 0);
    if (valid.length > 0) {
      breakdown.projects.earned = 15;
      breakdown.projects.completed = true;
    }
  }

  // 5. Experience (10%)
  if (Array.isArray(experience) && experience.length > 0) {
    const valid = experience.filter((ex) => ex.company && (ex.role || ex.job_title));
    if (valid.length > 0) {
      breakdown.experience.earned = 10;
      breakdown.experience.completed = true;
    }
  }

  // 6. Certifications (10%)
  if (Array.isArray(certifications) && certifications.length > 0) {
    const valid = certifications.filter((c) => c.name && c.issuing_organization);
    if (valid.length > 0) {
      breakdown.certifications.earned = 10;
      breakdown.certifications.completed = true;
    }
  }

  // 7. Achievements (5%)
  if (Array.isArray(achievements) && achievements.length > 0) {
    const valid = achievements.filter((a) => a.title);
    if (valid.length > 0) {
      breakdown.achievements.earned = 5;
      breakdown.achievements.completed = true;
    }
  }

  // 8. Career Goals (5%)
  if (careerGoals && careerGoals.target_role && careerGoals.target_role.trim().length > 0) {
    breakdown.careerGoals.earned = 5;
    breakdown.careerGoals.completed = true;
  }

  // 9. Job Preferences (5%)
  if (
    jobPreferences &&
    (jobPreferences.work_mode ||
      (Array.isArray(jobPreferences.preferred_locations) && jobPreferences.preferred_locations.length > 0))
  ) {
    breakdown.jobPreferences.earned = 5;
    breakdown.jobPreferences.completed = true;
  }

  // 10. Resume (5%)
  if (profile.resume_url || profile.resume_filename) {
    breakdown.resume.earned = 5;
    breakdown.resume.completed = true;
  }

  const totalPercentage = Object.values(breakdown).reduce((sum, s) => sum + s.earned, 0);

  const completedSections = Object.values(breakdown).filter((s) => s.completed);
  const incompleteSections = Object.values(breakdown).filter((s) => !s.completed);

  return {
    totalPercentage: Math.min(100, Math.max(0, totalPercentage)),
    breakdown,
    completedSections,
    incompleteSections,
  };
}

export default calculateProfileCompletion;
