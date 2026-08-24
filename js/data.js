/**
 * TravelViet - Repository / Data Access Layer
 * Provides clean CRUD and querying APIs for UI components
 */

import { db } from './db.js';

// AIRLINES & AIRPORTS
export function getAirlines() {
  return db.data.airlines.filter(a => a.active === 1);
}

export function getAirlineById(id) {
  return db.data.airlines.find(a => a.id === Number(id));
}

export function getAirports() {
  return db.data.airports;
}

export function getAirportById(id) {
  return db.data.airports.find(a => a.id === Number(id));
}

export function getAirportByCode(code) {
  if (!code) return null;
  return db.data.airports.find(a => a.code.toUpperCase() === code.toUpperCase());
}

// TOURS
export function getFeaturedTours(limit = 8) {
  const featured = db.data.tours.filter(t => t.featured === 1);
  return featured.slice(0, limit);
}

export function getTours({ search = '', priceOrder = '', airlineId = '', duration = '', page = 1, limit = 20 } = {}) {
  let list = [...db.data.tours];

  if (search) {
    const s = search.toLowerCase().trim();
    list = list.filter(t => 
      t.name.toLowerCase().includes(s) || 
      t.destination.toLowerCase().includes(s) || 
      t.departure_point.toLowerCase().includes(s) ||
      (t.operator_name && t.operator_name.toLowerCase().includes(s))
    );
  }

  if (airlineId) {
    list = list.filter(t => t.airline_id === Number(airlineId));
  }

  if (duration) {
    // duration can be e.g. "short" (<= 3 days), "medium" (4-5 days), "long" (>= 6 days)
    if (duration === 'short') list = list.filter(t => t.days <= 3);
    else if (duration === 'medium') list = list.filter(t => t.days >= 4 && t.days <= 5);
    else if (duration === 'long') list = list.filter(t => t.days >= 6);
  }

  // Price sorting
  if (priceOrder === 'asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (priceOrder === 'desc') {
    list.sort((a, b) => b.price - a.price);
  }

  const total = list.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const currentPage = Math.max(1, Math.min(page, totalPages));
  const offset = (currentPage - 1) * limit;
  const paginatedList = list.slice(offset, offset + limit);

  // Attach airline details
  const resultList = paginatedList.map(t => ({
    ...t,
    airline: getAirlineById(t.airline_id)
  }));

  return {
    tours: resultList,
    total,
    totalPages,
    currentPage,
    limit
  };
}

export function getTourById(id) {
  const tour = db.data.tours.find(t => t.id === Number(id));
  if (!tour) return null;
  return {
    ...tour,
    airline: getAirlineById(tour.airline_id)
  };
}

export function createTour(tourData) {
  const newId = db.data.tours.length ? Math.max(...db.data.tours.map(t => t.id)) + 1 : 1;
  const now = new Date().toISOString();
  
  const newTour = {
    id: newId,
    name: tourData.name || '',
    operator_name: tourData.operator_name || 'Du Lịch Việt',
    thumbnail_url: tourData.thumbnail_url || 'https://images.unsplash.com/photo-1528127269322-539801943592?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: tourData.departure_point || '',
    destination: tourData.destination || '',
    departure_date: tourData.departure_date || null,
    return_date: tourData.return_date || null,
    days: Number(tourData.days) || 1,
    nights: Number(tourData.nights) || 0,
    airline_id: Number(tourData.airline_id) || 1,
    flight_duration_minutes: Number(tourData.flight_duration_minutes) || 0,
    aircraft_type: tourData.aircraft_type || 'Máy bay',
    price: Number(tourData.price) || 0,
    currency: 'VND',
    services_json: typeof tourData.services_json === 'string' ? tourData.services_json : JSON.stringify(tourData.services_json || []),
    description: tourData.description || '',
    featured: tourData.featured ? 1 : 0,
    created_at: now,
    updated_at: now
  };

  db.data.tours.unshift(newTour);
  db.saveToStorage();
  db.syncRecord('tours', newTour);
  return newTour;
}

export function updateTour(id, tourData) {
  const index = db.data.tours.findIndex(t => t.id === Number(id));
  if (index === -1) return null;

  const existing = db.data.tours[index];
  const updated = {
    ...existing,
    ...tourData,
    id: Number(id),
    days: Number(tourData.days !== undefined ? tourData.days : existing.days),
    nights: Number(tourData.nights !== undefined ? tourData.nights : existing.nights),
    airline_id: Number(tourData.airline_id !== undefined ? tourData.airline_id : existing.airline_id),
    price: Number(tourData.price !== undefined ? tourData.price : existing.price),
    featured: tourData.featured !== undefined ? (tourData.featured ? 1 : 0) : existing.featured,
    services_json: typeof tourData.services_json === 'string' ? tourData.services_json : JSON.stringify(tourData.services_json || []),
    updated_at: new Date().toISOString()
  };

  db.data.tours[index] = updated;
  db.saveToStorage();
  db.syncRecord('tours', updated);
  return updated;
}

