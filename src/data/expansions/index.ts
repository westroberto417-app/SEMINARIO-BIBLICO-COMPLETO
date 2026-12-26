import { EXPANSIONES_NIVEL_1 } from './nivel1';
import { EXPANSIONES_NIVEL_2 } from './nivel2';
import { EXPANSIONES_NIVEL_3 } from './nivel3';
import { EXPANSIONES_NIVEL_4 } from './nivel4';
import type { SectionExpansion } from './types';

export type { DesgloseItem, SectionExpansion } from './types';

export const EXPANSIONES_SECCIONES: Record<string, SectionExpansion> = {
  ...EXPANSIONES_NIVEL_1,
  ...EXPANSIONES_NIVEL_2,
  ...EXPANSIONES_NIVEL_3,
  ...EXPANSIONES_NIVEL_4,
};

export function getSectionExpansion(
  leccionId: string,
  sectionIndex: number
): SectionExpansion | null {
  return EXPANSIONES_SECCIONES[`${leccionId}-${sectionIndex}`] || null;
}

export function buildFullSectionAudioText(
  originalContent: string,
  expansion: SectionExpansion | null
): string {
  if (!expansion) return originalContent;
  const parts: string[] = [originalContent, ...expansion.parrafos];
  if (expansion.desglose && expansion.desglose.length > 0) {
    for (const item of expansion.desglose) {
      parts.push(`${item.etiqueta}: ${item.detalle}`);
    }
  }
  return parts.join(' ... ');
}
