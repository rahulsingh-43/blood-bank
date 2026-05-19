const API_BASE = 'https://blood-bank-fa78.onrender.com/api';

const getHeaders = (token) => ({
  'Content-Type': 'application/json',
  ...(token ? { Authorization: `Bearer ${token}` } : {})
});

export const api = {
  // Auth
  register: (data) => fetch(`${API_BASE}/auth/register`, { method: 'POST', headers: getHeaders(), body: JSON.stringify(data) }),
  login: (data) => fetch(`${API_BASE}/auth/login`, { method: 'POST', headers: getHeaders(), body: JSON.stringify(data) }),
  adminLogin: (data) => fetch(`${API_BASE}/auth/admin/login`, { method: 'POST', headers: getHeaders(), body: JSON.stringify(data) }),
  getProfile: (token) => fetch(`${API_BASE}/auth/profile`, { headers: getHeaders(token) }),
  updateProfile: (token, data) => fetch(`${API_BASE}/auth/profile`, { method: 'PUT', headers: getHeaders(token), body: JSON.stringify(data) }),

  // Hospitals
  getHospitals: () => fetch(`${API_BASE}/hospitals`),
  getHospital: (id) => fetch(`${API_BASE}/hospitals/${id}`),
  getDistrictSummary: () => fetch(`${API_BASE}/hospitals/summary/district`),

  // Blood
  submitRequest: (token, data) => fetch(`${API_BASE}/blood/request`, { method: 'POST', headers: getHeaders(token), body: JSON.stringify(data) }),
  getMyRequests: (token) => fetch(`${API_BASE}/blood/requests/my`, { headers: getHeaders(token) }),
  scheduleDonation: (token, data) => fetch(`${API_BASE}/blood/donate`, { method: 'POST', headers: getHeaders(token), body: JSON.stringify(data) }),
  getMyDonations: (token) => fetch(`${API_BASE}/blood/donations/my`, { headers: getHeaders(token) }),

  // Admin
  getAdminStats: (token) => fetch(`${API_BASE}/admin/stats`, { headers: getHeaders(token) }),
  getAdminHospitals: (token) => fetch(`${API_BASE}/admin/hospitals`, { headers: getHeaders(token) }),
  createHospital: (token, data) => fetch(`${API_BASE}/admin/hospitals`, { method: 'POST', headers: getHeaders(token), body: JSON.stringify(data) }),
  updateHospital: (token, id, data) => fetch(`${API_BASE}/admin/hospitals/${id}`, { method: 'PUT', headers: getHeaders(token), body: JSON.stringify(data) }),
  deleteHospital: (token, id) => fetch(`${API_BASE}/admin/hospitals/${id}`, { method: 'DELETE', headers: getHeaders(token) }),
  updateInventory: (token, hospitalId, bloodGroup, units) => fetch(`${API_BASE}/admin/inventory/${hospitalId}/${bloodGroup}`, { method: 'PUT', headers: getHeaders(token), body: JSON.stringify({ units }) }),
  getAdminUsers: (token) => fetch(`${API_BASE}/admin/users`, { headers: getHeaders(token) }),
  deleteUser: (token, id) => fetch(`${API_BASE}/admin/users/${id}`, { method: 'DELETE', headers: getHeaders(token) }),
  getAdminRequests: (token) => fetch(`${API_BASE}/admin/requests`, { headers: getHeaders(token) }),
  updateRequest: (token, id, status) => fetch(`${API_BASE}/admin/requests/${id}`, { method: 'PUT', headers: getHeaders(token), body: JSON.stringify({ status }) }),
  getAdminDonations: (token) => fetch(`${API_BASE}/admin/donations`, { headers: getHeaders(token) }),
  updateDonation: (token, id, status) => fetch(`${API_BASE}/admin/donations/${id}`, { method: 'PUT', headers: getHeaders(token), body: JSON.stringify({ status }) }),
};
