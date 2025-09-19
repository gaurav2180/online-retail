import axios from 'axios';

const API_URL = "http://localhost:8083/api"; // Changed to localhost for local testing

// Helper to get auth headers
const getAuthHeaders = (getState) => {
  const token = getState().auth.token;
  return { Authorization: `Bearer ${token}` };
};

// Women Category
export const fetchWomenCategories = async (_, { getState }) => {
  const res = await axios.get(`${API_URL}/women`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const fetchWomenCategory = async (id, { getState }) => {
  const res = await axios.get(`${API_URL}/women/${id}`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const createWomenCategory = async (data, { getState }) => {
  const res = await axios.post(`${API_URL}/women`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const updateWomenCategory = async ({ id, data }, { getState }) => {
  const res = await axios.put(`${API_URL}/women/${id}`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const deleteWomenCategory = async (id, { getState }) => {
  await axios.delete(`${API_URL}/women/${id}`, { headers: getAuthHeaders(getState) });
};

// Women Subcategory
export const fetchWomenSubcategories = async (_, { getState }) => {
  const res = await axios.get(`${API_URL}/women-subcategories`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const fetchWomenSubcategory = async (id, { getState }) => {
  const res = await axios.get(`${API_URL}/women-subcategories/${id}`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const createWomenSubcategory = async (data, { getState }) => {
  const res = await axios.post(`${API_URL}/women-subcategories`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const updateWomenSubcategory = async ({ id, data }, { getState }) => {
  const res = await axios.put(`${API_URL}/women-subcategories/${id}`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const deleteWomenSubcategory = async (id, { getState }) => {
  await axios.delete(`${API_URL}/women-subcategories/${id}`, { headers: getAuthHeaders(getState) });
};

// Men Category
export const fetchMenCategories = async (_, { getState }) => {
  const res = await axios.get(`${API_URL}/men`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const fetchMenCategory = async (id, { getState }) => {
  const res = await axios.get(`${API_URL}/men/${id}`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const createMenCategory = async (data, { getState }) => {
  const res = await axios.post(`${API_URL}/men`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const updateMenCategory = async ({ id, data }, { getState }) => {
  const res = await axios.put(`${API_URL}/men/${id}`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const deleteMenCategory = async (id, { getState }) => {
  await axios.delete(`${API_URL}/men/${id}`, { headers: getAuthHeaders(getState) });
};

// Men Subcategory
export const fetchMenSubcategories = async (_, { getState }) => {
  const res = await axios.get(`${API_URL}/men-subcategories`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const fetchMenSubcategory = async (id, { getState }) => {
  const res = await axios.get(`${API_URL}/men-subcategories/${id}`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const createMenSubcategory = async (data, { getState }) => {
  const res = await axios.post(`${API_URL}/men-subcategories`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const updateMenSubcategory = async ({ id, data }, { getState }) => {
  const res = await axios.put(`${API_URL}/men-subcategories/${id}`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const deleteMenSubcategory = async (id, { getState }) => {
  await axios.delete(`${API_URL}/men-subcategories/${id}`, { headers: getAuthHeaders(getState) });
};

// Kids Category
export const fetchKidsCategories = async (_, { getState }) => {
  const res = await axios.get(`${API_URL}/kids`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const fetchKidsCategory = async (id, { getState }) => {
  const res = await axios.get(`${API_URL}/kids/${id}`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const createKidsCategory = async (data, { getState }) => {
  const res = await axios.post(`${API_URL}/kids`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const updateKidsCategory = async ({ id, data }, { getState }) => {
  const res = await axios.put(`${API_URL}/kids/${id}`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const deleteKidsCategory = async (id, { getState }) => {
  await axios.delete(`${API_URL}/kids/${id}`, { headers: getAuthHeaders(getState) });
};

// Kids Subcategory
export const fetchKidsSubcategories = async (_, { getState }) => {
  const res = await axios.get(`${API_URL}/kids-subcategories`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const fetchKidsSubcategory = async (id, { getState }) => {
  const res = await axios.get(`${API_URL}/kids-subcategories/${id}`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const createKidsSubcategory = async (data, { getState }) => {
  const res = await axios.post(`${API_URL}/kids-subcategories`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const updateKidsSubcategory = async ({ id, data }, { getState }) => {
  const res = await axios.put(`${API_URL}/kids-subcategories/${id}`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const deleteKidsSubcategory = async (id, { getState }) => {
  await axios.delete(`${API_URL}/kids-subcategories/${id}`, { headers: getAuthHeaders(getState) });
};
