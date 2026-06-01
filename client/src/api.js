const API_BASE = '/api/v1';

export const request = async (path, options = {}) => {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const data = await response.json();
  if (!response.ok) {
    throw data;
  }

  return data;
};

export const authHeaders = (token) => ({
  Authorization: `Bearer ${token}`,
});
