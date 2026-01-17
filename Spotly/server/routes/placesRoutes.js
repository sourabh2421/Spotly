import { Router } from 'express'
import { geocodeLocation, getPlaces } from '../controllers/placesController.js'

const router = Router()

router.get('/places', getPlaces)
router.get('/geocode', geocodeLocation)

export default router