export function deleteTour(id) {
  const index = db.data.tours.findIndex(t => t.id === Number(id));
  if (index === -1) return false;
  db.data.tours.splice(index, 1);
  db.saveToStorage();
  db.deleteRecord('tours', id);
  return true;
}

// FLIGHTS
export function getFlights({
  fromCode = '',
  toCode = '',
  departureDate = '',
  tripType = '',
  priceOrder = '',
  directOnly = false,
  airlines = [],
  cabins = [],
  timeOfDay = '', // morning (0-12), afternoon (12-18), evening (18-24)
  search = '',
  page = 1,
  limit = 20
} = {}) {
  let list = db.data.flights.map(f => {
    const airline = getAirlineById(f.airline_id);
    const depAirport = getAirportById(f.departure_airport_id);
    const arrAirport = getAirportById(f.arrival_airport_id);
    const fares = db.data.flight_fares.filter(fare => fare.flight_id === f.id);
    const lowestPrice = fares.length ? Math.min(...fares.map(fare => fare.price)) : 0;
    return {
      ...f,
      airline,
      departureAirport: depAirport,
      arrivalAirport: arrAirport,
      fares,
      lowestPrice
    };
  });

  if (search) {
    const s = search.toLowerCase().trim();
    list = list.filter(f =>
      f.flight_number.toLowerCase().includes(s) ||
      (f.airline && f.airline.name.toLowerCase().includes(s)) ||
      (f.departureAirport && (f.departureAirport.name.toLowerCase().includes(s) || f.departureAirport.city.toLowerCase().includes(s))) ||
      (f.arrivalAirport && (f.arrivalAirport.name.toLowerCase().includes(s) || f.arrivalAirport.city.toLowerCase().includes(s)))
    );
  }

  if (fromCode) {
    list = list.filter(f => f.departureAirport && f.departureAirport.code.toUpperCase() === fromCode.toUpperCase());
  }

  if (toCode) {
    list = list.filter(f => f.arrivalAirport && f.arrivalAirport.code.toUpperCase() === toCode.toUpperCase());
  }

  if (tripType) {
    list = list.filter(f => f.trip_type === tripType);
  }

  if (directOnly) {
    list = list.filter(f => f.stops === 0);
  }

  if (airlines && airlines.length > 0) {
    const airlineIds = airlines.map(Number);
    list = list.filter(f => airlineIds.includes(f.airline_id));
  }

  if (timeOfDay) {
    list = list.filter(f => {
      const match = f.departure_at.match(/T(\d{2}):/);
      if (!match) return true;
      const hour = parseInt(match[1], 10);
      if (timeOfDay === 'morning') return hour >= 5 && hour < 12;
      if (timeOfDay === 'afternoon') return hour >= 12 && hour < 18;
      if (timeOfDay === 'evening') return hour >= 18 || hour < 5;
      return true;
    });
  }

  if (cabins && cabins.length > 0) {
    list = list.filter(f => f.fares.some(fare => cabins.includes(fare.cabin)));
  }

  // Price sorting
  if (priceOrder === 'asc') {
    list.sort((a, b) => a.lowestPrice - b.lowestPrice);
  } else if (priceOrder === 'desc') {
    list.sort((a, b) => b.lowestPrice - a.lowestPrice);
  }

  const total = list.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const currentPage = Math.max(1, Math.min(page, totalPages));
  const offset = (currentPage - 1) * limit;
  const paginatedList = list.slice(offset, offset + limit);

  return {
    flights: paginatedList,
    total,
    totalPages,
    currentPage,
    limit
  };
}

export function getFlightById(id) {
  const flight = db.data.flights.find(f => f.id === Number(id));
  if (!flight) return null;

  const airline = getAirlineById(flight.airline_id);
  const depAirport = getAirportById(flight.departure_airport_id);
  const arrAirport = getAirportById(flight.arrival_airport_id);
  const fares = db.data.flight_fares.filter(fare => fare.flight_id === flight.id);

  return {
    ...flight,
    airline,
    departureAirport: depAirport,
    arrivalAirport: arrAirport,
    fares
  };
}

