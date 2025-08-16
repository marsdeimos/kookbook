import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseKey);

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string;
          bio: string | null;
          avatar_url: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          username: string;
          bio?: string | null;
          avatar_url?: string | null;
          created_at?: string;
        };
        Update: {
          username?: string;
          bio?: string | null;
          avatar_url?: string | null;
        };
      };
      posts: {
        Row: {
          id: string;
          title: string;
          ingredients: string[];
          instructions: string[];
          image_url: string | null;
          author_id: string;
          created_at: string;
          likes_count: number;
        };
        Insert: {
          title: string;
          ingredients: string[];
          instructions: string[];
          image_url?: string | null;
          author_id: string;
          created_at?: string;
        };
        Update: {
          title?: string;
          ingredients?: string[];
          instructions?: string[];
          image_url?: string | null;
        };
      };
      comments: {
        Row: {
          id: string;
          content: string;
          post_id: string;
          author_id: string;
          created_at: string;
        };
        Insert: {
          content: string;
          post_id: string;
          author_id: string;
          created_at?: string;
        };
      };
      likes: {
        Row: {
          id: string;
          post_id: string;
          user_id: string;
          created_at: string;
        };
        Insert: {
          post_id: string;
          user_id: string;
          created_at?: string;
        };
      };
    };
  };
};