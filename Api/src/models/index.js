import Evento from './Evento.js'
import Cliente from './Cliente.js'

Cliente.hasOne(Evento, { foreignKey: "eventoId" })
Evento.hasMany(Cliente, { foreignKey: "id" })

export {  
    Evento,
    Cliente
}