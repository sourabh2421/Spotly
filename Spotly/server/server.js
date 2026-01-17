import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import placesRoutes from './routes/placesRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5050
const HOST = process.env.HOST || '127.0.0.1'
const ALLOWED_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173'

app.use(
  cors({
    origin: ALLOWED_ORIGIN,
    methods: ['GET', 'POST'],
  }),
)
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ success: true, status: 'ok' })
})

app.use('/api', placesRoutes)

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found.' })
})

app.listen(PORT, HOST, () => {
  console.log(`Spotly backend running on http://${HOST}:${PORT}`)
})
