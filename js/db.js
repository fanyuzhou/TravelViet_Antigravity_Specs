/**
 * TravelViet - Database & Storage Adapter
 * Connects to Supabase Cloud Database with LocalStorage demo persistence fallback
 */

import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';

const SUPABASE_URL = 'https://ggcbbafavwdvynlgwtvp.supabase.co';
const SUPABASE_KEY = 'sb_publishable_uKqMv1im1ejvpAc6h2rGlw_r-sM4YH6';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

const STORAGE_KEY = 'TRAVELVIET_DB_STORE_V1';

// Seed raw data arrays directly to ensure fast, reliable bootstrap in any browser environment
const SEED_AIRPORTS = [
  { id: 1, code: 'SGN', name: 'Sân bay Quốc tế Tân Sơn Nhất', city: 'Hồ Chí Minh', country: 'Việt Nam' },
  { id: 2, code: 'HAN', name: 'Sân bay Quốc tế Nội Bài', city: 'Hà Nội', country: 'Việt Nam' },
  { id: 3, code: 'DAD', name: 'Sân bay Quốc tế Đà Nẵng', city: 'Đà Nẵng', country: 'Việt Nam' },
  { id: 4, code: 'CXR', name: 'Sân bay Quốc tế Cam Ranh', city: 'Nha Trang', country: 'Việt Nam' },
  { id: 5, code: 'PQC', name: 'Sân bay Quốc tế Phú Quốc', city: 'Phú Quốc', country: 'Việt Nam' },
  { id: 6, code: 'SIN', name: 'Sân bay Quốc tế Changi', city: 'Singapore', country: 'Singapore' },
  { id: 7, code: 'BKK', name: 'Sân bay Quốc tế Suvarnabhumi', city: 'Bangkok', country: 'Thái Lan' },
  { id: 8, code: 'KUL', name: 'Sân bay Quốc tế Kuala Lumpur', city: 'Kuala Lumpur', country: 'Malaysia' },
  { id: 9, code: 'NRT', name: 'Sân bay Quốc tế Narita', city: 'Tokyo', country: 'Nhật Bản' },
  { id: 10, code: 'ICN', name: 'Sân bay Quốc tế Incheon', city: 'Seoul', country: 'Hàn Quốc' },
  { id: 11, code: 'CDG', name: 'Sân bay Quốc tế Charles de Gaulle', city: 'Paris', country: 'Pháp' },
  { id: 12, code: 'DXB', name: 'Sân bay Quốc tế Dubai', city: 'Dubai', country: 'UAE' }
];

