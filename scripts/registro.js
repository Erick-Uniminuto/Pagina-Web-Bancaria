document.addEventListener('DOMContentLoaded', () => { // Esperar a que se cargue toda la pagina web   
    const btn = document.getElementById('tipo-documento') 
    const lista = document.getElementById('tipos')
    const cedula = document.getElementById('cedula');
    const TI = document.getElementById('TI'); // Obtengo diferentes elementos por su ID
    const CE = document.getElementById('CE');    
    btn.addEventListener('click', () =>{
        lista.removeAttribute('hidden'); // Remuevo la lista de opciones
    })
    cedula.addEventListener('click', () =>{
        lista.setAttribute('hidden', 'true');
        btn.innerText = 'Cedula de ciudadania';
        btn.style.paddingLeft = '12px'; // Al seleccionar la cedula cambia el texto del menu desplegable
                                        // y se oculta el resto de opciones
        btn.style.paddingRight = '12px';
    });
    TI.addEventListener('click', () =>{
        lista.setAttribute('hidden', 'true');
        btn.innerText = 'Tarjeta de identidad';
        btn.style.paddingLeft = '12px'; // Seleccionar la tarjeta de identidad cambia el texto del menu desplegable
                                        // y se oculta el resto de opciones
        btn.style.paddingRight = '12px';
    });
    CE.addEventListener('click', () =>{
        lista.setAttribute('hidden', 'true');
        btn.innerText = 'Cedula de extranjeria';
        btn.style.paddingLeft = '12px'; // Al seleccionar la cedula de extranjeria 
                                        // cambia el texto del menu desplegable
                                        // y se oculta el resto de opciones
        btn.style.paddingRight = '12px';
    });
});