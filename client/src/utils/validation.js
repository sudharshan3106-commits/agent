/**
 * Validation Utilities for Profile, Forms, and File Uploads
 */

export function isValidUrl(url) {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function isValidEmail(email) {
  if (!email) return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email.trim());
}

export function isValidPhone(phone) {
  if (!phone) return true; // Optional field
  const re = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{7,15}$/;
  return re.test(phone.trim());
}

export function isValidCGPA(cgpa) {
  if (cgpa === '' || cgpa === null || cgpa === undefined) return true;
  const num = parseFloat(cgpa);
  return !isNaN(num) && num >= 0 && num <= 10;
}

export function isValidDateRange(startDate, endDate) {
  if (!startDate) return false;
  if (!endDate) return true; // Ongoing / current
  const start = new Date(startDate);
  const end = new Date(endDate);
  return end >= start;
}

export const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateResumeFile(file) {
  if (!file) return { valid: false, error: 'No file selected.' };

  const validExtensions = ['.pdf', '.docx'];
  const validMimeTypes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword',
  ];

  const fileName = file.name.toLowerCase();
  const hasValidExtension = validExtensions.some((ext) => fileName.endsWith(ext));
  const hasValidMime = validMimeTypes.includes(file.type);

  if (!hasValidExtension && !hasValidMime) {
    return {
      valid: false,
      error: 'Invalid file format. Please upload a PDF (.pdf) or Word document (.docx).',
    };
  }

  if (file.size > MAX_RESUME_SIZE_BYTES) {
    return {
      valid: false,
      error: `File size exceeds the 5 MB limit (${(file.size / (1024 * 1024)).toFixed(2)} MB). Please upload a smaller file.`,
    };
  }

  return { valid: true, error: null };
}

export function formatBytes(bytes, decimals = 2) {
  if (!bytes || bytes === 0) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}
