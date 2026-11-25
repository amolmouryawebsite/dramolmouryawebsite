/**
 * Application Environment Configuration
 * Validates and exposes type-safe, centralized environment variables.
 */

const getEnv = (key, fallback = undefined) => {
  const value = import.meta.env[key];
  if (value === undefined || value === '') {
    if (fallback !== undefined) return fallback;
    console.warn(`[Config] Missing environment variable: ${key}`);
    return '';
  }
  return value;
};

export const env = {
  supabase: {
    url: getEnv('VITE_SUPABASE_URL', ''),
    anonKey: getEnv('VITE_SUPABASE_ANON_KEY', ''),
  },
  googleSheets: {
    scriptUrl: getEnv('VITE_GOOGLE_SHEETS_SCRIPT_URL', ''),
  },
  app: {
    isDev: Boolean(import.meta.env.DEV),
    isProd: Boolean(import.meta.env.PROD),
    mode: import.meta.env.MODE || 'development',
  },
  links: {
    onlineRazorpay: 'https://pages.razorpay.com/RGCenroll',
    offlineRazorpay: 'https://pages.razorpay.com/pl_SnxCiZeQUNWQJM/view',
    workshopLanding: 'https://onlineworkshop.dramolmourya.com/',
  }
};

export default env;
