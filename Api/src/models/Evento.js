/*
● Modelo Evento:
○ id: PK, Autoincremental.
○ nombre: String, no nulo.
○ cupoTotal: Integer, no nulo.
○ imagen: String (URL de la imagen).

*/

import { DataTypes } from "sequelize"
import { sequelize } from "../config/database.js"

const Evento = sequelize.define("Evento", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    nombre: {
        type: DataTypes.STRING(200),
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
        tableName: "eventos",
        timestamps: false
    }
)

export default Evento