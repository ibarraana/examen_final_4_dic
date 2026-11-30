import { ModeloVacio } from '../models/index.js'

export const obtenerModeloVacio = async (req, res) => {
    try { 
      res.json(await ModeloVacio.findAll()) 
    } 
    catch (e) { 
      res.status(500).json({ error: e.message })
    }
}

export const obtenerModeloVacioPorId = async (req, res) => {
    try { 
        const modeloVacio = await ModeloVacio.findByPk(req.params.id); 
        if (!modeloVacio) return res.status(404).json({ error: 'Modelo Vacio no encontrado' });
        res.json(modeloVacio); 
    } catch (e) { 
      res.status(500).json({ error: e.message })
    }
}

export const crearModeloVacio = async (req, res) => {
    try { 
      res.status(201).json(await ModeloVacio.create(req.body)); 
    } 
    catch (e) { 
      res.status(400).json({ error: e.message }); 
    }
}

export const actualizarModeloVacio = async (req, res) => {
    try { 
        const [filas] = await ModeloVacio.update(req.body, { where: { id: req.params.id } })
        if (filas === 0) return res.status(404).json({ error: 'Model Vacio no encontrado' })
        res.json({ message: 'Actualizado' })
    } catch (e) { 
      res.status(400).json({ error: e.message }) 
    }
}

export const eliminarModeloVacio = async (req, res) => {
    try { 
        const filas = await ModeloVacio.destroy({ where: { id: req.params.id } })
        if (filas === 0) return res.status(404).json({ error: 'Modelo Vacio no encontrado' })
        res.json({ message: 'Eliminado' })
    } catch (e) { 
      res.status(500).json({ error: e.message })
    }
}