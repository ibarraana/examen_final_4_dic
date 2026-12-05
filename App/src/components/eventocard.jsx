
import { extraerEventos } from "../services/evento-services"
import { useState, useEffect } from "react"

function EventoCard() {

    const [listaEventos, setListaEventos] = useState([])

    useEffect(() => {
        extraerEventos()
            .then((data) => {
                setListaEventos(data);
            })
        .catch((error) => {
            console.error("Error", error);
        });
    }, []);

    return (
        <>
            <table>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Cupo Total</th>
                        <th>Imagen</th>
                    </tr>
                </thead>
                <tbody>
                    {listaEventos.map((evento) => (
                        <tr key={evento.id}>
                            <td>{evento.nombre}</td>
                            <td>{evento.cupoTotal}</td>
                            <td><img src={evento.imagen} alt={evento.nombre} /></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    )
}

export default EventoCard