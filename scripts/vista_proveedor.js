document.addEventListener('DOMContentLoaded', () => {
    const proveedor = document.getElementById('p');
    const proveedor_seleccionado = localStorage.getItem('proveedor');
    const seleccionador = document.getElementById('seleccionador');
    const lista = document.getElementById('lista');
    const p1 = document.getElementById('p1');
    const p2 = document.getElementById('p2');
    const pagar = document.getElementById('pagar');
    // Selecciono varios elementos HTML por su ID

    proveedor.textContent = proveedor_seleccionado
    seleccionador.addEventListener('click',() =>{
        lista.removeAttribute('hidden'); // Muestro los elementos del menu desplegable
    });
    p1.addEventListener('click',() =>{
        seleccionador.innerText = 'Opcion 1';
        lista.setAttribute('hidden','true');
    });
    // Se coloca en el menu el texto de la opcion seleccionada y se ocultan las opciones

    p2.addEventListener('click',() =>{
        seleccionador.innerText = 'Opcion 2';
        lista.setAttribute('hidden','true');
    });
    // Se coloca en el menu el texto de la opcion seleccionada y se ocultan las opciones

    pagar.addEventListener('click', () => {
        if (seleccionador.innerText == 'Opcion 1'){
            window.location.href = './exito.html';
        } else if (seleccionador.innerText == 'Opcion 2') {
            window.location.href = './exito.html'; 
        } else{
            alert('Por favor selecciona una opcion');
        }
    });
    // Se realiza el pago del servicio y se redirige al usuario al apartado de exito
    // en caso contrario lo que pasara sera una advertencia al usuario de que por favor llene todos los campos.
});