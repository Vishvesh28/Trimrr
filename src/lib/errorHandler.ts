/**
 * Error handling utilities to prevent sensitive information leakage.
 * Sanitizes error messages for user display while logging details only in development.
 */

/**
 * Logs error details in development mode only, returns sanitized error for users.
 */
export function sanitizeError(error: unknown, userMessage: string): Error {
  // Log detailed errors only in development
  if (import.meta.env.DEV) {
    console.error('Debug error:', error);
  }
  return new Error(userMessage);
}

/**
 * Maps database error codes to user-friendly messages.
 */
export function getDatabaseErrorMessage(error: unknown): string {
  const err = error as { code?: string; message?: string };
  
  // Unique constraint violations
  if (err?.code === '23505') {
    if (err.message?.includes('custom_url')) {
      return 'This custom URL is already taken. Please choose another.';
    }
    if (err.message?.includes('short_url')) {
      return 'Unable to generate unique short URL. Please try again.';
    }
    return 'This value already exists. Please try a different one.';
  }
  
  // Foreign key violations
  if (err?.code === '23503') {
    return 'Referenced item not found. Please try again.';
  }
  
  // RLS policy violations
  if (err?.message?.includes('row-level security') || err?.message?.includes('permission denied')) {
    return 'Permission denied. Please ensure you are logged in.';
  }
  
  // Rate limiting
  if (err?.message?.includes('Rate limit exceeded')) {
    return 'Too many requests. Please wait a moment and try again.';
  }
  
  return 'An error occurred. Please try again.';
}

/**
 * Maps authentication error codes to user-friendly messages.
 */
export function getAuthErrorMessage(error: unknown): string {
  const err = error as { message?: string; code?: string };
  const message = err?.message?.toLowerCase() || '';
  
  // Common auth errors with safe user messages
  if (message.includes('invalid login credentials') || message.includes('invalid password')) {
    return 'Invalid email or password. Please try again.';
  }
  
  if (message.includes('user not found') || message.includes('no user found')) {
    return 'Invalid email or password. Please try again.';
  }
  
  if (message.includes('email not confirmed')) {
    return 'Please check your email to confirm your account before signing in.';
  }
  
  if (message.includes('signup disabled') || message.includes('signups not allowed')) {
    return 'Account registration is currently unavailable.';
  }
  
  if (message.includes('rate limit') || message.includes('too many requests')) {
    return 'Too many attempts. Please wait a moment and try again.';
  }
  
  if (message.includes('password') && message.includes('weak')) {
    return 'Password is too weak. Please use a stronger password.';
  }
  
  if (message.includes('already registered') || message.includes('already exists')) {
    return 'An account with this email already exists. Please sign in instead.';
  }
  
  if (message.includes('invalid email')) {
    return 'Please enter a valid email address.';
  }
  
  return 'Authentication failed. Please try again.';
}
