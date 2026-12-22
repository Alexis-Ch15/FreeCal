import jwt from "jsonwebtoken"
import Freelancer from "../models/Freelancer.js"
import Cliente from "../models/Cliente.js"
const crearTokenJWT = (id, rol) => {
  return jwt.sign({ id, rol }, process.env.JWT_SECRET, { expiresIn: "1d" })
}

const verificarTokenJWT = async (req, res, next) => {
  try {
    const { authorization } = req.headers
    if (!authorization) return res.status(401).json({ msg: "Acceso denegado: token no proporcionado" })
    const token = authorization.split(" ")[1]
    const { id, rol } = jwt.verify(token, process.env.JWT_SECRET)
    if (rol === "freelancer") {
      const freelancerBDD = await Freelancer.findById(id).select("-password").lean()
      if (!freelancerBDD) return res.status(401).json({ msg: "Usuario no encontrado" })
      req.freelancerHeader = freelancerBDD
      return next()
    }else{
            const clienteBDD = await Cliente.findById(id).lean().select("-password")
            if (!clienteBDD) return res.status(401).json({ msg: "Usuario no encontrado" })
            req.clienteHeader = clienteBDD
            next()
    }
    return res.status(401).json({ msg: "Token invalido o expirado" })
  } catch (error) {
    return res.status(401).json({ msg: `Token invalido o expirado - ${error}` })
  }
}

export { crearTokenJWT, verificarTokenJWT }
