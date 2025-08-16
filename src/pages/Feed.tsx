import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { RecipeCard } from '../components/RecipeCard';
import { Loader2 } from 'lucide-react';

export function Feed() {
  const { user } = useAuth();
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosts();
  }, [user]);

  const fetchPosts = async () => {
    if (!user) return;

    const { data: postsData, error } = await supabase
      .from('posts')
      .select(`
        *,
        profiles:author_id (username, avatar_url),
        comments (count),
        likes!left (user_id)
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching posts:', error);
      return;
    }

    // Process the data to include like status and counts
    const processedPosts = postsData?.map(post => ({
      ...post,
      user_liked: post.likes?.some((like: any) => like.user_id === user.id) || false,
      likes_count: post.likes?.length || 0
    })) || [];

    setPosts(processedPosts);
    setLoading(false);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-orange-600" />
        <span className="ml-2 text-gray-600">Loading recipes...</span>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">No recipes yet!</h2>
        <p className="text-gray-600 mb-6">Be the first to share a delicious recipe with the community.</p>
        <a
          href="/create"
          className="inline-flex items-center px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium"
        >
          Share Your First Recipe
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Recipe Feed</h1>
        <p className="text-gray-600">Discover amazing recipes from our cooking community</p>
      </div>
      
      {posts.map(post => (
        <RecipeCard 
          key={post.id} 
          post={post} 
          onLikeChange={fetchPosts}
        />
      ))}
    </div>
  );
}