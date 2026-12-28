/** One entry of public/contracts.json, written by scripts/sync-data.mjs. */
export interface ContractEntry {
  id: string
  company: string
  type: string
  pdf: string
  result: string
}

export type MatchLevel = 'exact' | 'normalised'

/** Mirrors FieldResult in the extractor's schema.py. */
export interface FieldResult {
  name: string
  found: boolean
  value: string | null
  quote: string | null
  page: number | null
  level: MatchLevel | null
}

/** Mirrors ContractResult in the extractor's schema.py. */
export interface ContractResult {
  file: string
  model: string
  fields: FieldResult[]
}
