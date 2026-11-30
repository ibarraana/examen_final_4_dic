import api from "index.js"

export async function extraerModeloVacio() {
    try {
        const response = await api.get("/modelo-vacio")
        return response.data
    }
    catch(error) {
        console.log("Error al extraer los eventos " + error)
        throw error
    }
}

export async function extraerModeloVacioId(id) {
    try {
        const response = await api.get("/modelo-vacio/:" + id)
        return response.data
    }
    catch(error) {
        console.log("Error al extraer el evento " + error)
        throw error
    } 
}