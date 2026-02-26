// nos sirve para ir probando y avanzando en una API real en lo que backend termina de realizar su trabajo es para eso que sirve JSON.server

// CRM (Customer Relationship Management): Es un sistema para la Gestión de Relaciones con el Cliente. Se usa para administrar bases de datos de usuarios, ventas y comunicaciones.

// CRUD (Create, Read, Update, Delete): Son las cuatro funciones básicas de la gestión de datos: Crear, Leer, Actualizar y Eliminar.

// REST (Representational State Transfer): Es un estilo de arquitectura de software para intercambiar datos entre un cliente (navegador) y un servidor de forma eficiente, generalmente usando formato JSON.  
// REST (La comunicación): Es la ruta (URL) que usas para enviar los datos al servidor. Por ejemplo:
// POST /clientes para Crear.
// GET /clientes para Leer.
// PUT /clientes/1 para Actualizar al cliente con ID 1.
// DELETE /clientes/1 para Eliminar al cliente con ID 1.


const url = 'http://localhost:4000/clientes';

// Cuando se crea nuevo cliente
export const nuevoCliente = async cliente => {

    try { // Por default fetch usa GET // en este caso estamos creando un nuevo cliente, cuando creas un nuevo cliente creas POST
        await fetch(url, {
            method: 'POST', // siempre va a ser method: 'POST' crear registros, cuando envios datos al servidor para un nuevo registro se utiliza el método de post
            body: JSON.stringify(cliente), // este body se envia como string o como objeto, y lo estamos mandando hacia la url como metodo post 
            headers: {
                'Content-Type': 'application/json' //header varia de acuerdo a lo que este enviando al servidor
            }
        });
        window.location.href = 'index.html';
    } catch (error) {
        console.log(error);
    }
}

// Obtiene todos los clientes, no toma nada porque lee datos de la api
export const obtenerClientes = async () => {
    try {
        const resultado = await fetch(url);
        const clientes = await resultado.json();
        return clientes;
    } catch (error) {
        console.log(error);
    }
}

// Elimina un Cliente...
export const eliminarCliente = async id => {
    try {
        await fetch(`${url}/${id}`, { // va a inyectar el id en la url Esa línea hace una petición HTTP a tu API para traer un cliente por su id.
            method: 'DELETE'
        });
    } catch (error) {
        console.log(error);
    }

}

// Obtiene un cliente por su ID SE CONECTA AL ARCHIVO EDITARCLIENTE.JS
export const obtenerCliente = async id => {
    try {
        const resultado = await fetch(`${url}/${id}`);
        const cliente = await resultado.json();
        return cliente;
    } catch (error) {
        console.log(error);
    }
}

// Actualiza un registro
export const editarCliente = async cliente => {
    try {
        await fetch(`${url}/${cliente.id}`, {
            method: 'PUT', //method objeto de configuracion, put reescribe completo, patch parcial hacen lo mismo
            body: JSON.stringify(cliente),
            headers: {
                'Content-Type': 'application/json'
            }
        });
        // en caso de que se cumpla esta condición, inserción en la base de datos ponemos
        window.location.href = 'index.html';
    } catch (error) {
        console.log(error);
    }
}