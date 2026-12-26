export interface DesgloseItem {
  etiqueta: string;
  detalle: string;
}

export interface SectionExpansion {
  /** Párrafos explicativos adicionales que profundizan la sección sin borrar el texto original */
  parrafos: string[];
  /** Desglose opcional de definiciones, personajes, libros o conceptos clave de la sección */
  desglose?: DesgloseItem[];
}
