import { supabase, isSupabaseConfigured } from './supabase';
import { calculateProfileCompletion } from '../utils/profileCompletion';
import { DEMO_USER_PROFILE } from '../utils/demoData';
import { deleteResumeFile } from './storageService';

const LOCAL_STORAGE_KEY_PREFIX = 'ai_skill_twin_profile_';

/**
 * Helper to get local fallback state for offline / development sandbox mode
 */
function getLocalProfileData(userId = 'default_user') {
  try {
    const raw = localStorage.getItem(`${LOCAL_STORAGE_KEY_PREFIX}${userId}`);
    if (raw) return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading local profile:', err);
  }

  // Seed default data for sandbox
  const defaultData = {
    profile: {
      user_id: userId,
      full_name: DEMO_USER_PROFILE.name,
      email: DEMO_USER_PROFILE.email,
      phone: '+91 98765 43210',
      city: 'Bangalore',
      state: 'Karnataka',
      country: 'India',
      bio: DEMO_USER_PROFILE.headline,
      profile_photo_url: DEMO_USER_PROFILE.avatar,
      resume_url: null,
      resume_filename: null,
      resume_filesize: null,
      resume_uploaded_at: null,
      profile_completion: 80,
    },
    education: [
      {
        id: 'edu-1',
        degree: DEMO_USER_PROFILE.degree,
        institution: DEMO_USER_PROFILE.university,
        department: 'Computer Science & Engineering',
        graduation_year: DEMO_USER_PROFILE.graduationYear,
        cgpa: 8.9,
      },
    ],
    skills: [
      { id: 'sk-1', skill_name: 'React.js & Next.js', category: 'Web Development', proficiency: 85, source: 'self_reported' },
      { id: 'sk-2', skill_name: 'Node.js & Express', category: 'Programming', proficiency: 85, source: 'self_reported' },
      { id: 'sk-3', skill_name: 'PostgreSQL & Supabase', category: 'Database', proficiency: 60, source: 'self_reported' },
      { id: 'sk-4', skill_name: 'Data Structures & Algorithms', category: 'Data Science', proficiency: 85, source: 'self_reported' },
    ],
    projects: [
      {
        id: 'proj-1',
        title: 'AI Skill Twin Career Platform',
        description: 'Intelligent full-stack career platform utilizing digital twin analytics, roadmaps, and adaptive testing.',
        technologies: ['React', 'Node.js', 'Supabase', 'Tailwind CSS'],
        github_url: 'https://github.com/example/ai-skill-twin',
        demo_url: 'https://aiskilltwin.demo',
      },
    ],
    experience: [
      {
        id: 'exp-1',
        company: 'InnovateAI Labs',
        role: 'Full Stack Web Developer Intern',
        description: 'Built responsive dashboard interfaces and REST microservices in Node.js.',
        start_date: '2025-06-01',
        end_date: '2025-08-31',
        is_current: false,
      },
    ],
    certifications: [
      {
        id: 'cert-1',
        name: 'Meta Front-End Developer Professional Certificate',
        issuing_organization: 'Coursera / Meta',
        issue_date: '2025-04-15',
        credential_url: 'https://coursera.org/verify/demo',
      },
    ],
    achievements: [
      {
        id: 'ach-1',
        title: 'Finalist at National Smart Hackathon 2025',
        description: 'Selected top 10 out of 500+ collegiate engineering teams for building AI career tooling.',
        achievement_date: '2025-11-20',
      },
    ],
    careerGoals: {
      target_role: 'Full Stack Developer',
      target_industry: 'Technology & AI Startups',
      experience_level: 'Entry Level / New Grad',
    },
    jobPreferences: {
      work_mode: 'hybrid',
      current_city: 'Bangalore',
      current_state: 'Karnataka',
      current_country: 'India',
      preferred_locations: ['Bangalore', 'Chennai', 'Coimbatore', 'Remote'],
      willing_to_relocate: 'Yes',
      minimum_salary: 800000,
      maximum_commute_distance: 25,
    },
  };

  const { totalPercentage } = calculateProfileCompletion(defaultData);
  defaultData.profile.profile_completion = totalPercentage;
  return defaultData;
}

function setLocalProfileData(userId, data) {
  try {
    const { totalPercentage } = calculateProfileCompletion(data);
    data.profile.profile_completion = totalPercentage;
    localStorage.setItem(`${LOCAL_STORAGE_KEY_PREFIX}${userId}`, JSON.stringify(data));
  } catch (err) {
    console.error('Error saving local profile:', err);
  }
}

/**
 * Fetch complete user profile and all associated relational records
 */
