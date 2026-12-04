import express from 'express'
import products from './routes/productRoutes.js'

const app = express()

app.use("/api/v1", products)

export default app