import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { format, parseISO } from 'date-fns';
import {
    Calendar, Clock, Users, Search, Filter, Loader2,
    MoreVertical, X, CheckCircle, TableIcon, ClipboardList,
    MessageSquare, AlertTriangle, ChevronLeft, ChevronRight
} from 'lucide-react';
import { Header } from '../components/Header';
import { TableManagement } from '../components/admin/TableManagement';
import api from '../api/axios';
import toast from 'react-hot-toast';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('reservations');
    const [searchQuery, setSearchQuery] = useState('');
    const [dateFilter, setDateFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
    const [selectedId, setSelectedId] = useState(null);
    const [openDropdownId, setOpenDropdownId] = useState(null);
    const [popoverId, setPopoverId] = useState(null);

    const [reservations, setReservations] = useState([]);
    const [stats, setStats] = useState({ total: 0, confirmed: 0, cancelled: 0, activeTables: 0 });
    const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [resData] = await Promise.all([
                api.get('/admin/reservations', {
                    params: {
                        page: currentPage,
                        search: searchQuery,
                        date: dateFilter,
                        status: statusFilter === 'all' ? '' : statusFilter.toUpperCase(),
                    }
                })
            ]);
            setReservations(resData.data.data);
            setStats(resData.data.stats);
            setPagination(resData.data.pagination);
        } catch (error) {
            toast.error("Failed to sync dashboard data");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchData(); }, [currentPage, searchQuery, dateFilter, statusFilter]);

    const handleUpdateStatus = async (id, status) => {
        try {
            await api.patch(`/admin/reservations/${id}/complete`);
            toast.success(`Reservation ${status}`);
            setOpenDropdownId(null);
            fetchData();
        } catch (error) {
            toast.error("Update failed");
        }
    };

    const confirmCancel = async () => {
        try {
            await api.patch(`/admin/reservations/${selectedId}/cancel`);
            toast.success("Reservation cancelled");
            setIsCancelModalOpen(false);
            fetchData();
        } catch (error) {
            toast.error("Cancellation failed");
        }
    };

    return (
        <div className="min-h-screen bg-[#0a0a0a] text-slate-50">
            <Header />
            <main className="pt-24 md:pt-32 pb-16 px-4">
                <div className="container mx-auto max-w-6xl">

                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 md:mb-12">
                        <h1 className="text-3xl md:text-5xl font-serif mb-2">
                            Admin <span className="text-amber-500 italic">Dashboard</span>
                        </h1>
                        <p className="text-slate-400 font-light text-sm md:text-base">System overview and reservation management.</p>
                    </motion.div>

                    {/* Stats Grid - Responsive Column adjustment */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-8 md:mb-10">
                        {[
                            { label: 'Total', val: stats.total, color: 'text-white' },
                            { label: 'Confirmed', val: stats.confirmed, color: 'text-emerald-500' },
                            { label: 'Cancelled', val: stats.cancelled, color: 'text-red-500' },
                            { label: 'Tables', val: stats.activeTables, color: 'text-amber-500' }
                        ].map((stat, i) => (
                            <div key={i} className="bg-white/[0.03] border border-white/5 p-4 md:p-6 rounded-2xl">
                                <p className="text-slate-500 text-[9px] md:text-[10px] uppercase tracking-widest font-bold mb-1 md:mb-2">{stat.label}</p>
                                <p className={`text-2xl md:text-3xl font-serif ${stat.color}`}>{stat.val}</p>
                            </div>
                        ))}
                    </div>

                    {/* Tab Switcher - Full width on mobile */}
                    <div className="flex gap-1 bg-white/5 p-1 rounded-xl w-full md:w-fit mb-8">
                        <button
                            onClick={() => setActiveTab('reservations')}
                            className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'reservations' ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white'}`}
                        >
                            <ClipboardList size={16} /> Reservations
                        </button>
                        <button
                            onClick={() => setActiveTab('tables')}
                            className={`flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === 'tables' ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-white'}`}
                        >
                            <TableIcon size={16} /> Tables
                        </button>
                    </div>

                    {activeTab === 'reservations' ? (
                        <div className="space-y-6">
                            {/* Filters Bar - Stacked on mobile */}
                            <div className="flex flex-col gap-4">
                                <div className="relative group">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-amber-500 transition-colors" />
                                    <input
                                        placeholder="Search by email or table..."
                                        value={searchQuery}
                                        onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm focus:outline-none focus:border-amber-500/50 transition-all"
                                    />
                                </div>
                                <div className="flex flex-row gap-3">
                                    <input
                                        type="date"
                                        value={dateFilter}
                                        onChange={(e) => { setDateFilter(e.target.value); setCurrentPage(1); }}
                                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500/50 color-scheme-dark"
                                    />
                                    <select
                                        value={statusFilter}
                                        onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                                        className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-amber-500/50"
                                    >
                                        <option value="all">All Status</option>
                                        <option value="confirmed">Confirmed</option>
                                        <option value="cancelled">Cancelled</option>
                                        <option value="completed">Completed</option>
                                    </select>
                                </div>
                            </div>

                            {/* Responsive Container */}
                            <div className="relative min-h-[400px]">
                                {loading && (
                                    <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px] z-10 flex items-center justify-center rounded-3xl">
                                        <Loader2 className="animate-spin text-amber-500" />
                                    </div>
                                )}

                                {/* DESKTOP TABLE VIEW (Hidden on mobile) */}
                                <div className="hidden lg:block bg-white/[0.02] border border-white/5 rounded-3xl overflow-hidden">
                                    <table className="w-full text-left border-collapse">
                                        <thead className="bg-white/5 text-slate-500 text-[10px] uppercase tracking-widest font-bold">
                                            <tr>
                                                <th className="px-6 py-4">Guest</th>
                                                <th className="px-6 py-4">Schedule</th>
                                                <th className="px-6 py-4">Placement</th>
                                                <th className="px-6 py-4">Status</th>
                                                <th className="px-6 py-4">Request</th>
                                                <th className="px-6 py-4 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-white/5 text-sm">
                                            {reservations.map((res) => (
                                                <tr key={res._id} className="hover:bg-white/[0.01] transition-colors">
                                                    <td className="px-6 py-5">
                                                        <p className="font-bold">{res.userId?.name || 'Guest'}</p>
                                                        <p className="text-xs text-slate-500">{res.userId?.email}</p>
                                                    </td>
                                                    <td className="px-6 py-5 whitespace-nowrap">
                                                        <span className="flex items-center gap-2"><Calendar size={12} className="text-amber-500" /> {format(parseISO(res.date), 'MMM d, yyyy')}</span>
                                                        <span className="flex items-center gap-2 text-slate-400 text-xs mt-1"><Clock size={12} /> {res.timeSlot}</span>
                                                    </td>
                                                    <td className="px-6 py-5">
                                                        <p className="font-medium text-amber-500/80 uppercase">Table {res.tableId?.tableNumber}</p>
                                                        <p className="text-xs text-slate-500">{res.guests} Guests</p>
                                                    </td>
                                                    <td className="px-6 py-5">
                                                        <StatusBadge status={res.status} />
                                                    </td>
                                                    <td className="px-6 py-5 relative">
                                                        {res?.specialRequest && (
                                                            <button className="text-xs text-amber-500 hover:text-amber-400 transition-colors flex items-center justify-center gap-1">
                                                                <button
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        setPopoverId(popoverId === res._id ? null : res._id);
                                                                    }}
                                                                    className="text-amber-500 hover:text-amber-400"
                                                                >
                                                                    <MessageSquare size={18} />
                                                                </button>

                                                            </button>


                                                        )}

                                                        {popoverId === res._id && (
                                                            <div className="absolute bottom-15 left-7 z-50 w-64 bg-[#151515] border border-white/10 rounded-xl p-4 shadow-2xl">
                                                                <p className="text-[10px] uppercase tracking-widest text-slate-500 mb-1">
                                                                    Special Request
                                                                </p>
                                                                <p className="text-sm text-slate-200 leading-relaxed">
                                                                    {res.specialRequest}
                                                                </p>
                                                            </div>
                                                        )}

                                                    </td>
                                                    <td className="px-6 py-5 text-right">
                                                        <ActionButtons res={res} setPopoverId={setPopoverId} popoverId={popoverId} setOpenDropdownId={setOpenDropdownId} openDropdownId={openDropdownId} handleUpdateStatus={handleUpdateStatus} setSelectedId={setSelectedId} setIsCancelModalOpen={setIsCancelModalOpen} />
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* MOBILE CARD VIEW (Hidden on desktop) */}
                                <div className="lg:hidden space-y-4">
                                    {reservations.map((res) => (
                                        <div key={res._id} className="bg-white/[0.03] border border-white/5 rounded-2xl p-5 space-y-4">
                                            <div className="flex justify-between items-start">
                                                <div>
                                                    <p className="font-bold text-lg">{res.userId?.name || 'Guest'}</p>
                                                    <p className="text-xs text-slate-500">{res.userId?.email}</p>
                                                </div>
                                                <ActionButtons res={res} setPopoverId={setPopoverId} popoverId={popoverId} setOpenDropdownId={setOpenDropdownId} openDropdownId={openDropdownId} handleUpdateStatus={handleUpdateStatus} setSelectedId={setSelectedId} setIsCancelModalOpen={setIsCancelModalOpen} />
                                            </div>

                                            <div className="grid grid-cols-2 gap-4 py-3 border-y border-white/5">
                                                <div className="space-y-1">
                                                    <p className="text-[10px] text-slate-500 uppercase tracking-widest">Schedule</p>
                                                    <p className="text-xs flex items-center gap-1.5"><Calendar size={12} className="text-amber-500" /> {format(parseISO(res.date), 'MMM d')}</p>
                                                    <p className="text-xs flex items-center gap-1.5 text-slate-400"><Clock size={12} /> {res.timeSlot}</p>
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="text-[10px] text-slate-500 uppercase tracking-widest">Placement</p>
                                                    <p className="text-xs font-bold text-amber-500/80">Table {res.tableId?.tableNumber}</p>
                                                    <p className="text-xs flex items-center gap-1.5 text-slate-400"><Users size={12} /> {res.guests} Guests</p>
                                                </div>
                                            </div>

                                            <div className="flex justify-between items-center pt-1">
                                                <StatusBadge status={res.status} />
                                                {res.specialRequest && (
                                                    <button
                                                        onClick={() => setPopoverId(popoverId === res._id ? null : res._id)}
                                                        className="text-[10px] uppercase font-bold text-amber-500 flex items-center gap-1"
                                                    >
                                                        <MessageSquare size={12} /> View Request
                                                    </button>

                                                )}
                                                {popoverId === res._id && (
                                                    <div className="mt-3 bg-[#151515] border border-white/10 rounded-xl p-4 text-sm">
                                                        <p className="text-[10px] uppercase tracking-widest text-slate-500 mb-1">
                                                            Special Request
                                                        </p>
                                                        <p className="text-slate-200">{res.specialRequest}</p>
                                                    </div>
                                                )}

                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Pagination */}
                                {pagination.totalPages > 1 && (
                                    <div className="mt-8 flex items-center justify-between bg-white/[0.02] p-4 rounded-2xl border border-white/5">
                                        <p className="text-[10px] md:text-xs text-slate-500 uppercase font-bold tracking-widest">
                                            Page {pagination.page} / {pagination.totalPages}
                                        </p>
                                        <div className="flex gap-2">
                                            <button
                                                disabled={currentPage === 1}
                                                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                                                className="p-2 bg-white/5 rounded-lg disabled:opacity-20 transition-colors"
                                            >
                                                <ChevronLeft size={18} />
                                            </button>
                                            <button
                                                disabled={currentPage === pagination.totalPages}
                                                onClick={() => setCurrentPage(p => Math.min(pagination.totalPages, p + 1))}
                                                className="p-2 bg-white/5 rounded-lg disabled:opacity-20 transition-colors"
                                            >
                                                <ChevronRight size={18} />
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {reservations.length === 0 && !loading && (
                                    <div className="py-20 text-center text-slate-600 font-light italic">No matching records found</div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <TableManagement />
                    )}
                </div>
            </main>

            {/* Popover/Dropdown Backdrop */}
            {(openDropdownId || popoverId) && (
                <div className="fixed inset-0 z-40" onClick={() => { setOpenDropdownId(null); setPopoverId(null); }} />
            )}

            {/* CANCEL MODAL */}
            <AnimatePresence>
                {isCancelModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsCancelModalOpen(false)} className="absolute inset-0 bg-black/95 backdrop-blur-sm" />
                        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="relative w-full max-w-md bg-[#111] border border-white/10 rounded-[2rem] p-8 shadow-2xl">
                            <div className="w-12 h-12 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mb-6"><AlertTriangle size={24} /></div>
                            <h3 className="text-2xl font-serif mb-2">Confirm Cancellation</h3>
                            <p className="text-slate-400 text-sm leading-relaxed mb-8">This action will cancel the reservation and notify the guest via the dashboard. This is permanent.</p>
                            <div className="flex gap-3">
                                <button onClick={confirmCancel} className="flex-1 bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-xl transition-all">Cancel It</button>
                                <button onClick={() => setIsCancelModalOpen(false)} className="flex-1 bg-white/5 text-white font-bold py-3 rounded-xl transition-all">Keep Booking</button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

// Sub-components for cleaner structure
function StatusBadge({ status }) {
    const styles = {
        CONFIRMED: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
        CANCELLED: 'bg-red-500/10 text-red-500 border-red-500/20',
        COMPLETED: 'bg-slate-500/10 text-slate-500 border-slate-500/20'
    };
    return (
        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-tighter border ${styles[status] || styles.COMPLETED}`}>
            {status}
        </span>
    );
}

function ActionButtons({ res, setPopoverId, popoverId, setOpenDropdownId, openDropdownId, handleUpdateStatus, setSelectedId, setIsCancelModalOpen }) {
    return (
        <div className="flex items-center justify-end gap-1">
            <div className="relative">
                {
                    res.status === 'CONFIRMED' && (
                        <button
                            onClick={(e) => { e.stopPropagation(); setOpenDropdownId(openDropdownId === res._id ? null : res._id); }}
                            className="p-2 hover:bg-white/5 rounded-lg"
                        >
                            <MoreVertical size={18} />
                        </button>
                    )
                }
                {openDropdownId === res._id && (
                    <div className="absolute right-0 top-full mt-1 w-48 bg-[#151515] border border-white/10 rounded-xl shadow-2xl z-50 py-1 overflow-hidden">
                        {res.status === 'CONFIRMED' && (
                            <button onClick={() => handleUpdateStatus(res._id, 'COMPLETED')} className="w-full text-left px-4 py-2.5 text-xs hover:bg-white/5 flex items-center gap-2 border-b border-white/5"><CheckCircle size={14} className="text-emerald-500" /> Mark Complete</button>
                        )}
                        {res.status === 'CONFIRMED' && (
                            <button onClick={() => { setSelectedId(res._id); setIsCancelModalOpen(true); setOpenDropdownId(null); }} className="w-full text-left px-4 py-2.5 text-xs hover:bg-white/5 text-red-500 flex items-center gap-2"><X size={14} /> Cancel Booking</button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}