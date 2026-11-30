/**
 * @file
 * Páginas de dependencias: la franja azul de la foto (nombre y cargo) también
 * abre y cierra las funciones.
 *
 * El tema deja las funciones en un details.us-funciones justo después del
 * cargo (h6). Con el teclado se usa la fila "Funciones" (el summary).
 */
(function (Drupal, once) {
  Drupal.behaviors.usFuncionesFranja = {
    attach: function (context) {
      once('us-funciones-franja', '.field--name-body > h6 + details.us-funciones', context).forEach(function (funciones) {
        var franja = [funciones.previousElementSibling];
        var nombre = franja[0].previousElementSibling;
        if (nombre && nombre.tagName === 'H2') {
          franja.push(nombre);
        }
        franja.forEach(function (parte) {
          parte.classList.add('us-funciones__franja');
          parte.addEventListener('click', function () {
            funciones.open = !funciones.open;
          });
        });
      });
    }
  };
})(Drupal, once);
