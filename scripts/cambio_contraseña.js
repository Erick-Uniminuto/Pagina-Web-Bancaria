document.addEventListener('DOMContentLoaded', () => { // Esperar a que se cargue toda la pagina web 
    const formulario = document.getElementById('enviar-informacion') // Obtengo el formulario
    formulario.addEventListener('submit',(evento) =>{
        evento.preventDefault();
        window.location.href = './exito.html'; // Cuando se envie el formulario le indicare al usuario el exito
                                              // de la operacion  
    });
});