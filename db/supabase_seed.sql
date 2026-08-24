-- TravelViet (Du Lịch Việt) - Supabase Seed SQL Data

-- 1. Seed Airports
INSERT INTO airports (id, code, name, city, country) VALUES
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
(12, 'DXB', 'Sân bay Quốc tế Dubai', 'Dubai', 'UAE')
ON CONFLICT (id) DO NOTHING;

-- 2. Seed Airlines
INSERT INTO airlines (id, name, code, logo_url, country, active) VALUES
(1, 'Vietnam Airlines', 'VN', 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=100&auto=format&fit=crop&q=80', 'Việt Nam', 1),
(2, 'VietJet Air', 'VJ', 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=100&auto=format&fit=crop&q=80', 'Việt Nam', 1),
(3, 'Bamboo Airways', 'QH', 'https://images.unsplash.com/photo-1569154941061-e231b4725ef1?w=100&auto=format&fit=crop&q=80', 'Việt Nam', 1),
(4, 'Pacific Airlines', 'BL', 'https://images.unsplash.com/photo-1508873696983-2df5293cb32b?w=100&auto=format&fit=crop&q=80', 'Việt Nam', 1),
(5, 'Singapore Airlines', 'SQ', 'https://images.unsplash.com/photo-1520437358207-323b43b50729?w=100&auto=format&fit=crop&q=80', 'Singapore', 1),
(6, 'Thai Airways', 'TG', 'https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?w=100&auto=format&fit=crop&q=80', 'Thái Lan', 1),
(7, 'Emirates', 'EK', 'https://images.unsplash.com/photo-1517479149777-5f3b1511d5ad?w=100&auto=format&fit=crop&q=80', 'UAE', 1),
(8, 'Qatar Airways', 'QR', 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?w=100&auto=format&fit=crop&q=80', 'Qatar', 1),
(9, 'Cathay Pacific', 'CX', 'https://images.unsplash.com/photo-1512753360435-329c4535a9a7?w=100&auto=format&fit=crop&q=80', 'Hong Kong', 1),
(10, 'AirAsia', 'AK', 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=100&auto=format&fit=crop&q=80', 'Malaysia', 1)
ON CONFLICT (id) DO NOTHING;

-- 3. Seed Users
INSERT INTO users (id, username, password_hash, full_name, email, phone, country, role, avatar_url) VALUES
(1, 'admin@travel.com', 'Admin123!', 'Quản Trị Viên TravelViet', 'admin@travel.com', '0901234567', 'Việt Nam', 'admin', 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'),
(2, 'user@travel.com', 'User123!', 'Nguyễn Văn Du Khách', 'user@travel.com', '0987654321', 'Việt Nam', 'user', 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80')
ON CONFLICT (id) DO NOTHING;
