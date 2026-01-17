import { useCallback, useEffect, useMemo, useState } from 'react'
import Filters from '../components/Filters.jsx'
import MapView from '../components/MapView.jsx'
import MoodSelector from '../components/MoodSelector.jsx'
import PlaceList from '../components/PlaceList.jsx'
import SortDropdown from '../components/SortDropdown.jsx'
import { usePlaces } from '../hooks/usePlaces.js'
import { geocodeLocation } from '../services/api.js'

const Home = () => {
  const fallbackCoords = useMemo(() => ({ lat: 37.7901, lng: -122.394 }), [])
  const [selectedMood, setSelectedMood] = useState('Work')
  const [minRating, setMinRating] = useState(4)
  const [maxDistance, setMaxDistance] = useState(5)
  const [openNow, setOpenNow] = useState(false)
  const [sortOrder, setSortOrder] = useState('nearest')
  const [coords, setCoords] = useState(fallbackCoords)
  const [locationStatus, setLocationStatus] = useState('idle')
  const [locationMessage, setLocationMessage] = useState('')
  const [manualQuery, setManualQuery] = useState('')
  const [manualLoading, setManualLoading] = useState(false)

  const { places, loading, error, moodTitle } = usePlaces(
    selectedMood,
    coords,
  )

  const handleGeolocationError = useCallback(
    (geoError) => {
      let message = 'Unable to detect your location. Using a default area.'
      if (geoError?.code === 1) {
        message =
          'Location permission was denied. Using a default area for nearby places.'
      } else if (geoError?.code === 2) {
        message = 'Location unavailable. Using a default area for now.'
      } else if (geoError?.code === 3) {
        message = 'Location request timed out. Using a default area for now.'
      }
      setCoords(fallbackCoords)
      setLocationStatus('error')
      setLocationMessage(message)
    },
    [fallbackCoords],
  )

  const requestCurrentLocation = useCallback(
    (isAuto = false) => {
      if (!navigator.geolocation) {
        setCoords(fallbackCoords)
        setLocationStatus('error')
        setLocationMessage(
          'Geolocation is not supported in this browser. Using a default area.',
        )
        return
      }

      setLocationStatus('loading')
      setLocationMessage(
        isAuto ? 'Requesting location permission...' : 'Detecting your location...',
      )

      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCoords({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
          setLocationStatus('success')
          setLocationMessage('Using your current location.')
        },
        handleGeolocationError,
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000,
        },
      )
    },
    [fallbackCoords, handleGeolocationError],
  )

  const handleManualSearch = useCallback(
    async (event) => {
      event.preventDefault()
      const query = manualQuery.trim()
      if (!query) return

      setManualLoading(true)
      setLocationStatus('loading')
      setLocationMessage('Searching for that location...')

      try {
        const result = await geocodeLocation(query)
        if (result?.lat != null && result?.lng != null) {
          setCoords({ lat: result.lat, lng: result.lng })
          setLocationStatus('success')
          setLocationMessage(`Using ${result.displayName ?? query}.`)
        } else {
          setCoords(fallbackCoords)
          setLocationStatus('error')
          setLocationMessage('No results found. Using the default area.')
        }
      } catch (err) {
        setCoords(fallbackCoords)
        setLocationStatus('error')
        setLocationMessage(
          err?.response?.data?.message ??
            'Unable to search that location. Using the default area.',
        )
      } finally {
        setManualLoading(false)
      }
    },
    [fallbackCoords, manualQuery],
  )

  useEffect(() => {
    requestCurrentLocation(true)
  }, [requestCurrentLocation])

  const statusCopy = error
    ? 'Backend unavailable'
    : loading
      ? 'Connecting to backend'
      : 'Backend connected'

  const filteredPlaces = useMemo(() => {
    const filtered = places.filter((place) => {
      const matchesRating = Number.isFinite(place.rating)
        ? place.rating >= minRating
        : true
      const matchesDistance = Number.isFinite(place.distanceKm)
        ? place.distanceKm <= maxDistance
        : true
      const matchesOpen = openNow ? place.openNow : true
      return matchesRating && matchesDistance && matchesOpen
    })

    if (sortOrder === 'rating') {
      return [...filtered].sort((a, b) => b.rating - a.rating)
    }

    return [...filtered].sort(
      (a, b) =>
        (a.distanceKm ?? Number.POSITIVE_INFINITY) -
        (b.distanceKm ?? Number.POSITIVE_INFINITY),
    )
  }, [places, minRating, maxDistance, openNow, sortOrder])

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-500">
              NearWise
            </p>
            <h1 className="mt-2 text-2xl font-semibold text-slate-900 md:text-3xl">
              Smart nearby places recommender
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-500">
              Pick a mood, tune your filters, and plan your next nearby visit.
              Built to plug into live APIs soon.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-500">
            <p className="font-semibold text-slate-700">Status</p>
            <p className="mt-1">{statusCopy}</p>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[280px_1fr]">
        <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
          <Filters
            minRating={minRating}
            maxDistance={maxDistance}
            openNow={openNow}
            onMinRatingChange={setMinRating}
            onMaxDistanceChange={setMaxDistance}
            onOpenNowChange={setOpenNow}
          />
          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Location
                </p>
                <p className="mt-1 text-sm text-slate-700">
                  {locationMessage ||
                    'We use your location to suggest nearby places.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => requestCurrentLocation(false)}
                className="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600 hover:border-indigo-300 hover:bg-indigo-100"
                disabled={locationStatus === 'loading'}
              >
                Use my current location
              </button>
            </div>
            <form onSubmit={handleManualSearch} className="mt-4 flex gap-2">
              <input
                value={manualQuery}
                onChange={(event) => setManualQuery(event.target.value)}
                placeholder="Search city or area"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm text-slate-700 focus:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
              <button
                type="submit"
                className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
                disabled={manualLoading}
              >
                {manualLoading ? 'Searching...' : 'Search'}
              </button>
            </form>
            {locationStatus === 'loading' ? (
              <p className="mt-3 text-xs text-slate-500">
                Detecting location...
              </p>
            ) : null}
          </section>
          <MapView
            places={filteredPlaces}
            center={[coords.lat, coords.lng]}
            userLocation={coords}
          />
        </aside>

        <section className="space-y-6">
          <MoodSelector selectedMood={selectedMood} onSelect={setSelectedMood} />

          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold text-slate-900">
                {moodTitle}
              </p>
              <p className="text-sm text-slate-500">
                Showing {filteredPlaces.length} places nearby
              </p>
              {error ? (
                <p className="mt-1 text-xs text-amber-600">{error}</p>
              ) : null}
            </div>
            <SortDropdown value={sortOrder} onChange={setSortOrder} />
          </div>

          <PlaceList
            places={filteredPlaces}
            loading={loading}
            emptyMessage="No places match your filters yet."
          />
        </section>
      </main>
    </div>
  )
}

export default Home
