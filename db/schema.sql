-- TravelViet SQLite Schema

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT,
  email TEXT,
  phone TEXT,
  country TEXT,
  role TEXT NOT NULL DEFAULT 'user',
  avatar_url TEXT,
  created_at TEXT,
  updated_at TEXT
);

CREATE TABLE IF NOT EXISTS airlines (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  code TEXT,
  logo_url TEXT,
  country TEXT,
  active INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS airports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  code TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  city TEXT,
  country TEXT
);

CREATE TABLE IF NOT EXISTS flights (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  airline_id INTEGER NOT NULL,
  flight_number TEXT NOT NULL,
  departure_airport_id INTEGER NOT NULL,
  arrival_airport_id INTEGER NOT NULL,
  departure_at TEXT NOT NULL,
  arrival_at TEXT NOT NULL,
  duration_minutes INTEGER,
  stops INTEGER DEFAULT 0,
  aircraft_type TEXT,
  trip_type TEXT NOT NULL,
  services_json TEXT,
  status TEXT DEFAULT 'scheduled',
  created_at TEXT,
  updated_at TEXT,
  FOREIGN KEY (airline_id) REFERENCES airlines(id),
  FOREIGN KEY (departure_airport_id) REFERENCES airports(id),
  FOREIGN KEY (arrival_airport_id) REFERENCES airports(id)
);

CREATE TABLE IF NOT EXISTS flight_fares (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  flight_id INTEGER NOT NULL,
  cabin TEXT NOT NULL,
  price REAL NOT NULL,
  currency TEXT DEFAULT 'VND',
  baggage TEXT,
  seat_selection INTEGER DEFAULT 0,
  meal INTEGER DEFAULT 0,
  FOREIGN KEY (flight_id) REFERENCES flights(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS tours (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  operator_name TEXT,
  thumbnail_url TEXT,
  departure_point TEXT,
  destination TEXT,
  departure_date TEXT,
  return_date TEXT,
  days INTEGER,
  nights INTEGER,
  airline_id INTEGER,
  flight_duration_minutes INTEGER,
  aircraft_type TEXT,
  price REAL,
  currency TEXT DEFAULT 'VND',
  services_json TEXT,
  description TEXT,
  featured INTEGER DEFAULT 0,
  created_at TEXT,
  updated_at TEXT,
  FOREIGN KEY (airline_id) REFERENCES airlines(id)
);

CREATE TABLE IF NOT EXISTS tour_itineraries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tour_id INTEGER NOT NULL,
  day_number INTEGER NOT NULL,
  title TEXT,
  description TEXT,
  FOREIGN KEY (tour_id) REFERENCES tours(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS bookings (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  booking_code TEXT UNIQUE NOT NULL,
  user_id INTEGER,
  customer_name TEXT NOT NULL,
  customer_email TEXT NOT NULL,
  customer_phone TEXT,
  country TEXT,
  notes TEXT,
  total_amount REAL,
  currency TEXT DEFAULT 'VND',
  status TEXT DEFAULT 'completed',
  created_at TEXT,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE IF NOT EXISTS booking_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  booking_id INTEGER NOT NULL,
  item_type TEXT NOT NULL,
  flight_id INTEGER,
  tour_id INTEGER,
  fare_id INTEGER,
  quantity INTEGER DEFAULT 1,
  unit_price REAL NOT NULL,
  metadata_json TEXT,
  FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE
);