export async function fetchFullUserProfile(userId, userEmail = '', userFullName = '') {
  if (!isSupabaseConfigured || !supabase) {
    const data = getLocalProfileData(userId);
    if (userEmail && data.profile) data.profile.email = userEmail;
    if (userFullName && data.profile) data.profile.full_name = userFullName;
    return { success: true, data };
  }

  try {
    // 1. Fetch Profile
    let { data: profile, error: pErr } = await supabase
      .from('profiles')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    if (!profile) {
      // Auto-create profile if missing
      const { data: newProfile, error: createErr } = await supabase
        .from('profiles')
        .insert({
          user_id: userId,
          full_name: userFullName || 'Student User',
          email: userEmail || 'student@university.edu',
          profile_completion: 15,
        })
        .select()
        .single();

      if (createErr) throw createErr;
      profile = newProfile;
    }

    // 2. Fetch parallel relational tables
    const [
      { data: education },
      { data: skills },
      { data: projects },
      { data: experience },
      { data: certifications },
      { data: achievements },
      { data: careerGoals },
      { data: jobPreferences },
    ] = await Promise.all([
      supabase.from('education').select('*').eq('user_id', userId),
      supabase.from('user_skills').select('*').eq('user_id', userId),
      supabase.from('projects').select('*').eq('user_id', userId),
      supabase.from('experience').select('*').eq('user_id', userId),
      supabase.from('certifications').select('*').eq('user_id', userId),
      supabase.from('achievements').select('*').eq('user_id', userId),
      supabase.from('career_goals').select('*').eq('user_id', userId).maybeSingle(),
      supabase.from('job_preferences').select('*').eq('user_id', userId).maybeSingle(),
    ]);

    const fullData = {
      profile: profile || {},
      education: education || [],
      skills: skills || [],
      projects: projects || [],
      experience: experience || [],
      certifications: certifications || [],
      achievements: achievements || [],
      careerGoals: careerGoals || null,
      jobPreferences: jobPreferences || null,
    };

    // Calculate and sync current completion
    const { totalPercentage } = calculateProfileCompletion(fullData);
    if (profile && profile.profile_completion !== totalPercentage) {
      await supabase
        .from('profiles')
        .update({ profile_completion: totalPercentage, updated_at: new Date().toISOString() })
        .eq('user_id', userId);
      fullData.profile.profile_completion = totalPercentage;
    }

    return { success: true, data: fullData };
  } catch (error) {
    console.error('Failed to fetch profile from Supabase:', error);
    return { success: true, data: getLocalProfileData(userId), fallback: true };
  }
}

/**
 * Save / Update Personal Information
 */
export async function savePersonalInfo(userId, personalData) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalProfileData(userId);
    current.profile = { ...current.profile, ...personalData, updated_at: new Date().toISOString() };
    setLocalProfileData(userId, current);
    return { success: true, data: current.profile };
  }

  const { data, error } = await supabase
    .from('profiles')
    .update({
      ...personalData,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId)
    .select()
    .single();

  if (error) throw error;
  return { success: true, data };
}

/**
 * Save Resume Metadata
 */
export async function saveResumeMetadata(userId, resumeMetadata) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalProfileData(userId);
    current.profile = {
      ...current.profile,
      ...resumeMetadata,
      resume_updated_at: new Date().toISOString(),
    };
    setLocalProfileData(userId, current);
    return { success: true, data: current.profile };
  }

  const { data, error } = await supabase
    .from('profiles')
    .update({
      ...resumeMetadata,
      resume_updated_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId)
    .select()
    .single();

  if (error) throw error;
  return { success: true, data };
}

/**
 * Delete Resume
 */
export async function removeResume(userId, filename) {
  await deleteResumeFile(userId, filename);

  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalProfileData(userId);
    current.profile.resume_url = null;
    current.profile.resume_filename = null;
    current.profile.resume_filesize = null;
    current.profile.resume_uploaded_at = null;
    current.profile.resume_updated_at = null;
    setLocalProfileData(userId, current);
    return { success: true };
  }

  const { data, error } = await supabase
    .from('profiles')
    .update({
      resume_url: null,
      resume_filename: null,
      resume_filesize: null,
      resume_uploaded_at: null,
      resume_updated_at: null,
      updated_at: new Date().toISOString(),
    })
    .eq('user_id', userId)
    .select()
    .single();

  if (error) throw error;
  return { success: true, data };
}

/**
 * Save Education records
 */
