import { useState,useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { format, addDays } from 'date-fns';
import { 
  Calendar as CalendarIcon, 
  Users, 
  Clock, 
  Loader2, 
  Check, 
  ChevronRight, 
  ChevronLeft 
} from 'lucide-react';
import { Header } from '../components/Header';
import toast from 'react-hot-toast';
import api from '../api/axios';
import {getFilteredTimeSlots} from '../utils/timeSlots';



export default function BookTable() {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [timeSlot, setTimeSlot] = useState('');
  const [guests, setguests] = useState(2);
  const [selectedTableId, setSelectedTableId] = useState('');
  const [specialRequest, setSpecialRequest] = useState('');
  const [availableTables, setAvailableTables] = useState([]);
  const [loading, setLoading] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);

 const TIME_SLOTS = useMemo(() => {
    return getFilteredTimeSlots(date);
  }, [date]);


  useEffect(() => {
    if (timeSlot && !TIME_SLOTS.includes(timeSlot)) {
      setTimeSlot(''); 
    }
  }, [TIME_SLOTS, timeSlot]);

  const navigate = useNavigate();

  // Step 1 -> 2: Fetch Tables
  const handleFindTables = async () => {
    setLoading(true);
    try {
        const payload={
            date,
            timeSlot,
            guests
        }
      const response = await api.post(`/availability`,payload);
      console.log(response.data);
      setAvailableTables(response.data);
      setStep(2);
    } catch (error) {
      toast.error("Could not fetch available tables.");
    } finally {
      setLoading(false);
    }
  };

  // Final Submit
  const handleSubmit = async () => {
    setBookingLoading(true);
    try {
      await api.post('/reservations', {
        tableId: selectedTableId,
        date,
        timeSlot,
        guests,
        specialRequest,
      });
      toast.success("Reservation confirmed!");
      navigate('/reservations');
    } catch (error) {
      toast.error(error.response?.data?.message || "Booking failed.");
    } finally {
      setBookingLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-50">
      <Header />
      
      <main className="pt-32 pb-16 px-4">
        <div className="container mx-auto max-w-4xl">
          {/* Header Section */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-6xl font-serif mb-4">
              Book Your <span className="text-amber-500 italic">Table</span>
            </h1>
            <p className="text-slate-400 font-light max-w-lg mx-auto">
              Experience culinary excellence. Secure your preferred seating in three simple steps.
            </p>
          </motion.div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-4 mb-12">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
                  step >= s ? 'border-amber-500 bg-amber-500 text-black' : 'border-white/10 text-slate-500'
                }`}>
                  {step > s ? <Check className="w-5 h-5" /> : s}
                </div>
                {s < 3 && <div className={`w-12 md:w-20 h-[1px] ${step > s ? 'bg-amber-500' : 'bg-white/10'}`} />}
              </div>
            ))}
          </div>

          {/* Main Booking Card */}
          <div className="bg-white/[0.02] border border-white/5 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <AnimatePresence mode="wait">
              {/* Step 1: Details */}
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h2 className="text-2xl font-serif">Preferences</h2>
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-slate-500 ml-1">Date</label>
                      <div className="relative group">
                        <CalendarIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500" />
                        <input 
                          type="date" 
                          value={date}
                          min={format(new Date(), 'yyyy-MM-dd')}
                          onChange={(e) => setDate(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-amber-500/50"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-slate-500 ml-1">Time</label>
                      <div className="relative group">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500" />
                        <select 
                          value={timeSlot}
                          onChange={(e) => setTimeSlot(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 appearance-none focus:outline-none focus:border-amber-500/50"
                        >
                          <option value="" className="bg-black">Select Time</option>
                          {TIME_SLOTS.map(slot => <option key={slot} value={slot} className="bg-black">{slot}</option>)}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-slate-500 ml-1">Guests</label>
                      <div className="relative group">
                        <Users className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-500" />
                        <input 
                          type="number" 
                          min="1" max="10"
                          value={guests}
                          onChange={(e) => setguests(e.target.value)}
                          className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-amber-500/50"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={handleFindTables}
                      disabled={!date || !timeSlot || loading}
                      className="px-8 py-4 bg-amber-500 text-black font-bold rounded-full hover:bg-amber-400 disabled:opacity-50 flex items-center gap-2 transition-all"
                    >
                      {loading ? <Loader2 className="animate-spin w-5 h-5" /> : "Find Available Tables"}
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Table Selection */}
              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <div className="flex justify-between items-end">
                    <h2 className="text-2xl font-serif">Select Your Table</h2>
                    <span className="text-amber-500 text-sm">{availableTables.length} tables found</span>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {availableTables.map((table) => (
                      <button
                        key={table._id}
                        onClick={() => setSelectedTableId(prev => prev === table._id ? '' : table._id)}
                        className={`p-6 rounded-2xl border-2 transition-all text-left ${
                          selectedTableId === table._id 
                          ? 'border-amber-500 bg-amber-500/10' 
                          : 'border-white/5 bg-white/5 hover:border-amber-500/30'
                        }`}
                      >
                        <div className="flex justify-between mb-4">
                          <span className="text-lg font-bold">Table - {table.tableNumber}</span>
                          {selectedTableId === table.id && <Check className="w-5 h-5 text-amber-500" />}
                        </div>
                        <p className="text-xs text-slate-500 uppercase tracking-widest">Capacity {table.capacity}</p>
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-between mt-12">
                    <button onClick={() => setStep(1)} className="text-slate-400 hover:text-white flex items-center gap-2">
                      <ChevronLeft className="w-5 h-5" /> Back
                    </button>
                    <button
                      onClick={() => setStep(3)}
                      disabled={!selectedTableId}
                      className="px-8 py-4 bg-amber-500 text-black font-bold rounded-full hover:bg-amber-400 disabled:opacity-50"
                    >
                      Confirm Details
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Confirmation */}
              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-8"
                >
                  <h2 className="text-2xl font-serif">Finalize Reservation</h2>
                  
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-[10px] uppercase text-slate-500">Date</p>
                      <p className="font-medium">{format(new Date(date), 'PPP')}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-slate-500">Time</p>
                      <p className="font-medium">{timeSlot}</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-slate-500">Party Size</p>
                      <p className="font-medium">{guests} Guests</p>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-slate-500">Table</p>
                      <p className="font-medium"># {availableTables.find(t => t._id === selectedTableId)?.tableNumber}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest text-slate-500">Special Requests</label>
                    <textarea 
                      value={specialRequest}
                      onChange={(e) => setSpecialRequest(e.target.value)}
                      placeholder="Celebrations, dietary notes..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl p-4 h-32 focus:outline-none focus:border-amber-500/50"
                    />
                  </div>

                  <div className="flex justify-between">
                    <button onClick={() => setStep(2)} className="text-slate-400 hover:text-white">Back</button>
                    <button
                      onClick={handleSubmit}
                      disabled={bookingLoading}
                      className="px-10 py-4 bg-amber-500 text-black font-bold rounded-full hover:bg-amber-400 disabled:opacity-50 flex items-center gap-2"
                    >
                      {bookingLoading && <Loader2 className="animate-spin w-5 h-5" />}
                      Confirm Reservation
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}