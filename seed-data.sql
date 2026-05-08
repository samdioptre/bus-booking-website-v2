-- Seed Data for BusGo Database
-- Sample data to get started

-- Insert Cities
INSERT INTO cities (city_name, state, country) VALUES
('New York', 'New York', 'USA'),
('Boston', 'Massachusetts', 'USA'),
('Los Angeles', 'California', 'USA'),
('San Francisco', 'California', 'USA'),
('Chicago', 'Illinois', 'USA'),
('Detroit', 'Michigan', 'USA'),
('Miami', 'Florida', 'USA'),
('Orlando', 'Florida', 'USA'),
('Seattle', 'Washington', 'USA'),
('Portland', 'Oregon', 'USA'),
('Dallas', 'Texas', 'USA'),
('Houston', 'Texas', 'USA'),
('Philadelphia', 'Pennsylvania', 'USA'),
('Phoenix', 'Arizona', 'USA'),
('San Diego', 'California', 'USA');

-- Insert Buses
INSERT INTO buses (bus_number, bus_type, total_seats, amenities, registration_number) VALUES
('BG001', 'luxury', 45, '{"wifi": true, "ac": true, "charging": true, "entertainment": true}', 'NY-BUS-001'),
('BG002', 'standard', 52, '{"wifi": true, "ac": true}', 'CA-BUS-002'),
('BG003', 'sleeper', 36, '{"wifi": true, "ac": true, "charging": true, "blankets": true}', 'IL-BUS-003'),
('BG004', 'luxury', 45, '{"wifi": true, "ac": true, "charging": true, "entertainment": true}', 'WA-BUS-004'),
('BG005', 'semi-sleeper', 48, '{"wifi": true, "ac": true, "charging": true}', 'TX-BUS-005'),
('BG006', 'standard', 52, '{"wifi": true, "ac": true}', 'FL-BUS-006'),
('BG007', 'luxury', 45, '{"wifi": true, "ac": true, "charging": true, "entertainment": true}', 'CA-BUS-007');