export async function saveEducationList(userId, educationList) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalProfileData(userId);
    current.education = educationList;
    setLocalProfileData(userId, current);
    return { success: true, data: educationList };
  }

  await supabase.from('education').delete().eq('user_id', userId);
  if (educationList.length > 0) {
    const cleanList = educationList.map((item) => {
      const { id, ...rest } = item;
      return { ...rest, user_id: userId };
    });
    const { data, error } = await supabase.from('education').insert(cleanList).select();
    if (error) throw error;
    return { success: true, data };
  }
  return { success: true, data: [] };
}

/**
 * Save User Skills
 */
export async function saveSkillsList(userId, skillsList) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalProfileData(userId);
    current.skills = skillsList;
    setLocalProfileData(userId, current);
    return { success: true, data: skillsList };
  }

  await supabase.from('user_skills').delete().eq('user_id', userId);
  if (skillsList.length > 0) {
    const cleanList = skillsList.map((item) => {
      const { id, ...rest } = item;
      return { ...rest, user_id: userId };
    });
    const { data, error } = await supabase.from('user_skills').insert(cleanList).select();
    if (error) throw error;
    return { success: true, data };
  }
  return { success: true, data: [] };
}

/**
 * Save Projects
 */
export async function saveProjectsList(userId, projectsList) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalProfileData(userId);
    current.projects = projectsList;
    setLocalProfileData(userId, current);
    return { success: true, data: projectsList };
  }

  await supabase.from('projects').delete().eq('user_id', userId);
  if (projectsList.length > 0) {
    const cleanList = projectsList.map((item) => {
      const { id, ...rest } = item;
      return { ...rest, user_id: userId };
    });
    const { data, error } = await supabase.from('projects').insert(cleanList).select();
    if (error) throw error;
    return { success: true, data };
  }
  return { success: true, data: [] };
}

/**
 * Save Experience
 */
export async function saveExperienceList(userId, experienceList) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalProfileData(userId);
    current.experience = experienceList;
    setLocalProfileData(userId, current);
    return { success: true, data: experienceList };
  }

  await supabase.from('experience').delete().eq('user_id', userId);
  if (experienceList.length > 0) {
    const cleanList = experienceList.map((item) => {
      const { id, ...rest } = item;
      return { ...rest, user_id: userId };
    });
    const { data, error } = await supabase.from('experience').insert(cleanList).select();
    if (error) throw error;
    return { success: true, data };
  }
  return { success: true, data: [] };
}

/**
 * Save Certifications
 */
export async function saveCertificationsList(userId, certsList) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalProfileData(userId);
    current.certifications = certsList;
    setLocalProfileData(userId, current);
    return { success: true, data: certsList };
  }

  await supabase.from('certifications').delete().eq('user_id', userId);
  if (certsList.length > 0) {
    const cleanList = certsList.map((item) => {
      const { id, ...rest } = item;
      return { ...rest, user_id: userId };
    });
    const { data, error } = await supabase.from('certifications').insert(cleanList).select();
    if (error) throw error;
    return { success: true, data };
  }
  return { success: true, data: [] };
}

/**
 * Save Achievements
 */
export async function saveAchievementsList(userId, achievementsList) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalProfileData(userId);
    current.achievements = achievementsList;
    setLocalProfileData(userId, current);
    return { success: true, data: achievementsList };
  }

  await supabase.from('achievements').delete().eq('user_id', userId);
  if (achievementsList.length > 0) {
    const cleanList = achievementsList.map((item) => {
      const { id, ...rest } = item;
      return { ...rest, user_id: userId };
    });
    const { data, error } = await supabase.from('achievements').insert(cleanList).select();
    if (error) throw error;
    return { success: true, data };
  }
  return { success: true, data: [] };
}

/**
 * Save Career Goals
 */
export async function saveCareerGoals(userId, goalsData) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalProfileData(userId);
    current.careerGoals = goalsData;
    setLocalProfileData(userId, current);
    return { success: true, data: goalsData };
  }

  const { data, error } = await supabase
    .from('career_goals')
    .upsert({ ...goalsData, user_id: userId, updated_at: new Date().toISOString() }, { onConflict: 'user_id' })
    .select()
    .single();

  if (error) throw error;
  return { success: true, data };
}

/**
 * Save Job Preferences
 */
export async function saveJobPreferences(userId, prefsData) {
  if (!isSupabaseConfigured || !supabase) {
    const current = getLocalProfileData(userId);
    current.jobPreferences = prefsData;
    setLocalProfileData(userId, current);
    return { success: true, data: prefsData };
  }

  const { data, error } = await supabase
    .from('job_preferences')
    .upsert({ ...prefsData, user_id: userId, updated_at: new Date().toISOString() }, { onConflict: 'user_id' })
    .select()
    .single();

  if (error) throw error;
  return { success: true, data };
}
