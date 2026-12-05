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
        type: DataTypes.STRING(35),
        allowNull: false
    },
    cantidadEntradas: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    eventoId: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
    }, {
        tableName: "clientes",
        timestamps: false
    }
)

export default Cliente