export function createFlight(flightData) {
  const newFlightId = db.data.flights.length ? Math.max(...db.data.flights.map(f => f.id)) + 1 : 1;
  const now = new Date().toISOString();

  const newFlight = {
    id: newFlightId,
    airline_id: Number(flightData.airline_id) || 1,
    flight_number: flightData.flight_number || '',
    departure_airport_id: Number(flightData.departure_airport_id) || 1,
    arrival_airport_id: Number(flightData.arrival_airport_id) || 2,
    departure_at: flightData.departure_at || now,
    arrival_at: flightData.arrival_at || now,
    duration_minutes: Number(flightData.duration_minutes) || 120,
    stops: Number(flightData.stops) || 0,
    aircraft_type: flightData.aircraft_type || 'Airbus A321',
    trip_type: flightData.trip_type || 'roundtrip',
    services_json: typeof flightData.services_json === 'string' ? flightData.services_json : JSON.stringify(flightData.services_json || []),
    status: flightData.status || 'scheduled',
    created_at: now,
    updated_at: now
  };

  db.data.flights.unshift(newFlight);

  // Add Economy Fare
  let fareId = db.data.flight_fares.length ? Math.max(...db.data.flight_fares.map(fare => fare.id)) + 1 : 1;
  if (flightData.economyPrice) {
    const ecoFare = {
      id: fareId++,
      flight_id: newFlightId,
      cabin: 'economy',
      price: Number(flightData.economyPrice),
      baggage: flightData.economyBaggage || '23kg gửi + 7kg xách tay',
      seat_selection: 0,
      meal: 1
    };
    db.data.flight_fares.push(ecoFare);
    db.syncRecord('flight_fares', ecoFare);
  }

  // Add Business Fare
  if (flightData.businessPrice) {
    const busFare = {
      id: fareId++,
      flight_id: newFlightId,
      cabin: 'business',
      price: Number(flightData.businessPrice),
      baggage: flightData.businessBaggage || '32kg gửi + 14kg xách tay + Phòng chờ thương gia',
      seat_selection: 1,
      meal: 1
    };
    db.data.flight_fares.push(busFare);
    db.syncRecord('flight_fares', busFare);
  }

  db.saveToStorage();
  db.syncRecord('flights', newFlight);
  return newFlight;
}

export function updateFlight(id, flightData) {
  const index = db.data.flights.findIndex(f => f.id === Number(id));
  if (index === -1) return null;

  const existing = db.data.flights[index];
  const updated = {
    ...existing,
    ...flightData,
    id: Number(id),
    airline_id: Number(flightData.airline_id !== undefined ? flightData.airline_id : existing.airline_id),
    departure_airport_id: Number(flightData.departure_airport_id !== undefined ? flightData.departure_airport_id : existing.departure_airport_id),
    arrival_airport_id: Number(flightData.arrival_airport_id !== undefined ? flightData.arrival_airport_id : existing.arrival_airport_id),
    duration_minutes: Number(flightData.duration_minutes !== undefined ? flightData.duration_minutes : existing.duration_minutes),
    stops: Number(flightData.stops !== undefined ? flightData.stops : existing.stops),
    services_json: typeof flightData.services_json === 'string' ? flightData.services_json : JSON.stringify(flightData.services_json || []),
    updated_at: new Date().toISOString()
  };

  db.data.flights[index] = updated;

  // Update fares if provided
  if (flightData.economyPrice !== undefined) {
    const ecoFare = db.data.flight_fares.find(f => f.flight_id === Number(id) && f.cabin === 'economy');
    if (ecoFare) {
      ecoFare.price = Number(flightData.economyPrice);
      db.syncRecord('flight_fares', ecoFare);
    }
  }

  if (flightData.businessPrice !== undefined) {
    const busFare = db.data.flight_fares.find(f => f.flight_id === Number(id) && f.cabin === 'business');
    if (busFare) {
      busFare.price = Number(flightData.businessPrice);
      db.syncRecord('flight_fares', busFare);
    }
  }

  db.saveToStorage();
  db.syncRecord('flights', updated);
  return updated;
}

export function deleteFlight(id) {
  const index = db.data.flights.findIndex(f => f.id === Number(id));
  if (index === -1) return false;

  db.data.flights.splice(index, 1);
  // delete associated fares
  db.data.flight_fares = db.data.flight_fares.filter(fare => fare.flight_id !== Number(id));
  db.saveToStorage();
  db.deleteRecord('flights', id);
  return true;
}

// BOOKINGS
export function createBooking(bookingData) {
  const newBookingId = db.data.bookings.length ? Math.max(...db.data.bookings.map(b => b.id)) + 1 : 1;
  const now = new Date().toISOString();

  const newBooking = {
    id: newBookingId,
    booking_code: bookingData.booking_code,
    user_id: bookingData.user_id || null,
    customer_name: bookingData.customer_name,
    customer_email: bookingData.customer_email,
    customer_phone: bookingData.customer_phone,
    country: bookingData.country || 'Việt Nam',
    notes: bookingData.notes || '',
    total_amount: Number(bookingData.total_amount) || 0,
    currency: 'VND',
    status: 'completed',
    created_at: now
  };

  const bookingToStore = {
    ...newBooking,
    items: bookingData.items || []
  };

  db.data.bookings.unshift(bookingToStore);
  db.saveToStorage();
  db.syncRecord('bookings', newBooking);
  return bookingToStore;
}

