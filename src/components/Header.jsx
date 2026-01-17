import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, LayoutDashboard, CalendarDays } from 'lucide-react';
import { useAuth } from '../hooks/useAuth'; 

export function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isLogoutDialogOpen, setIsLogoutDialogOpen] = useState(false);

  // Derive role safely from user object
  const role = user?.role?.toLowerCase();

  const handleSignOut = async () => {
    await logout();
    setIsLogoutDialogOpen(false);
    navigate('/');
  };

  return (
    <>
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur-md"
      >
        <div className="container mx-auto px-4 h-20 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-200 to-amber-600 flex items-center justify-center transition-transform group-hover:scale-110">
              <span className="font-serif text-xl text-black font-bold">R</span>
            </div>
            <span className="font-serif text-2xl text-white tracking-tight">
              Reserve<span className="text-amber-500">.</span>
            </span>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-2 md:gap-4">
            {user ? (
              <>
                {role === 'admin' ? (
                  <Link 
                    to="/admin" 
                    className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    <span className="hidden md:inline">Admin Dashboard</span>
                  </Link>
                ) : (
                  <>
                    <Link 
                      to="/reservations" 
                      className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                    >
                      <CalendarDays className="w-4 h-4" />
                      <span className="hidden md:inline">My Reservations</span>
                    </Link>
                    <Link 
                      to="/book" 
                      className="px-5 py-2 text-sm font-bold bg-amber-500 hover:bg-amber-600 text-black rounded-lg transition-all"
                    >
                      Book a Table
                    </Link>
                  </>
                )}
                
                {/* Logout Trigger */}
                <button 
                  onClick={() => setIsLogoutDialogOpen(true)}
                  className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                  aria-label="Sign Out"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            ) : (
              <>
                <Link 
                  to="/login" 
                  className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link 
                  to="/register" 
                  className="px-5 py-2 text-sm font-bold bg-amber-500 hover:bg-amber-600 text-black rounded-lg transition-all"
                >
                  Reserve Now
                </Link>
              </>
            )}
          </nav>
        </div>
      </motion.header>

      {/* Manual Sign Out Dialog (Replacement for Radix Alert-Dialog) */}
      <AnimatePresence>
        {isLogoutDialogOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsLogoutDialogOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-[#111] border border-white/10 rounded-2xl p-8 shadow-2xl"
            >
              <h3 className="text-xl font-serif text-white mb-2">Sign Out</h3>
              <p className="text-gray-400 mb-8">
                Are you sure you want to sign out of your account?
              </p>
              <div className="flex justify-end gap-3">
                <button 
                  onClick={() => setIsLogoutDialogOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-300 hover:text-white bg-white/5 rounded-lg border border-white/10"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleSignOut}
                  className="px-4 py-2 text-sm font-bold bg-red-500 hover:bg-red-600 text-white rounded-lg transition-colors"
                >
                  Sign Out
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}