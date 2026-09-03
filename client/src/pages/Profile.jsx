import React, { useState, useEffect } from 'react';
import {
  User,
  GraduationCap,
  Sparkles,
  FolderGit2,
  Briefcase,
  Award,
  Trophy,
  Target,
  MapPin,
  FileText,
  CheckCircle2,
  AlertCircle,
  Save,
  Check
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import ProgressBar from '../components/common/ProgressBar';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import Toast from '../components/common/Toast';
import Skeleton from '../components/common/Skeleton';

// Profile Sections
import PersonalInfoSection from '../components/profile/PersonalInfoSection';
import EducationSection from '../components/profile/EducationSection';
import SkillsSection from '../components/profile/SkillsSection';
import ProjectsSection from '../components/profile/ProjectsSection';
import ExperienceSection from '../components/profile/ExperienceSection';
import CertificationsSection from '../components/profile/CertificationsSection';
import AchievementsSection from '../components/profile/AchievementsSection';
import CareerGoalSection from '../components/profile/CareerGoalSection';
import JobPreferencesSection from '../components/profile/JobPreferencesSection';
import ResumeSection from '../components/profile/ResumeSection';
import ProfileCompletionChecklist from '../components/profile/ProfileCompletionChecklist';

import {
  savePersonalInfo,
  saveEducationList,
  saveSkillsList,
  saveProjectsList,
  saveExperienceList,
  saveCertificationsList,
  saveAchievementsList,
  saveCareerGoals,
  saveJobPreferences,
  saveResumeMetadata,
  removeResume,
} from '../services/profileService';
import { calculateProfileCompletion } from '../utils/profileCompletion';

export const PROFILE_TABS = [
  { id: 'personal', label: 'Personal Info', icon: User, weight: '15%' },
  { id: 'resume', label: 'Resume', icon: FileText, weight: '5%' },
  { id: 'education', label: 'Education', icon: GraduationCap, weight: '15%' },
  { id: 'skills', label: 'Skills', icon: Sparkles, weight: '15%' },
  { id: 'projects', label: 'Projects', icon: FolderGit2, weight: '15%' },
  { id: 'experience', label: 'Experience', icon: Briefcase, weight: '10%' },
  { id: 'certifications', label: 'Certifications', icon: Award, weight: '10%' },
  { id: 'achievements', label: 'Achievements', icon: Trophy, weight: '5%' },
  { id: 'careerGoals', label: 'Career Goal', icon: Target, weight: '5%' },
  { id: 'jobPreferences', label: 'Preferences', icon: MapPin, weight: '5%' },
];

export default function Profile() {
  const { user, profileData, refreshProfile, loading } = useAuth();
  const [activeTab, setActiveTab] = useState('personal');
  const [isSaving, setIsSaving] = useState(false);
  const [toast, setToast] = useState(null);

  const userId = user?.id || 'demo-student-id-001';

  // Calculate live completion
  const completionStats = calculateProfileCompletion(profileData || {});
  const completionScore = completionStats.totalPercentage;

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSavePersonalInfo = async (data) => {
    setIsSaving(true);
    try {
      await savePersonalInfo(userId, data);
      await refreshProfile();
      showToast('Personal information updated successfully!');
    } catch (err) {
      showToast(err.message || 'Failed to update personal details.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveResume = async (resumeMeta) => {
    setIsSaving(true);
    try {
      await saveResumeMetadata(userId, resumeMeta);
      await refreshProfile();
      showToast('Resume uploaded and synced to your profile!');
    } catch (err) {
      showToast(err.message || 'Failed to save resume.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemoveResume = async (filename) => {
    setIsSaving(true);
    try {
      await removeResume(userId, filename);
      await refreshProfile();
      showToast('Resume removed successfully.', 'info');
    } catch (err) {
      showToast(err.message || 'Failed to delete resume.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveEducation = async (list) => {
    setIsSaving(true);
    try {
      await saveEducationList(userId, list);
      await refreshProfile();
      showToast('Education records updated successfully!');
    } catch (err) {
      showToast(err.message || 'Failed to save education.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveSkills = async (list) => {
    setIsSaving(true);
    try {
      await saveSkillsList(userId, list);
      await refreshProfile();
      showToast('Skills catalog updated successfully!');
    } catch (err) {
      showToast(err.message || 'Failed to save skills.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveProjects = async (list) => {
    setIsSaving(true);
    try {
      await saveProjectsList(userId, list);
      await refreshProfile();
      showToast('Projects saved successfully!');
    } catch (err) {
      showToast(err.message || 'Failed to save projects.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveExperience = async (list) => {
    setIsSaving(true);
    try {
      await saveExperienceList(userId, list);
      await refreshProfile();
      showToast('Experience records saved successfully!');
    } catch (err) {
      showToast(err.message || 'Failed to save experience.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveCertifications = async (list) => {
    setIsSaving(true);
    try {
      await saveCertificationsList(userId, list);
      await refreshProfile();
      showToast('Certifications saved successfully!');
    } catch (err) {
      showToast(err.message || 'Failed to save certifications.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveAchievements = async (list) => {
    setIsSaving(true);
    try {
      await saveAchievementsList(userId, list);
      await refreshProfile();
      showToast('Achievements saved successfully!');
    } catch (err) {
      showToast(err.message || 'Failed to save achievements.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveCareerGoals = async (data) => {
    setIsSaving(true);
    try {
      await saveCareerGoals(userId, data);
      await refreshProfile();
      showToast('Career goals updated successfully!');
    } catch (err) {
      showToast(err.message || 'Failed to save career goals.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveJobPreferences = async (data) => {
    setIsSaving(true);
    try {
      await saveJobPreferences(userId, data);
      await refreshProfile();
      showToast('Job preferences saved successfully!');
    } catch (err) {
      showToast(err.message || 'Failed to save job preferences.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  if (loading && !profileData) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-32 w-full rounded-2xl" />
        <Skeleton className="h-64 w-full rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Toast Alert */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      {/* Hero Profile Header & Live Completion Meter */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-brand-950/40 to-slate-900 border border-slate-800 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight font-display">
                {profileData?.profile?.full_name || 'Student Profile'}
              </h2>
              <Badge variant={completionScore >= 80 ? 'success' : 'brand'} size="sm">
                {completionScore >= 80 ? 'Profile Verified' : 'In Progress'}
              </Badge>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              {profileData?.profile?.email} • {profileData?.careerGoals?.target_role || 'Target Role Pending'}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-right">
              <span className="text-xs text-slate-400 font-medium block">Deterministic Completion</span>
              <span className="text-2xl font-black text-brand-400 font-display">
                {completionScore}%
              </span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1.5">
          <ProgressBar
            value={completionScore}
            color={completionScore >= 80 ? 'emerald' : 'brand'}
            height="h-2"
          />
          <div className="flex items-center justify-between text-[11px] text-slate-500">
            <span>Score is calculated automatically across all profile & resume sections</span>
            <span className="font-semibold text-slate-400">{completionScore}/100 pts</span>
          </div>
        </div>
      </div>

      {/* Profile Completion Checklist Card */}
      <ProfileCompletionChecklist
        breakdown={completionStats.breakdown}
        onSelectTab={(tabId) => setActiveTab(tabId)}
      />

      {/* Profile Section Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none border-b border-slate-800/80">
        {PROFILE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          const isDone = completionStats.breakdown[tab.id]?.completed;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-600/30'
                  : 'bg-slate-900/60 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 border border-slate-800'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{tab.label}</span>
              {isDone ? (
                <CheckCircle2 className={`w-3 h-3 ${isActive ? 'text-white' : 'text-emerald-400'}`} />
              ) : (
                <span className={`text-[10px] opacity-75 font-normal`}>({tab.weight})</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Active Section Content View */}
      <div className="animate-in fade-in duration-200">
        {activeTab === 'personal' && (
          <PersonalInfoSection
            profile={profileData?.profile || {}}
            onSave={handleSavePersonalInfo}
            isSaving={isSaving}
          />
        )}

        {activeTab === 'resume' && (
          <ResumeSection
            profile={profileData?.profile || {}}
            userId={userId}
            onSaveResume={handleSaveResume}
            onRemoveResume={handleRemoveResume}
            isSaving={isSaving}
          />
        )}

        {activeTab === 'education' && (
          <EducationSection
            education={profileData?.education || []}
            onSave={handleSaveEducation}
            isSaving={isSaving}
          />
        )}

        {activeTab === 'skills' && (
          <SkillsSection
            skills={profileData?.skills || []}
            onSave={handleSaveSkills}
            isSaving={isSaving}
          />
        )}

        {activeTab === 'projects' && (
          <ProjectsSection
            projects={profileData?.projects || []}
            onSave={handleSaveProjects}
            isSaving={isSaving}
          />
        )}

        {activeTab === 'experience' && (
          <ExperienceSection
            experience={profileData?.experience || []}
            onSave={handleSaveExperience}
            isSaving={isSaving}
          />
        )}

        {activeTab === 'certifications' && (
          <CertificationsSection
            certifications={profileData?.certifications || []}
            onSave={handleSaveCertifications}
            isSaving={isSaving}
          />
        )}

        {activeTab === 'achievements' && (
          <AchievementsSection
            achievements={profileData?.achievements || []}
            onSave={handleSaveAchievements}
            isSaving={isSaving}
          />
        )}

        {activeTab === 'careerGoals' && (
          <CareerGoalSection
            careerGoals={profileData?.careerGoals || {}}
            onSave={handleSaveCareerGoals}
            isSaving={isSaving}
          />
        )}

        {activeTab === 'jobPreferences' && (
          <JobPreferencesSection
            jobPreferences={profileData?.jobPreferences || {}}
            onSave={handleSaveJobPreferences}
            isSaving={isSaving}
          />
        )}
      </div>
    </div>
  );
}
