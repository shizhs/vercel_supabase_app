import { createClient } from '@/utils/supabase/server';
import { User } from '@supabase/supabase-js';

export interface UserWithRole extends User {
  role?: 'admin' | 'customer';
}

export interface SessionData {
  user: UserWithRole;
  role: 'admin' | 'customer';
}

// Get current user session (server-side only)
export async function getUser(): Promise<UserWithRole | null> {
  try {
    const supabase = await createClient();
    const { data: { user }, error } = await supabase.auth.getUser();
    
    if (error || !user) {
      return null;
    }

    return {
      ...user,
      role: user.user_metadata?.role || 'customer'
    };
  } catch (error) {
    console.error('Error getting user:', error);
    return null;
  }
}

// Get session data with role (server-side only)
export async function getSession(): Promise<SessionData | null> {
  const user = await getUser();
  
  if (!user) {
    return null;
  }

  return {
    user,
    role: user.role || 'customer'
  };
}

// Check if user has required role
export function hasRole(user: UserWithRole | null, requiredRole: 'admin' | 'customer'): boolean {
  return user?.role === requiredRole;
}

// Check if user is admin
export function isAdmin(user: UserWithRole | null): boolean {
  return hasRole(user, 'admin');
}

// Check if user is customer
export function isCustomer(user: UserWithRole | null): boolean {
  return hasRole(user, 'customer');
}