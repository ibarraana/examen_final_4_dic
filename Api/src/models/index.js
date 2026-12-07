import Evento from './Evento.js'
import Cliente from './Cliente.js'

Evento.hasMany(Cliente, { foreignKey: 'eventoId', sourceKey: 'id' })
Cliente.belongsTo(Evento, { foreignKey: 'eventoId', targetKey: 'id' })

export {  
    Evento,
    Cliente
}