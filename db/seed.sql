-- TravelViet Seed Data

-- 1. Users
INSERT OR IGNORE INTO users (id, username, password_hash, full_name, email, phone, country, role, avatar_url, created_at, updated_at) VALUES
(1, 'admin@travel.com', 'Admin123!', 'Quản Trị Viên TravelViet', 'admin@travel.com', '0901234567', 'Việt Nam', 'admin', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', '2026-01-01T08:00:00Z', '2026-01-01T08:00:00Z'),
(2, 'user@travel.com', 'User123!', 'Nguyễn Văn Du Khách', 'user@travel.com', '0987654321', 'Việt Nam', 'user', 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80', '2026-01-02T09:00:00Z', '2026-01-02T09:00:00Z');

-- 2. Airlines
INSERT OR IGNORE INTO airlines (id, name, code, logo_url, country, active) VALUES
(1, 'Vietnam Airlines', 'VN', 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=100&auto=format&fit=crop&q=80', 'Việt Nam', 1),
(2, 'VietJet Air', 'VJ', 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=100&auto=format&fit=crop&q=80', 'Việt Nam', 1),
(3, 'Bamboo Airways', 'QH', 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=100&auto=format&fit=crop&q=80', 'Việt Nam', 1),
(4, 'Pacific Airlines', 'BL', 'https://images.unsplash.com/photo-1508873696983-2df5293cb32b?w=100&auto=format&fit=crop&q=80', 'Việt Nam', 1),
(5, 'Singapore Airlines', 'SQ', 'https://images.unsplash.com/photo-1520437358207-323b43b50729?w=100&auto=format&fit=crop&q=80', 'Singapore', 1),
(6, 'Thai Airways', 'TG', 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?w=100&auto=format&fit=crop&q=80', 'Thái Lan', 1),
(7, 'Emirates', 'EK', 'https://images.unsplash.com/photo-1517479149777-5f3b1511d5ad?w=100&auto=format&fit=crop&q=80', 'UAE', 1),
(8, 'Qatar Airways', 'QR', 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=100&auto=format&fit=crop&q=80', 'Qatar', 1),
(9, 'Cathay Pacific', 'CX', 'https://images.unsplash.com/photo-1512753360435-329c4535a9a7?w=100&auto=format&fit=crop&q=80', 'Hong Kong', 1),
(10, 'AirAsia', 'AK', 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=100&auto=format&fit=crop&q=80', 'Malaysia', 1);

-- 3. Airports
INSERT OR IGNORE INTO airports (id, code, name, city, country) VALUES
(1, 'SGN', 'Sân bay Quốc tế Tân Sơn Nhất', 'Hồ Chí Minh', 'Việt Nam'),
(2, 'HAN', 'Sân bay Quốc tế Nội Bài', 'Hà Nội', 'Việt Nam'),
(3, 'DAD', 'Sân bay Quốc tế Đà Nẵng', 'Đà Nẵng', 'Việt Nam'),
(4, 'CXR', 'Sân bay Quốc tế Cam Ranh', 'Nha Trang', 'Việt Nam'),
(5, 'PQC', 'Sân bay Quốc tế Phú Quốc', 'Phú Quốc', 'Việt Nam'),
(6, 'SIN', 'Sân bay Quốc tế Changi', 'Singapore', 'Singapore'),
(7, 'BKK', 'Sân bay Quốc tế Suvarnabhumi', 'Bangkok', 'Thái Lan'),
(8, 'KUL', 'Sân bay Quốc tế Kuala Lumpur', 'Kuala Lumpur', 'Malaysia'),
(9, 'NRT', 'Sân bay Quốc tế Narita', 'Tokyo', 'Nhật Bản'),
(10, 'ICN', 'Sân bay Quốc tế Incheon', 'Seoul', 'Hàn Quốc'),
(11, 'CDG', 'Sân bay Quốc tế Charles de Gaulle', 'Paris', 'Pháp'),
(12, 'DXB', 'Sân bay Quốc tế Dubai', 'Dubai', 'UAE');

-- 4. Flights (32 flights)
INSERT OR IGNORE INTO flights (id, airline_id, flight_number, departure_airport_id, arrival_airport_id, departure_at, arrival_at, duration_minutes, stops, aircraft_type, trip_type, services_json, status, created_at, updated_at) VALUES
(1, 1, 'VN-210', 1, 2, '2026-09-10T06:00:00', '2026-09-10T08:15:00', 135, 0, 'Airbus A350-900', 'roundtrip', '["Suất ăn nóng", "Hành lý 23kg", "Giải trí màn hình"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(2, 2, 'VJ-124', 1, 2, '2026-09-10T07:30:00', '2026-09-10T09:40:00', 130, 0, 'Airbus A321neo', 'roundtrip', '["Hành lý xách tay 7kg", "Nước uống"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(3, 3, 'QH-202', 1, 2, '2026-09-10T09:15:00', '2026-09-10T11:25:00', 130, 0, 'Boeing 787-9', 'roundtrip', '["Suất ăn nhẹ", "Hành lý 20kg", "Cổng sạc USB"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(4, 1, 'VN-244', 1, 2, '2026-09-10T13:30:00', '2026-09-10T15:45:00', 135, 0, 'Boeing 787-10', 'oneway', '["Suất ăn nóng", "Hành lý 23kg", "Wifi trên máy bay"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(5, 2, 'VJ-156', 1, 2, '2026-09-10T18:45:00', '2026-09-10T20:55:00', 130, 0, 'Airbus A320', 'oneway', '["Hành lý xách tay 7kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(6, 4, 'BL-780', 1, 2, '2026-09-10T21:00:00', '2026-09-10T23:10:00', 130, 0, 'Airbus A320', 'oneway', '["Hành lý xách tay 7kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(7, 1, 'VN-112', 1, 3, '2026-09-11T08:00:00', '2026-09-11T09:25:00', 85, 0, 'Airbus A321', 'roundtrip', '["Suất ăn nhẹ", "Hành lý 23kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(8, 2, 'VJ-628', 1, 3, '2026-09-11T10:30:00', '2026-09-11T11:50:00', 80, 0, 'Airbus A321neo', 'roundtrip', '["Hành lý 7kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(9, 3, 'QH-154', 1, 3, '2026-09-11T15:00:00', '2026-09-11T16:20:00', 80, 0, 'Airbus A320', 'oneway', '["Nước uống", "Hành lý 20kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(10, 1, 'VN-182', 1, 5, '2026-09-12T07:15:00', '2026-09-12T08:20:00', 65, 0, 'ATR 72-600', 'roundtrip', '["Nước uống", "Hành lý 23kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(11, 2, 'VJ-322', 1, 5, '2026-09-12T11:45:00', '2026-09-12T12:45:00', 60, 0, 'Airbus A320', 'roundtrip', '["Hành lý 7kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(12, 3, 'QH-302', 1, 4, '2026-09-12T09:00:00', '2026-09-12T10:10:00', 70, 0, 'Airbus A320', 'oneway', '["Hành lý 20kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(13, 5, 'SQ-178', 1, 6, '2026-09-15T09:00:00', '2026-09-15T12:10:00', 130, 0, 'Boeing 787-10', 'roundtrip', '["Suất ăn quốc tế cao cấp", "Hành lý 30kg", "Màn hình giải trí KrisWorld", "Wifi"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(14, 2, 'VJ-811', 1, 6, '2026-09-15T14:15:00', '2026-09-15T17:25:00', 130, 0, 'Airbus A321', 'roundtrip', '["Hành lý xách tay 7kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(15, 6, 'TG-550', 1, 7, '2026-09-16T10:15:00', '2026-09-16T11:45:00', 90, 0, 'Airbus A350-900', 'roundtrip', '["Suất ăn Thái Lan", "Hành lý 30kg", "Đồ uống miễn phí"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(16, 10, 'AK-523', 1, 8, '2026-09-16T13:20:00', '2026-09-16T16:15:00', 115, 0, 'Airbus A320', 'oneway', '["Hành lý 7kg", "Cổng sạc"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(17, 1, 'VN-300', 2, 9, '2026-09-20T00:30:00', '2026-09-20T07:45:00', 315, 0, 'Boeing 787-9', 'roundtrip', '["2 bữa ăn nóng", "Hành lý 2 kiện 23kg", "Màn hình cá nhân"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(18, 9, 'CX-764', 1, 9, '2026-09-20T06:10:00', '2026-09-20T15:30:00', 440, 1, 'Airbus A350-1000', 'roundtrip', '["Quá cảnh Hong Kong", "Suất ăn cao cấp", "Hành lý 30kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(19, 1, 'VN-414', 2, 10, '2026-09-21T10:25:00', '2026-09-21T16:40:00', 255, 0, 'Airbus A350-900', 'roundtrip', '["Bữa ăn Hàn-Việt", "Hành lý 23kg", "Phim ảnh HD"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(20, 2, 'VJ-960', 3, 10, '2026-09-21T23:45:00', '2026-09-22T06:00:00', 255, 0, 'Airbus A321neo', 'roundtrip', '["Hành lý xách tay 7kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(21, 7, 'EK-393', 1, 12, '2026-09-25T23:55:00', '2026-09-26T04:20:00', 445, 0, 'Boeing 777-300ER', 'roundtrip', '["Giải trí ice 6500 kênh", "Suất ăn 5 sao", "Hành lý 35kg", "Rượu vang & Đồ uống cao cấp"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(22, 8, 'QR-971', 2, 12, '2026-09-25T19:30:00', '2026-09-26T03:45:00', 495, 1, 'Airbus A350-900', 'roundtrip', '["Quá cảnh Doha", "Dịch vụ 5 sao Skytrax", "Hành lý 30kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(23, 1, 'VN-019', 2, 11, '2026-09-28T23:15:00', '2026-09-29T07:00:00', 705, 0, 'Boeing 787-9', 'roundtrip', '["Bay thẳng Paris", "2 Bữa ăn nóng & Đồ uống", "Hành lý 2 kiện 23kg", "Bộ vệ sinh cá nhân"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(24, 7, 'EK-075', 1, 11, '2026-09-28T20:50:00', '2026-09-29T09:30:00', 940, 1, 'Airbus A380-800', 'roundtrip', '["Quá cảnh Dubai", "Máy bay 2 tầng A380", "Hành lý 35kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(25, 1, 'VN-211', 2, 1, '2026-09-15T09:00:00', '2026-09-15T11:15:00', 135, 0, 'Airbus A350-900', 'roundtrip', '["Suất ăn nóng", "Hành lý 23kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(26, 2, 'VJ-125', 2, 1, '2026-09-15T14:30:00', '2026-09-15T16:40:00', 130, 0, 'Airbus A321neo', 'roundtrip', '["Hành lý 7kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(27, 3, 'QH-203', 2, 1, '2026-09-15T19:00:00', '2026-09-15T21:10:00', 130, 0, 'Boeing 787-9', 'roundtrip', '["Suất ăn nhẹ", "Hành lý 20kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(28, 5, 'SQ-179', 6, 1, '2026-09-20T18:30:00', '2026-09-20T19:40:00', 130, 0, 'Boeing 787-10', 'roundtrip', '["Suất ăn quốc tế", "Hành lý 30kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(29, 6, 'TG-551', 7, 1, '2026-09-22T14:00:00', '2026-09-22T15:30:00', 90, 0, 'Airbus A350-900', 'roundtrip', '["Suất ăn Thái", "Hành lý 30kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(30, 1, 'VN-301', 9, 2, '2026-09-27T09:30:00', '2026-09-27T13:45:00', 315, 0, 'Boeing 787-9', 'roundtrip', '["Suất ăn Nhật", "Hành lý 2 kiện 23kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(31, 7, 'EK-394', 12, 1, '2026-10-02T09:15:00', '2026-10-02T19:35:00', 440, 0, 'Boeing 777-300ER', 'roundtrip', '["Suất ăn 5 sao", "Hành lý 35kg"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),
(32, 1, 'VN-018', 11, 2, '2026-10-05T13:40:00', '2026-10-06T06:30:00', 710, 0, 'Boeing 787-9', 'roundtrip', '["Suất ăn Pháp", "Hành lý 2 kiện"]', 'scheduled', '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z');

-- 5. Flight Fares (Economy & Business for each flight)
INSERT OR IGNORE INTO flight_fares (id, flight_id, cabin, price, currency, baggage, seat_selection, meal) VALUES
(1, 1, 'economy', 1850000, 'VND', '23kg gửi + 12kg xách tay', 0, 1),
(2, 1, 'business', 4250000, 'VND', '32kg gửi + 18kg xách tay', 1, 1),
(3, 2, 'economy', 1190000, 'VND', '7kg xách tay', 0, 0),
(4, 2, 'business', 2890000, 'VND', '20kg gửi + 10kg xách tay (SkyBoss)', 1, 1),
(5, 3, 'economy', 1450000, 'VND', '20kg gửi + 7kg xách tay', 0, 1),
(6, 3, 'business', 3600000, 'VND', '30kg gửi + 14kg xách tay', 1, 1),
(7, 4, 'economy', 1950000, 'VND', '23kg gửi + 12kg xách tay', 0, 1),
(8, 4, 'business', 4500000, 'VND', '32kg gửi + 18kg xách tay', 1, 1),
(9, 5, 'economy', 990000, 'VND', '7kg xách tay', 0, 0),
(10, 5, 'business', 2490000, 'VND', '20kg gửi + 10kg xách tay', 1, 1),
(11, 6, 'economy', 890000, 'VND', '7kg xách tay', 0, 0),
(12, 6, 'business', 2190000, 'VND', '20kg gửi + 10kg xách tay', 1, 1),
(13, 7, 'economy', 1250000, 'VND', '23kg gửi', 0, 1),
(14, 7, 'business', 2950000, 'VND', '32kg gửi', 1, 1),
(15, 8, 'economy', 780000, 'VND', '7kg xách tay', 0, 0),
(16, 8, 'business', 1980000, 'VND', '20kg gửi', 1, 1),
(17, 9, 'economy', 950000, 'VND', '20kg gửi', 0, 1),
(18, 9, 'business', 2350000, 'VND', '30kg gửi', 1, 1),
(19, 10, 'economy', 1150000, 'VND', '23kg gửi', 0, 0),
(20, 10, 'business', 2650000, 'VND', '32kg gửi', 1, 1),
(21, 11, 'economy', 690000, 'VND', '7kg xách tay', 0, 0),
(22, 11, 'business', 1890000, 'VND', '20kg gửi', 1, 1),
(23, 12, 'economy', 850000, 'VND', '20kg gửi', 0, 1),
(24, 12, 'business', 2150000, 'VND', '30kg gửi', 1, 1),
(25, 13, 'economy', 4850000, 'VND', '30kg gửi + 7kg xách tay', 0, 1),
(26, 13, 'business', 14500000, 'VND', '40kg gửi + Ghế nằm 180 độ', 1, 1),
(27, 14, 'economy', 2650000, 'VND', '7kg xách tay', 0, 0),
(28, 14, 'business', 6900000, 'VND', '30kg gửi + SkyBoss Lounge', 1, 1),
(29, 15, 'economy', 3750000, 'VND', '30kg gửi + 7kg xách tay', 0, 1),
(30, 15, 'business', 11200000, 'VND', '40kg gửi + Royal Silk Class', 1, 1),
(31, 16, 'economy', 2150000, 'VND', '7kg xách tay', 0, 0),
(32, 16, 'business', 5400000, 'VND', '20kg gửi + Premium Flatbed', 1, 1),
(33, 17, 'economy', 9800000, 'VND', '2 kiện 23kg + 12kg xách tay', 0, 1),
(34, 17, 'business', 27500000, 'VND', '2 kiện 32kg + Ghế phẳng Lotus', 1, 1),
(35, 18, 'economy', 8900000, 'VND', '30kg gửi + 7kg xách tay', 0, 1),
(36, 18, 'business', 24800000, 'VND', '40kg gửi + Cathay Lounge', 1, 1),
(37, 19, 'economy', 7900000, 'VND', '23kg gửi + 12kg xách tay', 0, 1),
(38, 19, 'business', 21500000, 'VND', '32kg gửi + Lotus Lounge', 1, 1),
(39, 20, 'economy', 5200000, 'VND', '7kg xách tay', 0, 0),
(40, 20, 'business', 13500000, 'VND', '30kg gửi + SkyBoss', 1, 1),
(41, 21, 'economy', 16800000, 'VND', '35kg gửi + 7kg xách tay', 0, 1),
(42, 21, 'business', 48500000, 'VND', '40kg gửi + Quầy Bar trên không', 1, 1),
(43, 22, 'economy', 15200000, 'VND', '30kg gửi + 7kg xách tay', 0, 1),
(44, 22, 'business', 46000000, 'VND', '40kg gửi + Qsuite đẳng cấp', 1, 1),
(45, 23, 'economy', 22500000, 'VND', '2 kiện 23kg', 0, 1),
(46, 23, 'business', 68000000, 'VND', '2 kiện 32kg + Ghế ngả thành giường', 1, 1),
(47, 24, 'economy', 19800000, 'VND', '35kg gửi', 0, 1),
(48, 24, 'business', 62500000, 'VND', '40kg gửi + Onboard Lounge A380', 1, 1),
(49, 25, 'economy', 1850000, 'VND', '23kg gửi', 0, 1),
(50, 25, 'business', 4250000, 'VND', '32kg gửi', 1, 1),
(51, 26, 'economy', 1190000, 'VND', '7kg xách tay', 0, 0),
(52, 26, 'business', 2890000, 'VND', '20kg gửi', 1, 1),
(53, 27, 'economy', 1450000, 'VND', '20kg gửi', 0, 1),
(54, 27, 'business', 3600000, 'VND', '30kg gửi', 1, 1),
(55, 28, 'economy', 4850000, 'VND', '30kg gửi', 0, 1),
(56, 28, 'business', 14500000, 'VND', '40kg gửi', 1, 1),
(57, 29, 'economy', 3750000, 'VND', '30kg gửi', 0, 1),
(58, 29, 'business', 11200000, 'VND', '40kg gửi', 1, 1),
(59, 30, 'economy', 9800000, 'VND', '2 kiện 23kg', 0, 1),
(60, 30, 'business', 27500000, 'VND', '2 kiện 32kg', 1, 1),
(61, 31, 'economy', 16800000, 'VND', '35kg gửi', 0, 1),
(62, 31, 'business', 48500000, 'VND', '40kg gửi', 1, 1),
(63, 32, 'economy', 22500000, 'VND', '2 kiện 23kg', 0, 1),
(64, 32, 'business', 68000000, 'VND', '2 kiện 32kg', 1, 1);

-- 6. Tours (26 tours, featuring 8 specified tours + 18 other tours for pagination test)
INSERT OR IGNORE INTO tours (id, name, operator_name, thumbnail_url, departure_point, destination, departure_date, return_date, days, nights, airline_id, flight_duration_minutes, aircraft_type, price, currency, services_json, description, featured, created_at, updated_at) VALUES
-- 8 Featured Tours
(1, 'Hà Nội — Hạ Long 3N2Đ: Khám phá kỳ quan thế giới', 'Du Lịch Việt Explorer', 'https://images.unsplash.com/photo-1528127269322-539801943592?w=600&h=400&auto=format&fit=crop&q=80', 'Hà Nội', 'Vịnh Hạ Long, Quảng Ninh', '2026-09-15', '2026-09-17', 3, 2, 1, 135, 'Airbus A350-900', 3990000, 'VND', '["Khách sạn 4 sao & Du thuyền 5 sao", "Vé tham quan trọn gói", "Xe đưa đón limousine cao cấp", "Bảo hiểm du lịch 100tr", "Hướng dẫn viên nhiệt tình"]', 'Hành trình tuyệt mỹ đưa quý khách chiêm ngưỡng hàng ngàn đảo đá vôi kỳ vĩ trên Vịnh Hạ Long, trải nghiệm chèo thuyền kayak, thăm hang Sửng Sốt và thưởng thức ẩm thực hải sản đặc sắc.', 1, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(2, 'Đà Nẵng — Hội An — Bà Nà Hills 4N3Đ', 'Saigon Tourist Pro', 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=600&h=400&auto=format&fit=crop&q=80', 'Hồ Chí Minh', 'Đà Nẵng & Hội An', '2026-09-18', '2026-09-21', 4, 3, 1, 85, 'Airbus A321', 5490000, 'VND', '["Khách sạn 4 sao trung tâm biển Mỹ Khê", "Vé cáp treo Bà Nà Hills + Cầu Vàng", "Thả hoa đăng phố cổ Hội An", "Các bữa ăn đặc sản miền Trung"]', 'Khám phá thành phố đáng sống Đà Nẵng, check-in Cầu Vàng huyền ảo trên đỉnh Bà Nà và lạc bước trong không gian lung linh hoài cổ của phố cổ Hội An về đêm.', 1, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(3, 'Phú Quốc nghỉ dưỡng 4N3Đ: Thiên đường đảo Ngọc', 'Vietravel Luxury', 'https://images.unsplash.com/photo-1589394815804-964ed0be2eb5?w=600&h=400&auto=format&fit=crop&q=80', 'Hồ Chí Minh', 'Đảo Phú Quốc, Kiên Giang', '2026-09-20', '2026-09-23', 4, 3, 3, 60, 'Boeing 787-9', 6890000, 'VND', '["Resort 5 sao có bãi biển riêng", "Tour cano 4 đảo & cáp treo Hòn Thơm", "Vé VinWonders & Safari trọn gói", "Thưởng thức tiệc BBQ hải sản hoàng hôn"]', 'Trải nghiệm kỳ nghỉ dưỡng thượng lưu tại thiên đường biển ngọc Phú Quốc với làn nước xanh ngọc bích, lặn ngắm san hô tự nhiên và chiêm ngưỡng hoàng hôn rực rỡ tại Sunset Sanato.', 1, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(4, 'Đà Lạt săn mây 3N2Đ: Thành phố sương mù mộng mơ', 'Hoa Dalat Travel', 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&h=400&auto=format&fit=crop&q=80', 'Hồ Chí Minh', 'Đà Lạt, Lâm Đồng', '2026-09-22', '2026-09-24', 3, 2, 2, 50, 'Airbus A320', 2890000, 'VND', '["Khách sạn 3 sao phong cách vintage", "Xe đưa đón săn mây đồi chè Cầu Đất lúc bình minh", "Vé tham quan Puppy Farm & Cổng Trời Bali", "Lẩu gà lá é & buffet rau Đà Lạt"]', 'Tận hưởng bầu không khí se lạnh, hòa mình vào biển mây bồng bềnh lúc rạng đông, dạo bước quanh bờ hồ Xuân Hương thơ mộng và thưởng thức ly cà phê ấm nóng giữa phố núi.', 1, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(5, 'Bangkok — Pattaya 5N4Đ: Xứ sở Chùa Vàng rực rỡ', 'Siam Discovery Tours', 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?w=600&h=400&auto=format&fit=crop&q=80', 'Hồ Chí Minh', 'Bangkok & Pattaya, Thái Lan', '2026-09-25', '2026-09-29', 5, 4, 6, 90, 'Airbus A350-900', 7490000, 'VND', '["Vé máy bay khứ hồi gồm 20kg hành lý", "Khách sạn 4 sao chuẩn quốc tế", "Dạo thuyền sông Chao Phraya", "Show diễn Alcazar rực rỡ tại Pattaya", "Buffet 86 tầng Baiyoke Sky"]', 'Hành trình khám phá đất nước Thái Lan tươi đẹp: chiêm bái các ngôi chùa cổ kính linh thiêng, thỏa sức mua sắm tại Iconsiam và trải nghiệm cuộc sống đêm sôi động bên bãi biển Pattaya.', 1, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(6, 'Singapore 4N3Đ: Quốc đảo sư tử hiện đại & xanh sạch', 'Lion City Holidays', 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=600&h=400&auto=format&fit=crop&q=80', 'Hồ Chí Minh', 'Singapore', '2026-09-28', '2026-10-01', 4, 3, 5, 130, 'Boeing 787-10', 11990000, 'VND', '["Bay cùng hãng 5 sao Singapore Airlines", "Khách sạn 4 sao trung tâm Orchard", "Vé Gardens by the Bay & Cloud Forest", "Tham quan đảo Sentosa & Universal Studios"]', 'Khám phá biểu tượng kiến trúc đỉnh cao Marina Bay Sands, chiêm ngưỡng siêu cây phát sáng Gardens by the Bay và trải nghiệm văn hóa đa sắc tộc phong phú tại Singapore.', 1, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(7, 'Tokyo — Fuji — Tokyo 6N5Đ: Xứ sở hoa anh đào & Núi Phú Sĩ', 'Japan Heritage Journey', 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=600&h=400&auto=format&fit=crop&q=80', 'Hà Nội', 'Tokyo & Núi Phú Sĩ, Nhật Bản', '2026-10-05', '2026-10-10', 6, 5, 1, 315, 'Boeing 787-9', 28900000, 'VND', '["Bay thẳng cùng Vietnam Airlines", "Trải nghiệm tắm Onsen truyền thống Nhật Bản", "Tham quan trạm số 5 Núi Phú Sĩ & Làng cổ Oshino Hakkai", "Thưởng thức thịt bò Wagyu & Cua tuyết"]', 'Chiêm ngưỡng vẻ đẹp hùng vĩ của Núi Phú Sĩ phủ tuyết trắng, hòa vào nhịp sống sầm uất tại ngã tư Shibuya và viếng thăm ngôi chùa Asakusa Kannon cổ kính nhất Tokyo.', 1, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(8, 'Paris khám phá kinh đô ánh sáng 6N5Đ', 'Euro Star Travel', 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=600&h=400&auto=format&fit=crop&q=80', 'Hà Nội', 'Paris, Pháp', '2026-10-12', '2026-10-17', 6, 5, 1, 705, 'Boeing 787-9', 46900000, 'VND', '["Bay thẳng Hà Nội - Paris Boeing 787", "Khách sạn 4 sao gần tháp Eiffel", "Du thuyền sông Seine ngắm hoàng hôn", "Vé bảo tàng Louvre & Cung điện Versailles", "Visa Schengen thủ tục nhanh"]', 'Hành trình lãng mạn tại thủ đô hoa lệ của nước Pháp: dạo bước trên đại lộ Champs-Élysées, ngắm tháp Eiffel rực sáng trong đêm và thưởng thức ly vang Pháp tại quán cà phê góc phố Paris.', 1, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

-- 18 additional tours for catalog & pagination testing (total 26 tours)
(9, 'Nha Trang biển hẹn 4N3Đ: Lặn biển & VinWonders', 'Nha Trang Sun Travel', 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?w=600&h=400&auto=format&fit=crop&q=80', 'Hồ Chí Minh', 'Nha Trang, Khánh Hòa', '2026-09-16', '2026-09-19', 4, 3, 2, 60, 'Airbus A320', 4290000, 'VND', '["Khách sạn 4 sao view biển", "Tour 3 đảo vip lặn biển ngắm san hô", "Vé vui chơi VinWonders trọn ngày", "Tắm bùn khoáng nóng Tháp Bà"]', 'Khám phá một trong những vịnh biển đẹp nhất hành tinh cùng thành phố biển Nha Trang sôi động.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(10, 'Sapa — Fansipan 3N2Đ: Chinh phục nóc nhà Đông Dương', 'Tây Bắc Discovery', 'https://images.unsplash.com/photo-1570784332176-fdd73da66f03?w=600&h=400&auto=format&fit=crop&q=80', 'Hà Nội', 'Sapa, Lào Cai', '2026-09-17', '2026-09-19', 3, 2, 1, 0, 'Xe Limousine VIP', 3490000, 'VND', '["Khách sạn 4 sao view thung lũng Mường Hoa", "Vé cáp treo Fansipan Legend", "Bản Cát Cát xinh đẹp", "Thưởng thức lẩu cá tầm cá hồi"]', 'Chạm tay vào cột mốc đỉnh Fansipan 3.143m và ngắm nhìn những thửa ruộng bậc thang vàng óng mùa lúa chín.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(11, 'Quy Nhơn — Phú Yên 4N3Đ: Xứ sở hoa vàng trên cỏ xanh', 'Bình Định Travel', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&h=400&auto=format&fit=crop&q=80', 'Hồ Chí Minh', 'Quy Nhơn & Phú Yên', '2026-09-19', '2026-09-22', 4, 3, 3, 65, 'Airbus A320', 4890000, 'VND', '["Resort biển Quy Nhơn 4 sao", "Check-in Kỳ Co - Eo Gió tuyệt đẹp", "Thăm Ghềnh Đá Đĩa độc nhất vô nhị", "Hải sản đầm Ô Loan trứ danh"]', 'Hành trình chạm đến nét đẹp hoang sơ, nguyên bản của dải đất duyên hải miền Trung.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(12, 'Seoul — Nami — Everland 5N4Đ: Mùa thu Hàn Quốc', 'K-Travel International', 'https://images.unsplash.com/photo-1538485399081-7191377e8241?w=600&h=400&auto=format&fit=crop&q=80', 'Hà Nội', 'Seoul, Hàn Quốc', '2026-10-08', '2026-10-12', 5, 4, 1, 255, 'Airbus A350-900', 16990000, 'VND', '["Khách sạn 4 sao Seoul", "Đảo Nami lãng mạn rực rỡ sắc lá đỏ", "Công viên giải trí Everland", "Cung điện Gyeongbokgung cổ kính"]', 'Tận hưởng không gian lãng mạn của mùa thu xứ sở kim chi cùng những trải nghiệm văn hóa độc đáo.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(13, 'Dubai — Abu Dhabi 5N4Đ: Thành phố của những kỷ lục', 'Emirates Grand Travel', 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=400&auto=format&fit=crop&q=80', 'Hồ Chí Minh', 'Dubai & Abu Dhabi, UAE', '2026-10-15', '2026-10-19', 5, 4, 7, 445, 'Boeing 777-300ER', 32900000, 'VND', '["Bay cùng hãng 5 sao Emirates", "Khách sạn 5 sao sang trọng", "Safari sa mạc & cưỡi lạc đà", "Lên tháp Burj Khalifa cao nhất thế giới", "Thánh đường Sheikh Zayed tráng lệ"]', 'Khám phá sự giàu có xa hoa bậc nhất thế giới giữa lòng sa mạc Ả Rập kỳ vĩ.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(14, 'Kuala Lumpur — Genting 4N3Đ: Trải nghiệm Malaysia', 'Asean Express', 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=600&h=400&auto=format&fit=crop&q=80', 'Hồ Chí Minh', 'Kuala Lumpur, Malaysia', '2026-09-24', '2026-09-27', 4, 3, 10, 115, 'Airbus A320', 6590000, 'VND', '["Khách sạn 4 sao trung tâm Bukit Bintang", "Tháp đôi Petronas Twin Towers", "Động Batu linh thiêng bậc thang rực rỡ", "Cao nguyên giải trí Genting Highlands"]', 'Khám phá vẻ đẹp đa văn hóa đầy màu sắc và những công trình hiện đại của Malaysia.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(15, 'Huế — Di sản miền Cố Đô 3N2Đ', 'Cố Đô Heritage', 'https://images.unsplash.com/photo-1584092446827-c81b6dc19b16?w=600&h=400&auto=format&fit=crop&q=80', 'Hà Nội', 'Huế, Thừa Thiên Huế', '2026-09-21', '2026-09-23', 3, 2, 1, 75, 'Airbus A321', 3290000, 'VND', '["Khách sạn 4 sao bên bờ sông Hương", "Vé Đại Nội & Lăng Khải Định, Tự Đức", "Ca Huế trên sông Hương về đêm", "Cơm cung đình & bánh bèo nậm lọc"]', 'Tìm về nét trầm mặc, uy nghiêm và thi vị của triều đại phong kiến cuối cùng của Việt Nam.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(16, 'Côn Đảo huyền thoại 3N2Đ: Về miền biển thiêng', 'Côn Đảo Discovery', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&auto=format&fit=crop&q=80', 'Hồ Chí Minh', 'Côn Đảo, Bà Rịa - Vũng Tàu', '2026-09-26', '2026-09-28', 3, 2, 3, 50, 'Embraer 190', 6290000, 'VND', '["Resort 4 sao bãi biển Đầm Trầu", "Viếng nghĩa trang Hàng Dương & mộ Cô Sáu", "Hệ thống nhà tù Côn Đảo lịch sử", "Ngắm rùa biển đẻ trứng tại Hòn Bảy Cạnh"]', 'Hành trình tri ân lịch sử và hòa mình cùng thiên nhiên hoang sơ thanh bình tuyệt đối.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(17, 'Hà Giang hùng vĩ 3N2Đ: Mùa hoa tam giác mạch', 'Đông Bắc Adventure', 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&h=400&auto=format&fit=crop&q=80', 'Hà Nội', 'Hà Giang', '2026-10-02', '2026-10-04', 3, 2, 1, 0, 'Xe Limousine VIP', 3190000, 'VND', '["Homestay phong cách dân tộc ấm cúng", "Chinh phục đèo Mã Pí Lèng đệ nhất hùng quan", "Đi thuyền trên hẻm vực Tu Sản - sông Nho Quế", "Cột cờ Lũng Cú cực Bắc Tổ quốc"]', 'Cảm nhận sự bao la của đất trời và sức sống mãnh liệt của đồng bào trên cao nguyên đá.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(18, 'Cần Thơ — Miền Tây sông nước 2N1Đ', 'Sông Mê Kông Travel', 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=600&h=400&auto=format&fit=crop&q=80', 'Hồ Chí Minh', 'Cần Thơ & Bến Tre', '2026-09-27', '2026-09-28', 2, 1, 2, 0, 'Xe du lịch cao cấp', 1890000, 'VND', '["Khách sạn 4 sao trung tâm bến Ninh Kiều", "Chợ nổi Cái Răng tấp nập buổi sớm", "Thăm vườn trái cây trĩu quả", "Đờn ca tài tử Nam Bộ"]', 'Trải nghiệm nét sinh hoạt sông nước mộc mạc, đậm chất hào sảng của người dân Nam Bộ.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(19, 'Phan Thiết — Mũi Né 3N2Đ: Nắng vàng cát trắng', 'Biển Xanh Tour', 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&auto=format&fit=crop&q=80', 'Hồ Chí Minh', 'Mũi Né, Bình Thuận', '2026-09-29', '2026-10-01', 3, 2, 2, 0, 'Xe Limousine VIP', 2790000, 'VND', '["Resort 4 sao sát biển", "Trải nghiệm xe jeep địa hình Đồi Cát Bay", "Check-in Suối Tiên & Làng Chài", "Lâu đài rượu vang RD"]', 'Tận hưởng kỳ nghỉ sảng khoái với biển xanh cát trắng và những trò chơi trượt cát hấp dẫn.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(20, 'Đảo Lý Sơn 3N2Đ: Vương quốc tỏi giữa trùng khơi', 'Quảng Ngãi Tourist', 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&h=400&auto=format&fit=crop&q=80', 'Đà Nẵng', 'Đảo Lý Sơn, Quảng Ngãi', '2026-10-01', '2026-10-03', 3, 2, 1, 0, 'Tàu cao tốc Super Biển Đông', 3590000, 'VND', '["Khách sạn biển view đẹp", "Cổng Tò Vò kiệt tác nham thạch", "Đỉnh Thới Lới & Cột cờ Tổ quốc", "Lặn ngắm san hô Đảo Bé nước trong vắt"]', 'Chiêm ngưỡng vết tích của những miệng núi lửa hàng triệu năm tuổi giữa biển khơi trong vắt.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(21, 'Úc — Sydney — Melbourne 7N6Đ: Xứ sở Kangaroo', 'Oceania Discovery', 'https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?w=600&h=400&auto=format&fit=crop&q=80', 'Hồ Chí Minh', 'Sydney & Melbourne, Úc', '2026-10-18', '2026-10-24', 7, 6, 1, 510, 'Boeing 787-9', 54900000, 'VND', '["Bay thẳng cùng Vietnam Airlines", "Khách sạn 4 sao trung tâm", "Nhà hát con sò Opera House & Cầu cảng Sydney", "Cung đường biển Great Ocean Road", "Xem chim cánh cụt đảo Phillip"]', 'Khám phá thiên nhiên kỳ vĩ và những thành phố đáng sống hàng đầu thế giới tại nước Úc.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(22, 'Thụy Sĩ — Ý — Pháp 10N9Đ: Trái tim Châu Âu', 'Euro Heritage Travel', 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=600&h=400&auto=format&fit=crop&q=80', 'Hà Nội', 'Zurich, Rome, Paris', '2026-10-20', '2026-10-29', 10, 9, 8, 720, 'Airbus A350-900', 89900000, 'VND', '["Bay hãng 5 sao Qatar Airways", "Khách sạn 4 sao chuẩn Châu Âu", "Lên đỉnh núi tuyết Titlis Thụy Sĩ", "Thành phố kênh đào Venice & Đấu trường La Mã Rome", "Thủ đô ánh sáng Paris"]', 'Hành trình trong mơ qua 3 quốc gia hoa lệ và lãng mạn nhất lục địa già Châu Âu.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(23, 'Bali — Đảo ngọc Indonesia 4N3Đ', 'Indonesia Sun Tour', 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600&h=400&auto=format&fit=crop&q=80', 'Hồ Chí Minh', 'Bali, Indonesia', '2026-10-04', '2026-10-07', 4, 3, 2, 230, 'Airbus A321neo', 9890000, 'VND', '["Resort 4-5 sao hồ bơi vô cực", "Cổng trời Lempuyang & Đền nước Ulun Danu", "Check-in xích đu Bali Swing giữa rừng", "Hoàng hôn lãng mạn tại bãi biển Jimbaran"]', 'Hòa mình vào thiên đường nhiệt đới Bali với nền văn hóa đền đài Hindu huyền bí và cảnh sắc mộng mơ.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(24, 'Đài Loan — Đài Bắc — Đài Trung 5N4Đ', 'Formosa Wonder', 'https://images.unsplash.com/photo-1508248467877-aec1b08de376?w=600&h=400&auto=format&fit=crop&q=80', 'Hồ Chí Minh', 'Đài Bắc & Đài Trung, Đài Loan', '2026-10-10', '2026-10-14', 5, 4, 9, 210, 'Airbus A330', 12490000, 'VND', '["Khách sạn 4 sao trung tâm", "Tháp Taipei 101 biểu tượng", "Thả đèn trời Phố cổ Thập Phần & Cửu Phần", "Thưởng thức ẩm thực chợ đêm Ximending"]', 'Khám phá xứ Đài với ẩm thực đường phố phong phú, cảnh sắc thiên nhiên hữu tình và kiến trúc độc đáo.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(25, 'Vương quốc Anh — London — Scotland 8N7Đ', 'British Crown Tour', 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=600&h=400&auto=format&fit=crop&q=80', 'Hà Nội', 'London & Edinburgh, UK', '2026-10-22', '2026-10-29', 8, 7, 1, 740, 'Boeing 787-9', 76900000, 'VND', '["Bay thẳng Vietnam Airlines", "Khách sạn 4 sao tiêu chuẩn Anh quốc", "Tháp đồng hồ Big Ben & Cung điện Buckingham", "Lâu đài Edinburgh cổ kính", "Trải nghiệm trà chiều chuẩn quý tộc Anh"]', 'Hành trình xuyên qua các thành phố cổ kính và vùng cao nguyên lãng mạn của xứ sở sương mù.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z'),

(26, 'Ai Cập — Kim Tự Tháp & Du thuyền sông Nile 8N7Đ', 'Pharaoh Heritage', 'https://images.unsplash.com/photo-1503177112294-73388a45c025?w=600&h=400&auto=format&fit=crop&q=80', 'Hồ Chí Minh', 'Cairo, Luxor, Aswan, Ai Cập', '2026-11-01', '2026-11-08', 8, 7, 7, 540, 'Boeing 777-300ER', 64900000, 'VND', '["Bay cùng Emirates quá cảnh Dubai", "Khách sạn 5 sao & Du thuyền 5 sao sông Nile 4 đêm", "Chiêm ngưỡng Đại Kim Tự Tháp Giza & Nhân sư", "Thung lũng các vị vua Luxor", "Bảo tàng văn minh Ai Cập"]', 'Ngược dòng lịch sử tìm về một trong những nền văn minh rực rỡ và bí ẩn nhất nhân loại bên dòng sông Nile huyền thoại.', 0, '2026-08-01T00:00:00Z', '2026-08-01T00:00:00Z');

-- 7. Tour Itineraries for Featured Tours
INSERT OR IGNORE INTO tour_itineraries (id, tour_id, day_number, title, description) VALUES
-- Tour 1: Ha Noi - Ha Long
(1, 1, 1, 'Hà Nội — Cảng Tuần Châu — Khởi hành Du thuyền Vịnh Hạ Long', 'Xe đón quý khách tại trung tâm Hà Nội, di chuyển theo cao tốc đến Hạ Long. Làm thủ tục lên du thuyền 5 sao, thưởng thức bữa trưa hải sản tươi ngon trong khi du thuyền lướt nhẹ qua hòn Đỉnh Hương, hòn Gà Chọi. Chiều thăm hang Sửng Sốt và tắm biển tại đảo Ti Tốp.'),
(2, 1, 2, 'Hang Luồn — Chèo Kayak — Tiệc hoàng hôn Sunset Party', 'Khởi đầu ngày mới với bài tập Thái Cực Quyền trên boong tàu ngắm bình minh. Trải nghiệm chèo thuyền kayak khám phá hang Luồn nước xanh biếc. Buổi chiều tham gia lớp học nấu ăn truyền thống và thưởng thức tiệc BBQ hải sản sang trọng dưới bầu trời sao.'),
(3, 1, 3, 'Thăm hang Sáng Tối — Về đất liền — Trở lại Hà Nội', 'Thưởng thức bữa sáng buffet nhẹ ngắm cảnh vịnh buổi sớm. Du thuyền đưa khách khám phá hang Sáng Tối. 11h00 làm thủ tục trả phòng, dùng bữa trưa tại nhà hàng cảng quốc tế. Xe đưa đoàn về lại Hà Nội, kết thúc chuyến hành trình tuyệt vời.');

-- Tour 2: Da Nang - Hoi An - Ba Na Hills
INSERT OR IGNORE INTO tour_itineraries (id, tour_id, day_number, title, description) VALUES
(4, 2, 1, 'Đón sân bay Đà Nẵng — Bán đảo Sơn Trà — Biển Mỹ Khê', 'Xe và hướng dẫn viên đón quý khách tại sân bay Quốc tế Đà Nẵng. Đoàn viếng chùa Linh Ứng Bãi Bụt chiêm ngưỡng tượng Phật Bà Quan Âm 67m hướng ra biển Đông. Nhận phòng khách sạn 4 sao ven biển Mỹ Khê và tự do tắm biển.'),
(5, 2, 2, 'Bà Nà Hills — Cầu Vàng — Làng Pháp mộng mơ', 'Khởi hành đến Sun World Bà Nà Hills, trải nghiệm tuyến cáp treo đạt nhiều kỷ lục thế giới. Check-in Cầu Vàng trứ danh sừng sững giữa biển mây. Vui chơi thỏa thích tại Fantasy Park và thưởng thức buffet hơn 100 món quốc tế tại nhà hàng Làng Pháp.'),
(6, 2, 3, 'Ngũ Hành Sơn — Làng đá mỹ nghệ — Phố cổ Hội An lung linh hoa đăng', 'Tham quan danh thắng Ngũ Hành Sơn với các hang động huyền bí. Chiều di chuyển về Đô thị cổ Hội An: thăm Chùa Cầu Nhật Bản, nhà cổ Tấn Ký, hội quán Phúc Kiến. Thưởng thức đặc sản cao lầu, mì Quảng và đi thuyền thả hoa đăng trên sông Hoài.'),
(7, 2, 4, 'Chợ Hàn mua sắm đặc sản — Tạm biệt Đà Nẵng', 'Quý khách dùng điểm tâm sáng, tự do dạo phố và mua sắm đặc sản chả bò, mực một nắng tại Chợ Hàn. Xe đưa đoàn ra sân bay Đà Nẵng đáp chuyến bay về lại điểm xuất phát.');

-- Tour 3: Phu Quoc
INSERT OR IGNORE INTO tour_itineraries (id, tour_id, day_number, title, description) VALUES
(8, 3, 1, 'Đón khách tại Phú Quốc — Grand World Thành phố không ngủ', 'Đón quý khách tại sân bay Phú Quốc, xe đưa về resort 5 sao nhận phòng. Buổi chiều tham quan Grand World: check-in kênh đào Venice, xem show diễn Tinh Hoa Việt Nam và màn nhạc nước ánh sáng huyền ảo.'),
(9, 3, 2, 'Tour Cano 4 Đảo — Công viên san hô — Cáp treo Hòn Thơm vượt biển', 'Trải nghiệm cano siêu tốc khám phá Hòn Móng Tay, Hòn Gầm Ghì, Hòn Mây Rút. Lặn ngắm rạn san hô tự nhiên rực rỡ sắc màu. Trải nghiệm cáp treo 3 dây vượt biển dài nhất thế giới sang đảo Hòn Thơm vui chơi tại công viên nước Aquatopia.'),
(10, 3, 3, 'VinWonders & Vinpearl Safari — Ngắm hoàng hôn Sunset Sanato', 'Khám phá thế giới động vật bán hoang dã lớn nhất Việt Nam tại Safari Phú Quốc. Vui chơi tại cung điện Hải Vương VinWonders hình chú rùa khổng lồ. Chiều ngắm hoàng hôn rực rỡ và chụp ảnh nghệ thuật tại Sunset Sanato.'),
(11, 3, 4, 'Nhà thùng nước mắm truyền thống — Mua sắm ngọc trai — Tiễn sân bay', 'Thăm cơ sở nuôi cấy ngọc trai cao cấp và nhà thùng nước mắm Phú Quốc truyền thống trăm năm. Mua sắm đặc sản hồ tiêu và rượu sim rừng. Xe tiễn quý khách ra sân bay.');

-- Tour 5: Bangkok - Pattaya
INSERT OR IGNORE INTO tour_itineraries (id, tour_id, day_number, title, description) VALUES
(12, 5, 1, 'TP.HCM — Bangkok — Pattaya — Chợ nổi 4 miền', 'Đoàn tập trung tại sân bay Tân Sơn Nhất làm thủ tục bay sang Bangkok. Đến Thái Lan, xe đưa đoàn thẳng tiến Pattaya. Thăm quan chợ nổi 4 miền trải nghiệm ẩm thực đường phố và nhận phòng khách sạn 4 sao nghỉ ngơi.'),
(13, 5, 2, 'Đảo san hô Coral — Trân Bảo Phật Sơn — Alcazar Show rực rỡ', 'Đi tàu cao tốc ra đảo San Hô Coral tự do tắm biển và tham gia các trò chơi dù lượn, lặn biển. Chiều viếng Trân Bảo Phật Sơn khắc vàng trên vách núi đá. Buổi tối thưởng thức show diễn nghệ thuật Alcazar hoành tráng của các vũ công chuyển giới.'),
(14, 5, 3, 'Pattaya — Trở về Bangkok — Chùa Phật Vàng Wat Traimit', 'Đoàn khởi hành về lại thủ đô Bangkok. Viếng Chùa Phật Vàng với tượng Phật bằng vàng nguyên khối 5.5 tấn. Tối tự do khám phá khu phố đêm sầm uất Chinatown.'),
(15, 5, 4, 'Dạo thuyền sông Chao Phraya — Chùa Bình Minh Wat Arun — Buffet Baiyoke Sky 86 tầng', 'Trải nghiệm du thuyền ngắm cảnh trên dòng sông mẹ Chao Phraya huyền thoại, chiêm ngưỡng Chùa Bình Minh Wat Arun nguy nga. Thưởng thức đại tiệc buffet trên tầng 86 tòa nhà Baiyoke Sky ngắm toàn cảnh Bangkok.'),
(16, 5, 5, 'Mua sắm tại Iconsiam / Central World — Bay về TP.HCM', 'Tự do mua sắm tại các trung tâm thương mại lớn bậc nhất Đông Nam Á Iconsiam và Big C. Xe đưa quý khách ra sân bay Suvarnabhumi đáp chuyến bay về Việt Nam.');

-- Tour 7: Tokyo - Fuji
INSERT OR IGNORE INTO tour_itineraries (id, tour_id, day_number, title, description) VALUES
(17, 7, 1, 'Hà Nội — Bay đêm Tokyo Narita', 'Đoàn tập trung tại sân bay Nội Bài làm thủ tục đáp chuyến bay đêm thẳng tới Tokyo cùng Vietnam Airlines.'),
(18, 7, 2, 'Đến Tokyo — Chùa Asakusa Kannon — Tháp Tokyo Skytree', 'Đến sân bay Narita, xe đón đoàn đi tham quan Chùa cổ Asakusa Kannon cổ kính nhất Tokyo và dạo phố mua sắm Nakamise. Chụp ảnh cùng tháp truyền hình cao nhất thế giới Tokyo Skytree.'),
(19, 7, 3, 'Núi Phú Sĩ trạm 5 — Làng cổ Oshino Hakkai — Trải nghiệm tắm Onsen', 'Di chuyển đến khu vực Núi Phú Sĩ, lên trạm số 5 ngắm toàn cảnh kỳ quan thiên nhiên biểu tượng Nhật Bản. Thăm làng cổ Oshino Hakkai dưới chân núi với 8 hồ nước trong vắt từ tuyết tan. Tối nhận phòng ryokan và tắm khoáng nóng Onsen hồi phục sức khỏe.'),
(20, 7, 4, 'Trải nghiệm tàu cao tốc Shinkansen — Thung lũng Owakudani luộc trứng đen', 'Trải nghiệm tốc độ 300km/h của tàu siêu tốc Shinkansen. Thăm thung lũng núi lửa Owakudani và thưởng thức món trứng đen kéo dài 7 năm tuổi thọ.'),
(21, 7, 5, 'Cung điện Hoàng Gia Tokyo — Mua sắm tại Ginza & Ngã tư Shibuya', 'Tham quan khuôn viên bên ngoài Cung điện Hoàng Gia Tokyo (Imperial Palace). Tự do mua sắm hàng hiệu tại khu phố sầm uất Ginza và check-in bức tượng chú chó trung thành Hachiko tại ngã tư Shibuya.'),
(22, 7, 6, 'Vịnh Odaiba — Tượng Nữ thần tự do — Bay về Hà Nội', 'Tham quan vịnh nhân tạo Odaiba, chiêm ngưỡng Tượng Nữ Thần Tự Do thu nhỏ và mô hình robot Gundam khổng lồ. Xe đưa đoàn ra sân bay Narita bay về Hà Nội.');

-- 8. Bookings & Items (Demo records representing 10+ countries and bookings distributed across airlines)
INSERT OR IGNORE INTO bookings (id, booking_code, user_id, customer_name, customer_email, customer_phone, country, notes, total_amount, currency, status, created_at) VALUES
(1, 'TV-20260901-001', 2, 'Nguyễn Văn Du Khách', 'user@travel.com', '0987654321', 'Việt Nam', 'Yêu cầu ghế ngồi cạnh cửa sổ', 7980000, 'VND', 'completed', '2026-08-10T10:15:00Z'),
(2, 'TV-20260901-002', NULL, 'John Smith', 'john.smith@gmail.com', '+1-202-555-0143', 'Hoa Kỳ', 'Vegetarian meals required', 57800000, 'VND', 'completed', '2026-08-11T14:30:00Z'),
(3, 'TV-20260901-003', NULL, 'Jean Dupont', 'jean.dupont@orange.fr', '+33-1-42-68-55-00', 'Pháp', 'Chuyến đi kỷ niệm ngày cưới', 93800000, 'VND', 'completed', '2026-08-12T09:00:00Z'),
(4, 'TV-20260901-004', NULL, 'Kenji Tanaka', 'tanaka.kenji@yahoo.co.jp', '+81-3-3567-8901', 'Nhật Bản', 'Cần hướng dẫn viên nói tiếng Nhật', 57800000, 'VND', 'completed', '2026-08-14T16:20:00Z'),
(5, 'TV-20260901-005', NULL, 'Sarah Wilson', 'sarah.w@outlook.com', '+61-2-9234-5678', 'Úc', 'Wheelchair assistance requested', 109800000, 'VND', 'completed', '2026-08-15T11:45:00Z'),
(6, 'TV-20260901-006', NULL, 'Tan Wei Ming', 'tan.wm@singnet.com.sg', '+65-6789-0123', 'Singapore', 'Family booking with 2 kids', 23980000, 'VND', 'completed', '2026-08-16T15:10:00Z'),
(7, 'TV-20260901-007', NULL, 'Hans Mueller', 'hans.mueller@gmx.de', '+49-30-1234567', 'Đức', 'Please arrange pickup at airport', 179800000, 'VND', 'completed', '2026-08-17T08:30:00Z'),
(8, 'TV-20260901-008', NULL, 'Park Ji-hoon', 'jihoon.park@naver.com', '+82-2-7654-3210', 'Hàn Quốc', 'Connecting flight in Da Nang', 33980000, 'VND', 'completed', '2026-08-18T13:00:00Z'),
(9, 'TV-20260901-009', NULL, 'Somchai Prasert', 'somchai.p@gmail.com', '+66-2-234-5678', 'Thái Lan', 'Early check-in at hotel', 14980000, 'VND', 'completed', '2026-08-19T17:40:00Z'),
(10, 'TV-20260901-010', NULL, 'Oliver Brown', 'oliver.brown@bbc.co.uk', '+44-20-7946-0912', 'Vương quốc Anh', 'Business trip booking', 153800000, 'VND', 'completed', '2026-08-20T10:05:00Z'),
(11, 'TV-20260901-011', NULL, 'Trần Thị Thu Hương', 'huong.tran@gmail.com', '0912345678', 'Việt Nam', 'Đặt vé bay đi Phú Quốc', 4600000, 'VND', 'completed', '2026-08-21T09:15:00Z'),
(12, 'TV-20260901-012', NULL, 'David Lee', 'david.lee@hotmail.com', '+1-415-555-2671', 'Canada', 'Tour Halong Bay VIP Cruise', 11970000, 'VND', 'completed', '2026-08-21T18:00:00Z');

-- Booking Items
INSERT OR IGNORE INTO booking_items (id, booking_id, item_type, flight_id, tour_id, fare_id, quantity, unit_price, metadata_json) VALUES
(1, 1, 'tour', NULL, 1, NULL, 2, 3990000, '{"tour_name": "Hà Nội — Hạ Long 3N2Đ"}'),
(2, 2, 'tour', NULL, 7, NULL, 2, 28900000, '{"tour_name": "Tokyo — Fuji — Tokyo 6N5Đ"}'),
(3, 3, 'tour', NULL, 8, NULL, 2, 46900000, '{"tour_name": "Paris khám phá kinh đô ánh sáng 6N5Đ"}'),
(4, 4, 'tour', NULL, 7, NULL, 2, 28900000, '{"tour_name": "Tokyo — Fuji — Tokyo 6N5Đ"}'),
(5, 5, 'tour', NULL, 21, NULL, 2, 54900000, '{"tour_name": "Úc — Sydney — Melbourne 7N6Đ"}'),
(6, 6, 'tour', NULL, 6, NULL, 2, 11990000, '{"tour_name": "Singapore 4N3Đ"}'),
(7, 7, 'tour', NULL, 22, NULL, 2, 89900000, '{"tour_name": "Thụy Sĩ — Ý — Pháp 10N9Đ"}'),
(8, 8, 'tour', NULL, 12, NULL, 2, 16990000, '{"tour_name": "Seoul — Nami — Everland 5N4Đ"}'),
(9, 9, 'tour', NULL, 5, NULL, 2, 7490000, '{"tour_name": "Bangkok — Pattaya 5N4Đ"}'),
(10, 10, 'tour', NULL, 25, NULL, 2, 76900000, '{"tour_name": "Vương quốc Anh — London — Scotland 8N7Đ"}'),
(11, 11, 'flight', 10, NULL, 19, 4, 1150000, '{"flight_number": "VN-182", "cabin": "economy"}'),
(12, 12, 'tour', NULL, 1, NULL, 3, 3990000, '{"tour_name": "Hà Nội — Hạ Long 3N2Đ"}');
