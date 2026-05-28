document.addEventListener('DOMContentLoaded', () => { // Esperar a que se cargue toda la pagina web
    const btn = document.getElementById('fuera') // Obtener un boton por su ID
    btn.addEventListener('submit',(evento) =>{ 
        evento.preventDefault();
        alert('Aun no puedo enviar correos electronicos...');
    });  // Cuando se hace click sobre el boton sale una alerta con el respectivo mensaje
});