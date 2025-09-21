import axios from 'axios';

const API_URL = "http://localhost:8083/api"; // Changed to localhost for local testing

// Helper to get auth headers
const getAuthHeaders = (getState) => {
  const token = getState().auth.token;
  return { Authorization: `Bearer ${token}` };
};

export async function getProductById(productId) {
  const categories = ["women", "men", "kids"];
  for (let category of categories) {
    try {
      const res = await axios.get(`${API_URL}/${category}/${productId}`);
      if (res.data && res.status === 200) {
        // Optionally add the category for display
        return { ...res.data, category };
      }
    } catch (e) {
      // continue
    }
  }
  return null;
}
export async function fetchAllProducts() {
  // Fetch all 3 categories in parallel
  const [women, men, kids] = await Promise.all([
    axios.get(`${API_URL}/women`).then(res => res.data).catch(() => []),
    axios.get(`${API_URL}/men`).then(res => res.data).catch(() => []),
    axios.get(`${API_URL}/kids`).then(res => res.data).catch(() => [])
  ]);

  // Normalize ID as 'id' for all and add 'category' key
  return [
    ...women.map(p => ({
      ...p,
      id: p.id || p.productId,     // compatible with both id and productId
      category: "Women"
    })),
    ...men.map(p => ({
      ...p,
      id: p.id || p.productId,
      category: "Men"
    })),
    ...kids.map(p => ({
      ...p,
      id: p.id || p.productId,
      category: "Kids"
    })),
  ];
}

// Women Products
export const fetchWomenProducts = async (_, { getState }) => {
  const res = await axios.get(`${API_URL}/women`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const fetchWomenProduct = async (id, { getState }) => {
  const res = await axios.get(`${API_URL}/women/${id}`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const createWomenProduct = async (data, { getState }) => {
  const res = await axios.post(`${API_URL}/women`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const updateWomenProduct = async ({ id, data }, { getState }) => {
  const res = await axios.put(`${API_URL}/women/${id}`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const deleteWomenProduct = async (id, { getState }) => {
  await axios.delete(`${API_URL}/women/${id}`, { headers: getAuthHeaders(getState) });
};

// Men Products
export const fetchMenProducts = async (_, { getState }) => {
  const res = await axios.get(`${API_URL}/men`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const fetchMenProduct = async (id, { getState }) => {
  const res = await axios.get(`${API_URL}/men/${id}`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const createMenProduct = async (data, { getState }) => {
  const res = await axios.post(`${API_URL}/men`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const updateMenProduct = async ({ id, data }, { getState }) => {
  const res = await axios.put(`${API_URL}/men/${id}`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const deleteMenProduct = async (id, { getState }) => {
  await axios.delete(`${API_URL}/men/${id}`, { headers: getAuthHeaders(getState) });
};

// Kids Products
export const fetchKidsProducts = async (_, { getState }) => {
  const res = await axios.get(`${API_URL}/kids`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const fetchKidsProduct = async (id, { getState }) => {
  const res = await axios.get(`${API_URL}/kids/${id}`, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const createKidsProduct = async (data, { getState }) => {
  const res = await axios.post(`${API_URL}/kids`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const updateKidsProduct = async ({ id, data }, { getState }) => {
  const res = await axios.put(`${API_URL}/kids/${id}`, data, { headers: getAuthHeaders(getState) });
  return res.data;
};

export const deleteKidsProduct = async (id, { getState }) => {
  await axios.delete(`${API_URL}/kids/${id}`, { headers: getAuthHeaders(getState) });
};
