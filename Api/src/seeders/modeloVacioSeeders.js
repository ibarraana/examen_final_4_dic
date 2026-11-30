import { ModeloVacio } from '../models/index.js'

export default {
    up: async() => {
        console.log('Insertando los modelos vacios en la base de datos...')

        await ModeloVacio.findOrCreate({
            where: { descripcion: 'descripcion' },
            //defaults: {
            //    otro: 'otros',
            //}
        })

      

    },

    down: async() => {
        console.log('Eliminando el modelo vacio de la base de datos...')
        await ModeloVacio.destroy({
            where: { }, truncate: true
        })

    }
}