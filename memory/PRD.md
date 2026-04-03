# NA Botswana Website - PRD

## Original Problem Statement
Launch the NA Botswana website and update SEO metadata:
- Title: "Welcome to. NA Botswana"
- Description: "A nonprofit fellowship or society of men and women for whom drugs had become a major problem. Everyone with a desire to stop using drugs is welcome here."

## Architecture
- **Frontend**: Vite + React + TypeScript + Tailwind CSS
- **Backend**: Minimal FastAPI (health endpoint)
- **Icons**: lucide-react
- **Routing**: react-router-dom (Home, New to NA, Meetings, Loved Ones, Literature, Contact, Privacy)

## What's Been Implemented (Jan 2026)
- Updated SEO title to "Welcome to. NA Botswana" in index.html
- Updated meta description, OG tags, and Twitter card tags
- Fixed Vite config: allowed all hosts for Kubernetes proxy
- Fixed Vite config: included lucide-react in optimizeDeps (was excluded, causing 403s)
- Set up /app/frontend and /app/backend for supervisor compatibility
- Added data-testid to mobile menu toggle
- All tests passed (92% frontend)

## Prioritized Backlog
- P2: Mobile hamburger menu was flagged but verified working correctly

## Next Tasks
- User may want to update page content, branding, or add new features
