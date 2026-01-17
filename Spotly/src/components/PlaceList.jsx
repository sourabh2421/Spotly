import PlaceCard from './PlaceCard.jsx'
import Loader from './Loader.jsx'
import EmptyState from './EmptyState.jsx'

const PlaceList = ({ places, loading, emptyMessage }) => {
  if (loading) {
    return <Loader />
  }

  if (!places.length) {
    return <EmptyState message={emptyMessage} />
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {places.map((place) => (
        <PlaceCard key={place.id} place={place} />
      ))}
    </div>
  )
}

export default PlaceList
