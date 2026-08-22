# TravelViet — Page and Component Specification

## Shared components

Create reusable:
- Header.
- Footer.
- Breadcrumb.
- Search form.
- Flight card.
- Tour card.
- Airline card.
- Filter sidebar.
- Pagination.
- Price formatter.
- Date/time formatter.
- Toast notification.
- Modal confirmation.
- Loading skeleton.
- Empty state.
- Auth guard.
- Admin sidebar.

## `index.html`
Sections in order:
1. Header.
2. Hero + flight search.
3. Featured tours — exactly 8.
4. Popular airlines.
5. Travel inspiration / benefits.
6. CTA.
7. Footer.

## `flights.html`
Layout:
- Header.
- Breadcrumb.
- Search summary.
- Main content.
  - Left: filter sidebar.
  - Right: results.
- Pagination.
- Footer.

Preserve query parameters when users modify filters.

## `flight-detail.html`
Sections:
- Breadcrumb.
- Flight overview.
- Route timeline.
- Airline/aircraft information.
- Fare selection.
- Services.
- Booking summary.
- Add to cart.

## `tours.html`
Layout:
- Header.
- Breadcrumb.
- Filter sidebar.
- Tour results.
- Pagination.
- Footer.

## `tour-detail.html`
Sections:
- Hero image.
- Tour summary.
- Route/flight information.
- Itinerary timeline.
- Included services.
- Exclusions.
- Price.
- Add to cart.

## `cart.html`
Sections:
- Cart items.
- Price summary.
- Customer information form.
- Booking button.
- Completion state.

If cart is empty, show:
`Giỏ hàng của bạn đang trống`.

## Authentication pages
### Login
Fields:
- Username/email.
- Password.
- Remember me.
- Login.
- Forgot password.
- Register.

### Register
Fields:
- Username.
- Email.
- Password.
- Confirm password.
- Full name.
- Phone.
- Country.

### Forgot Password
Fields:
- Email/username.
- Submit.
Then show demo instructions rather than claiming an actual email was sent.

## Admin dashboard
- Sidebar.
- Header.
- 4 KPI cards.
- Bar chart.
- Pie chart.
- Country table.
- Recent bookings if useful.

## Admin tours
Columns:
- ID.
- Thumbnail.
- Tour.
- Operator.
- Destination.
- Departure date.
- Price.
- Featured.
- Status.
- Actions.

## Admin flights
Columns:
- ID.
- Airline.
- Flight number.
- Route.
- Departure.
- Arrival.
- Duration.
- Price range.
- Status.
- Actions.

## Forms
Tour create/edit:
- Name.
- Operator.
- Thumbnail.
- Departure point.
- Destination.
- Dates.
- Days/nights.
- Airline.
- Flight duration.
- Aircraft.
- Price.
- Services.
- Description.
- Featured.
- Itinerary builder.

Flight create/edit:
- Airline.
- Flight number.
- Departure airport.
- Arrival airport.
- Departure time.
- Arrival time.
- Stops.
- Aircraft.
- Trip type.
- Services.
- Fare prices for Economy/Business.