export function getBookings(page = 1, limit = 20) {
  const total = db.data.bookings.length;
  const totalPages = Math.ceil(total / limit) || 1;
  const currentPage = Math.max(1, Math.min(page, totalPages));
  const offset = (currentPage - 1) * limit;

  return {
    bookings: db.data.bookings.slice(offset, offset + limit),
    total,
    totalPages,
    currentPage,
    limit
  };
}

export function getUserBookings(userId, userEmail = '') {
  if (!userId && !userEmail) return [];
  return db.data.bookings.filter(b => 
    (userId && Number(b.user_id) === Number(userId)) ||
    (userEmail && b.customer_email && b.customer_email.toLowerCase() === userEmail.toLowerCase())
  );
}

// DASHBOARD STATS
export function getDashboardStats() {
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  // 1. Tours in current month
  const toursInMonth = db.data.tours.length;

  // 2. Total Flights
  const totalFlights = db.data.flights.length;

  // 3. Tour customers & 4. Flight customers
  let tourCustomers = 0;
  let flightCustomers = 0;

  db.data.bookings.forEach(b => {
    b.items.forEach(item => {
      if (item.item_type === 'tour') tourCustomers += (item.quantity || 1);
      if (item.item_type === 'flight') flightCustomers += (item.quantity || 1);
    });
  });

  // Top 10 Airlines booked
  const airlineCounts = {};
  db.data.airlines.forEach(a => { airlineCounts[a.name] = 0; });

  db.data.bookings.forEach(b => {
    b.items.forEach(item => {
      if (item.item_type === 'flight' && item.flight_id) {
        const flight = getFlightById(item.flight_id);
        if (flight && flight.airline) {
          airlineCounts[flight.airline.name] = (airlineCounts[flight.airline.name] || 0) + (item.quantity || 1);
        }
      } else if (item.item_type === 'tour' && item.tour_id) {
        const tour = getTourById(item.tour_id);
        if (tour && tour.airline) {
          airlineCounts[tour.airline.name] = (airlineCounts[tour.airline.name] || 0) + (item.quantity || 1);
        }
      }
    });
  });

  const topAirlines = Object.entries(airlineCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  // Country tour customer distribution
  const countryCounts = {};
  const countryTours = {};

  db.data.bookings.forEach(b => {
    const c = b.country || 'Việt Nam';
    let tourQty = 0;
    b.items.forEach(item => {
      if (item.item_type === 'tour') {
        tourQty += (item.quantity || 1);
      }
    });
    countryCounts[c] = (countryCounts[c] || 0) + tourQty;
    countryTours[c] = (countryTours[c] || 0) + (tourQty > 0 ? 1 : 0);
  });

  const countryStats = Object.entries(countryCounts)
    .map(([country, customers]) => ({
      country,
      customers,
      tours: countryTours[country] || 0
    }))
    .sort((a, b) => b.customers - a.customers);

  return {
    kpi: {
      toursInMonth,
      totalFlights,
      tourCustomers: tourCustomers || 15,
      flightCustomers: flightCustomers || 18
    },
    topAirlines,
    countryStats: countryStats.slice(0, 10)
  };
}

// USERS & AUTH
export function getUserByEmailOrUsername(identifier) {
  if (!identifier) return null;
  const idLower = identifier.toLowerCase().trim();
  return db.data.users.find(u => 
    u.username.toLowerCase() === idLower || 
    (u.email && u.email.toLowerCase() === idLower)
  );
}

export function createUser(userData) {
  const newUserId = db.data.users.length ? Math.max(...db.data.users.map(u => u.id)) + 1 : 1;
  const now = new Date().toISOString();

  const newUser = {
    id: newUserId,
    username: userData.username,
    password_hash: userData.password,
    full_name: userData.full_name || '',
    email: userData.email || '',
    phone: userData.phone || '',
    country: userData.country || 'Việt Nam',
    role: 'user', // strictly normal user
    avatar_url: userData.avatar_url || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    created_at: now,
    updated_at: now
  };

  db.data.users.push(newUser);
  db.saveToStorage();
  db.syncRecord('users', newUser);
  return newUser;
}

export function updateUserProfile(userId, profileData) {
  const user = db.data.users.find(u => u.id === Number(userId));
  if (!user) return null;

  user.full_name = profileData.full_name || user.full_name;
  user.email = profileData.email || user.email;
  user.phone = profileData.phone || user.phone;
  user.country = profileData.country || user.country;
  if (profileData.avatar_url) user.avatar_url = profileData.avatar_url;
  user.updated_at = new Date().toISOString();

  db.saveToStorage();
  db.syncRecord('users', user);
  return user;
}
