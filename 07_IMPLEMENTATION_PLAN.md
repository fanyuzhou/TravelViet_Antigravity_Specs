# TravelViet — Antigravity Implementation Plan

## Phase 1 — Foundation
Create:
- Folder structure.
- Shared CSS.
- Shared JS utilities.
- Data layer.
- SQLite initialization.
- Seed data.
- Base layout.

Recommended structure:

```text
travelviet/
├── index.html
├── flights.html
├── flight-detail.html
├── tours.html
├── tour-detail.html
├── cart.html
├── login.html
├── register.html
├── forgot-password.html
├── admin/
│   ├── index.html
│   ├── tours.html
│   ├── tour-form.html
│   ├── flights.html
│   ├── flight-form.html
│   └── profile.html
├── assets/
│   ├── images/
│   ├── icons/
│   └── logos/
├── css/
│   ├── variables.css
│   ├── base.css
│   ├── components.css
│   ├── pages.css
│   └── admin.css
├── js/
│   ├── app.js
│   ├── db.js
│   ├── data.js
│   ├── auth.js
│   ├── cart.js
│   ├── flights.js
│   ├── tours.js
│   ├── admin.js
│   ├── charts.js
│   └── utils.js
├── db/
│   ├── schema.sql
│   └── seed.sql
└── README.md
```

## Phase 2 — Database/data layer
Implement repository methods such as:
- `getFeaturedTours(limit)`
- `getTours(filters)`
- `getTourById(id)`
- `createTour(data)`
- `updateTour(id, data)`
- `deleteTour(id)`
- `getFlights(filters)`
- `getFlightById(id)`
- `createFlight(data)`
- `updateFlight(id, data)`
- `deleteFlight(id)`
- `getAirlines()`
- `createBooking(data)`
- `getDashboardStats()`

Keep UI code independent from raw SQL where possible.

## Phase 3 — Customer pages
Build Home first.
Then Flights.
Then Flight Detail.
Then Tours.
Then Tour Detail.
Then Cart.
Then Auth.

## Phase 4 — Admin
Build:
- Admin shell/sidebar.
- Dashboard.
- Tour list/form.
- Flight list/form.
- Profile.

## Phase 5 — Charts
Use Chart.js.
Bar chart:
- top 10 airlines by bookings.

Pie chart:
- countries by tour-customer distribution.

Make charts responsive and update from repository data.

## Phase 6 — QA
Test:
- navigation.
- filters.
- sorting.
- pagination.
- authentication.
- admin guard.
- CRUD.
- cart.
- checkout.
- responsive layout.
- invalid forms.
- empty data.
- image loading.

## Important implementation constraints
Do not:
- Introduce React/Vue/Angular unless explicitly requested.
- Add a backend.
- Add PHP.
- Add Node server.
- Put secrets in JavaScript.
- Fake an actual email being sent.
- Claim SQLite browser storage is equivalent to secure server-side persistence.

## CDN policy
External libraries are acceptable through CDN:
- Bootstrap only if useful.
- Chart.js.
- SQLite WASM/sql.js.

Do not add a large number of unnecessary libraries.

## Final README
Document:
- How to run the static site.
- SQLite/WASM approach.
- Demo accounts.
- Browser storage limitations.
- Email limitation.
- How to replace demo email with a real service later.
