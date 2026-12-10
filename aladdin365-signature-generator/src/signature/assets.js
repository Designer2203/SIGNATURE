import signatureLogo from '../assets/signature/a365-sig-logo.png';
import brandLogo from '../assets/brand/aladdin365-logo.png';

/** Brand palette shared by the app UI and the email signature. */
export const BRAND = {
  companyName: 'Aladdin365',
  website: 'www.aladdin365.com',
  tagline: 'CONNECTING THE TEXTILE & APPAREL INDUSTRY',
  motto: 'Connect. Discover. Learn. Grow',
  colors: {
    navy: '#2E3A8C',
    lightBlue: '#49C2EA',
    divider: '#ADDDF3',
    plum: '#6B2D5C',
    text: '#2B2B2B',
    muted: '#6B6F76'
  },
  fontFamily: "'Segoe UI', Calibri, Arial, Helvetica, sans-serif"
};

/** Natural display size of the signature logo, in CSS pixels. */
export const LOGO_SIZE = { width: 190, height: 61 };

/** Logo shown in the generator's own header. */
export const APP_LOGO = brandLogo;

/**
 * Base URL from which email clients will download signature images.
 * Set VITE_ASSET_BASE_URL (e.g. https://signature.aladdin365.com) to pin it;
 * otherwise the URL of the site the generator is running on is used.
 */
export function getAssetBaseUrl() {
  const configured = import.meta.env.VITE_ASSET_BASE_URL;
  if (configured && String(configured).trim()) {
    return String(configured).trim().replace(/\/+$/, '') + '/';
  }
  if (typeof window !== 'undefined' && window.location) {
    return window.location.origin + '/';
  }
  return '/';
}

/** Absolute URL of the signature logo, suitable for use in sent emails. */
export function getSignatureLogoUrl() {
  return new URL(signatureLogo, getAssetBaseUrl()).href;
}

/**
 * True when the generator runs on a local or private address. Images in a
 * signature copied from such an address cannot be loaded by recipients.
 */
export function isLocalEnvironment() {
  if (import.meta.env.VITE_ASSET_BASE_URL) return false;
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host === '0.0.0.0' ||
    host.endsWith('.local') ||
    /^10\./.test(host) ||
    /^192\.168\./.test(host) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(host)
  );
}
