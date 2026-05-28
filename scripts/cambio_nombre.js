document.addEventListener('DOMContentLoaded', () => { // Esperar a que se cargue toda la pagina web 
    const formulario = document.getElementById('informacion') // Obtengo el formulario
    formulario.addEventListener('submit',(evento) =>{ // Cuando se envie el formulario
        evento.preventDefault();
        window.location.href = './exito.html'; // le mostrare al usuario que su operacion fue exitosa
    });
});