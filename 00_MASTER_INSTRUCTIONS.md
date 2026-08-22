# TravelViet (Du Lịch Việt) — Master Instructions for Antigravity

## 1. Project identity
- Website name: **Du Lịch Việt**
- English/brand name: **TravelViet**
- Domain concept: tourism, flights and tours.
- UI language: Vietnamese.
- Technical language: HTML5, CSS3, JavaScript ES6+.
- No traditional backend server.
- Database target: SQLite.
- Theme: bright, clean, white background.
- Responsive: desktop-first but fully usable on tablet/mobile.

## 2. Important architecture decision
Because this project explicitly has **no backend**, do not build PHP, Node/Express, Java/Spring, Python server, or server-side APIs.

Use browser-side SQLite through a WebAssembly SQLite solution such as `sql.js` or SQLite WASM, loaded from CDN or vendored locally. Keep a small data-access layer so the UI does not depend directly on SQL statements.

If the selected Antigravity environment cannot reliably persist a SQLite database in the browser, implement:
1. SQLite-compatible schema and seed SQL.
2. A repository/data-access abstraction.
3. LocalStorage as a fallback persistence adapter for the demo.
4. Clearly mark the fallback as `Demo Storage`, not as a real production database.

Do not pretend that a static frontend can securely implement production authentication or send server-side email.

## 3. Email limitation
The requested booking flow says an email should be sent from `nvhai061993@gmail` to the customer's email.

There is no valid complete email address because the source address is missing a domain. Do not invent one.

Since there is no backend, implement the booking completion as a frontend demo:
- Validate customer data.
- Save booking locally.
- Show a success notification.
- Generate a booking confirmation view.
- Provide an optional `mailto:` action for the customer.
- Keep an integration placeholder for a future email provider/serverless function.

Never expose secret API keys in frontend JavaScript.

## 4. General coding rules
- Use semantic HTML.
- Keep CSS organized with CSS variables.
- Use reusable components/functions where practical without requiring a framework.
- Use ES modules if the environment supports them.
- Avoid inline JavaScript except where unavoidable.
- Avoid inline styles.
- Validate all forms client-side.
- Sanitize/escape user-generated text before rendering.
- Do not hard-code repeated tour/flight data into many pages; use the data layer.
- Use accessible labels, buttons, focus states, keyboard navigation, and sufficient contrast.
- Use lazy loading for non-critical images.
- Use `loading="lazy"` for tour thumbnails except above-the-fold hero imagery.
- Add empty/loading/error states.

## 5. Required routes/pages
Implement these logical pages:
- `index.html` — Home
- `flights.html` — Flights search/results
- `flight-detail.html` — Flight detail
- `tours.html` — Tour listing
- `tour-detail.html` — Tour detail
- `cart.html` — Cart and checkout
- `login.html` — Login
- `register.html` — Register
- `forgot-password.html` — Forgot Password
- `admin/index.html` — Admin Dashboard
- `admin/tours.html` — Manage Tours
- `admin/tour-form.html` — Create/Edit Tour
- `admin/flights.html` — Manage Flights
- `admin/flight-form.html` — Create/Edit Flight
- `admin/profile.html` — Admin Profile

## 6. Demo accounts
Seed two demo accounts:
- `admin@travel.com` / `Admin123!`
- `user@travel.com` / `User123!`

These credentials are demo-only. Never describe them as production-safe credentials.

## 7. Deliverable quality
Before finishing:
- Check every navigation link.
- Check filters.
- Check sorting.
- Check flight/tour detail navigation.
- Check cart add/remove/clear.
- Check booking form validation.
- Check login/logout and role-based UI.
- Check admin CRUD screens.
- Check pagination at 20 records/page.
- Check charts.
- Check responsive layout.
- Check console for avoidable errors.
