import { useNavigate } from 'react-router-dom';
import { Header } from '../components/Header';
import { AuthForm } from '../components/AuthForm';

export default function Register() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-50 overflow-hidden relative">
      <Header />
      
      {/* IDENTICAL BACKGROUND ELEMENTS TO LOGIN */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
        {/* Mirroring the exact amber blobs from the Login page */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-amber-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-amber-600/5 rounded-full blur-[120px]" />
      </div>

      <main className="relative z-10 pt-32 pb-16 px-4 min-h-screen flex flex-col items-center justify-center">
        <div className="w-full max-w-[450px]">
          
          {/* HEADER SECTION - Same spacing as Login */}
          <div className="text-center mb-10">
            <h1 className="text-4xl font-serif mb-3 tracking-tight">
              Create an <span className="text-amber-500 italic">Account</span>
            </h1>
            <p className="text-slate-500 font-light">
              Join us for an exceptional dining experience.
            </p>
          </div>

          {/* FORM CONTAINER - Identical Glassmorphism */}
          <div className="bg-white/[0.02] border border-white/5 backdrop-blur-xl p-8 md:p-10 rounded-[2rem] shadow-2xl">
            <AuthForm mode="register" />
          </div>

          {/* FOOTER LINK - Same spacing as Login */}
          <p className="text-center mt-8 text-sm text-slate-500">
            Already have an account?{" "}
            <button 
              onClick={() => navigate('/login')}
              className="text-amber-500 hover:text-amber-400 font-medium transition-colors underline underline-offset-4"
            >
              Sign in here
            </button>
          </p>
        </div>
      </main>
    </div>
  );
}