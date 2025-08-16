/*
  # Create posts table

  1. New Tables
    - `posts`
      - `id` (uuid, primary key, default gen_random_uuid())
      - `title` (text, not null)
      - `ingredients` (text array, not null)
      - `instructions` (text array, not null)
      - `image_url` (text, nullable)
      - `author_id` (uuid, references profiles.id)
      - `created_at` (timestamp with time zone, default now())
      - `likes_count` (integer, default 0)

  2. Security
    - Enable RLS on `posts` table
    - Add policy for authenticated users to read all posts
    - Add policy for authenticated users to insert their own posts
    - Add policy for users to update their own posts
    - Add policy for users to delete their own posts
*/

CREATE TABLE IF NOT EXISTS posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  ingredients text[] NOT NULL,
  instructions text[] NOT NULL,
  image_url text,
  author_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now(),
  likes_count integer DEFAULT 0
);

ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to read all posts
CREATE POLICY "Authenticated users can read all posts"
  ON posts
  FOR SELECT
  TO authenticated
  USING (true);

-- Allow authenticated users to insert their own posts
CREATE POLICY "Users can insert own posts"
  ON posts
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = author_id);

-- Allow users to update their own posts
CREATE POLICY "Users can update own posts"
  ON posts
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = author_id)
  WITH CHECK (auth.uid() = author_id);

-- Allow users to delete their own posts
CREATE POLICY "Users can delete own posts"
  ON posts
  FOR DELETE
  TO authenticated
  USING (auth.uid() = author_id);