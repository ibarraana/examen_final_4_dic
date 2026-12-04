import { Router } from "express"

import { eventoRouter } from "./eventoRouter.js"
import { clienteRouter } from "./clienteRouter.js"

const ruteo = Router()

ruteo.use('/eventos', eventoRouter)
ruteo.use('/cliente', clienteRouter)

export default ruteo