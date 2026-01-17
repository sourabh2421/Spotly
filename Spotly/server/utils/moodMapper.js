const moodToTags = {
  work: [
    { key: 'amenity', value: 'cafe' },
    { key: 'amenity', value: 'library' },
    { key: 'amenity', value: 'co-working_space' },
    { key: 'amenity', value: 'coworking_space' },
  ],
  date: [
    { key: 'amenity', value: 'restaurant' },
    { key: 'amenity', value: 'cafe' },
    { key: 'amenity', value: 'park' },
    { key: 'leisure', value: 'park' },
  ],
  quick_bite: [
    { key: 'amenity', value: 'fast_food' },
    { key: 'amenity', value: 'food_court' },
  ],
  budget: [
    { key: 'amenity', value: 'fast_food' },
    { key: 'amenity', value: 'food_court' },
    { key: 'amenity', value: 'cafe' },
  ],
}

export const getPlaceTypesForMood = (mood) => {
  if (!mood) return []
  return moodToTags[mood] ?? []
}
