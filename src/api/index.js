// All data comes from the website API (repo: Saalaram/website-api).
// In production the web server (Caddy) forwards /api/** to the API; in development
// Vite forwards it (see vite.config.js).
const BASE = import.meta.env.VITE_API_BASE || '/api/v1';

// Public pages wait this long before falling back to built-in content, so
// visitors never sit on an endless spinner.
const TIMEOUT_MS = 8000;

async function getJson(path) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(`${BASE}${path}`, { signal: controller.signal, headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`API ${path} returned ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

// Returns the API's items, or null if the API couldn't be reached — callers
// then show their built-in example items.
async function listOrNull(path) {
  try {
    const { items } = await getJson(path);
    return Array.isArray(items) ? items : null;
  } catch (err) {
    console.warn('Could not load from the API, showing built-in examples:', err.message);
    return null;
  }
}

export function getProjects(category) {
  return listOrNull(`/projects${category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : ''}`);
}

export function getProducts(category) {
  return listOrNull(`/products${category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : ''}`);
}

export async function getSiteContent() {
  const { content } = await getJson('/site');
  return content;
}

// Quote / contact form. Throws with a readable message on failure, so the
// form can ask the visitor to try again or call instead.
export async function submitQuoteInquiry(data, file) {
  let body;
  const headers = { Accept: 'application/json' };
  if (file) {
    if (file.size > 15 * 1024 * 1024) throw new Error('File is too large (max 15 MB).');
    body = new FormData();
    for (const [key, value] of Object.entries(data)) {
      if (value !== undefined && value !== null) body.append(key, String(value));
    }
    body.append('attachment', file);
  } else {
    headers['Content-Type'] = 'application/json';
    body = JSON.stringify(data);
  }

  let res;
  try {
    res = await fetch(`${BASE}/inquiries`, { method: 'POST', headers, body });
  } catch {
    throw new Error('No internet connection. Please try again.');
  }
  const result = await res.json().catch(() => ({}));
  if (!res.ok) {
    const fieldMessage = result?.error?.fields && Object.values(result.error.fields)[0];
    const error = new Error(fieldMessage || result?.error?.message || 'Your enquiry could not be sent.');
    error.status = res.status;
    throw error;
  }
  return { id: result.id, success: true };
}

// Message to show a visitor when sending failed.
export function submitErrorMessage(err, phone) {
  if (err?.status && err.status < 500) return err.message; // e.g. a field needs fixing, or too many attempts
  const call = phone ? ` or call us on ${phone}` : ' or call us directly';
  return `Sorry, your enquiry could not be sent. Please try again${call}.`;
}
