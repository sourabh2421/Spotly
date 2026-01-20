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
    <section className="rounded-[32px] bg-white/80 p-6 shadow-[0_30px_60px_-35px_rgba(15,23,42,0.45)] backdrop-blur">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-400">
            Map view
          </p>
          <h3 className="mt-2 text-lg font-semibold text-slate-900">
            Nearby map
          </h3>
        </div>
        <span className="text-xs text-slate-400">OpenStreetMap</span>
      </div>
      <div className="mt-4 h-[420px] w-full overflow-hidden rounded-[28px] bg-slate-100 shadow-inner md:h-[520px]">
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
              <Popup>
                <p className="font-semibold text-slate-900">{place.name}</p>
                <p className="text-xs text-slate-600">{place.address}</p>
              </Popup>
            </Marker>
            ) : null,
          )}
        </MapContainer>
      </div>
    </section>
  )
}

export default MapView
