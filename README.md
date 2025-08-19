# ReactTS Job Application Tracker (JSON Server + LocalStorage)

- JSON Server is the **main storage** (users + jobs in `db.json`)
- localStorage stores **link details** (last visited route) and keeps the session
- Colorful, responsive UI (Tailwind + Poppins)
- Six pages: Landing, Login, Register, Home, Job Details, 404
- Protected routes
- CRUD jobs
- URL query params for search, status filter, sort (date asc/desc), and pagination

## Quick Start

```bash
npm install
npm run server   # starts JSON Server at http://localhost:5000
npm run dev      # starts Vite at http://localhost:3000
```

### Demo Credentials
- Email: `demo@example.com`
- Password: `password123`

## Scripts
- `npm run server` → JSON Server (`db.json`)
- `npm run dev` → React app

## Notes
- Change the color palette or font in `tailwind.config.cjs` and `index.css`.
- URL parameters used on `/home`:
  - `?search=term`
  - `&status=Applied|Interviewed|Rejected`
  - `&sort=date_desc|date_asc`
  - `&page=1..n`
- Link persistence key in localStorage: `jt_last_link`
