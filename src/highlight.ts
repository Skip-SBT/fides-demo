// Locates a quote in the text of a rendered PDF page.
//
// The extractor verified each quote against text read by pypdf. The browser's
// PDF library splits and spaces the same text differently, so the comparison
// here ignores all whitespace and applies the same character normalisation as
// the extractor's normalise(): Unicode NFKC, typographic quotes and dashes to
// ASCII, lower case.

const TYPOGRAPHIC_TO_ASCII: Record<string, string> = {
  '\u201c': '"',
  '\u201d': '"',
  '\u2018': "'",
  '\u2019': "'",
  '\u2013': '-',
  '\u2014': '-',
}

/** A position inside the page text: which text item, and the UTF-16 offset in it. */
export interface TextPosition {
  item: number
  offset: number
}

export interface TextRange {
  start: TextPosition
  end: TextPosition
}

/** One character of the source in canonical form; empty for whitespace. */
function canonical(character: string): string {
  let result = ''
  for (const part of character.normalize('NFKC')) {
    if (/\s/.test(part)) continue
    result += (TYPOGRAPHIC_TO_ASCII[part] ?? part).toLowerCase()
  }
  return result
}

/**
 * Finds the quote in the page's text items and returns where it starts and ends,
 * or null when the page does not contain it.
 */
export function locateQuote(items: readonly string[], quote: string): TextRange | null {
  let needle = ''
  for (const character of quote) needle += canonical(character)
  if (needle === '') return null

  let haystack = ''
  const starts: TextPosition[] = []
  const ends: TextPosition[] = []
  items.forEach((text, item) => {
    let offset = 0
    for (const character of text) {
      const next = offset + character.length
      for (const unit of canonical(character)) {
        haystack += unit
        for (let i = 0; i < unit.length; i += 1) {
          starts.push({ item, offset })
          ends.push({ item, offset: next })
        }
      }
      offset = next
    }
  })

  const index = haystack.indexOf(needle)
  if (index === -1) return null
  return { start: starts[index], end: ends[index + needle.length - 1] }
}

export interface LineBox {
  left: number
  top: number
  width: number
  height: number
}

/** Merges the boxes of text fragments into one box per line of text. */
export function mergeIntoLines(boxes: readonly LineBox[]): LineBox[] {
  const sorted = boxes
    .filter((box) => box.width > 0.5 && box.height > 0.5)
    .sort((a, b) => a.top - b.top || a.left - b.left)

  const lines: LineBox[] = []
  for (const box of sorted) {
    const line = lines.at(-1)
    const overlap = line ? Math.min(line.top + line.height, box.top + box.height) - Math.max(line.top, box.top) : 0
    if (line && overlap > Math.min(line.height, box.height) / 2) {
      const right = Math.max(line.left + line.width, box.left + box.width)
      const bottom = Math.max(line.top + line.height, box.top + box.height)
      line.left = Math.min(line.left, box.left)
      line.top = Math.min(line.top, box.top)
      line.width = right - line.left
      line.height = bottom - line.top
    } else {
      lines.push({ ...box })
    }
  }
  return lines
}
