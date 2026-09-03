const supabase = require('../config/supabase');
const { successResponse, errorResponse } = require('../utils/response');

const getSkillTwin = async (req, res) => {
  const userId = req.user?.id || 'demo-student-id-001';

  if (!supabase) {
    return successResponse(res, 'Skill Twin score vector', {
      overallScore: 84,
      tier: 'Advanced Apprentice',
      breakdown: [
        { subject: 'Frontend (React/Next)', score: 88, fullMark: 100 },
        { subject: 'Backend (Node/Express)', score: 82, fullMark: 100 },
        { subject: 'Databases (SQL/NoSQL)', score: 78, fullMark: 100 },
        { subject: 'Data Structures & Algorithms', score: 85, fullMark: 100 },
        { subject: 'System Design & DevOps', score: 62, fullMark: 100 },
        { subject: 'Problem Solving / Aptitude', score: 86, fullMark: 100 },
      ],
    });
  }

  try {
    const { data: skills, error } = await supabase
      .from('user_skills')
      .select('*')
      .eq('user_id', userId);

    if (error) throw error;
    return successResponse(res, 'User skills retrieved', skills);
  } catch (error) {
    return errorResponse(res, 'Failed to fetch skill twin data', 500, error);
  }
};

const getSkillGaps = (req, res) => {
  return successResponse(res, 'Detected skill gaps', {
    totalGaps: 4,
    gaps: [
      { skill: 'Docker & Containerization', priority: 'High', estimatedHours: 8 },
      { skill: 'System Design & Scalability', priority: 'High', estimatedHours: 14 },
    ],
  });
};

const updateSkills = async (req, res) => {
  const userId = req.user?.id || 'demo-student-id-001';
  const { skills } = req.body || {};

  if (!supabase) {
    return successResponse(res, 'Skills updated (local mode)', skills || []);
  }

  try {
    await supabase.from('user_skills').delete().eq('user_id', userId);
    if (skills && skills.length > 0) {
      const clean = skills.map((s) => ({ ...s, user_id: userId }));
      const { data, error } = await supabase.from('user_skills').insert(clean).select();
      if (error) throw error;
      return successResponse(res, 'Skills saved successfully', data);
    }
    return successResponse(res, 'Skills cleared', []);
  } catch (error) {
    return errorResponse(res, 'Failed to update skills', 500, error);
  }
};

const getJobReadiness = (req, res) => {
  return successResponse(res, 'Job readiness evaluation', {
    readinessPercentage: 78,
    targetRole: 'Full Stack Developer',
    status: 'High Potential',
  });
};

module.exports = {
  getSkillTwin,
  getSkillGaps,
  updateSkills,
  getJobReadiness,
};
