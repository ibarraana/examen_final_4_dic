import { Router } from "express"

import { ModeloVacioRouter } from "./modeloVacioRouter.js"

const ruteo = Router()

ruteo.use('/modelo-vacio', ModeloVacioRouter)

export default ruteo