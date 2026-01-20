import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { fetchPlacesByMood } from '../services/api.js'

const moodKeyMap = {
  Work: 'work',
  Date: 'date',
  'Quick Bite': 'quick_bite',
  Budget: 'budget',
}

const DEFAULT_RADIUS_METERS = 5000

const getMoodPayload = (mood, coords) => ({
  mood: moodKeyMap[mood] || 'work',
  lat: coords?.lat,
  lng: coords?.lng,
  radius: DEFAULT_RADIUS_METERS,
})

export const usePlaces = (mood, coords) => {
  const [places, setPlaces] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const lastRequestRef = useRef(null)

  const fetchPlaces = useCallback(async () => {
    if (!mood || coords?.lat == null || coords?.lng == null) {
      setPlaces([])
      return
    }

    const requestKey = `${mood}:${coords.lat.toFixed(5)},${coords.lng.toFixed(
      5,
    )}`
    if (lastRequestRef.current === requestKey) {
      return
    }
    lastRequestRef.current = requestKey

    setLoading(true)
    setError(null)

    try {
      const payload = getMoodPayload(mood, coords)
      const data = await fetchPlacesByMood(payload)
      const resolvedPlaces = (data?.places ?? [])
        .map((place) => ({
          id: place.id,
          name: place.name,
          rating:
            Number.isFinite(place.rating) && place.rating > 0
              ? place.rating
              : null,
          distanceKm:
            Number.isFinite(place.distanceKm) && place.distanceKm >= 0
              ? place.distanceKm
              : Number.isFinite(place.distance)
                ? place.distance
                : null,
          openNow: place.openNow ?? null,
          openHours: place.openHours ?? place.opening_hours ?? null,
          address: place.address ?? null,
          location:
            place.location ??
            (place.lat != null && place.lng != null
              ? { lat: place.lat, lng: place.lng }
              : null),
        }))
        .filter((place) => place.name && place.address)
      setPlaces(resolvedPlaces)
    } catch (err) {
      setPlaces([])
      setError(
        err?.response?.data?.message ??
          'Unable to load places right now. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }, [coords, mood])

  useEffect(() => {
    fetchPlaces()
  }, [fetchPlaces])

  const moodTitle = useMemo(() => {
    if (!mood) return 'Select a mood to get started'
    return `Recommended for ${mood}`
  }, [mood])

  return {
    places,
    loading,
    error,
    moodTitle,
    refresh: fetchPlaces,
  }
}
