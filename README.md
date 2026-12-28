# PipelinePulse — SDR Sales Development Lab
A self-contained, AI-assisted portfolio project for practising the sales-development workflow of a **fictional cross-border B2B SaaS** provider. No affiliation with any employer. All prospects, conversations, values, and outcomes are synthetic; no scraping, actual contact data, emails, calls, payments, revenue or live CRM integration.

## Run
Requires Node.js 20+ for tests and any local static HTTP server. No install or API keys.
```sh
npm test
python -m http.server 8000
```
Open http://localhost:8000. Use a modern browser (ES modules and native dialog). 

## Recruiter walkthrough
1. Review the open pipeline, hypothetical values, outreach attempts and wins among closed opportunities; the training clock is editable.
2. Open an overdue account from the queue. Record a simulated call or email and a concrete next follow-up.
3. Evaluate ICP fit: cross-border need, decision-maker, budget and timeline. Each verified fictional criterion is worth 25 points.
4. Edit the prospect, change its stage, and record a reason for a win/loss. Closed records are removed from follow-up queues. 
5. Use stage/market/search/due filters and export the filtered CRM directory to CSV (formula-safe string cells).
6. Reload to inspect browser-local persistence; reset to restore the ten deterministic training prospects.

## Sales methodology
For discovery, ask about monthly cross-border payment volume, settlement timing, currencies/geographies, reconciliation burden, integration requirements, decision authority, and evaluation timeframe. Keep outcomes and next steps explicit. Qualify before progressing to discovery/proposal. Never treat an estimate as revenue or a simulation as a real conversation.
- Pipeline: sum of hypothetical deal values for nonclosed prospects.
- Qualified ICP: score at least 75%, independent of stage.
- Outreach: simulated call/email activity count, excluding internal notes.
- Win rate: won / (won + lost); undefined when no opportunities have closed.
- Follow-up queue: open accounts with a next date on/before the training clock.

## Stack
HTML, CSS, vanilla ES modules, native browser form controls/dialogs and localStorage. Dependency-free domain logic in `src/core.mjs`, view layer in `src/app.mjs`. Node's built-in test runner covers metrics, qualification, filtering, validation, chronological dates, activity logging, closing rules and CSV escaping.
Local storage is for fictional data only and is not a production database or multi-user CRM. Do not enter personal, sensitive, or real business information. 
