import { Router } from "express"

import { 
    obtenerCliente, 
    obtenerClientePorId,
    crearCliente,
    actualizarCliente,
    eliminarCliente
} from "../controllers/controladorCliente.js" 

export const clienteRouter = Router()

clienteRouter.get('/', obtenerCliente)
clienteRouter.get('/:id', obtenerClientePorId)
clienteRouter.post('/', crearCliente)
clienteRouter.put('/:id', actualizarCliente)
clienteRouter.delete('/:id', eliminarCliente)