import React, { useState } from 'react';
import { Target, Calendar, Briefcase, Check, Sparkles } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';

export const SUGGESTED_ROLES = [
  'Software Developer',
  'Full Stack Developer',
  'Frontend Developer',
  'Backend Developer',
  'Data Analyst',
  'Data Scientist',
  'Machine Learning Engineer',
  'Cloud Engineer',
  'DevOps Engineer',
  'Cybersecurity Analyst',
  'UI/UX Designer',
];

export const EXPERIENCE_LEVELS = [
  'Internship',
  'Entry Level / New Grad',
  'Junior (1-2 yrs)',
  'Mid-Level (3-5 yrs)',
];

export const INDUSTRIES = [
  'Technology & AI Startups',
  'Fintech & Financial Services',
  'Enterprise Software & SaaS',
  'Healthcare & Biotech',
  'E-Commerce & Retail',
  'Automotive & Robotics',
  'Consulting & Services',
];

export default function CareerGoalSection({
  careerGoals = {},
  onSave,
  isSaving = false,
}) {
  const [formData, setFormData] = useState({
    target_role: careerGoals?.target_role || 'Full Stack Developer',
    target_industry: careerGoals?.target_industry || 'Technology & AI Startups',
    experience_level: careerGoals?.experience_level || 'Entry Level / New Grad',
    target_date: careerGoals?.target_date || '',
  });

  const handleRoleSelect = (role) => {
    setFormData((prev) => ({ ...prev, target_role: role }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Card
      title="Career Goal & Target Role"
      subtitle="Define your desired job role, target industry, and graduation timeline"
      icon={Target}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Quick-Pick Suggested Roles */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-300 mb-2">
            Suggested Target Roles (Click to select)
          </label>
          <div className="flex flex-wrap gap-1.5">
            {SUGGESTED_ROLES.map((role) => {
              const isSelected = formData.target_role === role;
              return (
                <button
                  key={role}
                  type="button"
                  onClick={() => handleRoleSelect(role)}
                  className={`text-xs px-2.5 py-1 rounded-xl font-medium transition-all ${
                    isSelected
                      ? 'bg-brand-600 text-white shadow-sm shadow-brand-600/30'
                      : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  {role}
                </button>
              );
            })}
          </div>
        </div>

        {/* Form Inputs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Selected / Custom Target Role *
            </label>
            <input
              type="text"
              required
              value={formData.target_role}
              onChange={(e) => setFormData({ ...formData, target_role: e.target.value })}
              placeholder="e.g. Full Stack Developer"
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Target Industry
            </label>
            <select
              value={formData.target_industry}
              onChange={(e) => setFormData({ ...formData, target_industry: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              {INDUSTRIES.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Experience Level
            </label>
            <select
              value={formData.experience_level}
              onChange={(e) => setFormData({ ...formData, experience_level: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
            >
              {EXPERIENCE_LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Target Placement / Start Date
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
                <Calendar className="w-3.5 h-3.5" />
              </div>
              <input
                type="date"
                value={formData.target_date}
                onChange={(e) => setFormData({ ...formData, target_date: e.target.value })}
                className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <Button type="submit" variant="primary" size="md" disabled={isSaving} icon={Check}>
            {isSaving ? 'Saving...' : 'Save Career Goal'}
          </Button>
        </div>
      </form>
    </Card>
  );
}
