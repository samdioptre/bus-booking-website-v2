-- Useful Queries for BusGo Database

-- Query 1: Find all available buses for a specific route and date
SELECT 
    t.trip_id,
    c1.city_name AS departure_city,
    c2.city_name AS arrival_city,
    t.trip_date,
    s.departure_time,
    s.arrival_time,
    CONCAT(FLOOR(r.estimated_duration_minutes / 60), 'h ', MOD(r.estimated_duration_minutes, 60), 'm') AS duration,
    s.price,
    t.available_seats,
    b.bus_type,
    b.amenities
FROM trips t
JOIN schedules s ON t.schedule_id = s.schedule_id
JOIN routes r ON s.route_id = r.route_id
JOIN cities c1 ON r.departure_city_id = c1.city_id
JOIN cities c2 ON r.arrival_city_id = c2.city_id
JOIN buses b ON s.bus_id = b.bus_id
WHERE c1.city_name = 'New York' 
  AND c2.city_name = 'Boston'
  AND t.trip_date = CURDATE()
  AND t.available_seats > 0
  AND t.status = 'scheduled';

-- Query 2: Get all bookings for a specific user
SELECT 
    b.booking_reference,
    b.booking_date,
    c1.city_name AS from_city,
    c2.city_name AS to_city,
    t.trip_date,
    s.departure_time,
    b.number_of_passengers,
    b.total_amount,
    b.booking_status,
    b.payment_status
FROM bookings b
JOIN trips t ON b.trip_id = t.trip_id
JOIN schedules s ON t.schedule_id = s.schedule_id
JOIN routes r ON s.route_id = r.route_id
JOIN cities c1 ON r.departure_city_id = c1.city_id
JOIN cities c2 ON r.arrival_city_id = c2.city_id
WHERE b.user_id = 1
ORDER BY b.booking_date DESC;

-- Query 3: Get popular routes with booking statistics
SELECT 
    c1.city_name AS from_city,
    c2.city_name AS to_city,
    COUNT(b.booking_id) AS total_bookings,
    SUM(b.number_of_passengers) AS total_passengers,
    AVG(b.total_amount) AS avg_booking_amount,
    r.base_price
FROM routes r
JOIN cities c1 ON r.departure_city_id = c1.city_id
JOIN cities c2 ON r.arrival_city_id = c2.city_id
LEFT JOIN schedules s ON r.route_id = s.route_id
LEFT JOIN trips t ON s.schedule_id = t.schedule_id
LEFT JOIN bookings b ON t.trip_id = b.trip_id
GROUP BY r.route_id, c1.city_name, c2.city_name
ORDER BY total_bookings DESC;

-- Query 4: Find buses with most bookings
SELECT 
    b.bus_number,
    b.bus_type,
    COUNT(bk.booking_id) AS total_bookings,
    SUM(bk.total_amount) AS total_revenue
FROM buses b
LEFT JOIN schedules s ON b.bus_id = s.bus_id
LEFT JOIN trips t ON s.schedule_id = t.schedule_id
LEFT JOIN bookings bk ON t.trip_id = bk.trip_id
WHERE bk.booking_status = 'confirmed'
GROUP BY b.bus_id
ORDER BY total_revenue DESC;

-- Query 5: Get average ratings and reviews
SELECT 
    r.route_id,
    c1.city_name AS from_city,
    c2.city_name AS to_city,
    AVG(rev.rating) AS avg_rating,
    COUNT(rev.review_id) AS total_reviews
FROM routes r
JOIN cities c1 ON r.departure_city_id = c1.city_id
JOIN cities c2 ON r.arrival_city_id = c2.city_id
JOIN schedules s ON r.route_id = s.route_id
JOIN trips t ON s.schedule_id = t.schedule_id
JOIN bookings b ON t.trip_id = b.trip_id
LEFT JOIN reviews rev ON b.booking_id = rev.booking_id
GROUP BY r.route_id
HAVING COUNT(rev.review_id) > 0
ORDER BY avg_rating DESC;

-- Query 6: Check available promotions
SELECT 
    promo_code,
    description,
    discount_type,
    discount_value,
    valid_from,
    valid_until,
    (max_uses - current_uses) AS remaining_uses
FROM promotions
WHERE is_active = TRUE
  AND CURDATE() BETWEEN valid_from AND valid_until
  AND (max_uses IS NULL OR current_uses < max_uses);

-- Query 7: Revenue report by date range
SELECT 
    DATE(b.booking_date) AS booking_date,
    COUNT(b.booking_id) AS total_bookings,
    SUM(b.number_of_passengers) AS total_passengers,
    SUM(b.total_amount) AS total_revenue
FROM bookings b
WHERE b.payment_status = 'paid'
  AND b.booking_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
GROUP BY DATE(b.booking_date)
ORDER BY booking_date DESC;
