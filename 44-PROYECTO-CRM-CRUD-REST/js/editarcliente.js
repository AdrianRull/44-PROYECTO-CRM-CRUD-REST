import {obtenerCliente, editarCliente } from './API.js'; // obtenerCliente para saber que estamos editando y llenar los inputs, y editar la que reescribe en la api
import {mostrarAlerta, validar} from './funciones.js';

(function() {
    // Campos del formulario
    const nombreInput = document.querySelector('#nombre');
    const emailInput = document.querySelector('#email');
    const empresaInput = document.querySelector('#empresa');
    const telefonoInput = document.querySelector('#telefono');
    const idInput = document.querySelector('#id');

    document.addEventListener('DOMContentLoaded', async () => {
        const parametrosURL = new URLSearchParams(window.location.search);  // Así detecto qué registro es el que estoy visitando (ej. das a editar y sale al final de la url html?id=1) y traernos los resultados const parametrosURL = new URLSearchParam(window.location.search), parametrosURL, parametrosURL.get('id')
        const idCliente = parametrosURL.get('id');
        
        const cliente = await obtenerCliente(idCliente);
        mostrarCliente(cliente);

        // Submit el formulario
        const formulario = document.querySelector('#formulario'); // document siempre representa el HTML actual donde se cargó ese script, se cargo en un editar-cliente.html
        formulario.addEventListener('submit', validarCliente)
    });

    function mostrarCliente(cliente) {
      const {nombre,empresa,email,telefono,id} = cliente;

      nombreInput.value = nombre;
      empresaInput.value = empresa;
      emailInput.value = email;
      telefonoInput.value = telefono;
      idInput.value = id; // explicame porque si pongo idInput toma el valor del id, Porque idInput es el <input hidden id="id"> 
    }

    function validarCliente(e) {
        e.preventDefault();

        const cliente = {
            nombre: nombreInput.value,
            email: emailInput.value, //   const emailInput = document.querySelector('#email');
            telefono: telefonoInput.value,
            empresa: empresaInput.value,
            id: parseInt(idInput.value)
        }

        if(validar(cliente)) { 
           mostrarAlerta('Todos los campos son obligatorios');
            return;
        }

        // Reescribe el objeto , cliente
        editarCliente(cliente);  // actualiza el cliente en la API
    }

})();