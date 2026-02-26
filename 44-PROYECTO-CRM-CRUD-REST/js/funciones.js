export function mostrarAlerta(mensaje) {
    const alerta = document.querySelector('.bg-red-100');

    if(!alerta) {
        const alerta = document.createElement('P');
        
        alerta.classList.add('bg-red-100','border-red-400','text-red-700','px-4','py-3','rounded','max-w-lg','mx-auto','mt-6','text-center');

        alerta.innerHTML = `
        <strong class="font-bold">Error!</strong>
        <span class="block sm:inline">${mensaje}</span>
        `;

        const formulario = document.querySelector('#formulario');
        formulario.appendChild(alerta);

        setTimeout(() => {
            alerta.remove()
        }, 5000);
    }
}

export function validar(obj) { // <--- 'obj' es como una caja vacía esperando que le manden algo, es reutilizable ,otro dia podria ser validar(cliente) o validar(producto)
        
        return !Object.values(obj).every(comprobacionString => String(comprobacionString).trim() !== '')
        //  si every() metodo de array que da falso si no se cumple 1 de las partes de trato
        // Object.values() devuelve una lista
        // => se lee como esto devuelve esto 
    }