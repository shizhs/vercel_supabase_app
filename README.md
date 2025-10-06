# Next.js Authentication Demo with Supabase

A complete Next.js application with Supabase authentication and role-based access control.

## Features

- ✅ **Supabase Authentication**: Secure authentication using Supabase Auth
- ✅ **Role-Based Access Control**: Separate access for Admin and Customer users
- ✅ **Protected Routes**: Middleware-based route protection with Supabase sessions
- ✅ **Database Integration**: User profiles stored in Supabase PostgreSQL
- ✅ **TypeScript**: Full type safety throughout the application
- ✅ **Responsive UI**: Built with Tailwind CSS
- ✅ **Real-time Updates**: Automatic session management

## Demo Credentials

After setting up Supabase (see setup guide), create these users:

### Admin Account
- **Email**: admin@example.com
- **Password**: admin123
- **Role**: Admin

### Customer Account
- **Email**: customer@example.com
- **Password**: customer123
- **Role**: Customer

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun
- Supabase account and project

### Installation

1. Install dependencies:
```bash
npm install
```

2. **Set up Supabase**: Follow the detailed setup guide in [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)

3. Configure environment variables:
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                    # Next.js App Router
│   ├── admin/
│   │   └── dashboard/      # Admin dashboard
│   ├── api/
│   │   └── auth/          # Authentication API routes (optional)
│   ├── customer/
│   │   └── dashboard/      # Customer dashboard
│   ├── login/             # Login page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Home page
├── components/            # Reusable components
│   └── LogoutButton.tsx   # Logout functionality
├── lib/
│   └── auth.ts           # Supabase auth utilities and functions
├── utils/
│   └── supabase/         # Supabase client configurations
│       ├── client.ts     # Browser client
│       ├── server.ts     # Server client
│       └── middleware.ts # Middleware client
└── middleware.ts         # Route protection middleware
```

## Authentication Flow

1. **Login**: Users select their role (Admin/Customer) and enter credentials
2. **Supabase Auth**: Authentication handled by Supabase with secure sessions
3. **Role Validation**: Role is verified against user metadata
4. **Middleware Protection**: Routes are protected by middleware that validates Supabase sessions
5. **Role-Based Redirects**: Users are redirected to appropriate dashboards based on their role
6. **Logout**: Clears the Supabase session

## API Endpoints

- `POST /api/auth/login` - User authentication (optional, direct client auth preferred)
- `POST /api/auth/logout` - User logout (optional, direct client auth preferred)

## Route Protection

- `/` - Public (redirects authenticated users to their dashboard)
- `/login` - Public (redirects authenticated users to their dashboard)
- `/admin/*` - Protected (Admin only)
- `/customer/*` - Protected (Customer only)

## Database Schema

### Profiles Table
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

## Security Features

- Row Level Security (RLS) enabled on all tables
- Secure session management via Supabase
- Role-based access control at database and application level
- HTTP-only cookies for session storage
- CSRF protection through SameSite cookies

## Technologies Used

- **Next.js 15** - React framework with App Router
- **Supabase** - Backend-as-a-Service with PostgreSQL and Auth
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **@supabase/ssr** - Server-side rendering support
- **ESLint** - Code linting

## Development Commands

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Linting
npm run lint
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | Your Supabase project URL | Yes |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Your Supabase publishable key | Yes |

## Production Deployment

1. Set up your Supabase project in production
2. Configure environment variables in your deployment platform
3. Build the application: `npm run build`
4. Deploy to your preferred platform (Vercel, Netlify, etc.)

## Setup Guide

For detailed setup instructions, see [SUPABASE_SETUP.md](./SUPABASE_SETUP.md)

## License

This project is for demonstration purposes.
