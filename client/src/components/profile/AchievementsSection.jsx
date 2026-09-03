import React, { useState } from 'react';
import { Trophy, Plus, Trash2, Edit2, Check, X, Calendar } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import ConfirmModal from '../common/ConfirmModal';

export default function AchievementsSection({ achievements = [], onSave, isSaving = false }) {
  const [list, setList] = useState(achievements);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [deleteIndex, setDeleteIndex] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    achievement_date: '',
  });

  const handleOpenAdd = () => {
    setFormData({
      title: '',
      description: '',
      achievement_date: '',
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

    if (!formData.title.trim()) {
      setErrorMsg('Achievement title is required.');
      return;
    }

    let updated;
    if (editIndex !== null) {
      updated = [...list];
      updated[editIndex] = formData;
    } else {
      updated = [...list, { ...formData, id: `ach-${Date.now()}` }];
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
      title="Honors, Awards & Achievements"
      subtitle="Hackathons, academic scholarships, competitive programming, and publications"
      icon={Trophy}
      action={
        !isEditing && (
          <Button size="sm" variant="outline" onClick={handleOpenAdd} icon={Plus}>
            Add Achievement
          </Button>
        )
      }
    >
      {isEditing && (
        <form onSubmit={handleSubmit} className="mb-4 p-4 rounded-xl bg-slate-900/90 border border-brand-800/50 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h4 className="text-xs font-bold text-white">
              {editIndex !== null ? 'Edit Achievement' : 'Add New Achievement / Honor'}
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
                Achievement Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Winner at Smart India Hackathon"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Date Received
              </label>
              <input
                type="date"
                value={formData.achievement_date}
                onChange={(e) => setFormData({ ...formData, achievement_date: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">
              Description & Scope
            </label>
            <textarea
              rows="2"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Selected 1st out of 350 national collegiate engineering teams..."
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500 resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <Button size="sm" variant="ghost" type="button" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button size="sm" variant="primary" type="submit" icon={Check} disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save Achievement'}
            </Button>
          </div>
        </form>
      )}

      {list.length === 0 ? (
        <div className="p-6 text-center rounded-xl bg-slate-900/40 border border-dashed border-slate-800 text-xs text-slate-400">
          No awards or achievements recorded yet. Add scholarships, hackathons, or rankings.
        </div>
      ) : (
        <div className="space-y-2.5">
          {list.map((ach, idx) => (
            <div
              key={ach.id || idx}
              className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all flex items-center justify-between gap-3 group"
            >
              <div>
                <h4 className="text-xs font-bold text-slate-100">{ach.title}</h4>
                {ach.description && (
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{ach.description}</p>
                )}
                {ach.achievement_date && (
                  <span className="text-[10px] text-slate-500 flex items-center gap-1 mt-1">
                    <Calendar className="w-3 h-3" />
                    {ach.achievement_date}
                  </span>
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
        title="Delete Achievement Record"
        message="Are you sure you want to delete this achievement?"
        confirmText="Delete Achievement"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteIndex(null)}
      />
    </Card>
  );
}
