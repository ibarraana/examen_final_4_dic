function EventoCard({listaEventos, listaClientes, crearNuevoCliente, borrarCliente }) {
    
    function administrarInformacionClientes(e, eventoId) {
        e.preventDefault()

        let nombre = e.target.nombre.value
        let cantidadEntradas = Number(e.target.cantidadEntradas.value)

        if (nombre == "" || cantidadEntradas <= 0) {
            alert("Debe ingresar los datos correctamente")
            return
        }

        let nuevoCliente = { 
            nombre: nombre,
            cantidadEntradas: cantidadEntradas,
            eventoId: eventoId
        }

        crearNuevoCliente(nuevoCliente)

        e.target.reset()
    }

    return (
        <>
            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Imagen</th>
                        <th>Comprar</th>
                    </tr>
                </thead>
                <tbody>
                    {listaEventos.map((evento) => (
                        <tr key={evento.id}>
                            <td>{evento.nombre}</td>
                            {/* Aqui hago mas pequeñas las imagenes porque se ponen muy grandes */}
                            <td><img src={evento.imagen} alt={evento.nombre} width="150" height="150" /></td>
                            <td>
                                {/* Aqui hago un formulario para comprar entradas */}
                                {evento.cupoTotal > 0 ? (
                                    
                                <form onSubmit={(e) => administrarInformacionClientes(e, evento.id)}>
                                <table>                                    
                                    <h2 className="text-2xl">Formulario de Compra:</h2>
                                    <tr>
                                        <td>Nombre del cliente</td>
                                        <td><input type="text" placeholder="Aqui va el nombre" name="nombre" /></td>                                        
                                    </tr>
                                    <tr>
                                        <td>Cantidad de entradas</td>
                                        <td><input type="number" placeholder="Aqui va la cantidad de entradas" name="cantidadEntradas" /></td>                                                                                
                                    </tr>
                                    <tr>
                                        <td><button className="btn btn-blue-500" type="submit">Comprar</button></td>
                                    </tr>                                    
                                </table>
                                </form>
                                ): (<h2 className="text-2xl">Agotado</h2>)}
                            </td>
                        </tr>
                        
                        
                    ))}
                </tbody>                
            </table>

            <br />

            <br /><br />

            
            {listaClientes.length === 0 ? (
                <p>No hay clientes que en eventos</p>
            ) : (
                <h2 className="text-2xl">Clientes</h2>
            )}

                {listaClientes.map((cliente) => (
                    <table>
                        <tr key={cliente.id}>
                            <td><li>{cliente.nombre}</li></td>
                            <td><button className="btn btn-red-500" onClick={() => borrarCliente(cliente.id) }>Eliminar</button></td>
                        </tr>
                    </table>
                    
                ))}

        </>
    )
}

export default EventoCard