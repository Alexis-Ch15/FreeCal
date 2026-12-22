import express from "express"
import dotenv from "dotenv"
import cors from "cors"
import cloudinary from 'cloudinary'
import fileUpload from "express-fileupload"

import routerFreelancers from "./routers/freelancer_routes.js"
import routerCliente from "./routers/cliente_routes.js"

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

const app = express()
dotenv.config()

app.use(express.json())
app.use(cors())
app.use(fileUpload({
    useTempFiles : true,
    tempFileDir : './uploads'
}))

app.set("port", process.env.PORT || 3000)

app.get("/", (req, res) => res.status(200).json({ msg: "Bienvenido a la API de FreelanceCalc" }))
app.get("/api/health", (req, res) => res.status(200).json({ status: "ok" }))

app.use("/api", routerFreelancers)
app.use('/api',routerCliente)

app.use((req, res) => res.status(404).json({ msg: "Endpoint no encontrado - 404" }))

export default app
