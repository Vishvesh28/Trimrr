-- Fix 1: Click analytics manipulation - add rate-limited RPC function

-- Drop the overly permissive INSERT policy
DROP POLICY IF EXISTS "Anyone can create clicks" ON public.clicks;

-- Create index for efficient rate limiting queries
CREATE INDEX IF NOT EXISTS idx_clicks_rate_limit ON public.clicks(url_id, city, country, device, created_at);

-- Create a SECURITY DEFINER function for recording clicks with rate limiting
CREATE OR REPLACE FUNCTION public.record_click(
  p_url_id uuid,
  p_city text,
  p_country text,
  p_device text
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_recent_count integer;
BEGIN
  -- Validate url_id exists (FK constraint also handles this, but explicit check gives better error)
  IF NOT EXISTS (SELECT 1 FROM public.urls WHERE id = p_url_id) THEN
    RAISE EXCEPTION 'Invalid URL ID';
  END IF;
  
  -- Basic rate limiting: check for suspicious patterns from same device/location
  SELECT COUNT(*) INTO v_recent_count
  FROM public.clicks
  WHERE url_id = p_url_id
    AND COALESCE(city, '') = COALESCE(p_city, '')
    AND COALESCE(country, '') = COALESCE(p_country, '')
    AND COALESCE(device, '') = COALESCE(p_device, '')
    AND created_at > now() - interval '1 minute';
  
  -- Allow max 10 clicks per minute from same device/location combination per URL
  IF v_recent_count >= 10 THEN
    RAISE EXCEPTION 'Rate limit exceeded';
  END IF;
  
  INSERT INTO public.clicks (url_id, city, country, device)
  VALUES (p_url_id, p_city, p_country, p_device);
END;
$$;

-- Grant execute permission to both anon and authenticated users
GRANT EXECUTE ON FUNCTION public.record_click(uuid, text, text, text) TO anon, authenticated;