-- Drop the overly permissive policy that exposes all URL data
DROP POLICY IF EXISTS "Anyone can view urls for redirect" ON public.urls;

-- Create a SECURITY DEFINER function that only returns the minimal data needed for redirects
-- This prevents exposing user_id, title, qr, and other metadata
CREATE OR REPLACE FUNCTION public.get_redirect_url(lookup_id text)
RETURNS TABLE(id uuid, original_url text) 
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  RETURN QUERY
  SELECT urls.id, urls.original_url
  FROM public.urls
  WHERE urls.short_url = lookup_id OR urls.custom_url = lookup_id
  LIMIT 1;
END;
$$;