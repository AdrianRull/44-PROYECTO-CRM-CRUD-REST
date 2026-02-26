// Voy a proteger las variables ,funciones que no se salgan de este archivo, con un ifi para que queden mas locales esas variables 
import {mostrarAlerta, validar} from './funciones.js';
import {nuevoCliente} from './API.js';

(function () {
    const formulario = document.querySelector('#formulario');
    formulario.addEventListener('submit', validarCliente);

    function validarCliente(e) {
        e.preventDefault();

        const nombre = document.querySelector('#nombre').value;
        const email = document.querySelector('#email').value;
        const telefono = document.querySelector('#telefono').value;
        const empresa = document.querySelector('#empresa').value;

        const cliente = {
            nombre,
            email,
            telefono,
            empresa
        }
        
        // if, el código entra cuando el resultado es true
        if(validar(cliente)) { //  estás pasando ese objeto a la función.
           mostrarAlerta('Todos los campos son obligatorios');
            return;
        }

        nuevoCliente(cliente); // Estás haciendo POST y creas un cliente nuevo. Sin esa línea no se envía nada a la API (solo valida y termina).

    } 
})();