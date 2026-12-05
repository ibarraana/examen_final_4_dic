import { Cliente } from '../models/index.js'

export const obtenerCliente = async (req, res) => {
    try { 
      res.json(await Cliente.findAll()) 
    } 
    catch (e) { 
      res.status(500).json({ error: e.message })
    }
}

export const crearCliente = async (req, res) => {
    try { 
      let nombre = req.body.nombre
      let cantidadEntradas = req.body.cantidadEntradas
      let eventoId = req.body.eventoId      

      res.status(201).json(await Cliente.create({ nombre, cantidadEntradas, eventoId }))
    } 
    catch (e) { 
      res.status(400).json({ error: e.message }); 
    }
}

export const eliminarCliente = async (req, res) => {
    try { 
        const filas = await Cliente.destroy({ where: { id: req.params.id } })
        if (filas === 0) return res.status(404).json({ error: 'Cliente no encontrado' })
        res.json({ message: 'Eliminado' })
    } catch (e) { 
      res.status(500).json({ error: e.message })
    }
}