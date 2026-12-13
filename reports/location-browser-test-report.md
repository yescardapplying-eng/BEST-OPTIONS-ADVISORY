# Location & Website QA Report

**Date:** 2026-12-12  
**Environment:** Next.js 16.5.1 production build (`next start -p 3005`)

## Interactive Chrome DevTools Browser Testing
- **Status:** Blocked — Chrome DevTools MCP server could not connect to Chrome (`DevToolsActivePort` not found; remote debugging not enabled on host Chrome).
- **Screenshots:** Not captured in this run. Enable Chrome remote debugging (`chrome://inspect/#remote-debugging`) and re-run visual inspection at 390px, 820px, and 1440px before public launch.

## Automated Verification Completed
1. **847-Location Dataset Validation (`scripts/validate-location-dataset.mjs`):** Passed (847 source records, 840 distinct primary locations, 7 NCR duplicate pairs consolidated as aliases, 0 route collisions, 0 reference domain/educational schema leaks).
2. **TypeScript Check (`npx tsc --noEmit`):** Passed with 0 errors.
3. **Production Build (`npm run build`):** Passed — 903/903 static/SSG routes compiled in 35.4s.
4. **Live HTTP Route & HTML Smoke Check (`http://localhost:3005`):**
   - Core pages (`/`, `/about-us`, `/our-services`, `/our-packages`, `/research-methodology`, `/risk-management`, `/how-it-works`, `/our-team`, `/faqs`, `/contact-us`, `/regulatory-disclosures`, `/thank-you`): All returned HTTP 200 with expected `<h1>`.
   - Service & Blog pages (`/services/nifty-options-advisory`, `/blog`, `/blog/how-to-choose-options-advisory-service-india`): Returned HTTP 200 with expected `<h1>`.
   - Directory & Location pages (`/service-areas`, `/service-areas/maharashtra`, `/options-advisory/maharashtra/dadar`, `/options-advisory/maharashtra/vashi`, `/options-advisory/gujarat/ahmedabad`, `/options-advisory/chandigarh/chandigarh-tricity-capital`): All returned HTTP 200 with expected `<h1>`.
   - Invalid location slug (`/options-advisory/maharashtra/non-existent-place-xyz`): Returned HTTP 404 as expected.
