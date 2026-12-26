import type { ReactNode } from 'react';

/**
 * All 66 canonical Bible book names in Spanish (with common singular/plural & accented forms).
 * Ordered longest-first inside alternations to prevent partial matches (e.g. "Juan" vs "1 Juan").
 */
const BOOK_NAMES = [
  'Cantar de los Cantares',
  'Cantares',
  'Deuteronomio',
  'Lamentaciones',
  'Eclesiast[eé]s',
  'Tesalonicenses',
  'Apocalipsis',
  'Filipenses',
  'Colosenses',
  'Corintios',
  'Lev[ií]tico',
  'N[uú]meros',
  'Cr[oó]nicas',
  'Proverbios',
  'Jerem[ií]as',
  'Ezequiel',
  'Nehem[ií]as',
  'Malaqu[ií]as',
  'Zacar[ií]as',
  'Sofon[ií]as',
  'Habacuc',
  'Miqueas',
  'Santiago',
  'G[aá]latas',
  'Timoteo',
  'Filem[oó]n',
  'Hebreos',
  'Romanos',
  'G[eé]nesis',
  'Isa[ií]as',
  'Esdras',
  'Samuel',
  'Daniel',
  'Abd[ií]as',
  'Efesios',
  'Salmos?',
  'Jueces',
  'Josu[eé]',
  'Marcos',
  'Hechos',
  'Mateo',
  'Lucas',
  'Pedro',
  'Judas',
  'Oseas',
  'Jon[aá]s',
  'Nah[uú]m',
  'Hageo',
  'Ester',
  'Reyes',
  '[EÉ]xodo',
  'Am[oó]s',
  'Joel',
  'Juan',
  'Tito',
  'Rut',
  'Job',
].join('|');

const BOOK_PREFIX = '(?:(?:1\\s*[–-]\\s*2|[123])\\s+)?';
const REF_NUMBERS =
  '(?:cap(?:[ií]tulos?|\\.)?\\s+)?\\d{1,3}(?::\\d{1,3}(?:\\s*[–-]\\s*\\d{1,3})?(?:\\s*,\\s*\\d{1,3}(?:\\s*[–-]\\s*\\d{1,3})?)*|\\s*[–-]\\s*\\d{1,3})?(?:\\s*;\\s*(?:\\d{1,3}:\\d{1,3}(?:\\s*[–-]\\s*\\d{1,3})?(?:\\s*,\\s*\\d{1,3})?))*';

const SINGLE_REF = `${BOOK_PREFIX}(?:${BOOK_NAMES})\\s+(?:cap(?:[ií]tulos?|\\.)?\\s+)?\\d{1,3}(?:(?::\\d{1,3}(?:\\s*[–-]\\s*\\d{1,3})?(?:\\s*,\\s*\\d{1,3}(?:\\s*[–-]\\s*\\d{1,3})?)*)|(?:\\s*[–-]\\s*\\d{1,3}))?`;

const MULTI_REF = `${SINGLE_REF}(?:\\s*;\\s*(?:${SINGLE_REF}|${REF_NUMBERS}))*`;

// Matches:
// 1. Quoted verse text immediately followed by a parenthetical Bible reference:
//    '...' (Juan 8:32)  or  «...» (Efesios 2:8-9)
// 2. Parenthetical Bible reference list: (1 Juan 2:15-17; Romanos 12:2) or (vv. 11-12) or (cap. 53) or (1:1)
// 3. Inline Bible reference: Juan 3:16, Génesis 12–50, Salmo 119:105, 1 Timoteo 3:1-7
const SCRIPTURE_REGEX = new RegExp(
  [
    // Quoted verse + (Ref)
    `(?:«[^»]{4,280}»|'[^']{4,280}')\\s*\\((?:${MULTI_REF}|vv?\\.\\s*\\d+(?:\\s*[–-]\\s*\\d+)?|cap\\.\\s*\\d+|\\d{1,3}:\\d{1,3}(?:\\s*[–-]\\s*\\d{1,3})?)\\)`,
    // Parenthetical citation(s)
    `\\((?:${MULTI_REF}|vv?\\.\\s*\\d+(?:\\s*[–-]\\s*\\d+)?(?:\\s*,\\s*\\d+)?|cap\\.\\s*\\d+|\\d{1,3}:\\d{1,3}(?:\\s*[–-]\\s*\\d{1,3})?)\\)`,
    // Standalone inline citation (requires book + chapter number)
    `\\b${SINGLE_REF}\\b`,
  ].join('|'),
  'gu'
);

interface ScriptureTextProps {
  text: string;
  variant?: 'light' | 'dark';
}

/**
 * Safely renders plain text with all inline biblical quotes and citations highlighted
 * in classic red-letter Bible styling (crimson on light backgrounds, soft luminous rose on dark).
 */
export function ScriptureText({ text, variant = 'light' }: ScriptureTextProps) {
  if (!text) return null;

  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  SCRIPTURE_REGEX.lastIndex = 0;

  let match: RegExpExecArray | null;
  let keyIdx = 0;

  while ((match = SCRIPTURE_REGEX.exec(text)) !== null) {
    const start = match.index;
    const matchedText = match[0];

    if (start > lastIndex) {
      nodes.push(text.slice(lastIndex, start));
    }

    const isQuotedVerse =
      matchedText.startsWith('«') || matchedText.startsWith("'");

    const highlightClass =
      variant === 'dark'
        ? isQuotedVerse
          ? 'text-rose-300 font-semibold italic'
          : 'text-rose-300 font-semibold'
        : isQuotedVerse
          ? 'text-red-700 font-semibold italic bg-red-50/75 px-1 rounded'
          : 'text-red-700 font-semibold';

    nodes.push(
      <span key={keyIdx++} className={highlightClass}>
        {matchedText}
      </span>
    );

    lastIndex = start + matchedText.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <>{nodes}</>;
}
