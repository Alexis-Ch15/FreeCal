import { sendMailToClient } from "../helpers/sendMail.js"
import { subirImagenCloudinary } from "../helpers/uploadCloudinary.js"
import Cliente from "../models/Cliente.js"
import { randomBytes } from "node:crypto"

const registrarCliente = async (req, res) => {
    try {
        const {nombreCliente,emailCliente,telefonoCliente,tituloProyecto,tipoServicio,alcanceProyecto} = req.body

        if (Object.values(req.body).includes("")) return res.status(400).json({msg:"Debes llenar todos los campos"})

        const emailNormalizado = emailCliente.trim().toLowerCase()
        const emailExistente = await Cliente.findOne({ emailCliente: emailNormalizado })

        if (emailExistente) {
            return res.status(400).json({ msg: "El email ya se encuentra registrado" })
        }

        const passwordTemporal = "FC-" + randomBytes(2).toString("hex").toUpperCase()

        const nuevoCliente = new Cliente({
            ...req.body,
            emailCliente: emailNormalizado,
            passwordCliente: await Cliente.prototype.encryptPassword(passwordTemporal),
            freelancer: req.freelancerHeader?._id || req.freelancer?._id
        })

        if (req.files?.imagen) {
            const { secure_url, public_id } = await subirImagenCloudinary(
                req.files.imagen.tempFilePath,
                "FreeCalc/Clientes"
            )
            nuevoCliente.portadaProyecto = secure_url
            nuevoCliente.portadaProyectoID = public_id
        }

        await nuevoCliente.save()
        await sendMailToClient(emailNormalizado, passwordTemporal)

        res.status(201).json({
            msg: "Registro exitoso del cliente y correo enviado con sus credenciales"
        })
    } catch (error) {
        console.error(error)
        res.status(500).json({ msg: `Error en el servidor - ${error.message}` })
    }
}

const generarAvatarIA = async (req, res) => {
    try {
        const { prompt } = req.body
        if (!prompt) {
            return res.status(400).json({ error: "El prompt es obligatorio" })
        }

        const url = `https://api.cloudflare.com/client/v4/accounts/${process.env.ACCOUNT_ID}/ai/run/@cf/black-forest-labs/flux-1-schnell`
        const response = await fetch(url, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${process.env.API_TOKEN}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                prompt,
                steps: 4,
            }),
        })

        const result = await response.json()
        const imageBase64 = result?.result?.image

        if (!imageBase64) {
            return res.status(502).json({ error: "No se pudo generar la imagen desde Cloudflare AI" })
        }

        const imageBuffer = Buffer.from(imageBase64, "base64")
        res.set("Content-Type", "image/jpeg")
        res.send(imageBuffer)
    } catch (error) {
        res.status(500).json({ error: error.message })
    }
}

export {
    registrarCliente,
    generarAvatarIA
}