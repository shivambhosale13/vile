import React, { useState } from 'react';
import type { Booking, BookingStatus, Villa } from '../../types';
import { getBookings, updateBookingStatus, getVillas } from '../../lib/storage';
import { exportBookingsToCSV, openPrintablePDFReport } from '../../lib/exportUtils';
import { formatWhatsAppBookingMessage, generateWhatsAppLink } from '../../lib/whatsapp';
import { RESORT_CONFIG } from '../../data/seedData';
import {
  X,
  Search,
  Download,
  Printer,
  Calendar,
  DollarSign,
  Users,
  CheckCircle,
  Clock,
  XCircle,
  MessageCircle,
  FileSpreadsheet,
  Filter,
  RefreshCw,
  LogOut,
  Sliders,
} from 'lucide-react';
import { format } from 'date-fns';

interface AdminDashboardProps {
  onClose: () => void;
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onClose, onLogout }) => {
  const [bookings, setBookings] = useState<Booking[]>(getBookings());
  const [villas, setVillas] = useState<Villa[]>(getVillas());
  const [activeTab, setActiveTab] = useState<'bookings' | 'reports' | 'villas'>('bookings');

  // Search & Filter state for Bookings Tab
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<BookingStatus | 'all'>('all');
  const [selectedVillaFilter, setSelectedVillaFilter] = useState<string>('all');

  // Monthly Report Tab State
  const [reportMonth, setReportMonth] = useState<number>(new Date().getMonth());
  const [reportYear, setReportYear] = useState<number>(new Date().getFullYear());
  const [reportVillaFilter, setReportVillaFilter] = useState<string>('all');
  const [reportStatusFilter, setReportStatusFilter] = useState<BookingStatus | 'all'>('all');

  const refreshData = () => {
    setBookings(getBookings());
    setVillas(getVillas());
  };

  const handleStatusChange = (bookingId: string, newStatus: BookingStatus) => {
    const updated = updateBookingStatus(bookingId, newStatus);
    if (updated) {
      refreshData();
    }
  };

  // Metrics Calculations
  const todayStr = format(new Date(), 'yyyy-MM-dd');
  const todaysCheckIns = bookings.filter((b) => b.checkInDate === todayStr && b.status !== 'cancelled').length;
  const todaysCheckOuts = bookings.filter((b) => b.checkOutDate === todayStr && b.status !== 'cancelled').length;
  const pendingCount = bookings.filter((b) => b.status === 'pending_payment' || b.status === 'payment_processing').length;
  const totalConfirmedRevenue = bookings
    .filter((b) => b.status === 'confirmed' || b.status === 'completed')
    .reduce((sum, b) => sum + b.totalAmount, 0);

  // Filtered Bookings for Main Table
  const filteredBookings = bookings.filter((b) => {
    const matchesSearch =
      b.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.customer.phone.includes(searchQuery) ||
      b.villaName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    const matchesVilla = selectedVillaFilter === 'all' || b.villaId === selectedVillaFilter;

    return matchesSearch && matchesStatus && matchesVilla;
  });

  // Filtered Bookings for Monthly Report
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const monthlyReportBookings = bookings.filter((b) => {
    const d = new Date(b.checkInDate);
    const matchesMonth = d.getMonth() === reportMonth && d.getFullYear() === reportYear;
    const matchesVilla = reportVillaFilter === 'all' || b.villaId === reportVillaFilter;
    const matchesStatus = reportStatusFilter === 'all' || b.status === reportStatusFilter;
    return matchesMonth && matchesVilla && matchesStatus;
  });

  const getStatusBadge = (status: BookingStatus) => {
    switch (status) {
      case 'confirmed':
        return <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold">🟢 CONFIRMED</span>;
      case 'pending_payment':
      case 'payment_processing':
        return <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold">🟡 PENDING</span>;
      case 'completed':
        return <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-[10px] font-bold">🔵 COMPLETED</span>;
      case 'cancelled':
      case 'failed':
      case 'expired':
        return <span className="px-2.5 py-1 rounded-full bg-red-500/20 text-red-300 border border-red-500/40 text-[10px] font-bold">🔴 CANCELLED</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex flex-col overflow-hidden">
      {/* Top Navigation Bar */}
      <header className="bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center font-bold">
            LV
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-white">Le Villa Owner & Admin Control Panel</h1>
            <p className="text-xs text-slate-400">Real-time Bookings, Availability & Financial Reports</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={refreshData}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white transition-colors text-xs flex items-center gap-1"
            title="Refresh database records"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sync Data</span>
          </button>

          <button
            onClick={onLogout}
            className="px-3 py-2 rounded-xl bg-red-950/60 text-red-300 border border-red-800/80 hover:bg-red-900 transition-colors text-xs flex items-center gap-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 max-w-7xl mx-auto w-full">
        {/* Metric Cards Banner */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="glass-panel p-4 rounded-2xl border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Reservations</span>
            <div className="text-2xl font-extrabold text-white mt-1">{bookings.length}</div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-amber-400 block">Pending Confirmation</span>
            <div className="text-2xl font-extrabold text-amber-400 mt-1">{pendingCount}</div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-emerald-400 block">Today's Check-ins</span>
            <div className="text-2xl font-extrabold text-emerald-400 mt-1">{todaysCheckIns}</div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-cyan-400 block">Today's Check-outs</span>
            <div className="text-2xl font-extrabold text-cyan-400 mt-1">{todaysCheckOuts}</div>
          </div>

          <div className="glass-panel p-4 rounded-2xl border border-slate-800 col-span-2 lg:col-span-1">
            <span className="text-[10px] uppercase font-bold text-amber-300 block">Confirmed Revenue</span>
            <div className="text-xl font-extrabold text-gradient-gold mt-1">₹{totalConfirmedRevenue.toLocaleString('en-IN')}</div>
          </div>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-800 gap-4">
          <button
            onClick={() => setActiveTab('bookings')}
            className={`pb-3 text-xs font-extrabold uppercase tracking-wider transition-all border-b-2 ${
              activeTab === 'bookings'
                ? 'border-amber-400 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            All Bookings ({bookings.length})
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`pb-3 text-xs font-extrabold uppercase tracking-wider transition-all border-b-2 ${
              activeTab === 'reports'
                ? 'border-amber-400 text-amber-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Monthly Reports & Export 📊
          </button>
        </div>

        {/* TAB 1: ALL BOOKINGS TABLE */}
        {activeTab === 'bookings' && (
          <div className="space-y-4">
            {/* Search & Filter Bar */}
            <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-col md:flex-row gap-4 items-center justify-between text-xs">
              <div className="relative w-full md:w-80">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Guest Name, Phone, or Booking ID..."
                  className="w-full bg-slate-900 text-white p-2.5 pl-9 rounded-xl border border-slate-800 focus:border-amber-500 focus:outline-none"
                />
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
              </div>

              <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as any)}
                  className="bg-slate-900 text-white p-2.5 rounded-xl border border-slate-800 focus:outline-none"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending_payment">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>

                <select
                  value={selectedVillaFilter}
                  onChange={(e) => setSelectedVillaFilter(e.target.value)}
                  className="bg-slate-900 text-white p-2.5 rounded-xl border border-slate-800 focus:outline-none"
                >
                  <option value="all">All Villas</option>
                  {villas.map((v) => (
                    <option key={v.id} value={v.id}>{v.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Bookings Table */}
            <div className="glass-panel rounded-2xl overflow-hidden border border-slate-800">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-900 text-slate-400 font-bold uppercase tracking-wider border-b border-slate-800 text-[10px]">
                    <tr>
                      <th className="p-4">Booking ID</th>
                      <th className="p-4">Customer Details</th>
                      <th className="p-4">Villa</th>
                      <th className="p-4">Check-In / Out</th>
                      <th className="p-4">Guests</th>
                      <th className="p-4">Total Amount</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80">
                    {filteredBookings.length > 0 ? (
                      filteredBookings.map((b) => (
                        <tr key={b.id} className="hover:bg-slate-900/60 transition-colors">
                          <td className="p-4 font-bold text-amber-300">{b.id}</td>
                          <td className="p-4">
                            <div className="font-bold text-white">{b.customer.name}</div>
                            <div className="text-[11px] text-slate-400">{b.customer.phone}</div>
                            <div className="text-[10px] text-slate-500">{b.customer.email}</div>
                          </td>
                          <td className="p-4 font-medium text-slate-200">{b.villaName}</td>
                          <td className="p-4">
                            <div className="text-emerald-400 font-semibold">{b.checkInDate}</div>
                            <div className="text-slate-400">{b.checkOutDate} ({b.totalNights}n)</div>
                          </td>
                          <td className="p-4 font-semibold text-white">{b.customer.guestsCount} Guests</td>
                          <td className="p-4 font-extrabold text-white">₹{b.totalAmount.toLocaleString('en-IN')}</td>
                          <td className="p-4">{getStatusBadge(b.status)}</td>
                          <td className="p-4 text-right">
                            <div className="flex items-center justify-end gap-2">
                              {/* Status Update Quick Select */}
                              <select
                                value={b.status}
                                onChange={(e) => handleStatusChange(b.id, e.target.value as BookingStatus)}
                                className="bg-slate-900 text-slate-200 text-[11px] p-1.5 rounded-lg border border-slate-700 focus:outline-none"
                              >
                                <option value="pending_payment">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>

                              {/* WhatsApp Direct Send Link */}
                              <a
                                href={generateWhatsAppLink(
                                  b.customer.phone,
                                  formatWhatsAppBookingMessage(b, b.status === 'confirmed' ? 'confirmation' : 'guest_request')
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-lg bg-emerald-600/20 text-emerald-400 hover:bg-emerald-600 hover:text-white transition-colors"
                                title="Send WhatsApp Confirmation to Customer"
                              >
                                <MessageCircle className="w-3.5 h-3.5" />
                              </a>
                            </div>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={8} className="p-8 text-center text-slate-500 italic">
                          No booking records match the specified filters.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: MONTHLY REPORTS & DOWNLOADS */}
        {activeTab === 'reports' && (
          <div className="space-y-6">
            <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white">Monthly Booking & Financial Records</h3>
                  <p className="text-xs text-slate-400">Filter monthly stays and export reports to Excel (CSV) or PDF format for accounting.</p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => exportBookingsToCSV(monthlyReportBookings, monthNames[reportMonth], reportYear)}
                    className="btn-emerald text-xs py-2.5 px-4 rounded-xl"
                  >
                    <FileSpreadsheet className="w-4 h-4" />
                    <span>Download Excel / CSV</span>
                  </button>

                  <button
                    onClick={() => openPrintablePDFReport(monthlyReportBookings, monthNames[reportMonth], reportYear)}
                    className="btn-gold text-xs py-2.5 px-4 rounded-xl"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Generate PDF / Print</span>
                  </button>
                </div>
              </div>

              {/* Filters Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-800 text-xs">
                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Select Month</label>
                  <select
                    value={reportMonth}
                    onChange={(e) => setReportMonth(Number(e.target.value))}
                    className="w-full bg-slate-900 text-white p-2.5 rounded-xl border border-slate-800 focus:outline-none"
                  >
                    {monthNames.map((name, index) => (
                      <option key={index} value={index}>{name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Select Year</label>
                  <select
                    value={reportYear}
                    onChange={(e) => setReportYear(Number(e.target.value))}
                    className="w-full bg-slate-900 text-white p-2.5 rounded-xl border border-slate-800 focus:outline-none"
                  >
                    {[2025, 2026, 2027].map((yr) => (
                      <option key={yr} value={yr}>{yr}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Filter Villa</label>
                  <select
                    value={reportVillaFilter}
                    onChange={(e) => setReportVillaFilter(e.target.value)}
                    className="w-full bg-slate-900 text-white p-2.5 rounded-xl border border-slate-800 focus:outline-none"
                  >
                    <option value="all">All Villas</option>
                    {villas.map((v) => (
                      <option key={v.id} value={v.id}>{v.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">Filter Status</label>
                  <select
                    value={reportStatusFilter}
                    onChange={(e) => setReportStatusFilter(e.target.value as any)}
                    className="w-full bg-slate-900 text-white p-2.5 rounded-xl border border-slate-800 focus:outline-none"
                  >
                    <option value="all">All Statuses</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="pending_payment">Pending</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              {/* Monthly Report Summary Table */}
              <div className="glass-card rounded-2xl overflow-hidden border border-slate-800">
                <div className="p-4 bg-slate-900/90 font-bold text-white text-xs border-b border-slate-800 flex justify-between">
                  <span>Showing records for {monthNames[reportMonth]} {reportYear}</span>
                  <span className="text-amber-400">Total Found: {monthlyReportBookings.length}</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-900/40 text-slate-400 uppercase text-[10px]">
                      <tr>
                        <th className="p-3">Booking ID</th>
                        <th className="p-3">Customer</th>
                        <th className="p-3">Villa</th>
                        <th className="p-3">Check-In</th>
                        <th className="p-3">Check-Out</th>
                        <th className="p-3">Guests</th>
                        <th className="p-3">Amount</th>
                        <th className="p-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {monthlyReportBookings.length > 0 ? (
                        monthlyReportBookings.map((b) => (
                          <tr key={b.id}>
                            <td className="p-3 font-bold text-amber-300">{b.id}</td>
                            <td className="p-3 font-medium text-white">{b.customer.name}</td>
                            <td className="p-3 text-slate-300">{b.villaName}</td>
                            <td className="p-3 text-emerald-400">{b.checkInDate}</td>
                            <td className="p-3 text-slate-400">{b.checkOutDate}</td>
                            <td className="p-3">{b.customer.guestsCount}</td>
                            <td className="p-3 font-bold text-white">₹{b.totalAmount.toLocaleString('en-IN')}</td>
                            <td className="p-3">{getStatusBadge(b.status)}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={8} className="p-6 text-center text-slate-500 italic">
                            No records found for {monthNames[reportMonth]} {reportYear}.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
