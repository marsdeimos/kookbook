import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { User, Edit2, Calendar, Loader2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../hooks/useAuth';
import { useProfile } from '../hooks/useProfile';
import { RecipeCard } from '../components/RecipeCard';

export function Profile() {
  const { userId } = useParams<{ userId: string }>();
  const { user } = useAuth();
  const { profile, loading: profileLoading } = useProfile(userId);
  const [posts, setPosts] = useState<any[]>([]);
  const [postsLoading, setPostsLoading] = useState(true);

  const isOwnProfile = user?.id === userId;

  useEffect(() => {
    if (userId) {
      fetchUserPosts();
    }
  }, [userId]);

  const fetchUserPosts = async () => {
    if (!userId) return;

    const { data: postsData, error } = await supabase
      .from('posts')
      .select(`
        *,
        profiles:author_id (username, avatar_url),
        comments (count),
        likes!left (user_id)
      `)
      .eq('author_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching user posts:', error);
      return;
    }

    // Process the data to include like status and counts
    const processedPosts = postsData?.map(post => ({
      ...post,
      user_liked: post.likes?.some((like: any) => like.user_id === user?.id) || false,
      likes_count: post.likes?.length || 0
    })) || [];

    setPosts(processedPosts);
    setPostsLoading(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long'
    });
  };

  if (profileLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="w-8 h-8 animate-spin text-orange-600" />
        <span className="ml-2 text-gray-600">Loading profile...</span>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Profile not found</h2>
        <p className="text-gray-600 mb-6">This user doesn't exist or has been deleted.</p>
        <Link
          to="/"
          className="inline-flex items-center px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium"
        >
          Back to Feed
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Profile Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 mb-8">
        <div className="flex items-start gap-6">
          <div className="w-24 h-24 rounded-full bg-orange-100 flex items-center justify-center flex-shrink-0">
            {profile.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt={profile.username}
                className="w-24 h-24 rounded-full object-cover"
              />
            ) : (
              <User className="w-12 h-12 text-orange-600" />
            )}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-800 mb-2">{profile.username}</h1>
                <div className="flex items-center gap-2 text-gray-500">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Joined {formatDate(profile.created_at)}</span>
                </div>
              </div>
              
              {isOwnProfile && (
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
                  <Edit2 className="w-4 h-4" />
                  Edit Profile
                </button>
              )}
            </div>
            
            {profile.bio && (
              <p className="text-gray-600 leading-relaxed">{profile.bio}</p>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-8 mt-8 pt-6 border-t border-gray-100">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-800">{posts.length}</div>
            <div className="text-sm text-gray-500">Recipes</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-800">
              {posts.reduce((total, post) => total + (post.likes_count || 0), 0)}
            </div>
            <div className="text-sm text-gray-500">Total Likes</div>
          </div>
        </div>
      </div>

      {/* User's Posts */}
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          {isOwnProfile ? 'Your Recipes' : `${profile.username}'s Recipes`}
        </h2>

        {postsLoading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="w-6 h-6 animate-spin text-orange-600" />
            <span className="ml-2 text-gray-600">Loading recipes...</span>
          </div>
        ) : posts.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {isOwnProfile ? "You haven't shared any recipes yet" : "No recipes shared yet"}
            </h3>
            <p className="text-gray-600 mb-6">
              {isOwnProfile 
                ? "Start sharing your favorite recipes with the community!" 
                : "Check back later for new recipes."}
            </p>
            {isOwnProfile && (
              <Link
                to="/create"
                className="inline-flex items-center px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors font-medium"
              >
                Create Your First Recipe
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {posts.map(post => (
              <RecipeCard 
                key={post.id} 
                post={post} 
                onLikeChange={fetchUserPosts}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}