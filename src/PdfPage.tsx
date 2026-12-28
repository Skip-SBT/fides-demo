import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { getDocument, GlobalWorkerOptions, TextLayer, type PDFDocumentProxy, type RenderTask } from 'pdfjs-dist'
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
import { locateQuote, mergeIntoLines, type LineBox } from './highlight'

GlobalWorkerOptions.workerSrc = workerUrl

/** Below this width the contract's text is too small to read, so the page scrolls sideways instead. */
const MIN_SHEET_WIDTH = 680

export type MarkState = 'none' | 'marked' | 'missing'

interface PdfPageProps {
  url: string
  pageNumber: number
  /** The quote to mark on this page, or null when this page has none. */
  quote: string | null
  /** Changes whenever the visitor asks to see the mark; the page then scrolls to it. */
  focusToken: number
  onPageCount: (count: number) => void
  onMarkState: (state: MarkState) => void
}

interface RenderedText {
  page: number
  divs: HTMLElement[]
  strings: string[]
}

/** Renders one PDF page with its selectable text and marks a quote on it like a highlighter. */
export function PdfPage({ url, pageNumber, quote, focusToken, onPageCount, onMarkState }: PdfPageProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const sheetRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const firstMarkRef = useRef<HTMLDivElement>(null)
  const scrolledFor = useRef(focusToken)

  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null)
  const [width, setWidth] = useState(0)
  const [text, setText] = useState<RenderedText | null>(null)
  const [marks, setMarks] = useState<LineBox[]>([])
  const [textLeft, setTextLeft] = useState(0)
  const [error, setError] = useState<string | null>(null)

  // Load the document.
  useEffect(() => {
    let cancelled = false
    setPdf(null)
    setText(null)
    setError(null)
    const task = getDocument({ url })
    task.promise.then(
      (loaded) => {
        if (cancelled) return
        setPdf(loaded)
        onPageCount(loaded.numPages)
      },
      () => {
        if (!cancelled) setError('The contract could not be loaded.')
      },
    )
    return () => {
      cancelled = true
      void task.destroy()
    }
  }, [url, onPageCount])

  // Follow the width of the column.
  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const observer = new ResizeObserver(([entry]) => setWidth(Math.round(entry.contentRect.width)))
    observer.observe(frame)
    return () => observer.disconnect()
  }, [])

  // Draw the page and lay its text over it.
  useEffect(() => {
    const sheet = sheetRef.current
    const canvas = canvasRef.current
    const textContainer = textRef.current
    if (!pdf || !sheet || !canvas || !textContainer || width === 0 || pageNumber > pdf.numPages) return

    let cancelled = false
    let renderTask: RenderTask | null = null
    let textLayer: TextLayer | null = null
    setText(null)

    void (async () => {
      const page = await pdf.getPage(pageNumber)
      if (cancelled) return

      const scale = Math.max(width, MIN_SHEET_WIDTH) / page.getViewport({ scale: 1 }).width
      const viewport = page.getViewport({ scale })
      const pixelRatio = window.devicePixelRatio || 1
      const canvasViewport = page.getViewport({ scale: scale * pixelRatio })

      sheet.style.setProperty('--total-scale-factor', String(scale))
      sheet.style.width = `${viewport.width}px`
      sheet.style.height = `${viewport.height}px`
      canvas.width = canvasViewport.width
      canvas.height = canvasViewport.height

      renderTask = page.render({ canvas, viewport: canvasViewport })
      textContainer.replaceChildren()
      textLayer = new TextLayer({
        textContentSource: page.streamTextContent(),
        container: textContainer,
        viewport,
      })
      try {
        await Promise.all([renderTask.promise, textLayer.render()])
      } catch {
        return // cancelled by a newer render
      }
      if (cancelled) return
      setText({ page: pageNumber, divs: textLayer.textDivs, strings: textLayer.textContentItemsStr })
    })()

    return () => {
      cancelled = true
      renderTask?.cancel()
      textLayer?.cancel()
    }
  }, [pdf, pageNumber, width])

  // Find the quote in the page text and measure where its lines are.
  useLayoutEffect(() => {
    const sheet = sheetRef.current
    if (!quote) {
      setMarks([])
      onMarkState('none')
      return
    }
    if (!sheet || !text || text.page !== pageNumber) {
      setMarks([])
      return
    }

    const found = locateQuote(text.strings, quote)
    const startNode = found && text.divs[found.start.item]?.firstChild
    const endNode = found && text.divs[found.end.item]?.firstChild
    if (!found || !startNode || !endNode) {
      setMarks([])
      onMarkState('missing')
      return
    }

    const range = document.createRange()
    range.setStart(startNode, found.start.offset)
    range.setEnd(endNode, found.end.offset)
    const origin = sheet.getBoundingClientRect()
    const boxes = Array.from(range.getClientRects(), (rect) => ({
      left: rect.left - origin.left,
      top: rect.top - origin.top,
      width: rect.width,
      height: rect.height,
    }))
    const lines = mergeIntoLines(boxes)
    // The left edge of the page's text, so the margin flag clears hanging section numbers.
    const top = origin.top + (lines[0]?.top ?? 0)
    const bottom = origin.top + (lines.at(-1)?.top ?? 0) + (lines.at(-1)?.height ?? 0)
    const beside = text.divs
      .map((div) => div.getBoundingClientRect())
      .filter((rect) => rect.width > 0 && rect.bottom > top && rect.top < bottom)
    const edge = Math.min(...lines.map((line) => line.left), ...beside.map((rect) => rect.left - origin.left))
    setTextLeft(edge)
    setMarks(lines)
    onMarkState('marked')
    // On a narrow screen the page is wider than its frame: start at the marked lines.
    if (frameRef.current && lines.length > 0) {
      frameRef.current.scrollLeft = Math.max(0, edge - 34)
    }
  }, [text, quote, pageNumber, onMarkState])

  // Bring the mark into view when the visitor asked for it.
  useEffect(() => {
    if (marks.length === 0 || scrolledFor.current === focusToken) return
    scrolledFor.current = focusToken
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    firstMarkRef.current?.scrollIntoView({ block: 'center', inline: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' })
  }, [marks, focusToken])

  // A flag in the page margin beside the marked lines, so a short quote is found at a glance.
  const flag =
    marks.length > 0
      ? {
          left: Math.max(6, textLeft - 18),
          top: marks[0].top - 3,
          height: marks[marks.length - 1].top + marks[marks.length - 1].height - marks[0].top + 6,
        }
      : null

  if (error) {
    return (
      <div className="sheet-frame" ref={frameRef}>
        <p className="sheet-message">{error}</p>
      </div>
    )
  }

  return (
    <div className="sheet-frame" ref={frameRef}>
      <div className={`sheet${text ? '' : ' sheet--loading'}`} ref={sheetRef}>
        <canvas ref={canvasRef} aria-hidden="true" />
        <div className="marks" aria-hidden="true">
          {flag && <div key={`flag-${quote}`} className="flag" style={flag} />}
          {marks.map((mark, index) => (
            <div
              key={`${quote}-${index}-${Math.round(mark.top)}`}
              ref={index === 0 ? firstMarkRef : undefined}
              className="mark"
              style={
                {
                  left: mark.left,
                  top: mark.top,
                  width: mark.width,
                  height: mark.height,
                  '--line': index,
                } as CSSProperties
              }
            />
          ))}
        </div>
        <div className="textLayer" ref={textRef} />
      </div>
    </div>
  )
}