-- Insert Routes (matching the website's popular routes)
INSERT INTO routes (departure_city_id, arrival_city_id, distance_km, estimated_duration_minutes, base_price) VALUES
(1, 2, 346, 270, 45.00),  -- New York to Boston (4h 30m, $45)
(3, 4, 616, 375, 65.00),  -- Los Angeles to San Francisco (6h 15m, $65)
(5, 6, 450, 345, 38.00),  -- Chicago to Detroit (5h 45m, $38)
(7, 8, 380, 210, 32.00),  -- Miami to Orlando (3h 30m, $32)
(9, 10, 280, 195, 42.00), -- Seattle to Portland (3h 15m, $42)
(11, 12, 385, 240, 48.00), -- Dallas to Houston (4h, $48)
(2, 1, 346, 270, 45.00),  -- Boston to New York (return)
(4, 3, 616, 375, 65.00),  -- San Francisco to Los Angeles (return)
(6, 5, 450, 345, 38.00),  -- Detroit to Chicago (return)
(8, 7, 380, 210, 32.00);  -- Orlando to Miami (return)

-- Insert Schedules
INSERT INTO schedules (route_id, bus_id, departure_time, arrival_time, days_of_operation, effective_from, price) VALUES
(1, 1, '08:00:00', '12:30:00', 'Mon,Tue,Wed,Thu,Fri,Sat,Sun', '2024-01-01', 45.00),
(1, 2, '14:00:00', '18:30:00', 'Mon,Tue,Wed,Thu,Fri,Sat,Sun', '2024-01-01', 45.00),
(2, 7, '07:00:00', '13:15:00', 'Mon,Tue,Wed,Thu,Fri,Sat,Sun', '2024-01-01', 65.00),
(2, 3, '19:00:00', '01:15:00', 'Mon,Tue,Wed,Thu,Fri,Sat,Sun', '2024-01-01', 65.00),
(3, 2, '09:30:00', '15:15:00', 'Mon,Tue,Wed,Thu,Fri,Sat,Sun', '2024-01-01', 38.00),
(4, 6, '10:00:00', '13:30:00', 'Mon,Tue,Wed,Thu,Fri,Sat,Sun', '2024-01-01', 32.00),
(5, 4, '06:00:00', '09:15:00', 'Mon,Tue,Wed,Thu,Fri,Sat,Sun', '2024-01-01', 42.00),
(6, 5, '11:00:00', '15:00:00', 'Mon,Tue,Wed,Thu,Fri,Sat,Sun', '2024-01-01', 48.00);

-- Insert Sample Users
INSERT INTO users (email, password_hash, first_name, last_name, phone_number, role) VALUES
('john.doe@email.com', '$2a$10$abcdefghijklmnopqrstuvwxyz', 'John', 'Doe', '555-0101', 'customer'),
('jane.smith@email.com', '$2a$10$abcdefghijklmnopqrstuvwxyz', 'Jane', 'Smith', '555-0102', 'customer'),
('admin@busgo.com', '$2a$10$abcdefghijklmnopqrstuvwxyz', 'Admin', 'User', '555-0100', 'admin'),
('driver1@busgo.com', '$2a$10$abcdefghijklmnopqrstuvwxyz', 'Mike', 'Johnson', '555-0201', 'driver'),
('sarah.wilson@email.com', '$2a$10$abcdefghijklmnopqrstuvwxyz', 'Sarah', 'Wilson', '555-0103', 'customer');

-- Insert Sample Trips (for next 7 days)
INSERT INTO trips (schedule_id, trip_date, available_seats, status) VALUES
(1, CURDATE(), 40, 'scheduled'),
(1, DATE_ADD(CURDATE(), INTERVAL 1 DAY), 45, 'scheduled'),
(2, CURDATE(), 48, 'scheduled'),
(3, CURDATE(), 42, 'scheduled'),
(4, DATE_ADD(CURDATE(), INTERVAL 1 DAY), 36, 'scheduled'),
(5, CURDATE(), 50, 'scheduled'),
(6, DATE_ADD(CURDATE(), INTERVAL 2 DAY), 52, 'scheduled'),
(7, CURDATE(), 44, 'scheduled');

-- Insert Sample Bookings
INSERT INTO bookings (user_id, trip_id, booking_reference, number_of_passengers, total_amount, booking_status, payment_status) VALUES
(1, 1, 'BG2024001', 2, 90.00, 'confirmed', 'paid'),
(2, 3, 'BG2024002', 1, 65.00, 'confirmed', 'paid'),
(5, 5, 'BG2024003', 3, 114.00, 'confirmed', 'paid');

-- Insert Sample Passengers
INSERT INTO passengers (booking_id, first_name, last_name, age, gender, seat_number) VALUES
(1, 'John', 'Doe', 35, 'male', 'A12'),
(1, 'Emily', 'Doe', 32, 'female', 'A13'),
(2, 'Jane', 'Smith', 28, 'female', 'B05'),
(3, 'Sarah', 'Wilson', 42, 'female', 'C10'),
(3, 'Tom', 'Wilson', 45, 'male', 'C11'),
(3, 'Lucy', 'Wilson', 12, 'female', 'C12');

-- Insert Sample Payments
INSERT INTO payments (booking_id, amount, payment_method, transaction_id, payment_status) VALUES
(1, 90.00, 'credit_card', 'TXN2024001', 'success'),
(2, 65.00, 'paypal', 'TXN2024002', 'success'),
(3, 114.00, 'debit_card', 'TXN2024003', 'success');

-- Insert Sample Reviews
INSERT INTO reviews (booking_id, user_id, rating, review_text) VALUES
(1, 1, 5, 'Excellent service! The bus was clean and comfortable. Driver was very professional.'),
(2, 2, 4, 'Good experience overall. Bus arrived on time and the journey was smooth.');

-- Insert Sample Promotions
INSERT INTO promotions (promo_code, description, discount_type, discount_value, valid_from, valid_until, max_uses) VALUES
('WELCOME10', 'Welcome offer - 10% off on first booking', 'percentage', 10.00, '2024-01-01', '2024-12-31', 1000),
('SUMMER25', 'Summer special - $25 off on bookings above $100', 'fixed_amount', 25.00, '2024-06-01', '2024-08-31', 500),
('WEEKEND15', 'Weekend travel - 15% off', 'percentage', 15.00, '2024-01-01', '2024-12-31', NULL);
