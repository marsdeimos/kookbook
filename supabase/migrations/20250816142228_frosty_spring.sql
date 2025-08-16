/*
  # Create comments table

  1. New Tables
    - `comments`
      - `id` (uuid, primary key, default gen_random_uuid())
      - `content` (text, not null)
      - `post_id` (uuid, references posts.id)
      - `author_id` (uuid, references profiles.id)
      - `created_at` (timestamp with time zone, default now())

  2. Security
    - Enable RLS on `comments` table
    - Add policy for authenticated users to read all comments
    - Add policy for authenticated users to insert comments
    - Add policy for users to update their own comments
    - Add policy for users to delete their own comments
*/

CREATE TABLE IF NOT EXISTS comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  content text NOT NULL,
  post_id uuid REFERENCES posts(id) ON DELETE CASCADE NOT NULL,
  author_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to read all comments
CREATE POLICY "Authenticated users can read all comments"
  ON comments
  FOR SELECT
  TO authenticated
  USING (true);

-- Allow authenticated users to insert comments
CREATE POLICY "Authenticated users can insert comments"
  ON comments
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = author_id);

-- Allow users to update their own comments
CREATE POLICY "Users can update own comments"
  ON comments
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = author_id)
  WITH CHECK (auth.uid() = author_id);

-- Allow users to delete their own comments
CREATE POLICY "Users can delete own comments"
  ON comments
  FOR DELETE
  TO authenticated
  USING (auth.uid() = author_id);