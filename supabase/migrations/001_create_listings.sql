-- Create listings table
CREATE TABLE IF NOT EXISTS listings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  image_url TEXT,
  price TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;

-- Allow anyone (anon) to read listings
CREATE POLICY "listings_anon_select"
  ON listings
  FOR SELECT
  TO anon
  USING (true);

-- Allow anyone (anon) to insert listings
CREATE POLICY "listings_anon_insert"
  ON listings
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Allow anyone (anon) to update listings
CREATE POLICY "listings_anon_update"
  ON listings
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

-- Allow anyone (anon) to delete listings
CREATE POLICY "listings_anon_delete"
  ON listings
  FOR DELETE
  TO anon
  USING (true);

-- Function to auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to call the function
CREATE TRIGGER update_listings_updated_at
  BEFORE UPDATE ON listings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
