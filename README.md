# Famepilot Backend API Layer

This repository is a backend-only Next.js App Router project exposing internal API routes that proxy to the Famepilot review API.

## Features

- Pure API backend, no UI pages
- App Router route handlers
- Reusable Famepilot fetch utility
- Daily revalidation cache (`24 hours`)
- Consistent JSON wrapper: `success`, `data`, `updatedAt`
- Environment variables for secrets

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment template:

```bash
cp .env.local.example .env.local
```

3. Start local development:

```bash
npm run dev
```

## API Endpoints

The project exposes the following internal endpoints:

- `/v1/api/customer/reviews/`
- `/v1/api/customer/tickets/`
- `/business/partner-visitor-detail/`
- `/reviews/partner-feedback/`
- `/v1/api/customer/tickets-data`
- `/v1/api/customer/branch-data`
- `/v1/api/customer/menu_performance/`
- `/v1/api/customer/menu-item-reviews/`
- `/v1/api/customer/mentions/`
- `/v1/api/customer/complaints-summary`
- `/v1/api/customer/complaints/`
- `/v1/api/customer/display-rating-report/`
- `/v1/api/customer/tickets-resolution-data/`

## Response Format

All endpoints return JSON in this shape:

```json
{
  "success": true,
  "data": { /* Famepilot response */ },
  "updatedAt": "2026-04-15T00:00:00.000Z"
}
```
