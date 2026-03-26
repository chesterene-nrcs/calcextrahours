/**
 * calculator.js
 * Módulo de lógica de negocio para el cálculo de horas extras.
 * Responsabilidad única: aplicar las reglas de pago y devolver los resultados.
 *
 * Reglas de negocio:
 *   - Hasta 44 horas → se pagan al 100% (tarifa normal)
 *   - De 45 horas en adelante → se pagan al 150% (tarifa extra)
 */

const LIMITE_HORAS_NORMALES = 44; // Umbral a partir del cual aplica recargo
const FACTOR_HORA_EXTRA = 1.5;    // 150% de la tarifa normal

/**
 * Calcula la distribución de horas normales y extras.
 * @param {number} horasTotales - Total de horas trabajadas en la semana
 * @returns {{ horasNormales: number, horasExtras: number }}
 */
function calcularDistribucionHoras(horasTotales) {
  if (horasTotales <= LIMITE_HORAS_NORMALES) {
    // Todas las horas son normales
    return {
      horasNormales: horasTotales,
      horasExtras: 0,
    };
  }

  // Las primeras 44 son normales; el resto son extras
  return {
    horasNormales: LIMITE_HORAS_NORMALES,
    horasExtras: horasTotales - LIMITE_HORAS_NORMALES,
  };
}

/**
 * Calcula el pago correspondiente a horas normales y horas extras.
 * @param {number} horasNormales
 * @param {number} horasExtras
 * @param {number} pagoPorHora - Tarifa base por hora
 * @returns {{ pagoNormal: number, pagoExtra: number, pagoTotal: number }}
 */
function calcularPagos(horasNormales, horasExtras, pagoPorHora) {
  const pagoNormal = horasNormales * pagoPorHora;
  const pagoExtra  = horasExtras  * pagoPorHora * FACTOR_HORA_EXTRA;
  const pagoTotal  = pagoNormal + pagoExtra;

  return {
    pagoNormal,
    pagoExtra,
    pagoTotal,
  };
}

/**
 * Función principal del módulo.
 * Orquesta el cálculo completo y devuelve un objeto con todos los resultados.
 * @param {string} nombre
 * @param {number} horasTrabajadas
 * @param {number} pagoPorHora
 * @returns {{
 *   nombre: string,
 *   horasTrabajadas: number,
 *   horasNormales: number,
 *   horasExtras: number,
 *   pagoNormal: number,
 *   pagoExtra: number,
 *   pagoTotal: number
 * }}
 */
function calcularHorasExtras(nombre, horasTrabajadas, pagoPorHora) {
  const { horasNormales, horasExtras } = calcularDistribucionHoras(horasTrabajadas);
  const { pagoNormal, pagoExtra, pagoTotal } = calcularPagos(horasNormales, horasExtras, pagoPorHora);

  return {
    nombre: nombre.trim(),
    horasTrabajadas,
    horasNormales,
    horasExtras,
    pagoNormal,
    pagoExtra,
    pagoTotal,
  };
}
