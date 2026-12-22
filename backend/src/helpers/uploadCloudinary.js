import { v2 as cloudinary } from "cloudinary"
import fs from "fs-extra"

const subirImagenCloudinary = async (filePath, folder = "FreeCalc") => {
    try {
        const { secure_url, public_id } = await cloudinary.uploader.upload(filePath, { folder })
        return { secure_url, public_id }
    } finally {
        await fs.remove(filePath)
    }
}

const subirBase64Cloudinary = async (base64, folder = "FreeCalc") => {
    const buffer = Buffer.from(base64.replace(/^data:image\/\w+;base64,/, ""), "base64")
    const { secure_url } = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({ folder, resource_type: "auto" }, (err, res) => {
            if (err) reject(err)
            else resolve(res)
        })
        stream.end(buffer)
    })
    return secure_url
}

export {
    subirImagenCloudinary,
    subirBase64Cloudinary
}