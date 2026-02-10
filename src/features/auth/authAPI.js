import axios from 'axios'
// 13.236.60.42 -- user service
// const API_URL = "http://13.236.60.42:8000/api/users"
const API_URL = "http://localhost:8000/api/users"

export async function register(data) {
  const res = await axios.post(`${API_URL}/register`, data)
  return res.data
}

export async function login(data) {
  const res = await axios.post(`${API_URL}/login`, data)
  return res.data
}

export async function getProfile(_, { getState }) {
  const token = getState().auth.token
  const res = await axios.get(`${API_URL}/profile`, {
    headers: { Authorization: `Bearer ${token}` }
  })
  return res.data
}