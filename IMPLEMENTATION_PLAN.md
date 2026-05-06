# Professional WebVulnX Platform Implementation Plan

This plan outlines the complete fix for the WebVulnX platform to create a robust, end-to-end vulnerability scanning system.

## User Review Required

> [!IMPORTANT]
> The database schema currently has a column `endpoint`. I will map `matched_url` to the `endpoint` column. The schema also lacks a `source` and `raw_output` column. I will alter the database table to add these required columns so we don't lose data.
> The frontend already has a very premium glassmorphism dark mode with the features required. I will update the frontend JS to include source and filter features.

## Proposed Changes

### 1. Database Schema Updates
Add the missing columns to the `vulnerabilities` table to support the requested features.
- Execute `ALTER TABLE vulnerabilities ADD COLUMN source VARCHAR(50) DEFAULT 'nuclei', ADD COLUMN raw_output JSON;`
- Modify `db.schema.sql` to reflect these changes.

### 2. Header Audit Integration & Scan Execution Fixes
Modify `src/services/scan.service.js` to run the header audit *before* Nuclei and store the findings.
- Import `header-audit.js`.
- Await `auditHeaders(url)`.
- Insert header findings into DB with `source='header-audit'`.
- Pass the correct arguments to spawn and parse Nuclei correctly, with `source='nuclei'`.

### 3. API Enhancements & Validation
- **Validation**: Implement Joi validation in `scan.routes.js` for URL format.
- **Rate Limiting**: Implement a basic in-memory rate limiter middleware for `/api/scan`.
- **Get API**: Ensure `GET /api/scan/:id` returns the requested formatted summary and data.

### 4. Frontend Polishing
- Update `index.html` to add filter chips and a "Source" column in the table.
- Update `script.js` to implement polling, handle the new data fields, and implement the filter logic.

## Verification Plan

### Automated Tests
- Run `npm run dev`.
- Submit a scan via the frontend UI.
- Verify that `header-audit` findings populate first, followed by `nuclei` findings in real-time.
- Test frontend severity filters.
