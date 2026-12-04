import { Router } from "express"

import { 
    obtenerEvento, 
    obtenerEventoPorId,
    crearEvento,
    actualizarEvento,
    eliminarEvento
} from "../controllers/controladorEvento.js" 

export const eventoRouter = Router()

eventoRouter.get('/', obtenerEvento)
eventoRouter.get('/:id', obtenerEventoPorId)
eventoRouter.post('/', crearEvento)
eventoRouter.put('/:id', actualizarEvento)
eventoRouter.delete('/:id', eliminarEvento)