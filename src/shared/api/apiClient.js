const BASE_URL = import.meta.env.VITE_API_URL || '/api/v1';

export function getStoredToken() {
  return localStorage.getItem('opsfin_jwt_token') || '';
}

export function setStoredToken(token) {
  if (token) localStorage.setItem('opsfin_jwt_token', token);
  else localStorage.removeItem('opsfin_jwt_token');
}

export function getActiveProfileHeader() {
  return localStorage.getItem('opsfin_active_profile_id') || '';
}

export async function apiRequest(path, options = {}) {
  const token = getStoredToken();
  const profileId = getActiveProfileHeader();

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(profileId ? { 'X-Profile-ID': profileId } : {}),
    ...(options.headers || {}),
  };

  const res = await fetch(`${BASE_URL}${path}`, { ...options, headers });
  const contentType = res.headers.get('content-type') || '';

  if (contentType.includes('text/csv')) {
    if (!res.ok) throw new Error('Gagal mengunduh CSV');
    return res.text();
  }

  const json = await res.json();
  if (!res.ok || json.success === false) {
    throw new Error(json.error || `HTTP ${res.status}`);
  }
  return json.data;
}
