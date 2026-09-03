const supabase = require('../config/supabase');
const { successResponse, errorResponse } = require('../utils/response');
const { calculateProfileCompletion } = require('../utils/profileCompletion');

/**
 * Get full user profile and associated entities with deterministic completion calculation
 */
const getProfile = async (req, res) => {
  const userId = req.user?.id || 'demo-student-id-001';

  if (!supabase) {
    // Local development fallback
    const mockProfile = {
      profile: {
        user_id: userId,
        full_name: req.user?.user_metadata?.full_name || 'Alex Morgan',
        email: req.user?.email || 'alex.morgan@university.edu',
        phone: '+91 98765 43210',
        city: 'Bangalore',
        state: 'Karnataka',
        country: 'India',
        bio: 'Computer Science Undergraduate & Aspiring Full-Stack AI Engineer',
        resume_url: null,
        resume_filename: null,
        resume_filesize: null,
        resume_uploaded_at: null,
        profile_completion: 80,
      },
      education: [
        {
          id: 'edu-1',
          degree: 'B.Tech Computer Science & Engineering',
          institution: 'National Institute of Technology',
          department: 'Computer Science',
          graduation_year: 2026,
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
          title: 'AI Skill Twin Platform',
          description: 'Career intelligence platform for engineering students.',
          technologies: ['React', 'Node.js', 'PostgreSQL'],
          github_url: 'https://github.com/example/ai-skill-twin',
        },
      ],
      experience: [
        {
          id: 'exp-1',
          company: 'InnovateAI Labs',
          role: 'Full Stack Web Developer Intern',
          start_date: '2025-06-01',
          end_date: '2025-08-31',
          is_current: false,
        },
      ],
      certifications: [
        {
          id: 'cert-1',
          name: 'Meta Front-End Developer Professional Certificate',
          issuing_organization: 'Meta / Coursera',
          issue_date: '2025-04-15',
        },
      ],
      achievements: [
        {
          id: 'ach-1',
          title: 'Finalist at National Smart Hackathon',
          achievement_date: '2025-11-20',
        },
      ],
      careerGoals: {
        target_role: 'Full Stack Developer',
        target_industry: 'Technology & AI Startups',
        experience_level: 'Entry Level / New Grad',
      },
      jobPreferences: {
        current_city: 'Bangalore',
        current_state: 'Karnataka',
        current_country: 'India',
        work_mode: 'hybrid',
        preferred_locations: ['Bangalore', 'Chennai', 'Coimbatore', 'Remote'],
        willing_to_relocate: 'Yes',
        minimum_salary: 800000,
        maximum_commute_distance: 25,
      },
    };

    const completion = calculateProfileCompletion(mockProfile);
    mockProfile.profile.profile_completion = completion;
    return successResponse(res, 'Profile retrieved (local mode)', mockProfile);
  }

  try {
    const [
      { data: profile, error: pErr },
      { data: education },
      { data: skills },
      { data: projects },
      { data: experience },
      { data: certifications },
      { data: achievements },
      { data: careerGoals },
      { data: jobPreferences },
    ] = await Promise.all([
      supabase.from('profiles').select('*').eq('user_id', userId).maybeSingle(),
      supabase.from('education').select('*').eq('user_id', userId),
      supabase.from('user_skills').select('*').eq('user_id', userId),
      supabase.from('projects').select('*').eq('user_id', userId),
      supabase.from('experience').select('*').eq('user_id', userId),
      supabase.from('certifications').select('*').eq('user_id', userId),
      supabase.from('achievements').select('*').eq('user_id', userId),
      supabase.from('career_goals').select('*').eq('user_id', userId).maybeSingle(),
      supabase.from('job_preferences').select('*').eq('user_id', userId).maybeSingle(),
    ]);

    if (pErr) throw pErr;

    const fullData = {
      profile: profile || { user_id: userId, full_name: req.user?.user_metadata?.full_name || 'Student User', email: req.user.email },
      education: education || [],
      skills: skills || [],
      projects: projects || [],
      experience: experience || [],
      certifications: certifications || [],
      achievements: achievements || [],
      careerGoals: careerGoals || null,
      jobPreferences: jobPreferences || null,
    };

    const completion = calculateProfileCompletion(fullData);
    if (profile && profile.profile_completion !== completion) {
      await supabase
        .from('profiles')
        .update({ profile_completion: completion, updated_at: new Date().toISOString() })
        .eq('user_id', userId);
      fullData.profile.profile_completion = completion;
    }

    return successResponse(res, 'User profile retrieved successfully', fullData);
  } catch (error) {
    return errorResponse(res, 'Failed to fetch user profile', 500, error);
  }
};

/**
 * Update personal profile details
 */
const updateProfile = async (req, res) => {
  const userId = req.user?.id || 'demo-student-id-001';
  const updateData = req.body || {};

  if (!supabase) {
    return successResponse(res, 'Profile updated (local mode)', updateData);
  }

  try {
    const { data, error } = await supabase
      .from('profiles')
      .update({
        ...updateData,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw error;
    return successResponse(res, 'Profile updated successfully', data);
  } catch (error) {
    return errorResponse(res, 'Failed to update profile', 500, error);
  }
};

/**
 * Update Resume Metadata
 */
const updateResume = async (req, res) => {
  const userId = req.user?.id || 'demo-student-id-001';
  const { resume_url, resume_filename, resume_filesize, resume_uploaded_at } = req.body || {};

  if (!supabase) {
    return successResponse(res, 'Resume metadata updated (local mode)', req.body);
  }

  try {
    const { data, error } = await supabase
      .from('profiles')
      .update({
        resume_url,
        resume_filename,
        resume_filesize,
        resume_uploaded_at: resume_uploaded_at || new Date().toISOString(),
        resume_updated_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', userId)
      .select()
      .single();

    if (error) throw error;
    return successResponse(res, 'Resume metadata saved successfully', data);
  } catch (error) {
    return errorResponse(res, 'Failed to update resume metadata', 500, error);
  }
};

/**
 * Delete Resume
 */
const deleteResume = async (req, res) => {
  const userId = req.user?.id || 'demo-student-id-001';

  if (!supabase) {
    return successResponse(res, 'Resume deleted (local mode)');
  }

  try {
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
    return successResponse(res, 'Resume deleted successfully', data);
  } catch (error) {
    return errorResponse(res, 'Failed to delete resume', 500, error);
  }
};

module.exports = {
  getProfile,
  updateProfile,
  updateResume,
  deleteResume,
};
