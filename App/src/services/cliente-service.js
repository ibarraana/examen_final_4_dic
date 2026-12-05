import api from "./index.js"

export async function extraerClientes() {
    try {
        const response = await api.get("/clientes")
        return response.data
    }
    catch(error) {
        console.log("Error al extraer los clientes " + error)
        throw error
    }
}

export async function crearCliente(clienteData) {
    try {
        const response = await api.post("/clientes", clienteData)
        return response.data
    }
    catch(error) {
        console.log("Error al crear el cliente " + error)
        throw error
    }
}

export async function eliminarCliente(id) {
    try {
        const response = await api.delete("/clientes/" + id)
        return response.data
    }
    catch(error) {
        console.log("Error al eliminar el cliente " + error)
        throw error
    } 
}