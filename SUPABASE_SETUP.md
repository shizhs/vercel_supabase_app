# Supabase Setup Guide

This document explains how to set up Supabase for this Next.js authentication project.

## Prerequisites

1. **Supabase Account**: Sign up at [supabase.com](https://supabase.com)
2. **Create a New Project**: Create a new Supabase project

## Step 1: Environment Variables

1. Copy `.env.local.example` to `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```

2. Fill in your Supabase credentials in `.env.local`:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
   ```

   **Important**: Make sure to use the correct URL format:
   - ✅ **Correct**: `https://your-project-ref.supabase.co` (API URL)
   - ❌ **Wrong**: `https://supabase.com/dashboard/project/your-project-ref` (Dashboard URL)

   You can find these values in your Supabase project dashboard under **Settings > API**.

## Step 2: Database Setup

1. **Go to SQL Editor**: In your Supabase dashboard, navigate to the SQL Editor
2. **Run Setup Script**: Copy and paste the contents of `supabase-setup.sql` and execute it

This will create:
- A `profiles` table to store user profile data
- Row Level Security policies
- Triggers to automatically create profiles when users sign up
- Demo users (admin and customer)

## Step 3: Create Demo Users

### Option A: Using SQL (Recommended)

1. **Run Demo User Script**: After running the main setup script, execute the demo user creation SQL:
   - The main `supabase-setup.sql` includes demo user creation
   - Or run `demo-users.sql` for alternative methods

2. **Verify Users**: Check in **Authentication > Users** that the users were created

### Option B: Using Supabase Dashboard

1. Go to **Authentication > Users** in your Supabase dashboard
2. Click **Add User**
3. Create these two users:

**Admin User:**
- Email: `admin@example.com`
- Password: `admin123`
- User Metadata (click "Show advanced settings"):
  ```json
  {
    "role": "admin",
    "name": "Admin User"
  }
  ```

**Customer User:**
- Email: `customer@example.com`
- Password: `customer123`
- User Metadata:
  ```json
  {
    "role": "customer",
    "name": "Customer User"
  }
  ```

### Option C: Using SQL Admin Functions

If you prefer using Supabase's admin functions, run the `demo-users.sql` script which uses safer admin methods:

```bash
# Copy and paste the contents of demo-users.sql into your Supabase SQL Editor
```

### Option D: Manual Registration via Application

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Use the application's signup functionality (if implemented)

## Step 4: Configure Authentication Settings

1. **Go to Authentication Settings**: In your Supabase dashboard, navigate to **Authentication > Settings**

2. **Disable Email Confirmation** (for demo purposes):
   - Under "Email Auth", turn off "Enable email confirmations"

3. **Configure Site URL**:
   - Set Site URL to: `http://localhost:3000`
   - Add redirect URLs if needed

## Step 5: Test the Application

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Visit `http://localhost:3000`

3. Try logging in with the demo credentials:
   - **Admin**: admin@example.com / admin123
   - **Customer**: customer@example.com / customer123

## Features

The application now includes:

- ✅ **Supabase Authentication**: Complete auth flow with Supabase
- ✅ **Role-Based Access**: Admin and Customer roles
- ✅ **Protected Routes**: Middleware-based route protection
- ✅ **Session Management**: Automatic session handling
- ✅ **Profile Data**: User profiles stored in Supabase
- ✅ **Real-time Updates**: Session state automatically synced

## Database Schema

The `profiles` table structure:
```sql
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE,
  name TEXT,
  role TEXT CHECK (role IN ('admin', 'customer')) DEFAULT 'customer',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  PRIMARY KEY (id)
);
```

## Security

- Row Level Security (RLS) is enabled
- Users can only access their own profile data
- Roles are enforced at the application and database level
- Sessions are managed securely by Supabase

## Troubleshooting

### Common Issues:

1. **"Invalid credentials" error**: Make sure users are created with the correct role metadata
2. **Middleware redirects not working**: Check that environment variables are set correctly
3. **Database errors**: Ensure the SQL setup script was executed successfully

### Debug Steps:

1. Check browser console for errors
2. Verify environment variables in `.env.local`
3. Check Supabase logs in the dashboard
4. Ensure users have the correct role metadata