import EventoCard from "./eventocard"

import { useState, useEffect } from "react"
import { extraerEventos } from "../services/evento-services"
import { crearCliente, extraerClientes, eliminarCliente } from "../services/cliente-service"


function Eventos() {
    
    const [listaEventos, setListaEventos] = useState([])
    const [listaClientes, setListaClientes] = useState([])

    useEffect(() => {
        extraerEventos()
            .then((data) => {
                setListaEventos(data);
            })
        .catch((error) => {
            console.error("Error", error);
        });
    }, []);

    useEffect(() => {
        extraerClientes()
            .then((data) => {
                setListaClientes(data);
            })
        .catch((error) => {
            console.error("Error", error);
        });
    }, []);
   

    
    function crearNuevoCliente(nuevoCliente) {
        crearCliente(nuevoCliente)
            .then(() => {
                return extraerClientes()
            })
            .then((data) => {
                setListaClientes(data)
            })
            .catch((error) => {
                console.log("error", error)
            })
    }

    function borrarCliente(id) {
        eliminarCliente(id)
            .then(() => {
                return extraerClientes()
            })
            .then((data) => {
                setListaClientes(data)
            })
            .catch((error) => {
                console.log("error", error)
            })
    }
        
        
        
    
    return (
        <>
            <p className="text-4x1">ACLARACION! Me falto crear los clientes asociado al evento ID y eliminarlos, pero en la parte del Front, no me salio bien</p>

            <br /><br />

            <h1 className="text-6xl">Cartelera de Eventos</h1>

            <br /><br />
            
            <EventoCard listaEventos={listaEventos} listaClientes={listaClientes} crearNuevoCliente={crearNuevoCliente} borrarCliente={borrarCliente} />
        </>
    )
}

export default Eventos