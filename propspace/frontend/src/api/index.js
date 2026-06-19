const BASE_URL = process.env.REACT_APP_API_URL || '/api';

const getToken = () => localStorage.getItem('propspace_token');

const buildHeaders = (includeAuth = false) => {
  const headers = { 'Content-Type': 'application/json' };
  if (includeAuth) {
    const token = getToken();
    if (token) headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

const request = async (path, { method = 'GET', body, auth = false } = {}) => {
  const options = {
    method,
    headers: buildHeaders(auth),
  };
  if (body) options.body = JSON.stringify(body);

  const res = await fetch(`${BASE_URL}${path}`, options);
  const data = await res.json();

  if (!res.ok) {
    throw { status: res.status, message: data.message || 'Something went wrong.' };
  }
  return data;
};

// Auth
export const registerUser = (body) => request('/auth/register', { method: 'POST', body });
export const loginUser = (body) => request('/auth/login', { method: 'POST', body });

// User
export const fetchProfile = () => request('/users/me', { auth: true });
export const updateProfile = (body) => request('/users/me', { method: 'PUT', body, auth: true });
export const changePassword = (body) => request('/users/me/password', { method: 'PUT', body, auth: true });

// Properties
export const fetchProperties = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request(`/properties${qs ? `?${qs}` : ''}`);
};
export const fetchPropertyById = (id) => request(`/properties/${id}`);
export const fetchMyProperties = () => request('/properties/user/mine', { auth: true });
export const createProperty = (body) => request('/properties', { method: 'POST', body, auth: true });
export const updateProperty = (id, body) => request(`/properties/${id}`, { method: 'PUT', body, auth: true });
export const deleteProperty = (id) => request(`/properties/${id}`, { method: 'DELETE', auth: true });
