import { Router } from "express"
import {
  confirmarMail,
  registro,
  recuperarPassword,
  comprobarTokenPasword,
  crearNuevoPassword,
  login,
  perfil,
  actualizarPerfil
} from "../controllers/freelancer_controller.js"
import { verificarTokenJWT } from "../middlewares/JWT.js"

const router = Router()

router.post("/registro", registro)
router.get("/confirmar/:token", confirmarMail)
router.post("/recuperarpassword", recuperarPassword)
router.get("/recuperarpassword/:token", comprobarTokenPasword)
router.post("/nuevopassword/:token", crearNuevoPassword)

router.post("/login", login)

router.get("/perfil", verificarTokenJWT, perfil)
router.put('/actualizarperfil/:id',verificarTokenJWT,actualizarPerfil)

export default router
