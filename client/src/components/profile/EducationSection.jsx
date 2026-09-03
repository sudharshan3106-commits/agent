import React, { useState } from 'react';
import { GraduationCap, Plus, Trash2, Edit2, Check, X, Calendar } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';
import ConfirmModal from '../common/ConfirmModal';
import { isValidCGPA } from '../../utils/validation';

export default function EducationSection({ education = [], onSave, isSaving = false }) {
  const [list, setList] = useState(education);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [deleteIndex, setDeleteIndex] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [formData, setFormData] = useState({
    degree: '',
    institution: '',
    department: '',
    graduation_year: 2026,
    cgpa: '',
  });

  const handleOpenAdd = () => {
    setFormData({
      degree: '',
      institution: '',
      department: '',
      graduation_year: 2026,
      cgpa: '',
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

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.degree.trim()) {
      setErrorMsg('Degree is required.');
      return;
    }
    if (!formData.institution.trim()) {
      setErrorMsg('Institution / University is required.');
      return;
    }
    if (!isValidCGPA(formData.cgpa)) {
      setErrorMsg('Please enter a valid CGPA between 0 and 10.');
      return;
    }

    let updated;
    if (editIndex !== null) {
      updated = [...list];
      updated[editIndex] = formData;
    } else {
      updated = [...list, { ...formData, id: `edu-${Date.now()}` }];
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
      title="Education & Academic Background"
      subtitle="Degrees, colleges, graduation year, and CGPA"
      icon={GraduationCap}
      action={
        !isEditing && (
          <Button size="sm" variant="outline" onClick={handleOpenAdd} icon={Plus}>
            Add Education
          </Button>
        )
      }
    >
      {/* Edit Form */}
      {isEditing && (
        <form onSubmit={handleFormSubmit} className="mb-4 p-4 rounded-xl bg-slate-900/90 border border-brand-800/50 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h4 className="text-xs font-bold text-white">
              {editIndex !== null ? 'Edit Education Record' : 'Add New Degree'}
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
                Degree / Program *
              </label>
              <input
                type="text"
                required
                value={formData.degree}
                onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                placeholder="e.g. B.Tech Computer Science"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Institution / University *
              </label>
              <input
                type="text"
                required
                value={formData.institution}
                onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                placeholder="e.g. National Institute of Technology"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Department / Specialization
              </label>
              <input
                type="text"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                placeholder="e.g. Artificial Intelligence & ML"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  Graduation Year
                </label>
                <input
                  type="number"
                  min="2000"
                  max="2035"
                  value={formData.graduation_year}
                  onChange={(e) => setFormData({ ...formData, graduation_year: parseInt(e.target.value) || 2026 })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  CGPA (0 - 10)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  max="10"
                  value={formData.cgpa || ''}
                  onChange={(e) => setFormData({ ...formData, cgpa: parseFloat(e.target.value) || '' })}
                  placeholder="8.8"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button size="sm" variant="ghost" type="button" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button size="sm" variant="primary" type="submit" icon={Check} disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save Degree'}
            </Button>
          </div>
        </form>
      )}

      {/* List */}
      {list.length === 0 ? (
        <div className="p-6 text-center rounded-xl bg-slate-900/40 border border-dashed border-slate-800 text-xs text-slate-400">
          No education history added yet. Click "+ Add Education" to add your degree.
        </div>
      ) : (
        <div className="space-y-2.5">
          {list.map((item, idx) => (
            <div
              key={item.id || idx}
              className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between gap-3 group hover:border-slate-700 transition-colors"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-slate-100">{item.degree}</h4>
                  {item.cgpa && (
                    <Badge variant="brand" size="sm">
                      CGPA: {item.cgpa}
                    </Badge>
                  )}
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  {item.institution} {item.department && `• ${item.department}`}
                </p>
                <span className="text-[10px] text-slate-500 flex items-center gap-1 mt-1">
                  <Calendar className="w-3 h-3" />
                  Class of {item.graduation_year}
                </span>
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
        title="Delete Education Record"
        message="Are you sure you want to delete this education entry?"
        confirmText="Delete Record"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteIndex(null)}
      />
    </Card>
  );
}
