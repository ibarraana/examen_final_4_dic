import { Router } from "express"

import { 
    obtenerEvento
} from "../controllers/controladorEvento.js" 

export const eventoRouter = Router()

eventoRouter.get('/', obtenerEvento)