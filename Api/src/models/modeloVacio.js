import { DataTypes } from "sequelize"
import { sequelize } from "../config/database.js"

const ModeloVacio = sequelize.define("ModeloVacio", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    descripcion: {
        type: DataTypes.STRING(35),
        allowNull: false
    }}, {
        tableName: "modelo_vacio",
        timestamps: false
    }
)

export default ModeloVacio