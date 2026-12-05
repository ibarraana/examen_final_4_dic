import { Evento } from '../models/index.js'

export const obtenerEvento = async (req, res) => {
    try { 
      res.json(await Evento.findAll()) 
    } 
    catch (e) { 
      res.status(500).json({ error: e.message })
    }
}
