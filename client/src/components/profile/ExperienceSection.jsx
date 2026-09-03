import React, { useState } from 'react';
import { Briefcase, Plus, Trash2, Edit2, Check, X, Calendar } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import ConfirmModal from '../common/ConfirmModal';

export default function ExperienceSection({ experience = [], onSave, isSaving = false }) {
  const [list, setList] = useState(experience);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [deleteIndex, setDeleteIndex] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    description: '',
    start_date: '',
    end_date: '',
    is_current: false,
  });

  const handleOpenAdd = () => {
    setFormData({
      company: '',
      role: '',
      description: '',
      start_date: '',
      end_date: '',
      is_current: false,
    });
    setEditIndex(null);
    setErrorMsg(null);
    setIsEditing(true);
  };

  const handleOpenEdit = (index) => {
    setFormData(list[index]);
    setEditIndex(index);
    setErrorMsg(null);
    setIsEditing(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.company.trim()) {
      setErrorMsg('Company / Organization is required.');
      return;
    }
    if (!formData.role.trim()) {
      setErrorMsg('Job title / Role is required.');
      return;
    }
    if (!formData.start_date) {
      setErrorMsg('Start date is required.');
      return;
    }

    let updated;
    if (editIndex !== null) {
      updated = [...list];
      updated[editIndex] = formData;
    } else {
      updated = [...list, { ...formData, id: `exp-${Date.now()}` }];
    }
    setList(updated);
    setIsEditing(false);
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
      title="Work & Internship Experience"
      subtitle="Internships, part-time roles, or student research fellowships"
      icon={Briefcase}
      action={
        !isEditing && (
          <Button size="sm" variant="outline" onClick={handleOpenAdd} icon={Plus}>
            Add Experience
          </Button>
        )
      }
    >
      {isEditing && (
        <form onSubmit={handleSubmit} className="mb-4 p-4 rounded-xl bg-slate-900/90 border border-brand-800/50 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h4 className="text-xs font-bold text-white">
              {editIndex !== null ? 'Edit Experience Record' : 'Add Experience / Internship'}
            </h4>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="text-slate-400 hover:text-slate-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {errorMsg && (
            <p className="text-xs text-rose-400 font-medium">{errorMsg}</p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Company / Organization *
              </label>
              <input
                type="text"
                required
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="e.g. InnovateAI Labs"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Job Title / Role *
              </label>
              <input
                type="text"
                required
                value={formData.role}
                onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                placeholder="e.g. Frontend Developer Intern"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Start Date *
              </label>
              <input
                type="date"
                required
                value={formData.start_date}
                onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                End Date {!formData.is_current && '*'}
              </label>
              <input
                type="date"
                disabled={formData.is_current}
                value={formData.end_date}
                onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 disabled:opacity-50 focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="is_current"
              checked={formData.is_current}
              onChange={(e) => setFormData({ ...formData, is_current: e.target.checked, end_date: '' })}
              className="rounded bg-slate-950 border-slate-800 text-brand-600 focus:ring-brand-500"
            />
            <label htmlFor="is_current" className="text-xs text-slate-300">
              Currently working in this role
            </label>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">
              Responsibilities & Accomplishments
            </label>
            <textarea
              rows="2"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Built scalable microservices, improved API response times by 30%..."
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500 resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <Button size="sm" variant="ghost" type="button" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button size="sm" variant="primary" type="submit" icon={Check} disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save Experience'}
            </Button>
          </div>
        </form>
      )}

      {list.length === 0 ? (
        <div className="p-6 text-center rounded-xl bg-slate-900/40 border border-dashed border-slate-800 text-xs text-slate-400">
          No work experience added yet. Internships and research roles help boost your profile completion.
        </div>
      ) : (
        <div className="space-y-3">
          {list.map((exp, idx) => (
            <div
              key={exp.id || idx}
              className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all flex items-start justify-between gap-3 group"
            >
              <div>
                <h4 className="text-xs font-bold text-slate-100">{exp.role}</h4>
                <p className="text-[11px] text-brand-400 font-medium">{exp.company}</p>
                <span className="text-[10px] text-slate-500 flex items-center gap-1 mt-1">
                  <Calendar className="w-3 h-3" />
                  {exp.start_date} → {exp.is_current ? 'Present' : exp.end_date}
                </span>
                {exp.description && (
                  <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">{exp.description}</p>
                )}
              </div>

              <div className="flex items-center gap-1 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  type="button"
                  onClick={() => handleOpenEdit(idx)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                  title="Edit entry"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeleteIndex(idx)}
                  className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-rose-950/40"
                  title="Delete entry"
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
        title="Delete Experience Record"
        message="Are you sure you want to delete this experience entry?"
        confirmText="Delete Record"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteIndex(null)}
      />
    </Card>
  );
}
