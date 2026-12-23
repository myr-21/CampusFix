const API_BASE_URL = 'http://localhost:5000/api/complaints';

const getAuthHeaders = (isJson = false) => {
  const token = localStorage.getItem('campusfix_token');
  const headers = {};
  if (isJson) headers['Content-Type'] = 'application/json';
  if (token) headers.Authorization = `Bearer ${token}`;
  return headers;
};

const handleResponse = async (response) => {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.message || `Request failed with status ${response.status}`);
  }
  return data;
};

export const getComplaints = async () => {
  const response = await fetch(API_BASE_URL, {
    headers: getAuthHeaders(),
  });
  return handleResponse(response);
};

export const getComplaintById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    headers: getAuthHeaders(),
  });
  return handleResponse(response);
};

export const createComplaint = async (complaintData) => {
  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: getAuthHeaders(true),
    body: JSON.stringify(complaintData),
  });
  return handleResponse(response);
};

export const updateComplaint = async (id, complaintData) => {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'PUT',
    headers: getAuthHeaders(true),
    body: JSON.stringify(complaintData),
  });
  return handleResponse(response);
};

export const deleteComplaint = async (id) => {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'DELETE',
    headers: getAuthHeaders(),
  });
  return handleResponse(response);
};
