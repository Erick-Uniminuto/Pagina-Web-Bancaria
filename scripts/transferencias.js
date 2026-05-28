document.addEventListener('DOMContentLoaded', () => { // Esperar a que se cargue toda la pagina web   
    const seleccionador = document.getElementById('seleccionador');
    const p1 = document.getElementById('p1');    
    const p2 = document.getElementById('p2');        
    const opciones = document.getElementById('opciones');
    const transferencia_telefono = document.getElementById('transferencia telefono');
    const transferencia_QR = document.getElementById('transferencia QR');
    const telefono = document.getElementById('telefono');
    const escanear = document.getElementById('escanear');
    const QR_transferencia = document.getElementById('QR transferencia')

    // Obtengo varios elementos HTML por su ID

    seleccionador.addEventListener('click', () =>{
        opciones.removeAttribute('hidden'); // Muestro las opciones del menu desplegable
    });
    p1.addEventListener('click', () =>{
        seleccionador.innerText = 'Codigo QR';
        transferencia_QR.removeAttribute('hidden');
        transferencia_telefono.setAttribute('hidden','true');
        opciones.setAttribute('hidden', 'true');
    });
    p2.addEventListener('click', () =>{
        seleccionador.innerText = 'Usar número de teléfono'
        transferencia_QR.setAttribute('hidden', 'true');
        transferencia_telefono.removeAttribute('hidden');
        opciones.setAttribute('hidden', 'true');
    });
    // Selecciono algunas de las opciones y se coloca en el menu la opcion elegida y se oculta el resto

    telefono.addEventListener('submit', (e) =>{
        e.preventDefault()
        window.location.href = './exito.html'; // Redirecciono al usuario a la pagina de exito
    });
    escanear.addEventListener('click', () =>{
        alert('No cuento aun con esa caracteristica...') // No contamos con la caracteristica de escanear
    });
    QR_transferencia.addEventListener('submit', () =>{
        alert('No puedo hacer aun transferencias usando codigo QR...')
    }); // No contamos con la caracteristica de escanear
});