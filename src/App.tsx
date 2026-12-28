import { useCallback, useEffect, useState } from 'react'
import { PdfPage, type MarkState } from './PdfPage'
import type { ContractEntry, ContractResult, FieldResult } from './types'

const BASE = import.meta.env.BASE_URL

const TERM_NAMES: Record<string, string> = {
  parties: 'Parties',
  governing_law: 'Governing law',
  notice_to_terminate_renewal: 'Notice to stop renewal',
}

type Tone = 'exact' | 'normalised' | 'unverified' | 'absent'

async function loadJson<T>(path: string): Promise<T> {
  const response = await fetch(`${BASE}${path}`)
  if (!response.ok) throw new Error(`${path}: ${response.status}`)
  return (await response.json()) as T
}

/** What the code could establish about a term's quote, in plain words. */
function describe(field: FieldResult): { tone: Tone; text: string } {
  if (!field.found) return { tone: 'absent', text: 'The model found no such term in this contract' }
  if (field.page === null) return { tone: 'unverified', text: 'The quote is not in the contract' }
  if (field.level === 'exact') return { tone: 'exact', text: `Quote found word for word on page ${field.page}` }
  return { tone: 'normalised', text: `Quote found on page ${field.page}, ignoring line breaks and typography` }
}

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d={direction === 'left' ? 'M10 3 5 8l5 5' : 'm6 3 5 5-5 5'}
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function App() {
  const [contracts, setContracts] = useState<ContractEntry[] | null>(null)
  const [contractId, setContractId] = useState<string | null>(null)
  const [result, setResult] = useState<ContractResult | null>(null)
  const [selectedName, setSelectedName] = useState<string | null>(null)
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(0)
  const [focusToken, setFocusToken] = useState(0)
  const [markState, setMarkState] = useState<MarkState>('none')
  const [failed, setFailed] = useState(false)

  const contract = contracts?.find((entry) => entry.id === contractId) ?? null
  const selected = result?.fields.find((field) => field.name === selectedName) ?? null
  const onMarkedPage = selected?.page === page

  useEffect(() => {
    loadJson<ContractEntry[]>('contracts.json').then(
      (entries) => {
        const wanted = new URLSearchParams(window.location.search).get('contract')
        setContracts(entries)
        setContractId(entries.find((entry) => entry.id === wanted)?.id ?? entries[0]?.id ?? null)
      },
      () => setFailed(true),
    )
  }, [])

  useEffect(() => {
    if (!contract) return
    let cancelled = false
    setResult(null)
    setSelectedName(null)
    setPage(1)
    setPageCount(0)
    loadJson<ContractResult>(contract.result).then(
      (loaded) => {
        if (cancelled) return
        setResult(loaded)
        const wanted = new URLSearchParams(window.location.search).get('term')
        const marked = loaded.fields.filter((field) => field.page !== null)
        const first = marked.find((field) => field.name === wanted) ?? marked[0]
        if (first?.page) {
          setSelectedName(first.name)
          setPage(first.page)
        }
      },
      () => {
        if (!cancelled) setFailed(true)
      },
    )
    return () => {
      cancelled = true
    }
  }, [contract])

  const showTerm = (field: FieldResult) => {
    if (field.page === null) return
    setSelectedName(field.name)
    setPage(field.page)
    setFocusToken((token) => token + 1)
  }

  const handlePageCount = useCallback((count: number) => setPageCount(count), [])
  const handleMarkState = useCallback((state: MarkState) => setMarkState(state), [])

  return (
    <div className="page">
      <header className="masthead">
        <a href="https://megistos.ch/" data-umami-event="Open portfolio">
          Maximilian Hubrath
        </a>
        <span>Contract extractor</span>
      </header>

      <main className="desk">
        <section className="document" aria-label="Contract">
          <div className="pager">
            <button
              type="button"
              className="round"
              onClick={() => setPage((current) => Math.max(1, current - 1))}
              disabled={page <= 1}
              aria-label="Previous page"
            >
              <Chevron direction="left" />
            </button>
            <p className="pager-count" aria-live="polite">
              Page {page}
              {pageCount > 0 && ` of ${pageCount}`}
            </p>
            <button
              type="button"
              className="round"
              onClick={() => setPage((current) => Math.min(pageCount, current + 1))}
              disabled={pageCount === 0 || page >= pageCount}
              aria-label="Next page"
            >
              <Chevron direction="right" />
            </button>
            {selected?.page != null && !onMarkedPage && (
              <button type="button" className="text-link" onClick={() => showTerm(selected)}>
                Back to the marked passage on page {selected.page}
              </button>
            )}
          </div>

          {contract ? (
            <PdfPage
              url={`${BASE}${contract.pdf}`}
              pageNumber={page}
              quote={onMarkedPage ? (selected?.quote ?? null) : null}
              focusToken={focusToken}
              onPageCount={handlePageCount}
              onMarkState={handleMarkState}
            />
          ) : (
            <div className="sheet-frame">
              <p className="sheet-message">
                {failed
                  ? 'The demo data could not be loaded. Reload the page to try again.'
                  : contracts?.length === 0
                    ? 'No contracts have been added yet.'
                    : 'Loading the contract…'}
              </p>
            </div>
          )}

          {onMarkedPage && markState === 'missing' && (
            <p className="document-note">
              The passage could not be marked on this page. The quote itself is shown next to the term.
            </p>
          )}
        </section>

        <div className="side">
          <div className="intro">
            <h1>Every answer is checked against the contract.</h1>
            <p className="lede">
              A language model reads the contract and returns three terms, each with a word-for-word quote. Code then
              searches the PDF for that quote and marks it. Select a term to see where it stands.
            </p>
          </div>

          <section className="panel" aria-label="Extracted terms">

          {contracts && contracts.length > 1 && (
            <ul className="contracts" aria-label="Contracts">
              {contracts.map((entry) => (
                <li key={entry.id}>
                  <button
                    type="button"
                    className="contract"
                    aria-current={entry.id === contractId ? 'true' : undefined}
                    onClick={() => setContractId(entry.id)}
                  >
                    <span>{entry.company}</span>
                    <span className="contract-type">{entry.type}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {contract && contracts?.length === 1 && (
            <p className="contract-single">
              {contract.company}, {contract.type.toLowerCase()}
            </p>
          )}

          {!result && contract && !failed && <p className="quiet">Loading the extracted terms…</p>}

          {result && (
            <ul className="terms">
              {result.fields.map((field) => {
                const { tone, text } = describe(field)
                const isSelected = field.name === selectedName
                const body = (
                  <>
                    <span className="term-name">{TERM_NAMES[field.name] ?? field.name}</span>
                    <span className="term-value">{field.found ? field.value : 'Not found'}</span>
                    <span className="term-status">
                      <span className={`sticker sticker--${tone}`} aria-hidden="true" />
                      {text}
                    </span>
                  </>
                )
                return (
                  <li key={field.name} className={`term${isSelected ? ' term--selected' : ''}`}>
                    {field.page !== null ? (
                      <button
                        type="button"
                        className="term-head"
                        aria-pressed={isSelected}
                        data-umami-event="Select term"
                        data-umami-event-term={field.name}
                        onClick={() => showTerm(field)}
                      >
                        {body}
                      </button>
                    ) : (
                      <div className="term-head">{body}</div>
                    )}
                    {field.quote && (isSelected || field.page === null) && (
                      <blockquote className="term-quote">{field.quote}</blockquote>
                    )}
                  </li>
                )
              })}
            </ul>
          )}
          </section>

          <section className="proof">
            <h2>What a mark proves</h2>
            <p>
              A mark proves that the quoted text is in the contract. It does not prove that the quote supports the
              answer, and a term the model missed has no quote to check.
            </p>
            <p>
              On a first hand-checked sample of five contracts, 13 of 15 results were correct. Results can change
              between runs of the same contract.
            </p>
          </section>
        </div>
      </main>

      <footer className="colophon">
        <p>
          Contracts from the Contract Understanding Atticus Dataset (CUAD) v1 by The Atticus Project, licensed under{' '}
          <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, available at{' '}
          <a href="https://www.atticusprojectai.org/cuad">atticusprojectai.org/cuad</a>. Source filings: SEC EDGAR.
        </p>
        {result && <p>Extracted with {result.model}, one run per contract.</p>}
        <p>Visits are counted anonymously, without cookies.</p>
        <p>
          Source of the extractor: <a href="https://github.com/Skip-SBT/fides" data-umami-event="Open source repo">
            github.com/Skip-SBT/fides
          </a>
        </p>
      </footer>
    </div>
  )
}
