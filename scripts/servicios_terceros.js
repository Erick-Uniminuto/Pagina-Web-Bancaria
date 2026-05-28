document.addEventListener('DOMContentLoaded', () => { // Esperar a que se cargue toda la pagina web 
    const proveedor1 = document.getElementById('proveedor1'); // Obtengo elementos HTML por su ID
    const proveedor2 = document.getElementById('proveedor2');
    const proveedor3 = document.getElementById('proveedor3');
    const proveedor4 = document.getElementById('proveedor4');
    const proveedor5 = document.getElementById('proveedor5');
    const proveedor6 = document.getElementById('proveedor6');
    const proveedor7 = document.getElementById('proveedor7');    
    const proveedor8 = document.getElementById('proveedor8');
    const proveedor9 = document.getElementById('proveedor9');   
    
    proveedor1.addEventListener('click', () =>{
        window.location.href = './vista_proveedor.html'; // Redirijo al usuario a otra pagina
        localStorage.setItem('proveedor', 'proveedor 1'); // Guardo el nombre del proveedor seleccionado
    });
    proveedor2.addEventListener('click', () =>{
        window.location.href = './vista_proveedor.html'; // Redirijo al usuario a otra pagina
        localStorage.setItem('proveedor', 'proveedor 2'); // Guardo el nombre del proveedor seleccionado
    });
    proveedor3.addEventListener('click', () =>{
        window.location.href = './vista_proveedor.html'; // Redirijo al usuario a otra pagina
        localStorage.setItem('proveedor', 'proveedor 3'); // Guardo el nombre del proveedor seleccionado
    });
    proveedor4.addEventListener('click', () =>{
        window.location.href = './vista_proveedor.html'; // Redirijo al usuario a otra pagina
        localStorage.setItem('proveedor', 'proveedor 4'); // Guardo el nombre del proveedor seleccionado
    });
    proveedor5.addEventListener('click', () =>{
        window.location.href = './vista_proveedor.html'; // Redirijo al usuario a otra pagina
        localStorage.setItem('proveedor', 'proveedor 5'); // Guardo el nombre del proveedor seleccionado
    });
    proveedor6.addEventListener('click', () =>{
        window.location.href = './vista_proveedor.html'; // Redirijo al usuario a otra pagina
        localStorage.setItem('proveedor', 'proveedor 6'); // Guardo el nombre del proveedor seleccionado
    });
    proveedor7.addEventListener('click', () =>{
        window.location.href = './vista_proveedor.html'; // Redirijo al usuario a otra pagina
        localStorage.setItem('proveedor', 'proveedor 7'); // Guardo el nombre del proveedor seleccionado
    });
    proveedor8.addEventListener('click', () =>{
        window.location.href = './vista_proveedor.html'; // Redirijo al usuario a otra pagina
        localStorage.setItem('proveedor', 'proveedor 8'); // Guardo el nombre del proveedor seleccionado
    });
    proveedor9.addEventListener('click', () =>{
        window.location.href = './vista_proveedor.html'; // Redirijo al usuario a otra pagina
        localStorage.setItem('proveedor', 'proveedor 9'); // Guardo el nombre del proveedor seleccionado
    });
    localStorage.removeItem('proveedor'); // Elimino el nombre guardado del proveedor
});