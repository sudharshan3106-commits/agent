import React, { useState } from 'react';
import { Award, Plus, Trash2, Edit2, Check, X, ExternalLink, Calendar } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import ConfirmModal from '../common/ConfirmModal';
import { isValidUrl } from '../../utils/validation';

export default function CertificationsSection({ certifications = [], onSave, isSaving = false }) {
  const [list, setList] = useState(certifications);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [deleteIndex, setDeleteIndex] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    issuing_organization: '',
    issue_date: '',
    credential_url: '',
  });

  const handleOpenAdd = () => {
    setFormData({
      name: '',
      issuing_organization: '',
      issue_date: '',
      credential_url: '',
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

    if (!formData.name.trim()) {
      setErrorMsg('Certification name is required.');
      return;
    }
    if (!formData.issuing_organization.trim()) {
      setErrorMsg('Issuing organization is required.');
      return;
    }
    if (formData.credential_url && !isValidUrl(formData.credential_url)) {
      setErrorMsg('Please enter a valid Credential URL.');
      return;
    }

    let updated;
    if (editIndex !== null) {
      updated = [...list];
      updated[editIndex] = formData;
    } else {
      updated = [...list, { ...formData, id: `cert-${Date.now()}` }];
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
      title="Licenses & Professional Certifications"
      subtitle="Industry credentials from AWS, Google, Meta, Microsoft, and Coursera"
      icon={Award}
      action={
        !isEditing && (
          <Button size="sm" variant="outline" onClick={handleOpenAdd} icon={Plus}>
            Add Certification
          </Button>
        )
      }
    >
      {isEditing && (
        <form onSubmit={handleSubmit} className="mb-4 p-4 rounded-xl bg-slate-900/90 border border-brand-800/50 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h4 className="text-xs font-bold text-white">
              {editIndex !== null ? 'Edit Certification' : 'Add New Certification'}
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
                Certification Name *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. AWS Certified Solutions Architect"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Issuing Organization *
              </label>
              <input
                type="text"
                required
                value={formData.issuing_organization}
                onChange={(e) => setFormData({ ...formData, issuing_organization: e.target.value })}
                placeholder="e.g. Amazon Web Services"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Issue Date
              </label>
              <input
                type="date"
                value={formData.issue_date}
                onChange={(e) => setFormData({ ...formData, issue_date: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Credential Verification URL
              </label>
              <input
                type="url"
                value={formData.credential_url}
                onChange={(e) => setFormData({ ...formData, credential_url: e.target.value })}
                placeholder="https://credly.com/badges/..."
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <Button size="sm" variant="ghost" type="button" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button size="sm" variant="primary" type="submit" icon={Check} disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save Certification'}
            </Button>
          </div>
        </form>
      )}

      {list.length === 0 ? (
        <div className="p-6 text-center rounded-xl bg-slate-900/40 border border-dashed border-slate-800 text-xs text-slate-400">
          No certifications added yet. Industry certifications add +10% to your completion.
        </div>
      ) : (
        <div className="space-y-2.5">
          {list.map((cert, idx) => (
            <div
              key={cert.id || idx}
              className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-all flex items-center justify-between gap-3 group"
            >
              <div>
                <h4 className="text-xs font-bold text-slate-100">{cert.name}</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">{cert.issuing_organization}</p>
                <div className="flex items-center gap-3 mt-1 text-[10px] text-slate-500">
                  {cert.issue_date && (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      Issued {cert.issue_date}
                    </span>
                  )}
                  {cert.credential_url && (
                    <a
                      href={cert.credential_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-brand-400 hover:text-brand-300 transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Verify Credential</span>
                    </a>
                  )}
                </div>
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
        title="Delete Certification Record"
        message="Are you sure you want to delete this certification?"
        confirmText="Delete Certification"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteIndex(null)}
      />
    </Card>
  );
}
