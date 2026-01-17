import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { format, parseISO } from 'date-fns';
import { 
  Calendar, 
  Clock, 
  Users, 
  Plus, 
  Loader2, 
  X, 
  ChevronLeft, 
  ChevronRight,
  AlertTriangle 
} from 'lucide-react';
import { Header } from '../components/Header';
import api from '../api/axios';
import toast from 'react-hot-toast';

const ITEMS_PER_PAGE = 5;

export default function MyReservations() {
  // 1. Update state structure to match backend 
  const [upcoming, setUpcoming] = useState([]);
  const [pastData, setPastData] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
  
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [cancellingId, setCancellingId] = useState(null);

  const fetchReservations = async (page = 1) => {
    setLoading(true);
    try {
      // 2. Pass pagination params to match backend: req.query.pastPage
      const response = await api.get(`/reservations/me?pastPage=${page}&pastLimit=${ITEMS_PER_PAGE}`);
      
      // 3. Destructure the new backend object structure
      setUpcoming(response.data.upcoming || []);
      setPastData(response.data.past.data || []);
      setPagination(response.data.past.pagination);
    } catch (error) {
      toast.error("Failed to load reservations");
    } finally {
      setLoading(false);
    }
  };

  // Fetch data when page changes
  useEffect(() => {
    fetchReservations(currentPage);
  }, [currentPage]);

  const handleCancel = async (id) => {
    try {
      await api.patch(`/reservations/${id}/cancel`);
      toast.success("Reservation cancelled");
      setCancellingId(null);
      fetchReservations(currentPage); 
    } catch (error) {
      toast.error(error.response?.data?.message || "Cancellation failed");
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-50">
      <Header />
      
      <main className="pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12"
          >
            <div>
              <h1 className="text-4xl md:text-5xl font-serif mb-2">
                My <span className="text-amber-500 italic">Reservations</span>
              </h1>
              <p className="text-slate-400 font-light">Manage your dining schedule and history.</p>
            </div>
            <Link 
              to="/book" 
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-full transition-all active:scale-95"
            >
              <Plus size={18} /> New Reservation
            </Link>
          </motion.div>

          {loading && currentPage === 1 ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <Loader2 className="w-10 h-10 animate-spin text-amber-500" />
            </div>
          ) : (
            <>
              {/* Upcoming Section (Confirmed) */}
              <section className="mb-16">
                <h2 className="text-xl font-serif mb-6 text-amber-500/80 tracking-wide uppercase text-xs font-bold">Upcoming Experiences</h2>
                {upcoming.length > 0 ? (
                  <div className="space-y-4">
                    {upcoming.map((res) => (
                      <div key={res._id} className="group bg-white/[0.03] border border-white/5 p-6 rounded-3xl hover:border-amber-500/30 transition-all duration-500">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                          <div className="flex-1 space-y-4">
                            <div className="flex items-center gap-3">
                              {/* Match backend .populate("tableId") */}
                              <span className="text-2xl font-serif font-bold tracking-tight">Table {res.tableId?.tableNumber}</span>
                              <span className="px-3 py-1 bg-emerald-500/10 text-emerald-500 text-[10px] font-bold uppercase tracking-widest rounded-full border border-emerald-500/20">Confirmed</span>
                            </div>
                            <div className="flex flex-wrap gap-6 text-slate-400">
                              <span className="flex items-center gap-2 text-sm"><Calendar size={14} className="text-amber-500" /> {format(parseISO(res.date), 'MMM d, yyyy')}</span>
                              <span className="flex items-center gap-2 text-sm"><Clock size={14} className="text-amber-500" /> {res.timeSlot}</span>
                              <span className="flex items-center gap-2 text-sm"><Users size={14} className="text-amber-500" /> {res.guests} Guests</span>
                            </div>
                          </div>
                          <button 
                            onClick={() => setCancellingId(res)}
                            className="px-6 py-2 border border-white/10 rounded-xl text-sm font-medium hover:bg-red-500/10 hover:text-red-500 transition-all"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 border border-dashed border-white/10 rounded-3xl text-slate-500">
                    No upcoming reservations found.
                  </div>
                )}
              </section>

              {/* Past Section (Paginated) */}
              <section>
                <h2 className="text-xl font-serif mb-6 text-slate-600 tracking-wide uppercase text-xs font-bold">Previous Visits</h2>
                <div className="space-y-3">
                  {pastData.map((res) => (
                   <div key={res._id} className="group bg-white/[0.03] border border-white/5 p-6 rounded-3xl hover:border-amber-500/30 transition-all duration-500">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                          <div className="flex-1 space-y-4">
                            <div className="flex items-center gap-3">
                              {/* Match backend .populate("tableId") */}
                              <span className="text-2xl font-serif font-bold tracking-tight">Table {res.tableId?.tableNumber}</span>
                              <span className={`px-3 py-1 bg-emerald-500/10 text-[10px] font-bold uppercase tracking-widest rounded-full border border-emerald-500/20 ${res.status === 'CANCELLED' ? 'bg-red-500/10 text-red-500' : 'bg-yellow-500/10 text-yellow-500'}`}>{res.status}</span>
                            </div>
                            <div className="flex flex-wrap gap-6 text-slate-400">
                              <span className="flex items-center gap-2 text-sm"><Calendar size={14} className="text-amber-500" /> {format(parseISO(res.date), 'MMM d, yyyy')}</span>
                              <span className="flex items-center gap-2 text-sm"><Clock size={14} className="text-amber-500" /> {res.timeSlot}</span>
                              <span className="flex items-center gap-2 text-sm"><Users size={14} className="text-amber-500" /> {res.guests} Guests</span>
                            </div>
                          </div>
                         
                        </div>
                      </div>
                  ))}
                </div>

                {/* Pagination (Using backend metadata) */}
                {pagination.totalPages > 1 && (
                  <div className="flex justify-center items-center mt-12 gap-4">
                    <button 
                      disabled={currentPage === 1}
                      onClick={() => setCurrentPage(p => p - 1)}
                      className="p-2 border border-white/10 rounded-lg disabled:opacity-20 hover:bg-white/5 transition-colors"
                    ><ChevronLeft size={20}/></button>
                    
                    <span className="text-sm font-medium text-slate-400">
                      Page <span className="text-white">{pagination.page}</span> of {pagination.totalPages}
                    </span>
                    
                    <button 
                      disabled={currentPage === pagination.totalPages}
                      onClick={() => setCurrentPage(p => p + 1)}
                      className="p-2 border border-white/10 rounded-lg disabled:opacity-20 hover:bg-white/5 transition-colors"
                    ><ChevronRight size={20}/></button>
                  </div>
                )}
              </section>
            </>
          )}
        </div>
      </main>

      {/* CANCEL MODAL */}
      <AnimatePresence>
        {cancellingId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setCancellingId(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-[#111] border border-white/10 rounded-[2rem] p-8"
            >
              <div className="w-12 h-12 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mb-6">
                <AlertTriangle size={24} />
              </div>
              <h3 className="text-2xl font-serif mb-2">Cancel Reservation?</h3>
              <p className="text-slate-400 text-sm mb-8">
                Confirm cancellation for <span className="text-white font-bold">{format(parseISO(cancellingId.date), 'MMMM d')}</span>.
              </p>
              <div className="flex gap-3">
                <button 
                  onClick={() => handleCancel(cancellingId._id)}
                  className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-xl transition-colors"
                >Yes, Cancel</button>
                <button 
                  onClick={() => setCancellingId(null)}
                  className="flex-1 bg-white/5 hover:bg-white/10 text-white font-bold py-3 rounded-xl transition-colors"
                >Keep It</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}