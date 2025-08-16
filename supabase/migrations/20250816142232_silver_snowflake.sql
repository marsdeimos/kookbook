/*
  # Create likes table

  1. New Tables
    - `likes`
      - `id` (uuid, primary key, default gen_random_uuid())
      - `post_id` (uuid, references posts.id)
      - `user_id` (uuid, references profiles.id)
      - `created_at` (timestamp with time zone, default now())

  2. Security
    - Enable RLS on `likes` table
    - Add policy for authenticated users to read all likes
    - Add policy for authenticated users to insert their own likes
    - Add policy for users to delete their own likes

  3. Constraints
    - Add unique constraint to prevent duplicate likes from same user on same post
*/

CREATE TABLE IF NOT EXISTS likes (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid REFERENCES posts(id) ON DELETE CASCADE NOT NULL,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  created_at timestamptz DEFAULT now(),
  UNIQUE(post_id, user_id)
);

ALTER TABLE likes ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users to read all likes
CREATE POLICY "Authenticated users can read all likes"
  ON likes
  FOR SELECT
  TO authenticated
  USING (true);

-- Allow authenticated users to insert their own likes
CREATE POLICY "Users can insert own likes"
  ON likes
  FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Allow users to delete their own likes
CREATE POLICY "Users can delete own likes"
  ON likes
  FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);