import { Router } from "express"

import { 
    obtenerModeloVacio, 
    obtenerModeloVacioPorId,
    crearModeloVacio,
    actualizarModeloVacio,
    eliminarModeloVacio
} from "../controllers/controladorModeloVacio.js" 

export const ModeloVacioRouter = Router()

ModeloVacioRouter.get('/', obtenerModeloVacio)
ModeloVacioRouter.get('/:id', obtenerModeloVacioPorId)
ModeloVacioRouter.post('/', crearModeloVacio)
ModeloVacioRouter.put('/:id', actualizarModeloVacio)
ModeloVacioRouter.delete('/:id', eliminarModeloVacio)