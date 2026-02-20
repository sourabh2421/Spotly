import axios from 'axios'

const API = import.meta.env.VITE_API_URL

const api = axios.create({
  baseURL: `${API}/api`,
  timeout: 8000,
})

export const fetchPlacesByMood = async ({ lat, lng, mood, radius }) => {
  // Backend integration point for /api/places.
  const response = await api.get('/places', {
    params: { lat, lng, mood, radius },
  })
  return response.data
}

export const geocodeLocation = async (query) => {
  const response = await api.get('/geocode', {
    params: { q: query },
  })
  return response.data
}

export default api
