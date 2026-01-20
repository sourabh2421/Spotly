import axios from 'axios'
import { getPlaceTypesForMood } from '../utils/moodMapper.js'
import { calculateDistanceKm } from '../utils/distanceCalculator.js'

const OVERPASS_BASE_URLS = [
  'https://overpass-api.de/api',
  'https://overpass.kumi.systems/api',
  'https://overpass.nchc.org.tw/api',
]

const overpassApis = OVERPASS_BASE_URLS.map((baseURL) =>
  axios.create({
    baseURL,
    timeout: 15000,
  }),
)

const nominatimApi = axios.create({
  baseURL: 'https://nominatim.openstreetmap.org',
  timeout: 8000,
  headers: {
    'User-Agent': 'Spotly/1.0 (contact: support@spotly.local)',
    Accept: 'application/json',
  },
})

const buildOverpassQuery = ({ lat, lng, radius, tags }) => {
  const queries = tags
    .map(
      (tag) => `
      node(around:${radius},${lat},${lng})["${tag.key}"="${tag.value}"];
      way(around:${radius},${lat},${lng})["${tag.key}"="${tag.value}"];
      relation(around:${radius},${lat},${lng})["${tag.key}"="${tag.value}"];`,
    )
    .join('')

  return `[out:json][timeout:25];(${queries});out center tags;`
}

const formatAddress = (tags = {}) => {
  if (tags['addr:full']) return tags['addr:full']

  const street = [tags['addr:housenumber'], tags['addr:street']]
    .filter(Boolean)
    .join(' ')
  const area =
    tags['addr:neighbourhood'] || tags['addr:suburb'] || tags['addr:quarter']
  const city = tags['addr:city'] || tags['addr:town'] || tags['addr:county']
  const state = tags['addr:state']

  const parts = [street, area, city, state].filter(Boolean)
  return parts.length ? parts.join(', ') : null
}

const isValidPlaceName = (name) => {
  if (!name || typeof name !== 'string') return false
  const normalized = name.trim().toLowerCase()
  if (!normalized) return false
  return !['unknown', 'unnamed', 'yes', 'n/a', 'none'].includes(normalized)
}

const extractLatLng = (element) => {
  if (element.lat != null && element.lon != null) {
    return { lat: element.lat, lng: element.lon }
  }

  if (element.center?.lat != null && element.center?.lon != null) {
    return { lat: element.center.lat, lng: element.center.lon }
  }

  return null
}

const normalizePlace = (element, origin) => {
  const location = extractLatLng(element)
  const lat = location?.lat ?? null
  const lng = location?.lng ?? null
  const distanceKm =
    location && origin ? calculateDistanceKm(origin, location) : null
  const tags = element.tags ?? {}
  const rawRating = Number(tags.rating)
  const rating = Number.isFinite(rawRating) ? rawRating : null
  const elementType = tags.amenity || tags.leisure || tags.office || element.type
  const name = tags.name ?? null
  const address = formatAddress(tags)

  if (!isValidPlaceName(name) || !address) {
    return null
  }

  return {
    id: `${element.type}-${element.id}`,
    name,
    rating,
    distanceKm: Number.isFinite(distanceKm)
      ? Number(distanceKm.toFixed(2))
      : null,
    distance: Number.isFinite(distanceKm)
      ? Number(distanceKm.toFixed(2))
      : null,
    lat,
    lng,
    openNow: null,
    openHours: tags.opening_hours ?? null,
    address,
    location,
    type: elementType ?? null,
    coordinates: location ? { lat: location.lat, lng: location.lng } : null,
  }
}

const fetchPlacesForTags = async ({ tags, lat, lng, radius }) => {
  const query = buildOverpassQuery({ lat, lng, radius, tags })
  let lastError = null

  for (const client of overpassApis) {
    try {
      const response = await client.post('/interpreter', query, {
        headers: { 'Content-Type': 'text/plain' },
      })
      return response.data?.elements ?? []
    } catch (error) {
      lastError = error
    }
  }

  throw lastError
}

export const getPlaces = async (req, res) => {
  const { lat, lng, mood, radius } = req.query

  if (!lat || !lng || !mood) {
    return res.status(400).json({
      success: false,
      message: 'lat, lng, and mood are required query parameters.',
    })
  }

  const latitude = Number(lat)
  const longitude = Number(lng)

  if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
    return res.status(400).json({
      success: false,
      message: 'lat and lng must be valid numbers.',
    })
  }

  if (latitude < -90 || latitude > 90 || longitude < -180 || longitude > 180) {
    return res.status(400).json({
      success: false,
      message: 'lat and lng must be valid coordinate ranges.',
    })
  }

  const placeTags = getPlaceTypesForMood(mood)

  if (!placeTags.length) {
    return res.status(400).json({
      success: false,
      message: 'mood must be one of work, date, quick_bite, budget.',
    })
  }

  const radiusMeters = radius ? Number(radius) : 5000
  if (Number.isNaN(radiusMeters) || radiusMeters <= 0) {
    return res.status(400).json({
      success: false,
      message: 'radius must be a positive number (meters).',
    })
  }

  try {
    // Query OpenStreetMap Overpass API for nearby places by tags.
    const elements = await fetchPlacesForTags({
      tags: placeTags,
      lat: latitude,
      lng: longitude,
      radius: radiusMeters,
    })

    const uniqueMap = new Map()
    const origin = { lat: latitude, lng: longitude }

    elements.forEach((element) => {
      const normalized = normalizePlace(element, origin)
      if (!normalized || !normalized.location) return
      if (!uniqueMap.has(normalized.id)) {
        uniqueMap.set(normalized.id, normalized)
      }
    })

    const places = Array.from(uniqueMap.values())
      .sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0))
      .slice(0, 40)

    return res.json({
      success: true,
      places,
    })
  } catch (error) {
    return res.status(502).json({
      success: false,
      message: 'Failed to fetch places from OpenStreetMap.',
      details: error?.response?.data?.remark ?? error.message,
    })
  }
}

export const geocodeLocation = async (req, res) => {
  const query = req.query.q

  if (!query) {
    return res.status(400).json({
      success: false,
      message: 'q is a required query parameter.',
    })
  }

  try {
    const response = await nominatimApi.get('/search', {
      params: {
        q: query,
        format: 'json',
        addressdetails: 1,
        limit: 1,
      },
    })

    const [result] = response.data ?? []

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'No matching location found.',
      })
    }

    const latitude = Number(result.lat)
    const longitude = Number(result.lon)

    if (Number.isNaN(latitude) || Number.isNaN(longitude)) {
      return res.status(502).json({
        success: false,
        message: 'Invalid location data returned from geocoder.',
      })
    }

    return res.json({
      success: true,
      lat: latitude,
      lng: longitude,
      displayName: result.display_name,
    })
  } catch (error) {
    return res.status(502).json({
      success: false,
      message: 'Failed to geocode location.',
      details: error?.response?.data?.error ?? error.message,
    })
  }
}
