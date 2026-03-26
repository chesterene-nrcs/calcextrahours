/**
 * validator.js
 * Módulo de validación de datos de entrada.
 * Responsabilidad única: verificar que los datos sean correctos antes de calcular.
 */

/**
 * Valida que el nombre del empleado no esté vacío.
 * @param {string} nombre
 * @returns {{ valido: boolean, mensaje: string }}
 */
function validarNombre(nombre) {
  const nombreLimpio = nombre.trim();
  if (!nombreLimpio) {
    return { valido: false, mensaje: "El nombre del empleado es obligatorio." };
  }
  if (nombreLimpio.length < 2) {
    return { valido: false, mensaje: "El nombre debe tener al menos 2 caracteres." };
  }
  return { valido: true, mensaje: "" };
}

/**
 * Valida que las horas trabajadas sean un número positivo y razonable.
 * @param {string|number} horas
 * @returns {{ valido: boolean, mensaje: string }}
 */
function validarHoras(horas) {
  const valor = parseFloat(horas);
  if (isNaN(valor)) {
    return { valido: false, mensaje: "Las horas trabajadas deben ser un número." };
  }
  if (valor < 0) {
    return { valido: false, mensaje: "Las horas trabajadas no pueden ser negativas." };
  }
  if (valor > 168) {
    // 168 = máximo posible en una semana (24h × 7 días)
    return { valido: false, mensaje: "Las horas trabajadas no pueden superar 168 horas semanales." };
  }
  return { valido: true, mensaje: "" };
}

/**
 * Valida que el pago por hora sea un número positivo.
 * @param {string|number} pago
 * @returns {{ valido: boolean, mensaje: string }}
 */
function validarPagoPorHora(pago) {
  const valor = parseFloat(pago);
  if (isNaN(valor)) {
    return { valido: false, mensaje: "El pago por hora debe ser un número." };
  }
  if (valor <= 0) {
    return { valido: false, mensaje: "El pago por hora debe ser mayor a cero." };
  }
  return { valido: true, mensaje: "" };
}

/**
 * Valida todos los campos del formulario de una sola vez.
 * Retorna un arreglo con todos los errores encontrados.
 * @param {string} nombre
 * @param {string|number} horas
 * @param {string|number} pagoPorHora
 * @returns {{ esValido: boolean, errores: string[] }}
 */
function validarFormulario(nombre, horas, pagoPorHora) {
  const errores = [];

  const resultNombre = validarNombre(nombre);
  if (!resultNombre.valido) errores.push(resultNombre.mensaje);

  const resultHoras = validarHoras(horas);
  if (!resultHoras.valido) errores.push(resultHoras.mensaje);

  const resultPago = validarPagoPorHora(pagoPorHora);
  if (!resultPago.valido) errores.push(resultPago.mensaje);

  return {
    esValido: errores.length === 0,
    errores,
  };
}
