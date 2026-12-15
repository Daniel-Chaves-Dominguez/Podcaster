function normalizar(texto) {
  return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

function coincide(textoElemento, busqueda) {
  const numero = busqueda.match(/^#?(\d+)$/);
  if (numero) {
    return textoElemento.includes('#' + numero[1] + ' -');
  }
  return normalizar(textoElemento).includes(busqueda);
}

const campo = document.getElementById('search');
const mensaje = document.getElementById('sin-resultados');
const elementos = document.querySelectorAll('[data-buscar]');

if (campo) {
  campo.addEventListener('input', function () {
    const busqueda = normalizar(campo.value.trim());
    let visibles = 0;

    elementos.forEach(function (elemento) {
      const visible = busqueda === '' || coincide(elemento.dataset.buscar, busqueda);
      elemento.hidden = !visible;
      if (visible) {
        visibles++;
      }
    });

    document.querySelectorAll('.table tbody').forEach(function (grupo) {
      grupo.hidden = grupo.querySelectorAll('tr[data-buscar]:not([hidden])').length === 0;
    });

    mensaje.hidden = visibles > 0;
  });
}
