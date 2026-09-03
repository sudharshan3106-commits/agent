import React, { useState, useRef } from 'react';
import {
  FileText,
  UploadCloud,
  CheckCircle2,
  AlertCircle,
  Trash2,
  RefreshCw,
  ExternalLink,
  Sparkles,
  Info,
  Calendar,
  HardDrive
} from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import Badge from '../common/Badge';
import ConfirmModal from '../common/ConfirmModal';
import { uploadResumeFile } from '../../services/storageService';
import { validateResumeFile, formatBytes } from '../../utils/validation';

export default function ResumeSection({
  profile = {},
  userId,
  onSaveResume,
  onRemoveResume,
  isSaving = false,
}) {
  const fileInputRef = useRef(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  const [infoNotice, setInfoNotice] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const hasResume = Boolean(profile?.resume_filename || profile?.resume_url);

  const handleFileChange = async (file) => {
    if (!file) return;
    setErrorMsg(null);

    const validation = validateResumeFile(file);
    if (!validation.valid) {
      setErrorMsg(validation.error);
      return;
    }

    setUploading(true);
    try {
      const uploadRes = await uploadResumeFile(userId, file);
      if (uploadRes.success) {
        await onSaveResume({
          resume_url: uploadRes.resume_url,
          resume_filename: uploadRes.resume_filename,
          resume_filesize: uploadRes.resume_filesize,
          resume_uploaded_at: uploadRes.resume_uploaded_at,
        });
      }
    } catch (err) {
      setErrorMsg(err.message || 'Failed to upload resume file.');
    } finally {
      setUploading(false);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleDeleteConfirm = async () => {
    setIsDeleteModalOpen(false);
    try {
      await onRemoveResume(profile.resume_filename);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to remove resume.');
    }
  };

  const handleAnalyzeClick = () => {
    setInfoNotice('« Resume analysis will be available in the next AI module. »');
    setTimeout(() => setInfoNotice(null), 5000);
  };

  return (
    <Card
      title="Resume Management"
      subtitle="Upload your master PDF or DOCX resume for profile synchronization and AI twin modeling"
      icon={FileText}
    >
      <div className="space-y-4">
        {/* Error Alert */}
        {errorMsg && (
          <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-800 text-xs text-rose-300 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
              <span>{errorMsg}</span>
            </div>
            <button onClick={() => setErrorMsg(null)} className="text-rose-400 hover:text-white font-bold ml-2">
              ×
            </button>
          </div>
        )}

        {/* AI Notice Alert */}
        {infoNotice && (
          <div className="p-3 rounded-xl bg-brand-950/90 border border-brand-800 text-xs text-brand-200 flex items-center justify-between animate-in fade-in">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-400 flex-shrink-0 animate-pulse" />
              <span className="font-semibold">{infoNotice}</span>
            </div>
            <button onClick={() => setInfoNotice(null)} className="text-slate-400 hover:text-white font-bold ml-2">
              ×
            </button>
          </div>
        )}

        {hasResume ? (
          /* Uploaded Resume Status Card */
          <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-brand-950/30 to-slate-900 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3.5">
                <div className="p-3 rounded-xl bg-brand-950 border border-brand-800/60 text-brand-400">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h4 className="text-sm font-bold text-white">{profile.resume_filename}</h4>
                    <Badge variant="success" size="sm">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      Uploaded
                    </Badge>
                  </div>
                  <div className="flex items-center gap-3 text-[11px] text-slate-400 mt-1 flex-wrap">
                    {profile.resume_filesize && (
                      <span className="flex items-center gap-1">
                        <HardDrive className="w-3 h-3 text-slate-500" />
                        {formatBytes(profile.resume_filesize)}
                      </span>
                    )}
                    {profile.resume_uploaded_at && (
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-500" />
                        Uploaded on {new Date(profile.resume_uploaded_at).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => fileInputRef.current?.click()}
                  icon={RefreshCw}
                  disabled={uploading || isSaving}
                >
                  Replace Resume
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setIsDeleteModalOpen(true)}
                  icon={Trash2}
                  className="text-rose-400 hover:text-rose-300 hover:bg-rose-950/40"
                  disabled={uploading || isSaving}
                >
                  Delete
                </Button>
              </div>
            </div>

            {/* AI Analysis Trigger Box */}
            <div className="pt-3 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Sparkles className="w-4 h-4 text-brand-400" />
                <span>Ready for parsing and skill vector synchronization.</span>
              </div>
              <Button
                size="sm"
                variant="primary"
                onClick={handleAnalyzeClick}
                icon={Sparkles}
              >
                Analyze Resume
              </Button>
            </div>
          </div>
        ) : (
          /* Dropzone Upload Area */
          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`p-8 border-2 border-dashed rounded-2xl text-center cursor-pointer transition-all ${
              dragActive
                ? 'border-brand-500 bg-brand-950/40'
                : 'border-slate-800 bg-slate-900/40 hover:border-slate-700 hover:bg-slate-900/60'
            }`}
          >
            <div className="w-12 h-12 rounded-2xl bg-brand-950/80 border border-brand-800/40 text-brand-400 flex items-center justify-center mx-auto mb-3">
              <UploadCloud className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-slate-200">
              {uploading ? 'Uploading resume...' : 'Click to browse or drag & drop your resume'}
            </h4>
            <p className="text-xs text-slate-400 mt-1">
              Supports PDF and DOCX files up to 5 MB in size.
            </p>
            <div className="mt-4 flex justify-center">
              <Badge variant="brand" size="sm">
                +5% Profile Completion
              </Badge>
            </div>
          </div>
        )}

        {/* Hidden File Input */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={(e) => e.target.files && handleFileChange(e.target.files[0])}
          className="hidden"
        />
      </div>

      {/* Delete Confirmation Modal */}
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        title="Delete Resume File"
        message="Are you sure you want to remove your uploaded resume? This will reduce your profile completion score by 5%."
        confirmText="Yes, Delete Resume"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setIsDeleteModalOpen(false)}
      />
    </Card>
  );
}
