-- Blog posts table
CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  excerpt TEXT,
  content TEXT NOT NULL,
  cover_image TEXT,
  published BOOLEAN DEFAULT false,
  published_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT now(),
  updated_at TIMESTAMPTZ DEFAULT now(),
  author_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  reading_time INTEGER DEFAULT 5
);

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  color TEXT DEFAULT '#60A5FA',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Post categories junction table
CREATE TABLE IF NOT EXISTS post_categories (
  post_id UUID REFERENCES posts(id) ON DELETE CASCADE,
  category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
  PRIMARY KEY (post_id, category_id)
);

-- Enable RLS
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_categories ENABLE ROW LEVEL SECURITY;

-- Public read access for published posts
CREATE POLICY "Anyone can view published posts" ON posts
  FOR SELECT USING (published = true);

-- Admin can do everything with posts
CREATE POLICY "Admins can manage all posts" ON posts
  FOR ALL USING (auth.uid() IS NOT NULL);

-- Public read access for categories
CREATE POLICY "Anyone can view categories" ON categories
  FOR SELECT USING (true);

-- Admin can manage categories
CREATE POLICY "Admins can manage categories" ON categories
  FOR ALL USING (auth.uid() IS NOT NULL);

-- Public read access for post_categories
CREATE POLICY "Anyone can view post categories" ON post_categories
  FOR SELECT USING (true);

-- Admin can manage post_categories
CREATE POLICY "Admins can manage post categories" ON post_categories
  FOR ALL USING (auth.uid() IS NOT NULL);

-- Insert some default categories
INSERT INTO categories (name, slug, color) VALUES
  ('React', 'react', '#61DAFB'),
  ('TypeScript', 'typescript', '#3178C6'),
  ('Next.js', 'nextjs', '#000000'),
  ('CSS', 'css', '#1572B6'),
  ('JavaScript', 'javascript', '#F7DF1E'),
  ('Performance', 'performance', '#FF6B6B'),
  ('Tutorial', 'tutorial', '#10B981')
ON CONFLICT (slug) DO NOTHING;

-- Create function to update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger for posts
DROP TRIGGER IF EXISTS update_posts_updated_at ON posts;
CREATE TRIGGER update_posts_updated_at
  BEFORE UPDATE ON posts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
