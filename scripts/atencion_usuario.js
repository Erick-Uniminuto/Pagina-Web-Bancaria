document.addEventListener('DOMContentLoaded', () => { // Esperar a que se cargue toda la pagina web   
    const boton = document.getElementById('btn1'); 
    const card1 = document.getElementById('card-1'); 
    const boton2 = document.getElementById('btn2'); // Creo variables que apuntan al contenido de objetos HTML 
    const card2 = document.getElementById('card-2');
    const boton3 = document.getElementById('btn3');
    const card3 = document.getElementById('card-3');
    boton.addEventListener('click', () =>{
        card1.removeAttribute('hidden');
    });
    boton.addEventListener('blur', () =>{
        card1.setAttribute('hidden','true'); // Ocultar un formulario cuando se hace click a un boton 
    });
    boton2.addEventListener('click', () =>{
        card2.removeAttribute('hidden'); // Ocultar un formulario cuando se hace click a un boton 
    });
    boton2.addEventListener('blur', () =>{
        card2.setAttribute('hidden','true'); // Ocultar un formulario cuando se hace click a un boton 
    });
    boton3.addEventListener('click', () =>{
        card3.removeAttribute('hidden'); // Ocultar un formulario cuando se hace click a un boton 
    });
    boton3.addEventListener('blur', () =>{
        card3.setAttribute('hidden','true'); // Ocultar un formulario cuando se hace click a un boton 
    });
});