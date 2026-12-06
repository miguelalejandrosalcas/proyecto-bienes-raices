document.addEventListener('DOMContentLoaded', function() {
    eventListeners();

    darkMode();
});

function darkMode() {
    const botonDarkMode = document.querySelector('.dark-mode-boton');

    botonDarkMode.addEventListener('click', function() {
        document.body.classList.toggle('dark-mode');
    });
}

function eventListeners() {
    // alert('prueba');
    const mobileMenu = document.querySelector('.mobile-menu');
                                        // Se reemplaza por el nombre de la función que creamos
    mobileMenu.addEventListener('click', navegacionResponsive);
}

function navegacionResponsive() {
    // console.log('Desde navegacion responsive');
    const navegacion = document.querySelector('.navegacion');

    // Agregar clases sin escribirlas directamente en el html sino desde jscript
            // if (navegacion.classList.contains('mostrar')) {
            //     navegacion.classList.remove('mostrar');
            // } else {
            //     navegacion.classList.add('mostrar');
            // }
            // Todo esto es lo mismo que ponerle un toggle, hace lo mismo *************
    navegacion.classList.toggle('mostrar');
}
