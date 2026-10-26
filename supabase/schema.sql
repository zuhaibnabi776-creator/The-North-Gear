-- ====================================================================
-- North Gear by Leyaqat Bhat — Supabase PostgreSQL Database Schema
-- Provides persistent storage for Customer Reviews and Travel Inquiries
-- ====================================================================

-- 1. Review status enum
CREATE TYPE review_status_enum AS ENUM ('pending', 'approved', 'rejected');

-- 2. Customer Reviews table
CREATE TABLE IF NOT EXISTS public.reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL CHECK (char_length(trim(name)) >= 2),
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  destination TEXT NOT NULL,
  message TEXT NOT NULL CHECK (char_length(trim(message)) >= 10),
  date DATE NOT NULL DEFAULT CURRENT_DATE,
  status review_status_enum NOT NULL DEFAULT 'pending',
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 3. Travel Inquiries table
CREATE TYPE inquiry_status_enum AS ENUM ('new', 'contacted', 'confirmed', 'archived');

CREATE TABLE IF NOT EXISTS public.inquiries (
  id TEXT PRIMARY KEY,
  full_name TEXT NOT NULL CHECK (char_length(trim(full_name)) >= 2),
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  preferred_destination TEXT NOT NULL,
  travel_date DATE NOT NULL,
  traveler_count TEXT NOT NULL,
  preferences JSONB NOT NULL DEFAULT '[]'::jsonb,
  message TEXT,
  status inquiry_status_enum NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 4. Indexes for fast retrieval
CREATE INDEX IF NOT EXISTS idx_reviews_status_created ON public.reviews (status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_created ON public.inquiries (created_at DESC);

-- 5. Row Level Security (RLS) Policies
ALTER TABLE public.reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.inquiries ENABLE ROW LEVEL SECURITY;

-- Only approved reviews are viewable by public visitors
CREATE POLICY "Public can view approved reviews"
  ON public.reviews
  FOR SELECT
  USING (status = 'approved');

-- Anyone can submit a review, but it defaults strictly to 'pending'
CREATE POLICY "Public can insert pending reviews"
  ON public.reviews
  FOR INSERT
  WITH CHECK (status = 'pending');

-- Public can submit travel inquiries
CREATE POLICY "Public can insert travel inquiries"
  ON public.inquiries
  FOR INSERT
  WITH CHECK (true);

-- Authenticated admins can view, update, and moderate all reviews & inquiries
CREATE POLICY "Authenticated admins can manage reviews"
  ON public.reviews
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated admins can manage inquiries"
  ON public.inquiries
  FOR ALL
  TO authenticated
  USING (true)
  WITH CHECK (true);
