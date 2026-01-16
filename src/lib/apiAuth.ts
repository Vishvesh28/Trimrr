import { supabase } from "@/integrations/supabase/client";
import { sanitizeError, getAuthErrorMessage } from "@/lib/errorHandler";

interface LoginParams {
  email: string;
  password: string;
}

interface SignupParams {
  name: string;
  email: string;
  password: string;
}

export async function login({ email, password }: LoginParams) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    throw sanitizeError(error, getAuthErrorMessage(error));
  }

  return data;
}

export async function signup({ name, email, password }: SignupParams) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: window.location.origin,
      data: {
        name,
      },
    },
  });

  if (error) {
    throw sanitizeError(error, getAuthErrorMessage(error));
  }

  return data;
}

export async function getCurrentUser() {
  const { data: { session }, error } = await supabase.auth.getSession();
  if (!session) return null;
  if (error) {
    throw sanitizeError(error, getAuthErrorMessage(error));
  }
  return session.user;
}

export async function logout() {
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw sanitizeError(error, "Failed to sign out. Please try again.");
  }
}
