import { Router } from "express"

import { 
    obtenerCliente,
    crearCliente,
    eliminarCliente
} from "../controllers/controladorCliente.js" 

export const clienteRouter = Router()

clienteRouter.get('/', obtenerCliente)
clienteRouter.post('/', crearCliente)
clienteRouter.delete('/:id', eliminarCliente)