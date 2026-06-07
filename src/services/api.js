const API_BASE = import.meta.env.VITE_API_URL || '/api/v1';
const TIMEOUT_MS = 10000;

async function apiFetch(url, options = {}, retryOnNetworkError = true) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), TIMEOUT_MS);

  const fetchOptions = {
    ...options,
    signal: controller.signal,
  };

  let response;
  try {
    response = await fetch(url, fetchOptions);
  } catch (err) {
    clearTimeout(timeoutId);

    if (err.name === 'AbortError') {
      throw new Error('Permintaannya memakan waktu lebih lama dari biasanya. Coba lagi sebentar, ya.');
    }

    if (err.message === 'Failed to fetch' || err.name === 'TypeError') {
      if (retryOnNetworkError) {
        return apiFetch(url, options, false);
      }
      throw new Error('Kami belum berhasil terhubung ke server. Periksa koneksimu lalu coba lagi.');
    }

    throw new Error('Ada kendala jaringan. Coba lagi beberapa saat lagi.');
  }

  clearTimeout(timeoutId);

  let data;
  try {
    const contentType = response.headers.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      data = await response.json();
    } else {
      const text = await response.text();
      throw new Error(`Server sedang bermasalah. Coba lagi nanti, ya. (${response.status})`);
    }
  } catch (parseErr) {
    if (parseErr.message && parseErr.message.startsWith('Server sedang bermasalah')) {
      throw parseErr;
    }
    throw new Error('Respons dari server belum bisa dibaca dengan baik. Coba lagi nanti.');
  }

  if (!response.ok || data.status === 'error') {
    const message = data.message || `Permintaanmu belum berhasil diproses. (${response.status})`;
    const fallback = data.fallback_action || 'Coba lagi beberapa saat lagi';
    const error = new Error(message);
    error.code = data.code;
    error.status = response.status;
    error.fallbackAction = fallback;
    throw error;
  }

  return data;
}

export async function fetchRoles() {
  return apiFetch(`${API_BASE}/roles`);
}

export async function fetchRole(roleId) {
  return apiFetch(`${API_BASE}/roles/${roleId}`);
}

export async function fetchRoleSkills(roleId) {
  return apiFetch(`${API_BASE}/roles/${roleId}/skills`);
}

export async function fetchAlternatives(roleId, userSkills) {
  const skills = Array.isArray(userSkills) ? userSkills.join(',') : userSkills;
  return apiFetch(`${API_BASE}/roles/${roleId}/alternatives?user_skills=${encodeURIComponent(skills)}`);
}

export async function analyzeRole(data) {
  return apiFetch(`${API_BASE}/analyze`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

export async function recommendCourses(data) {
  return apiFetch(`${API_BASE}/recommend`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
}

export async function fetchQuizQuestions(roleId) {
  return apiFetch(`${API_BASE}/quiz/${roleId}`);
}

export async function submitQuiz(roleId, answers) {
  return apiFetch(`${API_BASE}/quiz/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ role_id: roleId, answers }),
  });
}
