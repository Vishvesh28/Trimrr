-- Create URLs table
CREATE TABLE public.urls (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL,
  title TEXT NOT NULL,
  original_url TEXT NOT NULL,
  short_url TEXT NOT NULL UNIQUE,
  custom_url TEXT UNIQUE,
  qr TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create clicks table for analytics
CREATE TABLE public.clicks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  url_id UUID NOT NULL REFERENCES public.urls(id) ON DELETE CASCADE,
  city TEXT,
  country TEXT,
  device TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS
ALTER TABLE public.urls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clicks ENABLE ROW LEVEL SECURITY;

-- URLs policies - users can only manage their own URLs
CREATE POLICY "Users can view their own urls" ON public.urls FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can create their own urls" ON public.urls FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update their own urls" ON public.urls FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can delete their own urls" ON public.urls FOR DELETE USING (auth.uid() = user_id);

-- Public policy to allow fetching URL for redirect (anyone can access short URLs)
CREATE POLICY "Anyone can view urls for redirect" ON public.urls FOR SELECT USING (true);

-- Clicks policies - users can view clicks for their URLs
CREATE POLICY "Users can view clicks for their urls" ON public.clicks FOR SELECT 
  USING (EXISTS (SELECT 1 FROM public.urls WHERE urls.id = clicks.url_id AND urls.user_id = auth.uid()));

-- Anyone can insert clicks (for tracking)
CREATE POLICY "Anyone can create clicks" ON public.clicks FOR INSERT WITH CHECK (true);

-- Create storage bucket for QR codes
INSERT INTO storage.buckets (id, name, public) VALUES ('qrs', 'qrs', true);

-- Storage policies for QR codes
CREATE POLICY "Anyone can view QR codes" ON storage.objects FOR SELECT USING (bucket_id = 'qrs');
CREATE POLICY "Authenticated users can upload QR codes" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'qrs' AND auth.role() = 'authenticated');