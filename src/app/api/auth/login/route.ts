import { createClient } from '@/utils/supabase/server';
import { NextRequest, NextResponse } from 'next/server';

interface LoginCredentials {
  email: string;
  password: string;
  role: 'admin' | 'customer';
}

export async function POST(request: NextRequest) {
  try {
    const body: LoginCredentials = await request.json();
    const { email, password, role } = body;

    // Validate input
    if (!email || !password || !role) {
      return NextResponse.json(
        { error: 'Email, password, and role are required' },
        { status: 400 }
      );
    }

    const supabase = await createClient();

    // Sign in with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      );
    }

    // Check if the user's role matches the selected role
    const userRole = authData.user?.user_metadata?.role;
    if (userRole !== role) {
      // Sign out if role doesn't match
      await supabase.auth.signOut();
      return NextResponse.json(
        { error: `Invalid credentials for ${role} role` },
        { status: 401 }
      );
    }

    // Return success response
    return NextResponse.json(
      { 
        message: 'Login successful',
        user: {
          id: authData.user.id,
          email: authData.user.email,
          role: userRole,
          name: authData.user.user_metadata?.name || authData.user.email,
        }
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}