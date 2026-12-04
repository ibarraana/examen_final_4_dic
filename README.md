# Enunciado del examen final 4/12

# MESA EXAMEN - REGULARES Y LIBRES

## Desarrollo Web 2

* Profesor: Pablo Aronna - Fecha: 4 Dic 2026
* Objetivo: Desarrollar una aplicación web (Backend + Frontend) para gestionar la venta de entradas a eventos, controlando el cupo disponible de asistentes.
* REALIZAR EL BACK Y FRONT DESDE CERO

Backend (Node.js + Express + Sequelize)
1. Configuración Inicial y Base de Datos
● Inicializar un proyecto en Node.js.
● Configurar Sequelize.
2. Modelos
Deberás definir dos modelos relacionados entre sí (1 a N):

● Modelo Evento:
○ id: PK, Autoincremental.
○ nombre: String, no nulo.
○ cupoTotal: Integer, no nulo.
○ imagen: String (URL de la imagen).

● Modelo Cliente:
○ id: PK, Autoincremental.
○ nombre: String, no nulo.
○ cantidadEntradas: Integer, no nulo.
○ eventoId: Integer, FK. Relación con el modelo Evento.

3. Rutas y Controladores
● A. Carga de datos:
○ eventos: Cargar con seed o manualmente en la tabla (mínimo 3 artículos).

● B. Listado (GET /api/eventos):
○ Debe devolver todos los eventos. La respuesta DEBE incluir la lista de Clientes asociados a cada evento (anidados).

● C. Compra de Entradas (POST /api/clientes):
○ Recibe { eventoId, nombre, cantidadEntradas }.

○ Validación Backend: Antes de guardar, debe calcular si hay cupo
suficiente (cupoTotal del evento - suma de entradas ya vendidas a sus
clientes). Si la cantidad solicitada supera el cupo disponible, devolver error
(ej: 400 Bad Request).

● D. Cancelar Compra (DELETE /api/clientes/:id):
○ Elimina a un cliente, liberando automáticamente el cupo que tenía
reservado.

Frontend (React)
1. Configuración
● Crear aplicación React (Vite). Instalar Tailwindcss.
2. Pantalla Principal (/eventos)
● Al cargar, hacer GET a /api/eventos.
● Renderizar el título: &quot;Cartelera de Eventos&quot;.
3. Componente EventoCard
Cada ítem del listado debe mostrar:
● Imagen y Nombre del evento.
● Control de Cupo: Mostrar Cupo Total y Cupo Disponible calculado. ● Formulario de
Compra: Dos inputs (Nombre del cliente y Cantidad de entradas) y un botón &quot;Comprar&quot;.
Si no hay cupo disponible, deshabilitar el botón y mostrar un mensaje visual de
&quot;Agotado&quot;.
● Lista de Asistentes: Debajo de la información, listar los clientes que ya
compraron (Nombre y cantidad). Al lado de cada uno, incluir un botón
&quot;Cancelar&quot; que ejecute el DELETE y actualice la vista.

Criterios de Entrega
● Entregar en formato ZIP (sin carpeta node_modules). Hora límite: 22:00.

Formato JSON para Seeder (Eventos)


JSON
[
{

&quot;nombre&quot;: &quot;Cata de Vinos Sierras Chicas&quot;,
&quot;cupoTotal&quot;: 15,
&quot;imagen&quot;: &quot;https://images.unsplash.com/photo-1510812431401-41d2bd2722f3? w=500&quot;
},
{
&quot;nombre&quot;: &quot;Trekking Cerro Champaquí&quot;,
&quot;cupoTotal&quot;: 8,
&quot;imagen&quot;: &quot;https://images.unsplash.com/photo-1551632811-561732d1e306?w=500&quot; },
{
&quot;nombre&quot;: &quot;Fiesta de la Cerveza Artesanal&quot;,
&quot;cupoTotal&quot;: 100,
&quot;imagen&quot;: &quot;https://images.unsplash.com/photo-1514933651103-005eec06c04b? w=500&quot;
}
]

### Normas del Examen
● 1. Está permitido el uso de código realizado con anterioridad de tu proyecto o
ejercicios resueltos.
● 2. Está prohibido el uso de código resolutivo obtenido de internet, uso de
asistentes de IA o ayuda externa. En tal caso el examen queda anulado.
