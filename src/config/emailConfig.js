// EmailJS Configuration - Production Ready
// All credentials must be set via environment variables
// Set VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY, VITE_TARGET_EMAIL

export const emailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
  targetEmail: import.meta.env.VITE_TARGET_EMAIL,
};

// Validate configuration
const validateConfig = () => {
  const missing = [];
  if (!emailConfig.serviceId) missing.push('VITE_EMAILJS_SERVICE_ID');
  if (!emailConfig.templateId) missing.push('VITE_EMAILJS_TEMPLATE_ID');
  if (!emailConfig.publicKey) missing.push('VITE_EMAILJS_PUBLIC_KEY');
  if (!emailConfig.targetEmail) missing.push('VITE_TARGET_EMAIL');
  
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
};

// Validate on import in production
if (import.meta.env.PROD) {
  validateConfig();
}