const SEED_AIRLINES = [
  { id: 1, name: 'Vietnam Airlines', code: 'VN', logo_url: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=100&auto=format&fit=crop&q=80', country: 'Việt Nam', active: 1 },
  { id: 2, name: 'VietJet Air', code: 'VJ', logo_url: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=100&auto=format&fit=crop&q=80', country: 'Việt Nam', active: 1 },
  { id: 3, name: 'Bamboo Airways', code: 'QH', logo_url: 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=100&auto=format&fit=crop&q=80', country: 'Việt Nam', active: 1 },
  { id: 4, name: 'Pacific Airlines', code: 'BL', logo_url: 'https://images.unsplash.com/photo-1508873696983-2df5293cb32b?w=100&auto=format&fit=crop&q=80', country: 'Việt Nam', active: 1 },
  { id: 5, name: 'Singapore Airlines', code: 'SQ', logo_url: 'https://images.unsplash.com/photo-1520437358207-323b43b50729?w=100&auto=format&fit=crop&q=80', country: 'Singapore', active: 1 },
  { id: 6, name: 'Thai Airways', code: 'TG', logo_url: 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?w=100&auto=format&fit=crop&q=80', country: 'Thái Lan', active: 1 },
  { id: 7, name: 'Emirates', code: 'EK', logo_url: 'https://images.unsplash.com/photo-1517479149777-5f3b1511d5ad?w=100&auto=format&fit=crop&q=80', country: 'UAE', active: 1 },
  { id: 8, name: 'Qatar Airways', code: 'QR', logo_url: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=100&auto=format&fit=crop&q=80', country: 'Qatar', active: 1 },
  { id: 9, name: 'Cathay Pacific', code: 'CX', logo_url: 'https://images.unsplash.com/photo-1512753360435-329c4535a9a7?w=100&auto=format&fit=crop&q=80', country: 'Hong Kong', active: 1 },
  { id: 10, name: 'AirAsia', code: 'AK', logo_url: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=100&auto=format&fit=crop&q=80', country: 'Malaysia', active: 1 }
];

const SEED_USERS = [
  {
    id: 1,
    username: 'admin@travel.com',
    password_hash: 'Admin123!',
    full_name: 'Quản Trị Viên TravelViet',
    email: 'admin@travel.com',
    phone: '0901234567',
    country: 'Việt Nam',
    role: 'admin',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    created_at: '2026-01-01T08:00:00Z',
    updated_at: '2026-01-01T08:00:00Z'
  },
  {
    id: 2,
    username: 'user@travel.com',
    password_hash: 'User123!',
    full_name: 'Nguyễn Văn Du Khách',
    email: 'user@travel.com',
    phone: '0987654321',
    country: 'Việt Nam',
    role: 'user',
    avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    created_at: '2026-01-02T09:00:00Z',
    updated_at: '2026-01-02T09:00:00Z'
  }
];

const SEED_FLIGHTS = [
  { id: 1, airline_id: 1, flight_number: 'VN-210', departure_airport_id: 1, arrival_airport_id: 2, departure_at: '2026-09-10T06:00:00', arrival_at: '2026-09-10T08:15:00', duration_minutes: 135, stops: 0, aircraft_type: 'Airbus A350-900', trip_type: 'roundtrip', services_json: '["Suất ăn nóng", "Hành lý 23kg", "Màn hình giải trí"]', status: 'scheduled' },
  { id: 2, airline_id: 2, flight_number: 'VJ-124', departure_airport_id: 1, arrival_airport_id: 2, departure_at: '2026-09-10T07:30:00', arrival_at: '2026-09-10T09:40:00', duration_minutes: 130, stops: 0, aircraft_type: 'Airbus A321neo', trip_type: 'roundtrip', services_json: '["Hành lý xách tay 7kg", "Nước uống"]', status: 'scheduled' },
  { id: 3, airline_id: 3, flight_number: 'QH-202', departure_airport_id: 1, arrival_airport_id: 2, departure_at: '2026-09-10T09:15:00', arrival_at: '2026-09-10T11:25:00', duration_minutes: 130, stops: 0, aircraft_type: 'Boeing 787-9', trip_type: 'roundtrip', services_json: '["Suất ăn nhẹ", "Hành lý 20kg", "Cổng sạc USB"]', status: 'scheduled' },
  { id: 4, airline_id: 1, flight_number: 'VN-244', departure_airport_id: 1, arrival_airport_id: 2, departure_at: '2026-09-10T13:30:00', arrival_at: '2026-09-10T15:45:00', duration_minutes: 135, stops: 0, aircraft_type: 'Boeing 787-10', trip_type: 'oneway', services_json: '["Suất ăn nóng", "Hành lý 23kg", "Wifi trên máy bay"]', status: 'scheduled' },
  { id: 5, airline_id: 2, flight_number: 'VJ-156', departure_airport_id: 1, arrival_airport_id: 2, departure_at: '2026-09-10T18:45:00', arrival_at: '2026-09-10T20:55:00', duration_minutes: 130, stops: 0, aircraft_type: 'Airbus A320', trip_type: 'oneway', services_json: '["Hành lý xách tay 7kg"]', status: 'scheduled' },
  { id: 6, airline_id: 4, flight_number: 'BL-780', departure_airport_id: 1, arrival_airport_id: 2, departure_at: '2026-09-10T21:00:00', arrival_at: '2026-09-10T23:10:00', duration_minutes: 130, stops: 0, aircraft_type: 'Airbus A320', trip_type: 'oneway', services_json: '["Hành lý xách tay 7kg"]', status: 'scheduled' },
  { id: 7, airline_id: 1, flight_number: 'VN-112', departure_airport_id: 1, arrival_airport_id: 3, departure_at: '2026-09-11T08:00:00', arrival_at: '2026-09-11T09:25:00', duration_minutes: 85, stops: 0, aircraft_type: 'Airbus A321', trip_type: 'roundtrip', services_json: '["Suất ăn nhẹ", "Hành lý 23kg"]', status: 'scheduled' },
  { id: 8, airline_id: 2, flight_number: 'VJ-628', departure_airport_id: 1, arrival_airport_id: 3, departure_at: '2026-09-11T10:30:00', arrival_at: '2026-09-11T11:50:00', duration_minutes: 80, stops: 0, aircraft_type: 'Airbus A321neo', trip_type: 'roundtrip', services_json: '["Hành lý 7kg"]', status: 'scheduled' },
  { id: 9, airline_id: 3, flight_number: 'QH-154', departure_airport_id: 1, arrival_airport_id: 3, departure_at: '2026-09-11T15:00:00', arrival_at: '2026-09-11T16:20:00', duration_minutes: 80, stops: 0, aircraft_type: 'Airbus A320', trip_type: 'oneway', services_json: '["Nước uống", "Hành lý 20kg"]', status: 'scheduled' },
  { id: 10, airline_id: 1, flight_number: 'VN-182', departure_airport_id: 1, arrival_airport_id: 5, departure_at: '2026-09-12T07:15:00', arrival_at: '2026-09-12T08:20:00', duration_minutes: 65, stops: 0, aircraft_type: 'ATR 72-600', trip_type: 'roundtrip', services_json: '["Nước uống", "Hành lý 23kg"]', status: 'scheduled' },
  { id: 11, airline_id: 2, flight_number: 'VJ-322', departure_airport_id: 1, arrival_airport_id: 5, departure_at: '2026-09-12T11:45:00', arrival_at: '2026-09-12T12:45:00', duration_minutes: 60, stops: 0, aircraft_type: 'Airbus A320', trip_type: 'roundtrip', services_json: '["Hành lý 7kg"]', status: 'scheduled' },
  { id: 12, airline_id: 3, flight_number: 'QH-302', departure_airport_id: 1, arrival_airport_id: 4, departure_at: '2026-09-12T09:00:00', arrival_at: '2026-09-12T10:10:00', duration_minutes: 70, stops: 0, aircraft_type: 'Airbus A320', trip_type: 'oneway', services_json: '["Hành lý 20kg"]', status: 'scheduled' },
  { id: 13, airline_id: 5, flight_number: 'SQ-178', departure_airport_id: 1, arrival_airport_id: 6, departure_at: '2026-09-15T09:00:00', arrival_at: '2026-09-15T12:10:00', duration_minutes: 130, stops: 0, aircraft_type: 'Boeing 787-10', trip_type: 'roundtrip', services_json: '["Suất ăn quốc tế cao cấp", "Hành lý 30kg", "KrisWorld HD"]', status: 'scheduled' },
  { id: 14, airline_id: 2, flight_number: 'VJ-811', departure_airport_id: 1, arrival_airport_id: 6, departure_at: '2026-09-15T14:15:00', arrival_at: '2026-09-15T17:25:00', duration_minutes: 130, stops: 0, aircraft_type: 'Airbus A321', trip_type: 'roundtrip', services_json: '["Hành lý xách tay 7kg"]', status: 'scheduled' },
  { id: 15, airline_id: 6, flight_number: 'TG-550', departure_airport_id: 1, arrival_airport_id: 7, departure_at: '2026-09-16T10:15:00', arrival_at: '2026-09-16T11:45:00', duration_minutes: 90, stops: 0, aircraft_type: 'Airbus A350-900', trip_type: 'roundtrip', services_json: '["Suất ăn Thái Lan", "Hành lý 30kg"]', status: 'scheduled' },
  { id: 16, airline_id: 10, flight_number: 'AK-523', departure_airport_id: 1, arrival_airport_id: 8, departure_at: '2026-09-16T13:20:00', arrival_at: '2026-09-16T16:15:00', duration_minutes: 115, stops: 0, aircraft_type: 'Airbus A320', trip_type: 'oneway', services_json: '["Hành lý 7kg", "Cổng sạc"]', status: 'scheduled' },
  { id: 17, airline_id: 1, flight_number: 'VN-300', departure_airport_id: 2, arrival_airport_id: 9, departure_at: '2026-09-20T00:30:00', arrival_at: '2026-09-20T07:45:00', duration_minutes: 315, stops: 0, aircraft_type: 'Boeing 787-9', trip_type: 'roundtrip', services_json: '["2 bữa ăn nóng", "Hành lý 2 kiện 23kg"]', status: 'scheduled' },
  { id: 18, airline_id: 9, flight_number: 'CX-764', departure_airport_id: 1, arrival_airport_id: 9, departure_at: '2026-09-20T06:10:00', arrival_at: '2026-09-20T15:30:00', duration_minutes: 440, stops: 1, aircraft_type: 'Airbus A350-1000', trip_type: 'roundtrip', services_json: '["Quá cảnh Hong Kong", "Suất ăn cao cấp", "Hành lý 30kg"]', status: 'scheduled' },
  { id: 19, airline_id: 1, flight_number: 'VN-414', departure_airport_id: 2, arrival_airport_id: 10, departure_at: '2026-09-21T10:25:00', arrival_at: '2026-09-21T16:40:00', duration_minutes: 255, stops: 0, aircraft_type: 'Airbus A350-900', trip_type: 'roundtrip', services_json: '["Bữa ăn Hàn-Việt", "Hành lý 23kg"]', status: 'scheduled' },
  { id: 20, airline_id: 2, flight_number: 'VJ-960', departure_airport_id: 3, arrival_airport_id: 10, departure_at: '2026-09-21T23:45:00', arrival_at: '2026-09-22T06:00:00', duration_minutes: 255, stops: 0, aircraft_type: 'Airbus A321neo', trip_type: 'roundtrip', services_json: '["Hành lý xách tay 7kg"]', status: 'scheduled' },
  { id: 21, airline_id: 7, flight_number: 'EK-393', departure_airport_id: 1, arrival_airport_id: 12, departure_at: '2026-09-25T23:55:00', arrival_at: '2026-09-26T04:20:00', duration_minutes: 445, stops: 0, aircraft_type: 'Boeing 777-300ER', trip_type: 'roundtrip', services_json: '["Giải trí ice 6500 kênh", "Suất ăn 5 sao", "Hành lý 35kg"]', status: 'scheduled' },
  { id: 22, airline_id: 8, flight_number: 'QR-971', departure_airport_id: 2, arrival_airport_id: 12, departure_at: '2026-09-25T19:30:00', arrival_at: '2026-09-26T03:45:00', duration_minutes: 495, stops: 1, aircraft_type: 'Airbus A350-900', trip_type: 'roundtrip', services_json: '["Quá cảnh Doha", "Dịch vụ 5 sao", "Hành lý 30kg"]', status: 'scheduled' },
  { id: 23, airline_id: 1, flight_number: 'VN-019', departure_airport_id: 2, arrival_airport_id: 11, departure_at: '2026-09-28T23:15:00', arrival_at: '2026-09-29T07:00:00', duration_minutes: 705, stops: 0, aircraft_type: 'Boeing 787-9', trip_type: 'roundtrip', services_json: '["Bay thẳng Paris", "2 Bữa ăn nóng", "Hành lý 2 kiện 23kg"]', status: 'scheduled' },
  { id: 24, airline_id: 7, flight_number: 'EK-075', departure_airport_id: 1, arrival_airport_id: 11, departure_at: '2026-09-28T20:50:00', arrival_at: '2026-09-29T09:30:00', duration_minutes: 940, stops: 1, aircraft_type: 'Airbus A380-800', trip_type: 'roundtrip', services_json: '["Quá cảnh Dubai", "Máy bay 2 tầng A380", "Hành lý 35kg"]', status: 'scheduled' },
  { id: 25, airline_id: 1, flight_number: 'VN-211', departure_airport_id: 2, arrival_airport_id: 1, departure_at: '2026-09-15T09:00:00', arrival_at: '2026-09-15T11:15:00', duration_minutes: 135, stops: 0, aircraft_type: 'Airbus A350-900', trip_type: 'roundtrip', services_json: '["Suất ăn nóng", "Hành lý 23kg"]', status: 'scheduled' },
  { id: 26, airline_id: 2, flight_number: 'VJ-125', departure_airport_id: 2, arrival_airport_id: 1, departure_at: '2026-09-15T14:30:00', arrival_at: '2026-09-15T16:40:00', duration_minutes: 130, stops: 0, aircraft_type: 'Airbus A321neo', trip_type: 'roundtrip', services_json: '["Hành lý 7kg"]', status: 'scheduled' },
  { id: 27, airline_id: 3, flight_number: 'QH-203', departure_airport_id: 2, arrival_airport_id: 1, departure_at: '2026-09-15T19:00:00', arrival_at: '2026-09-15T21:10:00', duration_minutes: 130, stops: 0, aircraft_type: 'Boeing 787-9', trip_type: 'roundtrip', services_json: '["Suất ăn nhẹ", "Hành lý 20kg"]', status: 'scheduled' },
  { id: 28, airline_id: 5, flight_number: 'SQ-179', departure_airport_id: 6, arrival_airport_id: 1, departure_at: '2026-09-20T18:30:00', arrival_at: '2026-09-20T19:40:00', duration_minutes: 130, stops: 0, aircraft_type: 'Boeing 787-10', trip_type: 'roundtrip', services_json: '["Suất ăn quốc tế", "Hành lý 30kg"]', status: 'scheduled' },
  { id: 29, airline_id: 6, flight_number: 'TG-551', departure_airport_id: 7, arrival_airport_id: 1, departure_at: '2026-09-22T14:00:00', arrival_at: '2026-09-22T15:30:00', duration_minutes: 90, stops: 0, aircraft_type: 'Airbus A350-900', trip_type: 'roundtrip', services_json: '["Suất ăn Thái", "Hành lý 30kg"]', status: 'scheduled' },
  { id: 30, airline_id: 1, flight_number: 'VN-301', departure_airport_id: 9, arrival_airport_id: 2, departure_at: '2026-09-27T09:30:00', arrival_at: '2026-09-27T13:45:00', duration_minutes: 315, stops: 0, aircraft_type: 'Boeing 787-9', trip_type: 'roundtrip', services_json: '["Suất ăn Nhật", "Hành lý 2 kiện 23kg"]', status: 'scheduled' },
  { id: 31, airline_id: 7, flight_number: 'EK-394', departure_airport_id: 12, arrival_airport_id: 1, departure_at: '2026-10-02T09:15:00', arrival_at: '2026-10-02T19:35:00', duration_minutes: 440, stops: 0, aircraft_type: 'Boeing 777-300ER', trip_type: 'roundtrip', services_json: '["Suất ăn 5 sao", "Hành lý 35kg"]', status: 'scheduled' },
  { id: 32, airline_id: 1, flight_number: 'VN-018', departure_airport_id: 11, arrival_airport_id: 2, departure_at: '2026-10-05T13:40:00', arrival_at: '2026-10-06T06:30:00', duration_minutes: 710, stops: 0, aircraft_type: 'Boeing 787-9', trip_type: 'roundtrip', services_json: '["Suất ăn Pháp", "Hành lý 2 kiện"]', status: 'scheduled' }
];

const SEED_FARES = [
  { id: 1, flight_id: 1, cabin: 'economy', price: 1850000, baggage: '23kg gửi + 12kg xách tay', seat_selection: 0, meal: 1 },
  { id: 2, flight_id: 1, cabin: 'business', price: 4250000, baggage: '32kg gửi + 18kg xách tay', seat_selection: 1, meal: 1 },
  { id: 3, flight_id: 2, cabin: 'economy', price: 1190000, baggage: '7kg xách tay', seat_selection: 0, meal: 0 },
  { id: 4, flight_id: 2, cabin: 'business', price: 2890000, baggage: '20kg gửi + 10kg xách tay (SkyBoss)', seat_selection: 1, meal: 1 },
  { id: 5, flight_id: 3, cabin: 'economy', price: 1450000, baggage: '20kg gửi + 7kg xách tay', seat_selection: 0, meal: 1 },
  { id: 6, flight_id: 3, cabin: 'business', price: 3600000, baggage: '30kg gửi + 14kg xách tay', seat_selection: 1, meal: 1 },
  { id: 7, flight_id: 4, cabin: 'economy', price: 1950000, baggage: '23kg gửi + 12kg xách tay', seat_selection: 0, meal: 1 },
  { id: 8, flight_id: 4, cabin: 'business', price: 4500000, baggage: '32kg gửi + 18kg xách tay', seat_selection: 1, meal: 1 },
  { id: 9, flight_id: 5, cabin: 'economy', price: 990000, baggage: '7kg xách tay', seat_selection: 0, meal: 0 },
  { id: 10, flight_id: 5, cabin: 'business', price: 2490000, baggage: '20kg gửi + 10kg xách tay', seat_selection: 1, meal: 1 },
  { id: 11, flight_id: 6, cabin: 'economy', price: 890000, baggage: '7kg xách tay', seat_selection: 0, meal: 0 },
  { id: 12, flight_id: 6, cabin: 'business', price: 2190000, baggage: '20kg gửi + 10kg xách tay', seat_selection: 1, meal: 1 },
  { id: 13, flight_id: 7, cabin: 'economy', price: 1250000, baggage: '23kg gửi', seat_selection: 0, meal: 1 },
  { id: 14, flight_id: 7, cabin: 'business', price: 2950000, baggage: '32kg gửi', seat_selection: 1, meal: 1 },
  { id: 15, flight_id: 8, cabin: 'economy', price: 780000, baggage: '7kg xách tay', seat_selection: 0, meal: 0 },
  { id: 16, flight_id: 8, cabin: 'business', price: 1980000, baggage: '20kg gửi', seat_selection: 1, meal: 1 },
  { id: 17, flight_id: 9, cabin: 'economy', price: 950000, baggage: '20kg gửi', seat_selection: 0, meal: 1 },
  { id: 18, flight_id: 9, cabin: 'business', price: 2350000, baggage: '30kg gửi', seat_selection: 1, meal: 1 },
  { id: 19, flight_id: 10, cabin: 'economy', price: 1150000, baggage: '23kg gửi', seat_selection: 0, meal: 0 },
  { id: 20, flight_id: 10, cabin: 'business', price: 2650000, baggage: '32kg gửi', seat_selection: 1, meal: 1 },
  { id: 21, flight_id: 11, cabin: 'economy', price: 690000, baggage: '7kg xách tay', seat_selection: 0, meal: 0 },
  { id: 22, flight_id: 11, cabin: 'business', price: 1890000, baggage: '20kg gửi', seat_selection: 1, meal: 1 },
  { id: 23, flight_id: 12, cabin: 'economy', price: 850000, baggage: '20kg gửi', seat_selection: 0, meal: 1 },
  { id: 24, flight_id: 12, cabin: 'business', price: 2150000, baggage: '30kg gửi', seat_selection: 1, meal: 1 },
  { id: 25, flight_id: 13, cabin: 'economy', price: 4850000, baggage: '30kg gửi + 7kg xách tay', seat_selection: 0, meal: 1 },
  { id: 26, flight_id: 13, cabin: 'business', price: 14500000, baggage: '40kg gửi + Ghế nằm 180 độ', seat_selection: 1, meal: 1 },
  { id: 27, flight_id: 14, cabin: 'economy', price: 2650000, baggage: '7kg xách tay', seat_selection: 0, meal: 0 },
  { id: 28, flight_id: 14, cabin: 'business', price: 6900000, baggage: '30kg gửi + SkyBoss Lounge', seat_selection: 1, meal: 1 },
  { id: 29, flight_id: 15, cabin: 'economy', price: 3750000, baggage: '30kg gửi + 7kg xách tay', seat_selection: 0, meal: 1 },
  { id: 30, flight_id: 15, cabin: 'business', price: 11200000, baggage: '40kg gửi + Royal Silk Class', seat_selection: 1, meal: 1 },
  { id: 31, flight_id: 16, cabin: 'economy', price: 2150000, baggage: '7kg xách tay', seat_selection: 0, meal: 0 },
  { id: 32, flight_id: 16, cabin: 'business', price: 5400000, baggage: '20kg gửi + Premium Flatbed', seat_selection: 1, meal: 1 },
  { id: 33, flight_id: 17, cabin: 'economy', price: 9800000, baggage: '2 kiện 23kg + 12kg xách tay', seat_selection: 0, meal: 1 },
  { id: 34, flight_id: 17, cabin: 'business', price: 27500000, baggage: '2 kiện 32kg + Ghế phẳng Lotus', seat_selection: 1, meal: 1 },
  { id: 35, flight_id: 18, cabin: 'economy', price: 8900000, baggage: '30kg gửi + 7kg xách tay', seat_selection: 0, meal: 1 },
  { id: 36, flight_id: 18, cabin: 'business', price: 24800000, baggage: '40kg gửi + Cathay Lounge', seat_selection: 1, meal: 1 },
  { id: 37, flight_id: 19, cabin: 'economy', price: 7900000, baggage: '23kg gửi + 12kg xách tay', seat_selection: 0, meal: 1 },
  { id: 38, flight_id: 19, cabin: 'business', price: 21500000, baggage: '32kg gửi + Lotus Lounge', seat_selection: 1, meal: 1 },
  { id: 39, flight_id: 20, cabin: 'economy', price: 5200000, baggage: '7kg xách tay', seat_selection: 0, meal: 0 },
  { id: 40, flight_id: 20, cabin: 'business', price: 13500000, baggage: '30kg gửi + SkyBoss', seat_selection: 1, meal: 1 },
  { id: 41, flight_id: 21, cabin: 'economy', price: 16800000, baggage: '35kg gửi + 7kg xách tay', seat_selection: 0, meal: 1 },
  { id: 42, flight_id: 21, cabin: 'business', price: 48500000, baggage: '40kg gửi + Quầy Bar trên không', seat_selection: 1, meal: 1 },
  { id: 43, flight_id: 22, cabin: 'economy', price: 15200000, baggage: '30kg gửi + 7kg xách tay', seat_selection: 0, meal: 1 },
  { id: 44, flight_id: 22, cabin: 'business', price: 46000000, baggage: '40kg gửi + Qsuite đẳng cấp', seat_selection: 1, meal: 1 },
  { id: 45, flight_id: 23, cabin: 'economy', price: 22500000, baggage: '2 kiện 23kg', seat_selection: 0, meal: 1 },
  { id: 46, flight_id: 23, cabin: 'business', price: 68000000, baggage: '2 kiện 32kg + Ghế ngả thành giường', seat_selection: 1, meal: 1 },
  { id: 47, flight_id: 24, cabin: 'economy', price: 19800000, baggage: '35kg gửi', seat_selection: 0, meal: 1 },
  { id: 48, flight_id: 24, cabin: 'business', price: 62500000, baggage: '40kg gửi + Onboard Lounge A380', seat_selection: 1, meal: 1 },
  { id: 49, flight_id: 25, cabin: 'economy', price: 1850000, baggage: '23kg gửi', seat_selection: 0, meal: 1 },
  { id: 50, flight_id: 25, cabin: 'business', price: 4250000, baggage: '32kg gửi', seat_selection: 1, meal: 1 },
  { id: 51, flight_id: 26, cabin: 'economy', price: 1190000, baggage: '7kg xách tay', seat_selection: 0, meal: 0 },
  { id: 52, flight_id: 26, cabin: 'business', price: 2890000, baggage: '20kg gửi', seat_selection: 1, meal: 1 },
  { id: 53, flight_id: 27, cabin: 'economy', price: 1450000, baggage: '20kg gửi', seat_selection: 0, meal: 1 },
  { id: 54, flight_id: 27, cabin: 'business', price: 3600000, baggage: '30kg gửi', seat_selection: 1, meal: 1 },
  { id: 55, flight_id: 28, cabin: 'economy', price: 4850000, baggage: '30kg gửi', seat_selection: 0, meal: 1 },
  { id: 56, flight_id: 28, cabin: 'business', price: 14500000, baggage: '40kg gửi', seat_selection: 1, meal: 1 },
  { id: 57, flight_id: 29, cabin: 'economy', price: 3750000, baggage: '30kg gửi', seat_selection: 0, meal: 1 },
  { id: 58, flight_id: 29, cabin: 'business', price: 11200000, baggage: '40kg gửi', seat_selection: 1, meal: 1 },
  { id: 59, flight_id: 30, cabin: 'economy', price: 9800000, baggage: '2 kiện 23kg', seat_selection: 0, meal: 1 },
  { id: 60, flight_id: 30, cabin: 'business', price: 27500000, baggage: '2 kiện 32kg', seat_selection: 1, meal: 1 },
  { id: 61, flight_id: 31, cabin: 'economy', price: 16800000, baggage: '35kg gửi', seat_selection: 0, meal: 1 },
  { id: 62, flight_id: 31, cabin: 'business', price: 48500000, baggage: '40kg gửi', seat_selection: 1, meal: 1 },
  { id: 63, flight_id: 32, cabin: 'economy', price: 22500000, baggage: '2 kiện 23kg', seat_selection: 0, meal: 1 },
  { id: 64, flight_id: 32, cabin: 'business', price: 68000000, baggage: '2 kiện 32kg', seat_selection: 1, meal: 1 }
];

const SEED_TOURS = [
  {
    id: 1,
    name: 'Hà Nội — Hạ Long 3N2Đ: Khám phá kỳ quan thế giới',
    operator_name: 'Du Lịch Việt Explorer',
    thumbnail_url: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hà Nội',
    destination: 'Vịnh Hạ Long, Quảng Ninh',
    departure_date: '2026-09-15',
    return_date: '2026-09-17',
    days: 3,
    nights: 2,
    airline_id: 1,
    flight_duration_minutes: 135,
    aircraft_type: 'Airbus A350-900',
    price: 3990000,
    services_json: '["Khách sạn 4 sao & Du thuyền 5 sao", "Vé tham quan trọn gói", "Xe đưa đón limousine cao cấp", "Bảo hiểm du lịch 100tr", "Hướng dẫn viên nhiệt tình"]',
    description: 'Hành trình tuyệt mỹ đưa quý khách chiêm ngưỡng hàng ngàn đảo đá vôi kỳ vĩ trên Vịnh Hạ Long, trải nghiệm chèo thuyền kayak, thăm hang Sửng Sốt và thưởng thức ẩm thực hải sản đặc sắc.',
    featured: 1,
    itineraries: [
      { day_number: 1, title: 'Hà Nội — Cảng Tuần Châu — Khởi hành Du thuyền Vịnh Hạ Long', description: 'Xe đón quý khách tại trung tâm Hà Nội, di chuyển theo cao tốc đến Hạ Long. Làm thủ tục lên du thuyền 5 sao, thưởng thức bữa trưa hải sản tươi ngon trong khi du thuyền lướt nhẹ qua hòn Đỉnh Hương, hòn Gà Chọi. Chiều thăm hang Sửng Sốt và tắm biển tại đảo Ti Tốp.' },
      { day_number: 2, title: 'Hang Luồn — Chèo Kayak — Tiệc hoàng hôn Sunset Party', description: 'Khởi đầu ngày mới với bài tập Thái Cực Quyền trên boong tàu ngắm bình minh. Trải nghiệm chèo thuyền kayak khám phá hang Luồn nước xanh biếc. Buổi chiều tham gia lớp học nấu ăn truyền thống và thưởng thức tiệc BBQ hải sản sang trọng dưới bầu trời sao.' },
      { day_number: 3, title: 'Thăm hang Sáng Tối — Về đất liền — Trở lại Hà Nội', description: 'Thưởng thức bữa sáng buffet nhẹ ngắm cảnh vịnh buổi sớm. Du thuyền đưa khách khám phá hang Sáng Tối. 11h00 làm thủ tục trả phòng, dùng bữa trưa tại nhà hàng cảng quốc tế. Xe đưa đoàn về lại Hà Nội, kết thúc chuyến hành trình tuyệt vời.' }
    ]
  },
  {
    id: 2,
    name: 'Đà Nẵng — Hội An — Bà Nà Hills 4N3Đ',
    operator_name: 'Saigon Tourist Pro',
    thumbnail_url: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hồ Chí Minh',
    destination: 'Đà Nẵng & Hội An',
    departure_date: '2026-09-18',
    return_date: '2026-09-21',
    days: 4,
    nights: 3,
    airline_id: 1,
    flight_duration_minutes: 85,
    aircraft_type: 'Airbus A321',
    price: 5490000,
    services_json: '["Khách sạn 4 sao trung tâm biển Mỹ Khê", "Vé cáp treo Bà Nà Hills + Cầu Vàng", "Thả hoa đăng phố cổ Hội An", "Các bữa ăn đặc sản miền Trung"]',
    description: 'Khám phá thành phố đáng sống Đà Nẵng, check-in Cầu Vàng huyền ảo trên đỉnh Bà Nà và lạc bước trong không gian lung linh hoài cổ của phố cổ Hội An về đêm.',
    featured: 1,
    itineraries: [
      { day_number: 1, title: 'Đón sân bay Đà Nẵng — Bán đảo Sơn Trà — Biển Mỹ Khê', description: 'Xe và hướng dẫn viên đón quý khách tại sân bay Quốc tế Đà Nẵng. Đoàn viếng chùa Linh Ứng Bãi Bụt chiêm ngưỡng tượng Phật Bà Quan Âm 67m hướng ra biển Đông. Nhận phòng khách sạn 4 sao ven biển Mỹ Khê và tự do tắm biển.' },
      { day_number: 2, title: 'Bà Nà Hills — Cầu Vàng — Làng Pháp mộng mơ', description: 'Khởi hành đến Sun World Bà Nà Hills, trải nghiệm tuyến cáp treo đạt nhiều kỷ lục thế giới. Check-in Cầu Vàng trứ danh sừng sững giữa biển mây. Vui chơi thỏa thích tại Fantasy Park và thưởng thức buffet hơn 100 món quốc tế tại nhà hàng Làng Pháp.' },
      { day_number: 3, title: 'Ngũ Hành Sơn — Làng đá mỹ nghệ — Phố cổ Hội An lung linh hoa đăng', description: 'Tham quan danh thắng Ngũ Hành Sơn với các hang động huyền bí. Chiều di chuyển về Đô thị cổ Hội An: thăm Chùa Cầu Nhật Bản, nhà cổ Tấn Ký, hội quán Phúc Kiến. Thưởng thức đặc sản cao lầu, mì Quảng và đi thuyền thả hoa đăng trên sông Hoài.' },
      { day_number: 4, title: 'Chợ Hàn mua sắm đặc sản — Tạm biệt Đà Nẵng', description: 'Quý khách dùng điểm tâm sáng, tự do dạo phố và mua sắm đặc sản chả bò, mực một nắng tại Chợ Hàn. Xe đưa đoàn ra sân bay Đà Nẵng đáp chuyến bay về lại điểm xuất phát.' }
    ]
  },
  {
    id: 3,
    name: 'Phú Quốc nghỉ dưỡng 4N3Đ: Thiên đường đảo Ngọc',
    operator_name: 'Vietravel Luxury',
    thumbnail_url: 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hồ Chí Minh',
    destination: 'Đảo Phú Quốc, Kiên Giang',
    departure_date: '2026-09-20',
    return_date: '2026-09-23',
    days: 4,
    nights: 3,
    airline_id: 3,
    flight_duration_minutes: 60,
    aircraft_type: 'Boeing 787-9',
    price: 6890000,
    services_json: '["Resort 5 sao có bãi biển riêng", "Tour cano 4 đảo & cáp treo Hòn Thơm", "Vé VinWonders & Safari trọn gói", "Thưởng thức tiệc BBQ hải sản hoàng hôn"]',
    description: 'Trải nghiệm kỳ nghỉ dưỡng thượng lưu tại thiên đường biển ngọc Phú Quốc với làn nước xanh ngọc bích, lặn ngắm san hô tự nhiên và chiêm ngưỡng hoàng hôn rực rỡ tại Sunset Sanato.',
    featured: 1,
    itineraries: [
      { day_number: 1, title: 'Đón khách tại Phú Quốc — Grand World Thành phố không ngủ', description: 'Đón quý khách tại sân bay Phú Quốc, xe đưa về resort 5 sao nhận phòng. Buổi chiều tham quan Grand World: check-in kênh đào Venice, xem show diễn Tinh Hoa Việt Nam và màn nhạc nước ánh sáng huyền ảo.' },
      { day_number: 2, title: 'Tour Cano 4 Đảo — Công viên san hô — Cáp treo Hòn Thơm vượt biển', description: 'Trải nghiệm cano siêu tốc khám phá Hòn Móng Tay, Hòn Gầm Ghì, Hòn Mây Rút. Lặn ngắm rạn san hô tự nhiên rực rỡ sắc màu. Trải nghiệm cáp treo 3 dây vượt biển dài nhất thế giới sang đảo Hòn Thơm vui chơi tại công viên nước Aquatopia.' },
      { day_number: 3, title: 'VinWonders & Vinpearl Safari — Ngắm hoàng hôn Sunset Sanato', description: 'Khám phá thế giới động vật bán hoang dã lớn nhất Việt Nam tại Safari Phú Quốc. Vui chơi tại cung điện Hải Vương VinWonders hình chú rùa khổng lồ. Chiều ngắm hoàng hôn rực rỡ và chụp ảnh nghệ thuật tại Sunset Sanato.' },
      { day_number: 4, title: 'Nhà thùng nước mắm truyền thống — Mua sắm ngọc trai — Tiễn sân bay', description: 'Thăm cơ sở nuôi cấy ngọc trai cao cấp và nhà thùng nước mắm Phú Quốc truyền thống trăm năm. Mua sắm đặc sản hồ tiêu và rượu sim rừng. Xe tiễn quý khách ra sân bay.' }
    ]
  },
  {
    id: 4,
    name: 'Đà Lạt săn mây 3N2Đ: Thành phố sương mù mộng mơ',
    operator_name: 'Hoa Dalat Travel',
    thumbnail_url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hồ Chí Minh',
    destination: 'Đà Lạt, Lâm Đồng',
    departure_date: '2026-09-22',
    return_date: '2026-09-24',
    days: 3,
    nights: 2,
    airline_id: 2,
    flight_duration_minutes: 50,
    aircraft_type: 'Airbus A320',
    price: 2890000,
    services_json: '["Khách sạn 3 sao phong cách vintage", "Xe đưa đón săn mây đồi chè Cầu Đất lúc bình minh", "Vé tham quan Puppy Farm & Cổng Trời Bali", "Lẩu gà lá é & buffet rau Đà Lạt"]',
    description: 'Tận hưởng bầu không khí se lạnh, hòa mình vào biển mây bồng bềnh lúc rạng đông, dạo bước quanh bờ hồ Xuân Hương thơ mộng và thưởng thức ly cà phê ấm nóng giữa phố núi.',
    featured: 1,
    itineraries: [
      { day_number: 1, title: 'TP.HCM — Đà Lạt — Check-in Quảng trường Lâm Viên — Hồ Xuân Hương', description: 'Đón quý khách tại sân bay Liên Khương về khách sạn nhận phòng. Chiều dạo quanh Hồ Xuân Hương thơ mộng, check-in nụ hoa Atiso khổng lồ tại Quảng trường Lâm Viên và thưởng thức bánh tráng nướng Đà Lạt.' },
      { day_number: 2, title: 'Săn mây Cầu Đất — Vườn cẩm tú cầu — Puppy Farm', description: 'Khởi hành sớm săn mây bồng bềnh tại đồi chè Cầu Đất lúc 5h00 sáng. Tham quan vườn hoa cẩm tú cầu rực rỡ và trang trại cún cưng Puppy Farm. Tối tự do khám phá Chợ đêm Đà Lạt ẩm thực phong phú.' },
      { day_number: 3, title: 'Dinh Bảo Đại — Thiền viện Trúc Lâm — Tạm biệt phố núi', description: 'Viếng Thiền viện Trúc Lâm ngắm cảnh hồ Tuyền Lâm phẳng lặng. Tham quan Dinh 3 Bảo Đại nguy nga giữa rừng thông. Xe đưa quý khách ra sân bay Liên Khương về lại TP.HCM.' }
    ]
  },
  {
    id: 5,
    name: 'Bangkok — Pattaya 5N4Đ: Xứ sở Chùa Vàng rực rỡ',
    operator_name: 'Siam Discovery Tours',
    thumbnail_url: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hồ Chí Minh',
    destination: 'Bangkok & Pattaya, Thái Lan',
    departure_date: '2026-09-25',
    return_date: '2026-09-29',
    days: 5,
    nights: 4,
    airline_id: 6,
    flight_duration_minutes: 90,
    aircraft_type: 'Airbus A350-900',
    price: 7490000,
    services_json: '["Vé máy bay khứ hồi gồm 20kg hành lý", "Khách sạn 4 sao chuẩn quốc tế", "Dạo thuyền sông Chao Phraya", "Show diễn Alcazar rực rỡ tại Pattaya", "Buffet 86 tầng Baiyoke Sky"]',
    description: 'Hành trình khám phá đất nước Thái Lan tươi đẹp: chiêm bái các ngôi chùa cổ kính linh thiêng, thỏa sức mua sắm tại Iconsiam và trải nghiệm cuộc sống đêm sôi động bên bãi biển Pattaya.',
    featured: 1,
    itineraries: [
      { day_number: 1, title: 'TP.HCM — Bangkok — Pattaya — Chợ nổi 4 miền', description: 'Đoàn tập trung tại sân bay Tân Sơn Nhất làm thủ tục bay sang Bangkok. Đến Thái Lan, xe đưa đoàn thẳng tiến Pattaya. Thăm quan chợ nổi 4 miền trải nghiệm ẩm thực đường phố và nhận phòng khách sạn 4 sao nghỉ ngơi.' },
      { day_number: 2, title: 'Đảo san hô Coral — Trân Bảo Phật Sơn — Alcazar Show rực rỡ', description: 'Đi tàu cao tốc ra đảo San Hô Coral tự do tắm biển và tham gia các trò chơi dù lượn, lặn biển. Chiều viếng Trân Bảo Phật Sơn khắc vàng trên vách núi đá. Buổi tối thưởng thức show diễn nghệ thuật Alcazar hoành tráng của các vũ công chuyển giới.' },
      { day_number: 3, title: 'Pattaya — Trở về Bangkok — Chùa Phật Vàng Wat Traimit', description: 'Đoàn khởi hành về lại thủ đô Bangkok. Viếng Chùa Phật Vàng với tượng Phật bằng vàng nguyên khối 5.5 tấn. Tối tự do khám phá khu phố đêm sầm uất Chinatown.' },
      { day_number: 4, title: 'Dạo thuyền sông Chao Phraya — Chùa Bình Minh Wat Arun — Buffet Baiyoke Sky 86 tầng', description: 'Trải nghiệm du thuyền ngắm cảnh trên dòng sông mẹ Chao Phraya huyền thoại, chiêm ngưỡng Chùa Bình Minh Wat Arun nguy nga. Thưởng thức đại tiệc buffet trên tầng 86 tòa nhà Baiyoke Sky ngắm toàn cảnh Bangkok.' },
      { day_number: 5, title: 'Mua sắm tại Iconsiam / Central World — Bay về TP.HCM', description: 'Tự do mua sắm tại các trung tâm thương mại lớn bậc nhất Đông Nam Á Iconsiam và Big C. Xe đưa quý khách ra sân bay Suvarnabhumi đáp chuyến bay về Việt Nam.' }
    ]
  },
  {
    id: 6,
    name: 'Singapore 4N3Đ: Quốc đảo sư tử hiện đại & xanh sạch',
    operator_name: 'Lion City Holidays',
    thumbnail_url: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hồ Chí Minh',
    destination: 'Singapore',
    departure_date: '2026-09-28',
    return_date: '2026-10-01',
    days: 4,
    nights: 3,
    airline_id: 5,
    flight_duration_minutes: 130,
    aircraft_type: 'Boeing 787-10',
    price: 11990000,
    services_json: '["Bay cùng hãng 5 sao Singapore Airlines", "Khách sạn 4 sao trung tâm Orchard", "Vé Gardens by the Bay & Cloud Forest", "Tham quan đảo Sentosa & Universal Studios"]',
    description: 'Khám phá biểu tượng kiến trúc đỉnh cao Marina Bay Sands, chiêm ngưỡng siêu cây phát sáng Gardens by the Bay và trải nghiệm văn hóa đa sắc tộc phong phú tại Singapore.',
    featured: 1,
    itineraries: [
      { day_number: 1, title: 'TP.HCM — Singapore — Công viên Sư Tử Biển Merlion Park — Jewel Changi', description: 'Bay thẳng đến Singapore. Chiêm ngưỡng thác nước trong nhà Jewel Changi khổng lồ, chụp ảnh tại công viên Sư Tử Biển Merlion Park biểu tượng và cầu Helix lung linh ánh sáng.' },
      { day_number: 2, title: 'Gardens by the Bay — Đảo Sentosa — Nhạc nước Wings of Time', description: 'Khám phá khu vườn siêu cây Gardens by the Bay và nhà kính Cloud Forest với thác nước nhân tạo 35m. Chiều sang đảo Sentosa vui chơi và xem màn biểu diễn nhạc nước ánh sáng Wings of Time đỉnh cao.' },
      { day_number: 3, title: 'Chùa Răng Phật Chinatown — Khu phố Little India — Đại lộ Orchard', description: 'Tìm hiểu văn hóa tín ngưỡng tại Chùa Răng Phật, check-in con đường bích họa Haji Lane đầy nghệ thuật và thỏa sức mua sắm hàng hiệu miễn thuế trên đại lộ Orchard.' },
      { day_number: 4, title: 'Tự do mua sắm — Bay về TP.HCM', description: 'Tự do dạo phố, thưởng thức món cơm gà Hải Nam và cháo ếch Geylang nổi tiếng trước khi ra sân bay Changi đáp chuyến bay về lại TP.HCM.' }
    ]
  },
  {
    id: 7,
    name: 'Tokyo — Fuji — Tokyo 6N5Đ: Xứ sở hoa anh đào & Núi Phú Sĩ',
    operator_name: 'Japan Heritage Journey',
    thumbnail_url: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hà Nội',
    destination: 'Tokyo & Núi Phú Sĩ, Nhật Bản',
    departure_date: '2026-10-05',
    return_date: '2026-10-10',
    days: 6,
    nights: 5,
    airline_id: 1,
    flight_duration_minutes: 315,
    aircraft_type: 'Boeing 787-9',
    price: 28900000,
    services_json: '["Bay thẳng cùng Vietnam Airlines", "Trải nghiệm tắm Onsen truyền thống Nhật Bản", "Tham quan trạm số 5 Núi Phú Sĩ & Làng cổ Oshino Hakkai", "Thưởng thức thịt bò Wagyu & Cua tuyết"]',
    description: 'Chiêm ngưỡng vẻ đẹp hùng vĩ của Núi Phú Sĩ phủ tuyết trắng, hòa vào nhịp sống sầm uất tại ngã tư Shibuya và viếng thăm ngôi chùa Asakusa Kannon cổ kính nhất Tokyo.',
    featured: 1,
    itineraries: [
      { day_number: 1, title: 'Hà Nội — Bay đêm Tokyo Narita', description: 'Đoàn tập trung tại sân bay Nội Bài làm thủ tục đáp chuyến bay đêm thẳng tới Tokyo cùng Vietnam Airlines.' },
      { day_number: 2, title: 'Đến Tokyo — Chùa Asakusa Kannon — Tháp Tokyo Skytree', description: 'Đến sân bay Narita, xe đón đoàn đi tham quan Chùa cổ Asakusa Kannon cổ kính nhất Tokyo và dạo phố mua sắm Nakamise. Chụp ảnh cùng tháp truyền hình cao nhất thế giới Tokyo Skytree.' },
      { day_number: 3, title: 'Núi Phú Sĩ trạm 5 — Làng cổ Oshino Hakkai — Trải nghiệm tắm Onsen', description: 'Di chuyển đến khu vực Núi Phú Sĩ, lên trạm số 5 ngắm toàn cảnh kỳ quan thiên nhiên biểu tượng Nhật Bản. Thăm làng cổ Oshino Hakkai dưới chân núi với 8 hồ nước trong vắt từ tuyết tan. Tối nhận phòng ryokan và tắm khoáng nóng Onsen hồi phục sức khỏe.' },
      { day_number: 4, title: 'Trải nghiệm tàu cao tốc Shinkansen — Thung lũng Owakudani luộc trứng đen', description: 'Trải nghiệm tốc độ 300km/h của tàu siêu tốc Shinkansen. Thăm thung lũng núi lửa Owakudani và thưởng thức món trứng đen kéo dài 7 năm tuổi thọ.' },
      { day_number: 5, title: 'Cung điện Hoàng Gia Tokyo — Mua sắm tại Ginza & Ngã tư Shibuya', description: 'Tham quan khuôn viên bên ngoài Cung điện Hoàng Gia Tokyo (Imperial Palace). Tự do mua sắm hàng hiệu tại khu phố sầm uất Ginza và check-in bức tượng chú chó trung thành Hachiko tại ngã tư Shibuya.' },
      { day_number: 6, title: 'Vịnh Odaiba — Tượng Nữ thần tự do — Bay về Hà Nội', description: 'Tham quan vịnh nhân tạo Odaiba, chiêm ngưỡng Tượng Nữ Thần Tự Do thu nhỏ và mô hình robot Gundam khổng lồ. Xe đưa đoàn ra sân bay Narita bay về Hà Nội.' }
    ]
  },
  {
    id: 8,
    name: 'Paris khám phá kinh đô ánh sáng 6N5Đ',
    operator_name: 'Euro Star Travel',
    thumbnail_url: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hà Nội',
    destination: 'Paris, Pháp',
    departure_date: '2026-10-12',
    return_date: '2026-10-17',
    days: 6,
    nights: 5,
    airline_id: 1,
    flight_duration_minutes: 705,
    aircraft_type: 'Boeing 787-9',
    price: 46900000,
    services_json: '["Bay thẳng Hà Nội - Paris Boeing 787", "Khách sạn 4 sao gần tháp Eiffel", "Du thuyền sông Seine ngắm hoàng hôn", "Vé bảo tàng Louvre & Cung điện Versailles", "Visa Schengen thủ tục nhanh"]',
    description: 'Hành trình lãng mạn tại thủ đô hoa lệ của nước Pháp: dạo bước trên đại lộ Champs-Élysées, ngắm tháp Eiffel rực sáng trong đêm và thưởng thức ly vang Pháp tại quán cà phê góc phố Paris.',
    featured: 1,
    itineraries: [
      { day_number: 1, title: 'Hà Nội — Bay thẳng Paris Charles de Gaulle', description: 'Làm thủ tục chuyến bay thẳng cùng Vietnam Airlines đến Paris. Đến nơi buổi chiều, xe đón đoàn về khách sạn 4 sao nghỉ ngơi và ăn tối tại nhà hàng Pháp.' },
      { day_number: 2, title: 'Tháp Eiffel — Khải Hoàn Môn — Đại lộ Champs-Élysées — Du thuyền sông Seine', description: 'Chụp ảnh tại tháp Eiffel và Quảng trường Trocadéro. Dạo bước trên đại lộ Champs-Élysées danh tiếng, thăm Khải Hoàn Môn Arc de Triomphe. Chiều trải nghiệm du thuyền Bateaux Mouches trên dòng sông Seine thơ mộng.' },
      { day_number: 3, title: 'Bảo tàng Louvre — Nhà thờ Đức Bà Paris — Đồi Montmartre', description: 'Chiêm ngưỡng kiệt tác Mona Lisa và tượng thần Vệ Nữ tại Bảo tàng Louvre. Thăm Nhà thờ Đức Bà Paris (Notre-Dame) và ngắm toàn cảnh Paris từ đồi Montmartre bên Vương cung thánh đường Sacré-Cœur.' },
      { day_number: 4, title: 'Cung điện Hoàng Gia Versailles — Thiên đường mua sắm Galeries Lafayette', description: 'Khám phá Cung điện Versailles với sảnh gương tráng lệ và khu vườn hoàng gia lộng lẫy. Chiều mua sắm tự do tại trung tâm thương mại cao cấp Galeries Lafayette.' },
      { day_number: 5, title: 'Tự do khám phá ẩm thực Paris — Tiễn sân bay', description: 'Thưởng thức bánh sừng bò croissant và cà phê sáng ngắm phố phường. Xe đưa đoàn ra sân bay Charles de Gaulle đáp chuyến bay về Việt Nam.' },
      { day_number: 6, title: 'Về đến Hà Nội', description: 'Đoàn về đến sân bay Nội Bài, hoàn tất thủ tục nhập cảnh. Kết thúc tour du lịch Châu Âu đáng nhớ.' }
    ]
  },
  // Additional catalog tours
  {
    id: 9,
    name: 'Nha Trang biển hẹn 4N3Đ: Lặn biển & VinWonders',
    operator_name: 'Nha Trang Sun Travel',
    thumbnail_url: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hồ Chí Minh',
    destination: 'Nha Trang, Khánh Hòa',
    departure_date: '2026-09-16',
    return_date: '2026-09-19',
    days: 4,
    nights: 3,
    airline_id: 2,
    flight_duration_minutes: 60,
    aircraft_type: 'Airbus A320',
    price: 4290000,
    services_json: '["Khách sạn 4 sao view biển", "Tour 3 đảo vip lặn biển ngắm san hô", "Vé vui chơi VinWonders trọn ngày", "Tắm bùn khoáng nóng Tháp Bà"]',
    description: 'Khám phá một trong những vịnh biển đẹp nhất hành tinh cùng thành phố biển Nha Trang sôi động.',
    featured: 0
  },
  {
    id: 10,
    name: 'Sapa — Fansipan 3N2Đ: Chinh phục nóc nhà Đông Dương',
    operator_name: 'Tây Bắc Discovery',
    thumbnail_url: 'https://images.unsplash.com/photo-1570784332176-fdd73da66f03?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hà Nội',
    destination: 'Sapa, Lào Cai',
    departure_date: '2026-09-17',
    return_date: '2026-09-19',
    days: 3,
    nights: 2,
    airline_id: 1,
    flight_duration_minutes: 0,
    aircraft_type: 'Xe Limousine VIP',
    price: 3490000,
    services_json: '["Khách sạn 4 sao view thung lũng Mường Hoa", "Vé cáp treo Fansipan Legend", "Bản Cát Cát xinh đẹp", "Thưởng thức lẩu cá tầm cá hồi"]',
    description: 'Chạm tay vào cột mốc đỉnh Fansipan 3.143m và ngắm nhìn những thửa ruộng bậc thang vàng óng mùa lúa chín.',
    featured: 0
  },
  {
    id: 11,
    name: 'Quy Nhơn — Phú Yên 4N3Đ: Xứ sở hoa vàng trên cỏ xanh',
    operator_name: 'Bình Định Travel',
    thumbnail_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hồ Chí Minh',
    destination: 'Quy Nhơn & Phú Yên',
    departure_date: '2026-09-19',
    return_date: '2026-09-22',
    days: 4,
    nights: 3,
    airline_id: 3,
    flight_duration_minutes: 65,
    aircraft_type: 'Airbus A320',
    price: 4890000,
    services_json: '["Resort biển Quy Nhơn 4 sao", "Check-in Kỳ Co - Eo Gió tuyệt đẹp", "Thăm Ghềnh Đá Đĩa độc nhất vô nhị", "Hải sản đầm Ô Loan trứ danh"]',
    description: 'Hành trình chạm đến nét đẹp hoang sơ, nguyên bản của dải đất duyên hải miền Trung.',
    featured: 0
  },
  {
    id: 12,
    name: 'Seoul — Nami — Everland 5N4Đ: Mùa thu Hàn Quốc',
    operator_name: 'K-Travel International',
    thumbnail_url: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hà Nội',
    destination: 'Seoul, Hàn Quốc',
    departure_date: '2026-10-08',
    return_date: '2026-10-12',
    days: 5,
    nights: 4,
    airline_id: 1,
    flight_duration_minutes: 255,
    aircraft_type: 'Airbus A350-900',
    price: 16990000,
    services_json: '["Khách sạn 4 sao Seoul", "Đảo Nami lãng mạn rực rỡ sắc lá đỏ", "Công viên giải trí Everland", "Cung điện Gyeongbokgung cổ kính"]',
    description: 'Tận hưởng không gian lãng mạn của mùa thu xứ sở kim chi cùng những trải nghiệm văn hóa độc đáo.',
    featured: 0
  },
  {
    id: 13,
    name: 'Dubai — Abu Dhabi 5N4Đ: Thành phố của những kỷ lục',
    operator_name: 'Emirates Grand Travel',
    thumbnail_url: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hồ Chí Minh',
    destination: 'Dubai & Abu Dhabi, UAE',
    departure_date: '2026-10-15',
    return_date: '2026-10-19',
    days: 5,
    nights: 4,
    airline_id: 7,
    flight_duration_minutes: 445,
    aircraft_type: 'Boeing 777-300ER',
    price: 32900000,
    services_json: '["Bay cùng hãng 5 sao Emirates", "Khách sạn 5 sao sang trọng", "Safari sa mạc & cưỡi lạc đà", "Lên tháp Burj Khalifa cao nhất thế giới", "Thánh đường Sheikh Zayed tráng lệ"]',
    description: 'Khám phá sự giàu có xa hoa bậc nhất thế giới giữa lòng sa mạc Ả Rập kỳ vĩ.',
    featured: 0
  },
  {
    id: 14,
    name: 'Kuala Lumpur — Genting 4N3Đ: Trải nghiệm Malaysia',
    operator_name: 'Asean Express',
    thumbnail_url: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hồ Chí Minh',
    destination: 'Kuala Lumpur, Malaysia',
    departure_date: '2026-09-24',
    return_date: '2026-09-27',
    days: 4,
    nights: 3,
    airline_id: 10,
    flight_duration_minutes: 115,
    aircraft_type: 'Airbus A320',
    price: 6590000,
    services_json: '["Khách sạn 4 sao trung tâm Bukit Bintang", "Tháp đôi Petronas Twin Towers", "Động Batu linh thiêng bậc thang rực rỡ", "Cao nguyên giải trí Genting Highlands"]',
    description: 'Khám phá vẻ đẹp đa văn hóa đầy màu sắc và những công trình hiện đại của Malaysia.',
    featured: 0
  },
  {
    id: 15,
    name: 'Huế — Di sản miền Cố Đô 3N2Đ',
    operator_name: 'Cố Đô Heritage',
    thumbnail_url: 'https://images.unsplash.com/photo-1584092446827-c81b6dc19b16?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hà Nội',
    destination: 'Huế, Thừa Thiên Huế',
    departure_date: '2026-09-21',
    return_date: '2026-09-23',
    days: 3,
    nights: 2,
    airline_id: 1,
    flight_duration_minutes: 75,
    aircraft_type: 'Airbus A321',
    price: 3290000,
    services_json: '["Khách sạn 4 sao bên bờ sông Hương", "Vé Đại Nội & Lăng Khải Định, Tự Đức", "Ca Huế trên sông Hương về đêm", "Cơm cung đình & bánh bèo nậm lọc"]',
    description: 'Tìm về nét trầm mặc, uy nghiêm và thi vị của triều đại phong kiến cuối cùng của Việt Nam.',
    featured: 0
  },
  {
    id: 16,
    name: 'Côn Đảo huyền thoại 3N2Đ: Về miền biển thiêng',
    operator_name: 'Côn Đảo Discovery',
    thumbnail_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hồ Chí Minh',
    destination: 'Côn Đảo, Bà Rịa - Vũng Tàu',
    departure_date: '2026-09-26',
    return_date: '2026-09-28',
    days: 3,
    nights: 2,
    airline_id: 3,
    flight_duration_minutes: 50,
    aircraft_type: 'Embraer 190',
    price: 6290000,
    services_json: '["Resort 4 sao bãi biển Đầm Trầu", "Viếng nghĩa trang Hàng Dương & mộ Cô Sáu", "Hệ thống nhà tù Côn Đảo lịch sử", "Ngắm rùa biển đẻ trứng tại Hòn Bảy Cạnh"]',
    description: 'Hành trình tri ân lịch sử và hòa mình cùng thiên nhiên hoang sơ thanh bình tuyệt đối.',
    featured: 0
  },
  {
    id: 17,
    name: 'Hà Giang hùng vĩ 3N2Đ: Mùa hoa tam giác mạch',
    operator_name: 'Đông Bắc Adventure',
    thumbnail_url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hà Nội',
    destination: 'Hà Giang',
    departure_date: '2026-10-02',
    return_date: '2026-10-04',
    days: 3,
    nights: 2,
    airline_id: 1,
    flight_duration_minutes: 0,
    aircraft_type: 'Xe Limousine VIP',
    price: 3190000,
    services_json: '["Homestay phong cách dân tộc ấm cúng", "Chinh phục đèo Mã Pí Lèng đệ nhất hùng quan", "Đi thuyền trên hẻm vực Tu Sản - sông Nho Quế", "Cột cờ Lũng Cú cực Bắc Tổ quốc"]',
    description: 'Cảm nhận sự bao la của đất trời và sức sống mãnh liệt của đồng bào trên cao nguyên đá.',
    featured: 0
  },
  {
    id: 18,
    name: 'Cần Thơ — Miền Tây sông nước 2N1Đ',
    operator_name: 'Sông Mê Kông Travel',
    thumbnail_url: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hồ Chí Minh',
    destination: 'Cần Thơ & Bến Tre',
    departure_date: '2026-09-27',
    return_date: '2026-09-28',
    days: 2,
    nights: 1,
    airline_id: 2,
    flight_duration_minutes: 0,
    aircraft_type: 'Xe du lịch cao cấp',
    price: 1890000,
    services_json: '["Khách sạn 4 sao trung tâm bến Ninh Kiều", "Chợ nổi Cái Răng tấp nập buổi sớm", "Thăm vườn trái cây trĩu quả", "Đờn ca tài tử Nam Bộ"]',
    description: 'Trải nghiệm nét sinh hoạt sông nước mộc mạc, đậm chất hào sảng của người dân Nam Bộ.',
    featured: 0
  },
  {
    id: 19,
    name: 'Phan Thiết — Mũi Né 3N2Đ: Nắng vàng cát trắng',
    operator_name: 'Biển Xanh Tour',
    thumbnail_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hồ Chí Minh',
    destination: 'Mũi Né, Bình Thuận',
    departure_date: '2026-09-29',
    return_date: '2026-10-01',
    days: 3,
    nights: 2,
    airline_id: 2,
    flight_duration_minutes: 0,
    aircraft_type: 'Xe Limousine VIP',
    price: 2790000,
    services_json: '["Resort 4 sao sát biển", "Trải nghiệm xe jeep địa hình Đồi Cát Bay", "Check-in Suối Tiên & Làng Chài", "Lâu đài rượu vang RD"]',
    description: 'Tận hưởng kỳ nghỉ sảng khoái với biển xanh cát trắng và những trò chơi trượt cát hấp dẫn.',
    featured: 0
  },
  {
    id: 20,
    name: 'Đảo Lý Sơn 3N2Đ: Vương quốc tỏi giữa trùng khơi',
    operator_name: 'Quảng Ngãi Tourist',
    thumbnail_url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Đà Nẵng',
    destination: 'Đảo Lý Sơn, Quảng Ngãi',
    departure_date: '2026-10-01',
    return_date: '2026-10-03',
    days: 3,
    nights: 2,
    airline_id: 1,
    flight_duration_minutes: 0,
    aircraft_type: 'Tàu cao tốc Super Biển Đông',
    price: 3590000,
    services_json: '["Khách sạn biển view đẹp", "Cổng Tò Vò kiệt tác nham thạch", "Đỉnh Thới Lới & Cột cờ Tổ quốc", "Lặn ngắm san hô Đảo Bé nước trong vắt"]',
    description: 'Chiêm ngưỡng vết tích của những miệng núi lửa hàng triệu năm tuổi giữa biển khơi trong vắt.',
    featured: 0
  },
  {
    id: 21,
    name: 'Úc — Sydney — Melbourne 7N6Đ: Xứ sở Kangaroo',
    operator_name: 'Oceania Discovery',
    thumbnail_url: 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hồ Chí Minh',
    destination: 'Sydney & Melbourne, Úc',
    departure_date: '2026-10-18',
    return_date: '2026-10-24',
    days: 7,
    nights: 6,
    airline_id: 1,
    flight_duration_minutes: 510,
    aircraft_type: 'Boeing 787-9',
    price: 54900000,
    services_json: '["Bay thẳng cùng Vietnam Airlines", "Khách sạn 4 sao trung tâm", "Nhà hát con sò Opera House & Cầu cảng Sydney", "Cung đường biển Great Ocean Road", "Xem chim cánh cụt đảo Phillip"]',
    description: 'Khám phá thiên nhiên kỳ vĩ và những thành phố đáng sống hàng đầu thế giới tại nước Úc.',
    featured: 0
  },
  {
    id: 22,
    name: 'Thụy Sĩ — Ý — Pháp 10N9Đ: Trái tim Châu Âu',
    operator_name: 'Euro Heritage Travel',
    thumbnail_url: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hà Nội',
    destination: 'Zurich, Rome, Paris',
    departure_date: '2026-10-20',
    return_date: '2026-10-29',
    days: 10,
    nights: 9,
    airline_id: 8,
    flight_duration_minutes: 720,
    aircraft_type: 'Airbus A350-900',
    price: 89900000,
    services_json: '["Bay hãng 5 sao Qatar Airways", "Khách sạn 4 sao chuẩn Châu Âu", "Lên đỉnh núi tuyết Titlis Thụy Sĩ", "Thành phố kênh đào Venice & Đấu trường La Mã Rome", "Thủ đô ánh sáng Paris"]',
    description: 'Hành trình trong mơ qua 3 quốc gia hoa lệ và lãng mạn nhất lục địa già Châu Âu.',
    featured: 0
  },
  {
    id: 23,
    name: 'Bali — Đảo ngọc Indonesia 4N3Đ',
    operator_name: 'Indonesia Sun Tour',
    thumbnail_url: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hồ Chí Minh',
    destination: 'Bali, Indonesia',
    departure_date: '2026-10-04',
    return_date: '2026-10-07',
    days: 4,
    nights: 3,
    airline_id: 2,
    flight_duration_minutes: 230,
    aircraft_type: 'Airbus A321neo',
    price: 9890000,
    services_json: '["Resort 4-5 sao hồ bơi vô cực", "Cổng trời Lempuyang & Đền nước Ulun Danu", "Check-in xích đu Bali Swing giữa rừng", "Hoàng hôn lãng mạn tại bãi biển Jimbaran"]',
    description: 'Hòa mình vào thiên đường nhiệt đới Bali với nền văn hóa đền đài Hindu huyền bí và cảnh sắc mộng mơ.',
    featured: 0
  },
  {
    id: 24,
    name: 'Đài Loan — Đài Bắc — Đài Trung 5N4Đ',
    operator_name: 'Formosa Wonder',
    thumbnail_url: 'https://images.unsplash.com/photo-1508248467877-aec1b08de376?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hồ Chí Minh',
    destination: 'Đài Bắc & Đài Trung, Đài Loan',
    departure_date: '2026-10-10',
    return_date: '2026-10-14',
    days: 5,
    nights: 4,
    airline_id: 9,
    flight_duration_minutes: 210,
    aircraft_type: 'Airbus A330',
    price: 12490000,
    services_json: '["Khách sạn 4 sao trung tâm", "Tháp Taipei 101 biểu tượng", "Thả đèn trời Phố cổ Thập Phần & Cửu Phần", "Thưởng thức ẩm thực chợ đêm Ximending"]',
    description: 'Khám phá xứ Đài với ẩm thực đường phố phong phú, cảnh sắc thiên nhiên hữu tình và kiến trúc độc đáo.',
    featured: 0
  },
  {
    id: 25,
    name: 'Vương quốc Anh — London — Scotland 8N7Đ',
    operator_name: 'British Crown Tour',
    thumbnail_url: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hà Nội',
    destination: 'London & Edinburgh, UK',
    departure_date: '2026-10-22',
    return_date: '2026-10-29',
    days: 8,
    nights: 7,
    airline_id: 1,
    flight_duration_minutes: 740,
    aircraft_type: 'Boeing 787-9',
    price: 76900000,
    services_json: '["Bay thẳng Vietnam Airlines", "Khách sạn 4 sao tiêu chuẩn Anh quốc", "Tháp đồng hồ Big Ben & Cung điện Buckingham", "Lâu đài Edinburgh cổ kính", "Trải nghiệm trà chiều chuẩn quý tộc Anh"]',
    description: 'Hành trình xuyên qua các thành phố cổ kính và vùng cao nguyên lãng mạn của xứ sở sương mù.',
    featured: 0
  },
  {
    id: 26,
    name: 'Ai Cập — Kim Tự Tháp & Du thuyền sông Nile 8N7Đ',
    operator_name: 'Pharaoh Heritage',
    thumbnail_url: 'https://images.unsplash.com/photo-1503177112294-73388a45c025?w=600&h=400&auto=format&fit=crop&q=80',
    departure_point: 'Hồ Chí Minh',
    destination: 'Cairo, Luxor, Aswan, Ai Cập',
    departure_date: '2026-11-01',
    return_date: '2026-11-08',
    days: 8,
    nights: 7,
    airline_id: 7,
    flight_duration_minutes: 540,
    aircraft_type: 'Boeing 777-300ER',
    price: 64900000,
    services_json: '["Bay cùng Emirates quá cảnh Dubai", "Khách sạn 5 sao & Du thuyền 5 sao sông Nile 4 đêm", "Chiêm ngưỡng Đại Kim Tự Tháp Giza & Nhân sư", "Thung lũng các vị vua Luxor", "Bảo tàng văn minh Ai Cập"]',
    description: 'Ngược dòng lịch sử tìm về một trong những nền văn minh rực rỡ và bí ẩn nhất nhân loại bên dòng sông Nile huyền thoại.',
    featured: 0
  }
];

const SEED_BOOKINGS = [
  { id: 1, booking_code: 'TV-20260901-001', user_id: 2, customer_name: 'Nguyễn Văn Du Khách', customer_email: 'user@travel.com', customer_phone: '0987654321', country: 'Việt Nam', notes: 'Yêu cầu ghế ngồi cạnh cửa sổ', total_amount: 7980000, currency: 'VND', status: 'completed', created_at: '2026-08-10T10:15:00Z', items: [{ item_type: 'tour', tour_id: 1, quantity: 2, unit_price: 3990000, metadata: { tour_name: 'Hà Nội — Hạ Long 3N2Đ: Khám phá kỳ quan thế giới' } }] },
  { id: 2, booking_code: 'TV-20260901-002', user_id: null, customer_name: 'John Smith', customer_email: 'john.smith@gmail.com', customer_phone: '+1-202-555-0143', country: 'Hoa Kỳ', notes: 'Vegetarian meals required', total_amount: 57800000, currency: 'VND', status: 'completed', created_at: '2026-08-11T14:30:00Z', items: [{ item_type: 'tour', tour_id: 7, quantity: 2, unit_price: 28900000, metadata: { tour_name: 'Tokyo — Fuji — Tokyo 6N5Đ' } }] },
  { id: 3, booking_code: 'TV-20260901-003', user_id: null, customer_name: 'Jean Dupont', customer_email: 'jean.dupont@orange.fr', customer_phone: '+33-1-42-68-55-00', country: 'Pháp', notes: 'Chuyến đi kỷ niệm ngày cưới', total_amount: 93800000, currency: 'VND', status: 'completed', created_at: '2026-08-12T09:00:00Z', items: [{ item_type: 'tour', tour_id: 8, quantity: 2, unit_price: 46900000, metadata: { tour_name: 'Paris khám phá kinh đô ánh sáng 6N5Đ' } }] },
  { id: 4, booking_code: 'TV-20260901-004', user_id: null, customer_name: 'Kenji Tanaka', customer_email: 'tanaka.kenji@yahoo.co.jp', customer_phone: '+81-3-3567-8901', country: 'Nhật Bản', notes: 'Cần hướng dẫn viên nói tiếng Nhật', total_amount: 57800000, currency: 'VND', status: 'completed', created_at: '2026-08-14T16:20:00Z', items: [{ item_type: 'tour', tour_id: 7, quantity: 2, unit_price: 28900000, metadata: { tour_name: 'Tokyo — Fuji — Tokyo 6N5Đ' } }] },
  { id: 5, booking_code: 'TV-20260901-005', user_id: null, customer_name: 'Sarah Wilson', customer_email: 'sarah.w@outlook.com', customer_phone: '+61-2-9234-5678', country: 'Úc', notes: 'Wheelchair assistance requested', total_amount: 109800000, currency: 'VND', status: 'completed', created_at: '2026-08-15T11:45:00Z', items: [{ item_type: 'tour', tour_id: 21, quantity: 2, unit_price: 54900000, metadata: { tour_name: 'Úc — Sydney — Melbourne 7N6Đ' } }] },
  { id: 6, booking_code: 'TV-20260901-006', user_id: null, customer_name: 'Tan Wei Ming', customer_email: 'tan.wm@singnet.com.sg', customer_phone: '+65-6789-0123', country: 'Singapore', notes: 'Family booking with 2 kids', total_amount: 23980000, currency: 'VND', status: 'completed', created_at: '2026-08-16T15:10:00Z', items: [{ item_type: 'tour', tour_id: 6, quantity: 2, unit_price: 11990000, metadata: { tour_name: 'Singapore 4N3Đ' } }] },
  { id: 7, booking_code: 'TV-20260901-007', user_id: null, customer_name: 'Hans Mueller', customer_email: 'hans.mueller@gmx.de', customer_phone: '+49-30-1234567', country: 'Đức', notes: 'Please arrange pickup at airport', total_amount: 179800000, currency: 'VND', status: 'completed', created_at: '2026-08-17T08:30:00Z', items: [{ item_type: 'tour', tour_id: 22, quantity: 2, unit_price: 89900000, metadata: { tour_name: 'Thụy Sĩ — Ý — Pháp 10N9Đ' } }] },
  { id: 8, booking_code: 'TV-20260901-008', user_id: null, customer_name: 'Park Ji-hoon', customer_email: 'jihoon.park@naver.com', customer_phone: '+82-2-7654-3210', country: 'Hàn Quốc', notes: 'Connecting flight in Da Nang', total_amount: 33980000, currency: 'VND', status: 'completed', created_at: '2026-08-18T13:00:00Z', items: [{ item_type: 'tour', tour_id: 12, quantity: 2, unit_price: 16990000, metadata: { tour_name: 'Seoul — Nami — Everland 5N4Đ' } }] },
  { id: 9, booking_code: 'TV-20260901-009', user_id: null, customer_name: 'Somchai Prasert', customer_email: 'somchai.p@gmail.com', customer_phone: '+66-2-234-5678', country: 'Thái Lan', notes: 'Early check-in at hotel', total_amount: 14980000, currency: 'VND', status: 'completed', created_at: '2026-08-19T17:40:00Z', items: [{ item_type: 'tour', tour_id: 5, quantity: 2, unit_price: 7490000, metadata: { tour_name: 'Bangkok — Pattaya 5N4Đ' } }] },
  { id: 10, booking_code: 'TV-20260901-010', user_id: null, customer_name: 'Oliver Brown', customer_email: 'oliver.brown@bbc.co.uk', customer_phone: '+44-20-7946-0912', country: 'Vương quốc Anh', notes: 'Business trip booking', total_amount: 153800000, currency: 'VND', status: 'completed', created_at: '2026-08-20T10:05:00Z', items: [{ item_type: 'tour', tour_id: 25, quantity: 2, unit_price: 76900000, metadata: { tour_name: 'Vương quốc Anh — London — Scotland 8N7Đ' } }] },
  { id: 11, booking_code: 'TV-20260901-011', user_id: null, customer_name: 'Trần Thị Thu Hương', customer_email: 'huong.tran@gmail.com', customer_phone: '0912345678', country: 'Việt Nam', notes: 'Đặt vé bay đi Phú Quốc', total_amount: 4600000, currency: 'VND', status: 'completed', created_at: '2026-08-21T09:15:00Z', items: [{ item_type: 'flight', flight_id: 10, fare_id: 19, quantity: 4, unit_price: 1150000, metadata: { flight_number: 'VN-182', cabin: 'economy' } }] },
  { id: 12, booking_code: 'TV-20260901-012', user_id: null, customer_name: 'David Lee', customer_email: 'david.lee@hotmail.com', customer_phone: '+1-415-555-2671', country: 'Canada', notes: 'Tour Halong Bay VIP Cruise', total_amount: 11970000, currency: 'VND', status: 'completed', created_at: '2026-08-21T18:00:00Z', items: [{ item_type: 'tour', tour_id: 1, quantity: 3, unit_price: 3990000, metadata: { tour_name: 'Hà Nội — Hạ Long 3N2Đ: Khám phá kỳ quan thế giới' } }] }
];

class DatabaseStore {
  constructor() {
    this.data = this.loadFromStorage();
    this.initSupabase();
  }

  loadFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return JSON.parse(raw);
      }
    } catch (e) {
      console.warn('LocalStorage not available, running in-memory demo mode.', e);
    }
    return this.initSeedData();
  }

  initSeedData() {
    const initialData = {
      users: JSON.parse(JSON.stringify(SEED_USERS)),
      airlines: JSON.parse(JSON.stringify(SEED_AIRLINES)),
      airports: JSON.parse(JSON.stringify(SEED_AIRPORTS)),
      flights: JSON.parse(JSON.stringify(SEED_FLIGHTS)),
      flight_fares: JSON.parse(JSON.stringify(SEED_FARES)),
      tours: JSON.parse(JSON.stringify(SEED_TOURS)),
      bookings: JSON.parse(JSON.stringify(SEED_BOOKINGS))
    };
    this.saveToStorage(initialData);
    return initialData;
  }

  async initSupabase() {
    try {
      // Load tables from Supabase Cloud Database
      const [
        { data: users },
        { data: airlines },
        { data: airports },
        { data: flights },
        { data: flightFares },
        { data: tours },
        { data: bookings }
      ] = await Promise.all([
        supabase.from('users').select('*'),
        supabase.from('airlines').select('*'),
        supabase.from('airports').select('*'),
        supabase.from('flights').select('*'),
        supabase.from('flight_fares').select('*'),
        supabase.from('tours').select('*'),
        supabase.from('bookings').select('*')
      ]);

      let updated = false;

      if (users && users.length > 0) { this.data.users = users; updated = true; }
      if (airlines && airlines.length > 0) { this.data.airlines = airlines; updated = true; }
      if (airports && airports.length > 0) { this.data.airports = airports; updated = true; }
      if (flights && flights.length > 0) { this.data.flights = flights; updated = true; }
      if (flightFares && flightFares.length > 0) { this.data.flight_fares = flightFares; updated = true; }
      if (tours && tours.length > 0) { this.data.tours = tours; updated = true; }
      if (bookings && bookings.length > 0) { this.data.bookings = bookings; updated = true; }

      if (updated) {
        this.saveToStorage();
        console.log('✅ Supabase cloud database connected & synchronized.');
      } else {
        console.log('⚡ Supabase database active. Attempting automatic seed upload...');
        this.seedSupabase();
      }
    } catch (err) {
      console.warn('⚠️ Supabase connection warning (using local persistence fallback):', err);
    }
  }

  async seedSupabase() {
    try {
      await supabase.from('airports').upsert(SEED_AIRPORTS);
      await supabase.from('airlines').upsert(SEED_AIRLINES);
      await supabase.from('users').upsert(SEED_USERS);
      console.log('✅ Seed data uploaded to Supabase.');
    } catch (e) {
      console.warn('Failed auto-seeding Supabase:', e);
    }
  }

  async syncRecord(tableName, record) {
    try {
      const { data, error } = await supabase.from(tableName).upsert(record).select();
      if (error) {
        console.warn(`Supabase sync failed for table ${tableName}:`, error.message);
      } else {
        console.log(`Supabase synced ${tableName}:`, data);
      }
    } catch (err) {
      console.warn(`Supabase sync error on ${tableName}:`, err);
    }
  }

  async deleteRecord(tableName, id) {
    try {
      const { error } = await supabase.from(tableName).delete().eq('id', id);
      if (error) {
        console.warn(`Supabase delete failed for table ${tableName}:`, error.message);
      } else {
        console.log(`Supabase deleted record ${id} from ${tableName}`);
      }
    } catch (err) {
      console.warn(`Supabase delete error on ${tableName}:`, err);
    }
  }

  saveToStorage(dataToSave = this.data) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
  }

  resetToSeed() {
    this.data = this.initSeedData();
    return this.data;
  }
}

export const db = new DatabaseStore();

