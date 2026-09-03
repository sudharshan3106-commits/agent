import React, { useState } from 'react';
import { Sparkles, Plus, Trash2, Edit2, Check, X, Sliders, Shield } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';
import ConfirmModal from '../common/ConfirmModal';

export const SKILL_CATEGORIES = [
  'Programming',
  'Web Development',
  'Database',
  'Data Science',
  'Cloud',
  'DevOps',
  'Cybersecurity',
  'Design',
  'Communication',
  'Management',
  'Other',
];

export const PROFICIENCY_LEVELS = [
  { label: 'Beginner', value: 30, desc: 'Basic knowledge & syntax' },
  { label: 'Intermediate', value: 60, desc: 'Hands-on projects & practical usage' },
  { label: 'Advanced', value: 85, desc: 'Production mastery & deep architecture' },
];

export function getProficiencyLabel(num = 60) {
  if (num <= 40) return 'Beginner';
  if (num <= 70) return 'Intermediate';
  return 'Advanced';
}

export default function SkillsSection({ skills = [], onSave, isSaving = false }) {
  const [list, setList] = useState(skills);
  const [isAdding, setIsAdding] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [deleteIndex, setDeleteIndex] = useState(null);
  const [formData, setFormData] = useState({
    skill_name: '',
    category: 'Programming',
    proficiency: 60,
    source: 'self_reported',
  });

  const handleOpenAdd = () => {
    setFormData({
      skill_name: '',
      category: 'Programming',
      proficiency: 60,
      source: 'self_reported',
    });
    setEditIndex(null);
    setIsAdding(true);
  };

  const handleOpenEdit = (index) => {
    setFormData(list[index]);
    setEditIndex(index);
    setIsAdding(true);
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.skill_name.trim()) return;

    let updated;
    if (editIndex !== null) {
      updated = [...list];
      updated[editIndex] = { ...formData, proficiency: parseInt(formData.proficiency) };
    } else {
      updated = [
        ...list,
        {
          ...formData,
          id: `sk-${Date.now()}`,
          proficiency: parseInt(formData.proficiency),
        },
      ];
    }

    setList(updated);
    setIsAdding(false);
    onSave(updated);
  };

  const handleDeleteConfirm = () => {
    if (deleteIndex === null) return;
    const updated = list.filter((_, i) => i !== deleteIndex);
    setList(updated);
    setDeleteIndex(null);
    onSave(updated);
  };

  return (
    <Card
      title="Technical & Domain Skills"
      subtitle={`${list.length} skills recorded • Rated as Beginner (30), Intermediate (60), or Advanced (85)`}
      icon={Sparkles}
      action={
        !isAdding && (
          <Button size="sm" variant="outline" onClick={handleOpenAdd} icon={Plus}>
            Add Skill
          </Button>
        )
      }
    >
      {/* Add / Edit Form */}
      {isAdding && (
        <form onSubmit={handleFormSubmit} className="mb-4 p-4 rounded-xl bg-slate-900/90 border border-brand-800/50 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h4 className="text-xs font-bold text-white">
              {editIndex !== null ? 'Edit Skill' : 'Add Skill to Twin'}
            </h4>
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="text-slate-400 hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Skill Name *
              </label>
              <input
                type="text"
                required
                value={formData.skill_name}
                onChange={(e) => setFormData({ ...formData, skill_name: e.target.value })}
                placeholder="e.g. React, Docker, Python, SQL"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Category
              </label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:ring-2 focus:ring-brand-500"
              >
                {SKILL_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Proficiency Level Selector */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1.5">
              Proficiency Level
            </label>
            <div className="grid grid-cols-3 gap-2">
              {PROFICIENCY_LEVELS.map((lvl) => {
                const isSelected = formData.proficiency === lvl.value;
                return (
                  <button
                    key={lvl.value}
                    type="button"
                    onClick={() => setFormData({ ...formData, proficiency: lvl.value })}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-brand-950/80 border-brand-500 text-white shadow-sm'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">{lvl.label}</span>
                      <span className="text-[10px] text-brand-400 font-mono">{lvl.value}</span>
                    </div>
                    <span className="text-[10px] text-slate-500 block mt-0.5">{lvl.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <Button size="sm" variant="ghost" type="button" onClick={() => setIsAdding(false)}>
              Cancel
            </Button>
            <Button size="sm" variant="primary" type="submit" icon={Check} disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save Skill'}
            </Button>
          </div>
        </form>
      )}

      {/* Skills Grid */}
      {list.length === 0 ? (
        <div className="p-6 text-center rounded-xl bg-slate-900/40 border border-dashed border-slate-800 text-xs text-slate-400">
          No skills added yet. Add at least 3 skills to achieve maximum profile completion points.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {list.map((skill, idx) => (
            <div
              key={skill.id || idx}
              className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700/80 transition-all flex items-center justify-between group"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-slate-100">{skill.skill_name}</h4>
                  <Badge
                    variant={skill.proficiency >= 80 ? 'brand' : skill.proficiency >= 60 ? 'cyan' : 'default'}
                    size="sm"
                  >
                    {getProficiencyLabel(skill.proficiency)} ({skill.proficiency})
                  </Badge>
                </div>
                <span className="text-[10px] text-slate-400 mt-0.5 block">{skill.category}</span>
              </div>

              <div className="flex items-center gap-1 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={() => handleOpenEdit(idx)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                  title="Edit skill"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteIndex(idx)}
                  className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-950/40"
                  title="Delete skill"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={deleteIndex !== null}
        title="Delete Skill"
        message="Are you sure you want to remove this skill from your twin?"
        confirmText="Remove Skill"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteIndex(null)}
      />
    </Card>
  );
}
