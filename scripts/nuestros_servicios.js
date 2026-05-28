document.addEventListener('DOMContentLoaded', () => { // Esperar a que se cargue toda la pagina web  
    const prestamo = document.getElementById('boton-prestamo'); // Obtengo diferentes elementos por su ID
    const tarjeta = document.getElementById('boton-tarjeta');
    const form_prestamo = document.getElementById('formulario-prestamo');
    const form_tarjeta = document.getElementById('formulario-tarjeta');
    tarjeta.addEventListener('click',() =>{
        tarjeta.style.backgroundColor = '#e8ce88';
        tarjeta.style.borderRadius = '9999999px';
        tarjeta.style.borderColor = 'black';
        prestamo.style.backgroundColor = 'transparent'; // Resalto un apartado del slider y a los otros 
                                                        // les quito el color y muestro su respectivo formulario 
        prestamo.style.borderColor = 'transparent';
        form_prestamo.setAttribute('hidden', 'true');
        form_tarjeta.removeAttribute('hidden');
    });
    prestamo.addEventListener('click', () =>{
        form_prestamo.removeAttribute('hidden');
        form_tarjeta.setAttribute('hidden','true');
        prestamo.style.backgroundColor = '#e8ce88'; // Resalto un apartado del slider y a los otros 
                                                      // les quito el color y muestro su respectivo formulario 
        prestamo.style.borderRadius = '9999999px';
        prestamo.style.borderColor = 'black';
        tarjeta.style.backgroundColor = 'transparent';
        tarjeta.style.borderColor = 'transparent';
    })
});