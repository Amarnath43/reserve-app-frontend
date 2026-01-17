import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Plus, Loader2, Edit2, Check, X } from 'lucide-react';
import api from '../../api/axios'; // Adjust path based on your structure
import toast from 'react-hot-toast';

export function TableManagement() {
  // Data States
  const [tables, setTables] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isActionPending, setIsActionPending] = useState(false);

  // Edit/New Form States
  const [editingId, setEditingId] = useState(null);
  const [editCapacity, setEditCapacity] = useState(0);
  const [isNewModalOpen, setIsNewModalOpen] = useState(false);
  const [newTableNumber, setNewTableNumber] = useState('');
  const [newCapacity, setNewCapacity] = useState(4);

  const fetchTables = async () => {
    try {
      const response = await api.get('/admin/tables');
      setTables(response.data);
    } catch (error) {
      toast.error("Failed to load tables");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => { fetchTables(); }, []);

  // API Handlers
  const handleToggleActive = async (tableId, currentActive) => {
    try {
      await api.patch(`/admin/tables/${tableId}/disable`, { isActive: !currentActive });
      fetchTables();
      toast.success("Table status updated");
    } catch (error) {
      toast.error("Update failed");
    }
  };

  const handleSaveEdit = async (tableId) => {
    setIsActionPending(true);
    try {
      await api.patch(`/admin/tables/${tableId}`, { capacity: editCapacity });
      setEditingId(null);
      fetchTables();
      toast.success("Capacity updated");
    } catch (error) {
      toast.error("Update failed");
    } finally {
      setIsActionPending(false);
    }
  };

  const handleCreateTable = async (e) => {
    e.preventDefault();
    setIsActionPending(true);
    try {
      await api.post('/admin/tables', { 
        tableNumber: parseInt(newTableNumber), 
        capacity: parseInt(newCapacity) 
      });
      setIsNewModalOpen(false);
      setNewTableNumber('');
      fetchTables();
      toast.success("Table created");
    } catch (error) {
      toast.error(error.response?.data?.message || "Creation failed");
    } finally {
      setIsActionPending(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-24">
        <Loader2 className="w-8 h-8 animate-spin text-amber-500" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-serif">Table Management</h2>
          <p className="text-slate-500 text-sm font-light">Configure the floor plan and seating capacity.</p>
        </div>
        <button 
          onClick={() => setIsNewModalOpen(true)}
          className="flex items-center gap-2 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-full transition-all active:scale-95"
        >
          <Plus size={18} /> Add Table
        </button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {tables.map((table) => {
          const isActive = table.isActive;
          return (
            <motion.div
              key={table._id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`relative p-8 rounded-[2rem] border-2 transition-all duration-300 ${
                isActive ? 'bg-white/[0.03] border-white/5 shadow-xl' : 'bg-black border-red-900/20 opacity-60'
              }`}
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-serif text-xl font-bold">Table {table.tableNumber}</span>
                
                {/* Custom Switch Implementation */}
                <button 
                  onClick={() => handleToggleActive(table._id, isActive)}
                  className={`w-12 h-6 rounded-full p-1 transition-colors duration-300 ${isActive ? 'bg-amber-500' : 'bg-slate-800'}`}
                >
                  <div className={`w-4 h-4 bg-black rounded-full transition-transform duration-300 ${isActive ? 'translate-x-6' : 'translate-x-0'}`} />
                </button>
              </div>

              <div className="flex items-center gap-3 text-slate-400 mb-8">
                <Users size={18} className="text-amber-500" />
                {editingId === table._id ? (
                  <div className="flex items-center gap-2 animate-in fade-in slide-in-from-left-2">
                    <input
                      type="number"
                      value={editCapacity}
                      onChange={(e) => setEditCapacity(e.target.value)}
                      className="w-16 bg-white/10 border border-amber-500/30 rounded-lg px-2 py-1 text-white focus:outline-none"
                    />
                    <span className="text-xs uppercase tracking-widest">Seats</span>
                  </div>
                ) : (
                  <span className="text-sm font-medium">{table.capacity} Person Capacity</span>
                )}
              </div>

              <div className="flex gap-2">
                {editingId === table._id ? (
                  <>
                    <button 
                      onClick={() => handleSaveEdit(table._id)}
                      className="flex-1 bg-emerald-500/10 text-emerald-500 py-2 rounded-xl text-xs font-bold border border-emerald-500/20 hover:bg-emerald-500 hover:text-black transition-all"
                    >Save Changes</button>
                    <button 
                      onClick={() => setEditingId(null)}
                      className="p-2 text-slate-500 hover:text-white transition-colors"
                    ><X size={20}/></button>
                  </>
                ) : (
                  <button 
                    onClick={() => { setEditingId(table._id); setEditCapacity(table.capacity); }}
                    className="flex items-center gap-2 px-4 py-2 border border-white/10 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-all"
                  >
                    <Edit2 size={14} /> Edit Capacity
                  </button>
                )}
              </div>

              {!isActive && (
                <div className="mt-4 py-2 px-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                  <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest">Inactive • Out of Service</p>
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* CUSTOM MODAL FOR ADDING TABLE */}
      <AnimatePresence>
        {isNewModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsNewModalOpen(false)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md bg-[#111] border border-white/10 rounded-[2.5rem] p-10 shadow-2xl"
            >
              <h3 className="text-3xl font-serif mb-6">New Table</h3>
              <form onSubmit={handleCreateTable} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 ml-1">Table Reference #</label>
                  <input
                    type="number"
                    required
                    value={newTableNumber}
                    onChange={(e) => setNewTableNumber(e.target.value)}
                    placeholder="e.g. 101"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-amber-500/50 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest text-slate-500 ml-1">Max Seating Capacity</label>
                  <input
                    type="number"
                    required
                    min="1"
                    max="20"
                    value={newCapacity}
                    onChange={(e) => setNewCapacity(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white focus:outline-none focus:border-amber-500/50 transition-all"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button 
                    type="button"
                    onClick={() => setIsNewModalOpen(false)}
                    className="flex-1 px-6 py-4 border border-white/10 rounded-2xl text-sm font-bold text-slate-400 hover:text-white transition-all"
                  >Discard</button>
                  <button 
                    type="submit"
                    disabled={isActionPending}
                    className="flex-[2] bg-amber-500 hover:bg-amber-600 text-black font-bold py-4 rounded-2xl transition-all disabled:opacity-50"
                  >
                    {isActionPending ? <Loader2 className="animate-spin mx-auto" /> : "Establish Table"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}