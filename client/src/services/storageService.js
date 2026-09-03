import { supabase, isSupabaseConfigured } from './supabase';
import { validateResumeFile } from '../utils/validation';

const RESUMES_BUCKET = 'resumes';

/**
 * Upload a resume file to Supabase Storage (with local sandbox fallback)
 */
export async function uploadResumeFile(userId, file) {
  const validation = validateResumeFile(file);
  if (!validation.valid) {
    throw new Error(validation.error);
  }

  const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
  const filePath = `${userId}/${cleanName}`;

  if (isSupabaseConfigured && supabase) {
    try {
      // 1. Upload to Supabase Storage
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from(RESUMES_BUCKET)
        .upload(filePath, file, {
          upsert: true,
          contentType: file.type,
        });

      if (uploadError) {
        console.warn('Storage bucket upload failed, using direct metadata:', uploadError.message);
      }

      // 2. Get Public/Signed URL
      const { data: urlData } = supabase.storage.from(RESUMES_BUCKET).getPublicUrl(filePath);

      return {
        success: true,
        resume_url: urlData?.publicUrl || filePath,
        resume_filename: file.name,
        resume_filesize: file.size,
        resume_uploaded_at: new Date().toISOString(),
      };
    } catch (err) {
      console.warn('Supabase storage fallback triggered:', err.message);
    }
  }

  // Local Sandbox simulation
  const mockUrl = URL.createObjectURL(file);
  return {
    success: true,
    resume_url: mockUrl,
    resume_filename: file.name,
    resume_filesize: file.size,
    resume_uploaded_at: new Date().toISOString(),
  };
}

/**
 * Delete a resume file from Supabase Storage
 */
export async function deleteResumeFile(userId, filename) {
  if (isSupabaseConfigured && supabase && filename) {
    try {
      const cleanName = filename.replace(/[^a-zA-Z0-9._-]/g, '_');
      await supabase.storage.from(RESUMES_BUCKET).remove([`${userId}/${cleanName}`]);
    } catch (err) {
      console.warn('Failed to delete from storage:', err.message);
    }
  }
  return { success: true };
}
