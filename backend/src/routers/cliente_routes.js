import {Router} from 'express'
import { registrarPaciente } from '../controllers/cliente_controller.js'
import { verificarTokenJWT } from '../middlewares/JWT.js'
const router = Router()


router.post("/cliente/registro",verificarTokenJWT, registrarPaciente)



export default router