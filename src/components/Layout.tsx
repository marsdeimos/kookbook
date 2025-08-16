import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Plus, User, LogOut, ChefHat } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut();
    navigate('/login');
  };

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-orange-600">
              <ChefHat className="w-8 h-8" />
              Kookbook
            </Link>
            
            {user && (
              <nav className="flex items-center gap-6">
                <Link
                  to="/"
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                    isActive('/') ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:text-orange-600'
                  }`}
                >
                  <Home className="w-5 h-5" />
                  <span className="hidden sm:inline">Feed</span>
                </Link>
                
                <Link
                  to="/create"
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                    isActive('/create') ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:text-orange-600'
                  }`}
                >
                  <Plus className="w-5 h-5" />
                  <span className="hidden sm:inline">Create</span>
                </Link>
                
                <Link
                  to={`/profile/${user.id}`}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-colors ${
                    location.pathname.startsWith('/profile') ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:text-orange-600'
                  }`}
                >
                  <User className="w-5 h-5" />
                  <span className="hidden sm:inline">Profile</span>
                </Link>
                
                <button
                  onClick={handleSignOut}
                  className="flex items-center gap-2 px-3 py-2 text-gray-600 hover:text-red-600 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="hidden sm:inline">Logout</span>
                </button>
              </nav>
            )}
          </div>
        </div>
      </header>
      
      <main className="max-w-4xl mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
}