import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { AuthForm } from '../components/AuthForm';
import { useAuth } from '../hooks/useAuth'; 

export default function Login() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      // Logic to match your PublicOnlyRoute redirect patterns
      if (user.role === "ADMIN") {
        navigate('/admin');
      } else {
        navigate('/reservations');
      }
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center gap-4">
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 border-2 border-amber-500/20 rounded-full"></div>
          <div className="absolute inset-0 border-t-2 border-amber-500 rounded-full animate-spin"></div>
        </div>
        <span className="text-amber-500/50 text-xs tracking-[0.2em] uppercase animate-pulse">
          Authenticating
        </span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-50 overflow-hidden relative">
      <Header />
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-600/5 rounded-full blur-[120px]" />
      </div>

      <main className="relative z-10 pt-32 pb-16 px-4 min-h-screen flex flex-col items-center justify-center">
        <div className="w-full max-w-[450px]">
          {/* Welcome Text */}
          <div className="text-center mb-10">
            <h1 className="text-4xl font-serif mb-3 tracking-tight">
              Welcome <span className="text-amber-500 italic">Back</span>
            </h1>
            <p className="text-slate-500 font-light">
              Please enter your details to access your account.
            </p>
          </div>

          {/* Form Container */}
          <div className="bg-white/[0.02] border border-white/5 backdrop-blur-xl p-8 md:p-10 rounded-[2rem] shadow-2xl">
            <AuthForm mode="login" />
          </div>

          {/* Additional Links */}
          <p className="text-center mt-8 text-sm text-slate-500">
            Don't have an account?{" "}
            <button 
              onClick={() => navigate('/register')}
              className="text-amber-500 hover:text-amber-400 font-medium transition-colors underline underline-offset-4"
            >
              Join the club
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}