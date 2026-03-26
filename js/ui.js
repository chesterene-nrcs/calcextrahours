/**
 * ui.js
 * Módulo de interfaz de usuario.
 * Responsabilidad única: manejar el DOM, eventos y presentación de resultados.
 * No contiene lógica de negocio — delega en calculator.js y validator.js.
 */

// ─── Constantes de IDs del DOM ────────────────────────────────────────────────
const ID_FORM       = "formulario";
const ID_NOMBRE     = "nombre";
const ID_HORAS      = "horas";
const ID_PAGO       = "pagoPorHora";
const ID_ERRORES    = "errores";
const ID_RESULTADO  = "resultado";

// ─── Helpers de formato ───────────────────────────────────────────────────────

/**
 * Formatea un número como moneda (2 decimales con símbolo $).
 * @param {number} valor
 * @returns {string}
 */
function formatearMoneda(valor) {
  return `$${valor.toFixed(2)}`;
}

/**
 * Formatea horas con 2 decimales y la unidad correspondiente.
 * @param {number} horas
 * @returns {string}
 */
function formatearHoras(horas) {
  return `${horas.toFixed(2)} h`;
}

// ─── Manejo de errores en pantalla ───────────────────────────────────────────

/**
 * Muestra la lista de errores de validación al usuario.
 * @param {string[]} errores
 */
function mostrarErrores(errores) {
  const contenedor = document.getElementById(ID_ERRORES);
  contenedor.innerHTML = errores.map(e => `<li>${e}</li>`).join("");
  contenedor.classList.remove("oculto");

  // Ocultar resultados previos mientras haya errores
  document.getElementById(ID_RESULTADO).classList.add("oculto");
}

/**
 * Limpia y oculta el panel de errores.
 */
function limpiarErrores() {
  const contenedor = document.getElementById(ID_ERRORES);
  contenedor.innerHTML = "";
  contenedor.classList.add("oculto");
}

// ─── Presentación de resultados ──────────────────────────────────────────────

/**
 * Renderiza el resultado del cálculo en el panel de resultados.
 * @param {object} resultado - Objeto devuelto por calcularHorasExtras()
 */
function mostrarResultado(resultado) {
  const panel = document.getElementById(ID_RESULTADO);

  // Construir filas de la tabla de resultados
  const filas = [
    { etiqueta: "Empleado",        valor: resultado.nombre,                          icono: "👤" },
    { etiqueta: "Horas totales",   valor: formatearHoras(resultado.horasTrabajadas), icono: "🕐" },
    { etiqueta: "Horas normales",  valor: formatearHoras(resultado.horasNormales),   icono: "📋" },
    { etiqueta: "Horas extras",    valor: formatearHoras(resultado.horasExtras),      icono: "⏰" },
    { etiqueta: "Pago normal",     valor: formatearMoneda(resultado.pagoNormal),      icono: "💵" },
    { etiqueta: "Pago extra (×1.5)", valor: formatearMoneda(resultado.pagoExtra),    icono: "💰" },
    { etiqueta: "Total a pagar",   valor: formatearMoneda(resultado.pagoTotal),       icono: "✅" },
  ];

  // Generar HTML de filas — la última fila recibe clase especial para destacarla
  const htmlFilas = filas
    .map((fila, i) => {
      const esTotal = i === filas.length - 1;
      return `
        <tr class="${esTotal ? "fila-total" : ""}">
          <td>${fila.icono} ${fila.etiqueta}</td>
          <td>${fila.valor}</td>
        </tr>`;
    })
    .join("");

  panel.innerHTML = `
    <h2>Resultado del cálculo</h2>
    <table class="tabla-resultado">
      <tbody>${htmlFilas}</tbody>
    </table>
  `;

  panel.classList.remove("oculto");
}

// ─── Lógica del formulario ────────────────────────────────────────────────────

/**
 * Lee y limpia los valores del formulario.
 * @returns {{ nombre: string, horas: string, pagoPorHora: string }}
 */
function leerFormulario() {
  return {
    nombre:      document.getElementById(ID_NOMBRE).value,
    horas:       document.getElementById(ID_HORAS).value,
    pagoPorHora: document.getElementById(ID_PAGO).value,
  };
}

/**
 * Manejador del evento submit del formulario.
 * Orquesta: lectura → validación → cálculo → presentación.
 * @param {Event} evento
 */
function manejarEnvio(evento) {
  evento.preventDefault(); // Evitar recarga de página
  limpiarErrores();

  const { nombre, horas, pagoPorHora } = leerFormulario();

  // 1. Validar entradas
  const { esValido, errores } = validarFormulario(nombre, horas, pagoPorHora);
  if (!esValido) {
    mostrarErrores(errores);
    return;
  }

  // 2. Calcular (convertir strings a números)
  const resultado = calcularHorasExtras(
    nombre,
    parseFloat(horas),
    parseFloat(pagoPorHora)
  );

  // 3. Mostrar resultado
  mostrarResultado(resultado);
}

/**
 * Inicializa la aplicación registrando los listeners de eventos.
 * Se llama cuando el DOM está listo.
 */
function inicializarApp() {
  const form = document.getElementById(ID_FORM);
  if (!form) {
    console.error("No se encontró el formulario con id:", ID_FORM);
    return;
  }
  form.addEventListener("submit", manejarEnvio);
}

// Punto de entrada — esperar a que el DOM esté completamente cargado
document.addEventListener("DOMContentLoaded", inicializarApp);
