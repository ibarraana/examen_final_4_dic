/*
● Modelo Cliente:
○ id: PK, Autoincremental.
○ nombre: String, no nulo.
○ cantidadEntradas: Integer, no nulo.
○ eventoId: Integer, FK. Relación con el modelo Evento.
 */

import { DataTypes } from "sequelize"
import { sequelize } from "../config/database.js"

const Cliente = sequelize.define("Cliente", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    cupoTotal: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    imagen: {
        type: DataTypes.TEXT,
        allowNull: true  
    }
    }, {
        tableName: "evento",
        timestamps: false
    }
)

export default Evento