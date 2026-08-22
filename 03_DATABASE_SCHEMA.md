# TravelViet — SQLite Database Specification

## Important
The project has no traditional backend. SQLite is therefore used client-side through a browser-compatible SQLite/WebAssembly layer or an abstraction with a LocalStorage fallback.

Do not expose database credentials because there are none in this frontend-only demo.

## Tables

### users
Fields:
- `id` INTEGER PRIMARY KEY
- `username` TEXT UNIQUE NOT NULL
- `password_hash` TEXT NOT NULL
- `full_name` TEXT
- `email` TEXT
- `phone` TEXT
- `country` TEXT
- `role` TEXT NOT NULL DEFAULT 'user'
- `avatar_url` TEXT
- `created_at` TEXT
- `updated_at` TEXT

Allowed roles:
- `admin`
- `user`

### airlines
- `id` INTEGER PRIMARY KEY
- `name` TEXT NOT NULL
- `code` TEXT
- `logo_url` TEXT
- `country` TEXT
- `active` INTEGER DEFAULT 1

### airports
- `id` INTEGER PRIMARY KEY
- `code` TEXT UNIQUE NOT NULL
- `name` TEXT NOT NULL
- `city` TEXT
- `country` TEXT

### flights
- `id` INTEGER PRIMARY KEY
- `airline_id` INTEGER NOT NULL
- `flight_number` TEXT NOT NULL
- `departure_airport_id` INTEGER NOT NULL
- `arrival_airport_id` INTEGER NOT NULL
- `departure_at` TEXT NOT NULL
- `arrival_at` TEXT NOT NULL
- `duration_minutes` INTEGER
- `stops` INTEGER DEFAULT 0
- `aircraft_type` TEXT
- `trip_type` TEXT NOT NULL
- `services_json` TEXT
- `status` TEXT DEFAULT 'scheduled'
- `created_at` TEXT
- `updated_at` TEXT

### flight_fares
- `id` INTEGER PRIMARY KEY
- `flight_id` INTEGER NOT NULL
- `cabin` TEXT NOT NULL
- `price` REAL NOT NULL
- `currency` TEXT DEFAULT 'VND'
- `baggage` TEXT
- `seat_selection` INTEGER DEFAULT 0
- `meal` INTEGER DEFAULT 0

Cabins:
- `economy`
- `business`

### tours
- `id` INTEGER PRIMARY KEY
- `name` TEXT NOT NULL
- `operator_name` TEXT
- `thumbnail_url` TEXT
- `departure_point` TEXT
- `destination` TEXT
- `departure_date` TEXT
- `return_date` TEXT
- `days` INTEGER
- `nights` INTEGER
- `airline_id` INTEGER
- `flight_duration_minutes` INTEGER
- `aircraft_type` TEXT
- `price` REAL
- `currency` TEXT DEFAULT 'VND'
- `services_json` TEXT
- `description` TEXT
- `featured` INTEGER DEFAULT 0
- `created_at` TEXT
- `updated_at` TEXT

### tour_itineraries
- `id` INTEGER PRIMARY KEY
- `tour_id` INTEGER NOT NULL
- `day_number` INTEGER NOT NULL
- `title` TEXT
- `description` TEXT

### bookings
- `id` INTEGER PRIMARY KEY
- `booking_code` TEXT UNIQUE NOT NULL
- `user_id` INTEGER
- `customer_name` TEXT NOT NULL
- `customer_email` TEXT NOT NULL
- `customer_phone` TEXT
- `country` TEXT
- `notes` TEXT
- `total_amount` REAL
- `currency` TEXT DEFAULT 'VND'
- `status` TEXT DEFAULT 'completed'
- `created_at` TEXT

### booking_items
- `id` INTEGER PRIMARY KEY
- `booking_id` INTEGER NOT NULL
- `item_type` TEXT NOT NULL
- `flight_id` INTEGER
- `tour_id` INTEGER
- `fare_id` INTEGER
- `quantity` INTEGER DEFAULT 1
- `unit_price` REAL NOT NULL
- `metadata_json` TEXT

## Relationships
- airlines 1:N flights
- airports 1:N departure/arrival flights
- flights 1:N flight_fares
- airlines 1:N tours
- tours 1:N tour_itineraries
- users 1:N bookings
- bookings 1:N booking_items
- booking_items may reference one flight or one tour.

## Seed data
Seed:
- At least 8 airlines.
- At least 30 flights.
- At least 24 tours so pagination can be tested.
- At least 10 countries represented in booking demo data.
- Both requested demo users.

## Data rules
Prices are stored as numeric values, not formatted strings.
Dates/times use ISO-style strings.
Store UTC when possible and format for Vietnam locale in the UI.

## Security note
Client-side demo passwords are not secure. If password hashing is implemented, use Web Crypto API for demo-level hashing. Do not claim client-side hashing makes this production authentication secure.
