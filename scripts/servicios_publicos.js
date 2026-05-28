document.addEventListener('DOMContentLoaded', () => { // Esperar a que se cargue toda la pagina web 
    const formulario = document.getElementById('formulario');
    const luz = document.getElementById('luz');
    const agua = document.getElementById('agua');
    const gas = document.getElementById('gas'); // Obtengo elemtos de la pagina por su ID
    const seleccionador = document.getElementById('seleccionador');
    const proveedores = document.getElementById('proveedores');
    const proveedor1 = document.getElementById('proveedor1');
    const proveedor2 = document.getElementById('proveedor2');
    const proveedor3 = document.getElementById('proveedor3');
    
    gas.addEventListener('click', () =>{
        gas.style.backgroundColor = '#e8ce88';
        gas.style.borderColor = '#04171b'; // Resalto un apartado del slider y a los otros 
                                             // les quito el color y muestro su respectivo formulario 
        agua.style.backgroundColor = 'transparent';
        agua.style.borderColor = 'transparent';
        luz.style.backgroundColor = 'transparent';
        luz.style.borderColor = 'transparent';
    });
    luz.addEventListener('click', () =>{
        luz.style.backgroundColor = '#e8ce88';
        luz.style.borderColor = '#04171b'; // Resalto un apartado del slider y a los otros 
                                             // les quito el color y muestro su respectivo formulario 
        agua.style.backgroundColor = 'transparent';
        agua.style.borderColor = 'transparent';
        gas.style.backgroundColor = 'transparent';
        gas.style.borderColor = 'transparent';
    });
    agua.addEventListener('click', () =>{
        agua.style.backgroundColor = '#e8ce88';
        agua.style.borderColor = '#04171b';
        luz.style.backgroundColor = 'transparent';
        luz.style.borderColor = 'transparent'; // Resalto un apartado del slider y a los otros 
                                               // les quito el color y muestro su respectivo formulario 
        gas.style.backgroundColor = 'transparent';
        gas.style.borderColor = 'transparent';
    });
    seleccionador.addEventListener('click', () =>{
        proveedores.removeAttribute('hidden'); // Se selecciona un proveedor y se oculta el menu
    });
    proveedor1.addEventListener('click', () =>{
        seleccionador.innerText = 'proveedor 1'; // Se coloca en el desplegable el proveedor seleccionado y se
                                                 // oculta el resto
        proveedores.setAttribute('hidden', 'true');
    });
    proveedor2.addEventListener('click', () =>{
        seleccionador.innerText = 'proveedor 2'; // Se coloca en el desplegable el proveedor seleccionado y se
                                                 // oculta el resto
        proveedores.setAttribute('hidden', 'true');
    });
    proveedor3.addEventListener('click', () =>{
        seleccionador.innerText = 'proveedor 3'; // Se coloca en el desplegable el proveedor seleccionado y se
                                                 // oculta el resto
        proveedores.setAttribute('hidden', 'true');
    });
    formulario.addEventListener('submit', (e) =>{
        e.preventDefault();
        window.location.href = './exito.html'
    }); // Al terminar el formulario mostramos exito al usuario
});