-- Alternative Demo User Creation Script
-- This script uses Supabase's admin functions which are safer than direct auth table manipulation
-- Run this in your Supabase SQL Editor after running the main setup script

-- Note: You may need to enable the auth.admin functions in your Supabase project
-- These functions are available in newer versions of Supabase

-- Create Admin User
DO $$
DECLARE
  admin_user_id uuid;
BEGIN
  -- Create admin user with Supabase auth admin function
  SELECT auth.admin_create_user(
    'admin@example.com',
    'admin123',
    true, -- email_confirmed
    '{"role": "admin", "name": "Admin User"}'::jsonb
  ) INTO admin_user_id;
  
  RAISE NOTICE 'Created admin user with ID: %', admin_user_id;
END $$;

-- Create Customer User  
DO $$
DECLARE
  customer_user_id uuid;
BEGIN
  -- Create customer user with Supabase auth admin function
  SELECT auth.admin_create_user(
    'customer@example.com',
    'customer123',
    true, -- email_confirmed
    '{"role": "customer", "name": "Customer User"}'::jsonb
  ) INTO customer_user_id;
  
  RAISE NOTICE 'Created customer user with ID: %', customer_user_id;
END $$;

-- Alternative: If admin functions are not available, use this simpler approach
-- This creates users that can then set their own passwords on first login

/*
-- Simple user creation (users will need to set passwords)
INSERT INTO auth.users (
  id,
  email,
  email_confirmed_at,
  raw_user_meta_data,
  created_at,
  updated_at
) VALUES 
(
  gen_random_uuid(),
  'admin@example.com',
  NOW(),
  '{"role": "admin", "name": "Admin User"}',
  NOW(),
  NOW()
),
(
  gen_random_uuid(),
  'customer@example.com', 
  NOW(),
  '{"role": "customer", "name": "Customer User"}',
  NOW(),
  NOW()
) ON CONFLICT (email) DO NOTHING;
*/