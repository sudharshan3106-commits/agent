import React, { useState } from 'react';
import { FolderGit2, Plus, Trash2, Edit2, Check, X, ExternalLink, Github, Calendar } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import ConfirmModal from '../common/ConfirmModal';
import { isValidUrl } from '../../utils/validation';

export default function ProjectsSection({ projects = [], onSave, isSaving = false }) {
  const [list, setList] = useState(projects);
  const [isEditing, setIsEditing] = useState(false);
  const [editIndex, setEditIndex] = useState(null);
  const [deleteIndex, setDeleteIndex] = useState(null);
  const [errorMsg, setErrorMsg] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    technologies: '',
    github_url: '',
    demo_url: '',
    start_date: '',
    end_date: '',
  });

  const handleOpenAdd = () => {
    setFormData({
      title: '',
      description: '',
      technologies: '',
      github_url: '',
      demo_url: '',
      start_date: '',
      end_date: '',
    });
    setEditIndex(null);
    setErrorMsg(null);
    setIsEditing(true);
  };

  const handleOpenEdit = (index) => {
    const proj = list[index];
    setFormData({
      ...proj,
      technologies: Array.isArray(proj.technologies) ? proj.technologies.join(', ') : proj.technologies || '',
    });
    setEditIndex(index);
    setErrorMsg(null);
    setIsEditing(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.title.trim()) {
      setErrorMsg('Project title is required.');
      return;
    }
    if (formData.github_url && !isValidUrl(formData.github_url)) {
      setErrorMsg('Please enter a valid GitHub URL (must begin with http:// or https://).');
      return;
    }
    if (formData.demo_url && !isValidUrl(formData.demo_url)) {
      setErrorMsg('Please enter a valid Live Demo URL.');
      return;
    }

    const techArray = typeof formData.technologies === 'string'
      ? formData.technologies.split(',').map((t) => t.trim()).filter(Boolean)
      : formData.technologies || [];

    const projectData = {
      ...formData,
      technologies: techArray,
    };

    let updated;
    if (editIndex !== null) {
      updated = [...list];
      updated[editIndex] = projectData;
    } else {
      updated = [...list, { ...projectData, id: `proj-${Date.now()}` }];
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
      title="Portfolio & Engineering Projects"
      subtitle="Showcase your full-stack applications, AI tools, and open-source contributions"
      icon={FolderGit2}
      action={
        !isEditing && (
          <Button size="sm" variant="outline" onClick={handleOpenAdd} icon={Plus}>
            Add Project
          </Button>
        )
      }
    >
      {isEditing && (
        <form onSubmit={handleSubmit} className="mb-4 p-4 rounded-xl bg-slate-900/90 border border-brand-800/50 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h4 className="text-xs font-bold text-white">
              {editIndex !== null ? 'Edit Project' : 'Add New Project'}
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
                Project Name *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g. Distributed Task Queue"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Technologies (comma separated)
              </label>
              <input
                type="text"
                value={formData.technologies}
                onChange={(e) => setFormData({ ...formData, technologies: e.target.value })}
                placeholder="e.g. React, Node.js, Redis, Docker"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                GitHub Repository URL
              </label>
              <input
                type="url"
                value={formData.github_url}
                onChange={(e) => setFormData({ ...formData, github_url: e.target.value })}
                placeholder="https://github.com/username/project"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Live Demo / Deployment URL
              </label>
              <input
                type="url"
                value={formData.demo_url}
                onChange={(e) => setFormData({ ...formData, demo_url: e.target.value })}
                placeholder="https://myproject.demo"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                Start Date
              </label>
              <input
                type="date"
                value={formData.start_date}
                onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:ring-2 focus:ring-brand-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                End Date
              </label>
              <input
                type="date"
                value={formData.end_date}
                onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 focus:ring-2 focus:ring-brand-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-300 mb-1">
              Project Description & Highlights
            </label>
            <textarea
              rows="2"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Built an asynchronous worker pipeline reducing task processing time by 40%..."
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-brand-500 resize-none"
            />
          </div>

          <div className="flex justify-end gap-2 pt-1">
            <Button size="sm" variant="ghost" type="button" onClick={() => setIsEditing(false)}>
              Cancel
            </Button>
            <Button size="sm" variant="primary" type="submit" icon={Check} disabled={isSaving}>
              {isSaving ? 'Saving...' : 'Save Project'}
            </Button>
          </div>
        </form>
      )}

      {/* Projects Displayed as Cards */}
      {list.length === 0 ? (
        <div className="p-6 text-center rounded-xl bg-slate-900/40 border border-dashed border-slate-800 text-xs text-slate-400">
          No projects added yet. Adding engineering projects boosts your Skill Twin confidence score.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {list.map((proj, idx) => (
            <div
              key={proj.id || idx}
              className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-slate-700/80 transition-all flex flex-col justify-between group space-y-3"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-xs font-bold text-slate-100">{proj.title}</h4>
                  <div className="flex items-center gap-1 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      type="button"
                      onClick={() => handleOpenEdit(idx)}
                      className="p-1 rounded text-slate-400 hover:text-slate-200 hover:bg-slate-800"
                      title="Edit project"
                    >
                      <Edit2 className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteIndex(idx)}
                      className="p-1 rounded text-rose-400 hover:text-rose-300 hover:bg-rose-950/40"
                      title="Delete project"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>

                {proj.description && (
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {proj.description}
                  </p>
                )}

                {/* Tech Pills */}
                {Array.isArray(proj.technologies) && proj.technologies.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2.5">
                    {proj.technologies.map((tech, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700/60 font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Links Footer */}
              <div className="flex items-center gap-3 pt-2 border-t border-slate-800/80 text-[11px]">
                {proj.github_url && (
                  <a
                    href={proj.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-400 hover:text-brand-400 transition-colors"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>Code</span>
                  </a>
                )}
                {proj.demo_url && (
                  <a
                    href={proj.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-400 hover:text-cyan-400 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Demo</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={deleteIndex !== null}
        title="Delete Project Record"
        message="Are you sure you want to delete this project?"
        confirmText="Delete Project"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteIndex(null)}
      />
    </Card>
  );
}
