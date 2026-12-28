// Copies extractor results and their PDFs from the fides project into public/,
// and writes public/contracts.json, the list the page loads.
// Usage: npm run sync-data [-- <path to fides>]
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'

const fides = resolve(process.argv[2] ?? '../fides')
const resultsDir = join(fides, 'data', 'results')
const samplesDir = join(fides, 'data', 'samples')
const publicDir = resolve('public')

if (!existsSync(resultsDir)) {
  console.error(`No results folder at ${resultsDir}. Run the extractor with a results folder first.`)
  process.exit(1)
}

/** "HealthcareIntegratedTechnologiesInc" -> "Healthcare Integrated Technologies Inc" */
const splitCamelCase = (text) => text.replace(/([a-z])([A-Z])/g, '$1 $2')

for (const folder of ['contracts', 'results']) {
  rmSync(join(publicDir, folder), { recursive: true, force: true })
  mkdirSync(join(publicDir, folder), { recursive: true })
}

const contracts = []
for (const name of readdirSync(resultsDir).filter((file) => file.endsWith('.json')).sort()) {
  const result = JSON.parse(readFileSync(join(resultsDir, name), 'utf8'))
  const pdfPath = join(samplesDir, result.file)
  if (!existsSync(pdfPath)) {
    console.warn(`Skipped ${name}: no PDF named ${result.file}`)
    continue
  }
  const parts = result.file.replace(/\.pdf$/i, '').split('_')
  const id = parts[0].toLowerCase()
  copyFileSync(pdfPath, join(publicDir, 'contracts', `${id}.pdf`))
  copyFileSync(join(resultsDir, name), join(publicDir, 'results', `${id}.json`))
  contracts.push({
    id,
    company: splitCamelCase(parts[0]),
    type: parts.at(-1),
    pdf: `contracts/${id}.pdf`,
    result: `results/${id}.json`,
  })
}

writeFileSync(join(publicDir, 'contracts.json'), JSON.stringify(contracts, null, 2))
console.log(`Synced ${contracts.length} contract(s): ${contracts.map((c) => c.id).join(', ')}`)
