import { useEffect } from 'react'
import { MapContainer, Marker, Popup, TileLayer, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

const RecenterMap = ({ center }) => {
  const map = useMap()

  useEffect(() => {
    if (center?.length === 2) {
      map.setView(center)
    }
  }, [center, map])

  return null
}

const MapView = ({ places, center, userLocation }) => {
  const fallbackCenter = [37.7901, -122.394]
  const firstPlace = places.find((place) => place.location)
  const resolvedCenter = center?.length === 2
    ? center
    : firstPlace
      ? [firstPlace.location.lat, firstPlace.location.lng]
      : fallbackCenter

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Map view
          </p>
          <h3 className="mt-1 text-lg font-semibold text-slate-900">
            Nearby map
          </h3>
        </div>
        <span className="text-xs text-slate-400">OpenStreetMap</span>
      </div>
      <div className="mt-4 h-64 w-full overflow-hidden rounded-xl bg-slate-100 md:h-72">
        <MapContainer center={resolvedCenter} zoom={14} className="h-full w-full">
          <RecenterMap center={resolvedCenter} />
          <TileLayer
            attribution="&copy; OpenStreetMap contributors"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {userLocation?.lat != null && userLocation?.lng != null ? (
            <Marker position={[userLocation.lat, userLocation.lng]}>
              <Popup>Your location</Popup>
            </Marker>
          ) : null}
          {places.map((place) =>
            place.location ? (
              <Marker
                key={place.id}
                position={[place.location.lat, place.location.lng]}
              >
                <Popup>{place.name}</Popup>
              </Marker>
            ) : null,
          )}
        </MapContainer>
      </div>
    </section>
  )
}

export default MapView
