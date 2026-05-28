document.addEventListener('DOMContentLoaded', () => { // Esperar a que caargue la pagina web
    const btn1 = document.getElementById('cambiar') // Obtener un boton de HTML 
    const imagen = document.getElementById('QR') // Obtener la imagen de los codigos QR 
    btn1.addEventListener('click',() =>{ // Cuando se haga click sobre el boton
        var aleatorio = Math.floor(Math.random() * 2) + 1;
        let ruta = `../assets/QR${aleatorio}.png`; // Se va a colocar una imagen generada de forma
                                                  // aleatoria en la pagina web  
        imagen.src = ruta;
    });
});