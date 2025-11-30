const botonAlerta = document.getElementById('alerta');

botonAlerta.addEventListener('click',
     function(event) {
         event.preventDefault();
         alert('¡Hola! Has hecho clic en el botón de alerta.');
        });