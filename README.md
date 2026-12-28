# Contract extractor demo

A static page that shows results of the contract extractor (the `fides` project): the contract PDF
on the left, the extracted terms with their verified quotes on the right. It displays precomputed
results; it calls no model and accepts no uploads.

## Run it

```powershell
npm install
npm run sync-data
npm run dev
```

`npm run sync-data` copies the result JSON files and their PDFs from `..\fides\data` into `public\`
and writes `public\contracts.json`. Pass another location with `npm run sync-data -- <path to fides>`.
Run it again whenever the extractor has produced new results.

`npm run build` writes the static site to `dist\`.

## Data and licence

The contracts come from the Contract Understanding Atticus Dataset (CUAD) v1 by The Atticus Project, Inc.,
licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), available at
<https://www.atticusprojectai.org/cuad>. The contracts themselves are public filings from SEC EDGAR.
