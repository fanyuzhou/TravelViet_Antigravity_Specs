# TravelViet — Product Requirements

## Goal
Create a polished Vietnamese travel website where visitors can discover flights and tours, inspect details, add selections to a cart, and complete a demo booking flow.

## Home page

### Flight search
Create a prominent search card containing:
- Departure date.
- Return date when round-trip is selected.
- Departure location/airport.
- Destination location/airport.
- Trip type:
  - Round trip.
  - One way.
- Search button.

When the user clicks **Tìm Kiếm**, navigate to `flights.html` and carry the search criteria through URL query parameters.

Example:
`flights.html?from=SGN&to=HAN&departure=2026-09-10&return=2026-09-15&type=roundtrip`

### Featured tours
Display exactly 8 featured tours.
Each card:
- Thumbnail ratio 600x400.
- Tour operator.
- Tour title.
- Number of days/nights.
- Departure information.
- Price.
- CTA.

Clicking a card opens `tour-detail.html?id=<tourId>`.

### Airline section
Display airline logos such as:
- VietJet Air.
- Vietnam Airlines.
- Singapore Airlines.
- Bamboo Airways.
- Thai Airways.
- Emirates.
- Qatar Airways.
- Cathay Pacific.

Clicking an airline navigates to `flights.html?airline=<airlineId>`.

## Flights page

### Left filters
- Price ascending.
- Price descending.
- Round trip.
- One way.
- Direct flight.
- Multi-city.
- Airlines.
- Departure time.
- Cabin:
  - Economy.
  - Business.

Filters must update visible results without a full page reload.

### Right results
Each flight result should show:
- Airline/logo.
- Flight number.
- Departure airport/date/time.
- Arrival airport/date/time.
- Flight duration.
- Stops.
- Aircraft.
- Service/cabin.
- Price.
- Select button.

Clicking a result opens `flight-detail.html?id=<flightId>`.

## Flight detail

Show:
- Departure.
- Destination.
- Departure/arrival time.
- Flight duration.
- Airline.
- Flight number.
- Aircraft type, e.g. Boeing/Airbus.
- Baggage/services.
- Fare options:
  - Economy.
  - Business.

Selecting a fare and clicking **Chọn chuyến bay** adds the item to cart.

## Tours page

### Left filters
- Price ascending.
- Price descending.
- Airline.
- Departure time.

### Right results
Each tour should show:
- Tour image.
- Tour name.
- Operator.
- Departure point.
- Destination.
- Departure date.
- Flight duration.
- Airline.
- Price.
- Included services.
- Select button.

Clicking a tour opens `tour-detail.html?id=<tourId>`.

## Tour detail

Show:
- Departure point.
- Destination.
- Travel dates.
- Airline.
- Flight information.
- Aircraft type.
- Detailed itinerary by day.
- Included services.
- Exclusions.
- Price.
- Select tour button.

Selecting the tour adds it to cart.

## Cart

Display:
- Selected flights.
- Selected tours.
- Item quantity where applicable.
- Unit price.
- Total price.
- Remove item.
- Clear cart.

Customer information:
- Full name.
- Email.
- Phone.
- Country.
- Notes.

Clicking **Đăng ký**:
1. Validate fields.
2. Create a local/demo booking.
3. Clear or preserve cart according to the confirmation flow.
4. Show completion notification.
5. Show booking reference.
6. Provide a `mailto:` confirmation action.
7. Keep a future email-service integration placeholder.

## Authentication

Pages:
- Login.
- Register.
- Forgot Password.

Username rules:
- 5–15 characters.
- No special characters.
- Recommended regex: `^[A-Za-z0-9]{5,15}$`

Password:
- 5–15 characters.

For demo accounts, allow email-style usernames because the requested credentials are email addresses. Document this exception in validation logic or use `email` as the login identifier.

Roles:
- `admin`
- `user`

Admin-only navigation must not be displayed to normal users.

## Admin

Sidebar:
- Dashboard
- Tours
  - Manage Tours
  - Create Tour
- Flights
  - Manage Flights
  - Create Flight
- Profile

### Dashboard cards
Four KPI cards:
1. Number of tours in current month.
2. Number of flights.
3. Number of customers booking tours.
4. Number of customers booking flights.

### Charts
- Bar chart: top 10 most-booked airlines.
- Pie chart: distribution of countries with tour customers.

Use Chart.js via CDN unless a no-dependency implementation is specifically preferred.

### Country table
Top 10 countries:
- Country.
- Number of tours.
- Number of customers.

### Tours table
- 20 tours/page.
- Pagination.
- Search.
- Sort.
- Create.
- Edit.
- Delete with confirmation.

### Flights table
- 20 flights/page.
- Pagination.
- Search.
- Sort.
- Create.
- Edit.
- Delete with confirmation.

### Profile
Display/edit:
- Name.
- Email.
- Phone.
- Role.
- Avatar.
- Basic account information.
