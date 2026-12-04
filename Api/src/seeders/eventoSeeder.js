import { Evento } from '../models/index.js'


export default {
    up: async() => {

        const JSON = [
            {
                "nombre": "Cata de Vinos Sierras Chicas",
                "cupoTotal": 15,
                "imagen": "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3? w=500"
            },
            {
                "nombre": "Trekking Cerro Champaquí",
                "cupoTotal": 8,
                "imagen": "https://images.unsplash.com/photo-1551632811-561732d1e306?w=500"
            },
            {
                "nombre": "Fiesta de la Cerveza Artesanal",
                "cupoTotal": 100,
                "imagen": "https://images.unsplash.com/photo-1514933651103-005eec06c04b? w=500"
            }        
        ]


        for (let js of JSON) {

            await Evento.findOrCreate({
                where: { nombre: js.nombre },
                defaults: js
            })

        }
    },

    down: async() => {
        console.log('Eliminando de evento la base de datos...')
        await Evento.destroy({
            where: { }, truncate: true
        })

    }
}