-- Add database constraints for URL validation
-- Constraint to ensure original_url starts with http:// or https://
ALTER TABLE public.urls ADD CONSTRAINT valid_url_protocol 
  CHECK (original_url ~ '^https?://');

-- Constraint to limit original_url length
ALTER TABLE public.urls ADD CONSTRAINT url_length_check 
  CHECK (length(original_url) <= 2048);

-- Constraint to limit title length
ALTER TABLE public.urls ADD CONSTRAINT title_length_check 
  CHECK (length(title) <= 200);

-- Constraint to validate custom_url format (only alphanumeric, dash, underscore)
ALTER TABLE public.urls ADD CONSTRAINT custom_url_format 
  CHECK (custom_url IS NULL OR custom_url ~ '^[a-zA-Z0-9_-]+$');

-- Constraint to limit custom_url length
ALTER TABLE public.urls ADD CONSTRAINT custom_url_length_check 
  CHECK (custom_url IS NULL OR length(custom_url) <= 50);