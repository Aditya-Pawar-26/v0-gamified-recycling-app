-- IMPORTANT: Run this AFTER tables are created with scripts 01 and 02
-- This script adds demo users and sample data for the college project demonstration

-- NOTE: You'll need to create auth users separately through Supabase UI or your app
-- For now, we'll insert profile data that will link to users once they sign up

-- Seed Demo Profiles
-- These UUIDs are placeholders - replace after creating actual auth users
INSERT INTO profiles (id, email, full_name, bio, city, level, xp, total_waste_kg, weekly_streak) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'aditya@ecoquest.com', 'Aditya Kumar', 'Environmental enthusiast 🌱', 'Bangalore', 5, 2450, 125.5, 8),
('550e8400-e29b-41d4-a716-446655440002', 'priya@ecoquest.com', 'Priya Singh', 'Sustainability advocate', 'Delhi', 4, 1890, 95.2, 6),
('550e8400-e29b-41d4-a716-446655440003', 'ravi@ecoquest.com', 'Ravi Patel', 'Green living champion', 'Mumbai', 3, 1250, 62.3, 4),
('550e8400-e29b-41d4-a716-446655440004', 'ananya@ecoquest.com', 'Ananya Sharma', 'Eco warrior', 'Chennai', 2, 650, 32.1, 2);

-- Seed Rewards
INSERT INTO rewards (id, name, description, points_required, sponsor, stock_count) VALUES
('660e8400-e29b-41d4-a716-446655440001', 'Reusable Water Bottle', 'Premium stainless steel bottle', 150, 'EcoTech', 50),
('660e8400-e29b-41d4-a716-446655440002', 'Tree Planting Certificate', 'Plant a tree in your name', 200, 'GreenFuture', 100),
('660e8400-e29b-41d4-a716-446655440003', '₹500 Amazon Voucher', 'Amazon gift card', 300, 'Amazon', 30),
('660e8400-e29b-41d4-a716-446655440004', 'Organic Seed Kit', 'Grow your own herbs at home', 250, 'NatureBox', 40),
('660e8400-e29b-41d4-a716-446655440005', 'Zero-Waste Starter Pack', 'Bamboo toothbrush + cloth bags', 180, 'EcoLiving', 60);

-- Seed Events
INSERT INTO events (id, title, description, start_date, end_date, reward_multiplier, city) VALUES
('770e8400-e29b-41d4-a716-446655440001', 'Summer Plastic Drive', '2x XP for all plastic recycling', NOW(), NOW() + INTERVAL '30 days', 2.0, 'Bangalore'),
('770e8400-e29b-41d4-a716-446655440002', 'E-Waste Challenge', '3x XP for electronics recycling', NOW() + INTERVAL '7 days', NOW() + INTERVAL '21 days', 3.0, 'Delhi'),
('770e8400-e29b-41d4-a716-446655440003', 'Metro Green Week', '1.5x XP during event week', NOW() + INTERVAL '14 days', NOW() + INTERVAL '21 days', 1.5, 'Mumbai'),
('770e8400-e29b-41d4-a716-446655440004', 'Glass Recycling Festival', '2.5x XP for glass items', NOW() + INTERVAL '5 days', NOW() + INTERVAL '35 days', 2.5, 'Chennai');

-- Seed Recycling Locations (for admin to manage pickup zones)
INSERT INTO recycling_locations (id, name, latitude, longitude, radius_meters, active, created_by) VALUES
('880e8400-e29b-41d4-a716-446655440001', 'Whitefield Recycling Hub', 12.96, 77.66, 500, true, '550e8400-e29b-41d4-a716-446655440001'),
('880e8400-e29b-41d4-a716-446655440002', 'Connaught Place Center', 28.63, 77.19, 400, true, '550e8400-e29b-41d4-a716-446655440001'),
('880e8400-e29b-41d4-a716-446655440003', 'Bandra Recycling Point', 19.05, 72.83, 350, true, '550e8400-e29b-41d4-a716-446655440001'),
('880e8400-e29b-41d4-a716-446655440004', 'T Nagar Collection Center', 13.04, 80.24, 450, true, '550e8400-e29b-41d4-a716-446655440001');

-- Seed Sample Recycling Submissions
INSERT INTO recycling_submissions (id, user_id, material_type, quantity, weight_kg, verified, points_awarded, latitude, longitude, is_within_allowed_zone) VALUES
('990e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'Plastic', 15, 5.2, true, 52, 12.96, 77.66, true),
('990e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', 'Paper', 8, 3.1, true, 31, 12.96, 77.66, true),
('990e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440001', 'Glass', 12, 8.5, true, 85, 12.96, 77.66, true),
('990e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440002', 'Metal', 6, 4.2, true, 42, 28.63, 77.19, true),
('990e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440002', 'Plastic', 20, 6.8, true, 68, 28.63, 77.19, true),
('990e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440003', 'E-Waste', 3, 2.1, true, 105, 19.05, 72.83, true),
('990e8400-e29b-41d4-a716-446655440007', '550e8400-e29b-41d4-a716-446655440004', 'Paper', 5, 1.8, true, 18, 13.04, 80.24, true);

-- Seed User Rewards (redeemed rewards)
INSERT INTO user_rewards (id, user_id, reward_id, status, coupon_code) VALUES
('aa0e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440001', 'delivered', 'ECO-BOTTLE-001'),
('aa0e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440001', '660e8400-e29b-41d4-a716-446655440002', 'delivered', 'TREE-PLANT-001'),
('aa0e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440002', '660e8400-e29b-41d4-a716-446655440001', 'pending', 'ECO-BOTTLE-002');

-- Seed Leaderboard (denormalized for performance)
INSERT INTO leaderboard (id, user_id, city, total_xp, weekly_xp, last_activity) VALUES
('bb0e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'Bangalore', 2450, 450, NOW()),
('bb0e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', 'Delhi', 1890, 350, NOW() - INTERVAL '1 day'),
('bb0e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003', 'Mumbai', 1250, 200, NOW() - INTERVAL '2 days'),
('bb0e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004', 'Chennai', 650, 100, NOW() - INTERVAL '3 days');

-- Create Admin Users
INSERT INTO admin_users (id, user_id, email) VALUES
('cc0e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', 'aditya@ecoquest.com');

-- IMPORTANT: After running this script:
-- 1. Sign up new users through your app using the emails above (aditya@ecoquest.com, etc.)
-- 2. Supabase will auto-generate UUID for the auth user
-- 3. Your app's onboarding will create the profile
-- 4. OR manually update the UUIDs in profiles table to match the auth user IDs
--
-- TO MATCH UUIDS (if using Step 4 manually):
-- Go to Supabase > Authentication > Users
-- Copy the UUID of your user
-- Run: UPDATE profiles SET id = '<actual_uuid>' WHERE email = 'aditya@ecoquest.com';
