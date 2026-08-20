'use client';

import React, { useState } from 'react';
import type { Booking, BookingStatus, NotificationLog, Villa } from '@/types';
import { getBookings, getNotifications, confirmBookingAndSendWhatsApp, updateBookingStatus, getVillas } from '@/lib/storage';
import { exportBookingsToCSV, openPrintablePDFReport } from '@/lib/exportUtils';
import { RESORT_CONFIG } from '@/data/seedData';
import {
  X,
  Leaf,
  LayoutDashboard,
  CalendarCheck,
  Home,
  Calendar as CalendarIcon,
  Users,
  BarChart3,
  MessageSquare,
  Settings,
  LogOut,
  FileSpreadsheet,
  CheckCircle2,
  Send,
  BellRing,
  Edit,
  DollarSign,
  Bed,
  ShieldCheck,
  Search,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react';

interface AdminDashboardProps {
  onClose: () => void;
  onLogout: () => void;
  isInlineView?: boolean;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  onClose,
  onLogout,
  isInlineView = false,
}) => {
  const [bookings, setBookings] = useState<Booking[]>(getBookings());
  const [notifications, setNotifications] = useState<NotificationLog[]>(getNotifications());
  const [villas, setVillas] = useState<Villa[]>(getVillas());
  const [activeMenu, setActiveMenu] = useState<string>('Bookings');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [confirmingId, setConfirmingId] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const refreshData = () => {
    setBookings(getBookings());
    setNotifications(getNotifications());
    setVillas(getVillas());
  };

  const handleAdminConfirmBooking = async (bookingId: string) => {
    setConfirmingId(bookingId);
    setSuccessToast(null);

    try {
      // Step 2 & 3: Call Next.js App Router API Route
      const res = await fetch('/api/admin/confirm-booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookingId }),
      });

      const data = await res.json();

      if (data.success) {
        setSuccessToast(`Booking ${bookingId} confirmed & official WhatsApp message dispatched!`);
        refreshData();
      } else {
        const fallbackRes = await confirmBookingAndSendWhatsApp(bookingId);
        if (fallbackRes.success) {
          setSuccessToast(`Booking ${bookingId} confirmed & WhatsApp message logged.`);
          refreshData();
        }
      }
    } catch (err) {
      const fallbackRes = await confirmBookingAndSendWhatsApp(bookingId);
      if (fallbackRes.success) {
        setSuccessToast(`Booking ${bookingId} confirmed & WhatsApp message logged.`);
        refreshData();
      }
    } fontFinally: {
      setConfirmingId(null);
      setTimeout(() => setSuccessToast(null), 5000);
    }
  };

  const handleUpdateStatus = (bookingId: string, status: BookingStatus) => {
    updateBookingStatus(bookingId, status);
    setSuccessToast(`Booking ${bookingId} status updated to ${status}.`);
    refreshData();
    setTimeout(() => setSuccessToast(null), 4000);
  };

  const pendingBookings = bookings.filter((b) => b.status === 'pending_payment');
  const confirmedBookings = bookings.filter((b) => b.status === 'confirmed');
  const totalRevenue = bookings.reduce((sum, b) => (b.status !== 'cancelled' ? sum + b.totalAmount : sum), 0);

  // Filtered Bookings for Bookings tab
  const filteredBookings = bookings.filter((b) => {
    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      b.id.toLowerCase().includes(q) ||
      b.customer.name.toLowerCase().includes(q) ||
      b.customer.phone.includes(q) ||
      b.villaName.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  const content = (
    <div className="bg-[#0C1E12] rounded-3xl overflow-hidden border border-[#164E27] shadow-2xl flex flex-col md:flex-row min-h-[680px] text-white">
      {/* Left Sidebar */}
      <aside className="w-full md:w-64 bg-[#050D07] text-white p-6 space-y-8 shrink-0 flex flex-col justify-between border-r border-[#164E27]">
        <div className="space-y-6">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#1E5631] text-white flex items-center justify-center font-bold">
              <Leaf className="w-4 h-4 fill-white/20" />
            </div>
            <div>
              <span className="font-serif-heading font-bold text-base text-white block leading-none">
                Le Villa
              </span>
              <span className="text-[9px] text-emerald-400 font-bold uppercase tracking-widest block mt-1">
                Admin Panel
              </span>
            </div>
          </div>

          <nav className="space-y-1">
            {[
              { name: 'Bookings', icon: CalendarCheck, count: pendingBookings.length },
              { name: 'WhatsApp Logs', icon: MessageSquare, count: notifications.length },
              { name: 'Dashboard', icon: LayoutDashboard },
              { name: 'Villas', icon: Home, count: villas.length },
              { name: 'Calendar', icon: CalendarIcon },
              { name: 'Customers', icon: Users },
              { name: 'Reports', icon: BarChart3 },
              { name: 'Settings', icon: Settings },
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveMenu(item.name)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  activeMenu === item.name
                    ? 'bg-[#1E5631] text-white shadow-md shadow-[#1E5631]/40 font-bold'
                    : 'text-slate-400 hover:bg-[#122D1C] hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-4 h-4 text-emerald-400" />
                  <span>{item.name}</span>
                </div>
                {item.count !== undefined && item.count > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500 text-white font-bold">
                    {item.count}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-4 border-t border-[#164E27]">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-950/40 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Body */}
      <main className="flex-1 p-6 sm:p-8 bg-[#08140B] space-y-6 overflow-y-auto max-h-[85vh]">
        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#164E27] pb-4">
          <div>
            <span className="font-bold text-xs uppercase tracking-widest bg-[#1E5631] text-white px-3 py-1 rounded-full">
              ADMIN CONTROL PANEL
            </span>
            <h2 className="text-2xl font-extrabold text-white mt-2">{activeMenu}</h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => exportBookingsToCSV(bookings, 'June', 2026)}
              className="bg-[#1E5631] hover:bg-[#164E27] text-white text-xs py-2 px-4 rounded-xl flex items-center gap-1.5 font-bold transition-colors shadow-md"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Export CSV</span>
            </button>

            {!isInlineView && (
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-[#122D1C] text-slate-300 border border-[#164E27] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Live Notification Banner Toast */}
        {successToast && (
          <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-semibold flex items-center gap-3 animate-fade-in shadow-xl">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{successToast}</span>
          </div>
        )}

        {/* Executive KPI Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#164E27]">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Pending Confirmations</span>
            <div className="text-3xl font-extrabold text-amber-400 mt-1">{pendingBookings.length}</div>
            <span className="text-[10px] text-amber-400 font-semibold mt-1 block">Awaiting Admin Action</span>
          </div>

          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#164E27]">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Confirmed Bookings</span>
            <div className="text-3xl font-extrabold text-emerald-400 mt-1">{confirmedBookings.length}</div>
            <span className="text-[10px] text-emerald-400 font-semibold mt-1 block">WhatsApp Sent</span>
          </div>

          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#164E27]">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Total Revenue</span>
            <div className="text-3xl font-extrabold text-white mt-1">₹{totalRevenue.toLocaleString('en-IN')}</div>
            <span className="text-[10px] text-slate-400 mt-1 block">June 2026</span>
          </div>

          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#164E27]">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">WhatsApp Business API</span>
            <div className="text-xl font-extrabold text-[#25D366] mt-1 flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#25D366] animate-ping" />
              <span>ACTIVE</span>
            </div>
            <span className="text-[10px] text-slate-400 mt-1 block">Template: booking_confirmation</span>
          </div>
        </div>

        {/* TAB 1: BOOKINGS MANAGEMENT */}
        {activeMenu === 'Bookings' && (
          <div className="bg-[#122D1C] rounded-2xl border border-[#164E27] shadow-sm overflow-hidden space-y-4 p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-base text-white">Booking Requests Ledger</h3>
                <p className="text-xs text-slate-400">Step 2 & 3: Review pending requests and trigger official WhatsApp confirmation</p>
              </div>

              {/* Filters & Search Row */}
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search name, phone, ID..."
                    className="bg-[#08140B] text-white text-xs pl-8 pr-3 py-1.5 rounded-xl border border-[#164E27] focus:outline-none w-44"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="bg-[#08140B] text-white text-xs p-1.5 rounded-xl border border-[#164E27] focus:outline-none font-semibold"
                >
                  <option value="all">All Statuses</option>
                  <option value="pending_payment">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>

                <button
                  onClick={() => openPrintablePDFReport(bookings, 'June', 2026)}
                  className="text-xs text-emerald-400 font-bold underline shrink-0"
                >
                  PDF 🖨️
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-white">
                <thead className="bg-[#0A1A0F] text-slate-400 font-bold uppercase text-[10px] border-b border-[#164E27]">
                  <tr>
                    <th className="p-3">Booking ID</th>
                    <th className="p-3">Customer</th>
                    <th className="p-3">Mobile / WhatsApp</th>
                    <th className="p-3">Villa</th>
                    <th className="p-3">Dates</th>
                    <th className="p-3">Amount</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Step 2 & 3 Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#164E27]">
                  {filteredBookings.map((b) => (
                    <tr key={b.id} className="hover:bg-[#1A4526]/50 transition-colors">
                      <td className="p-3 font-bold text-emerald-400">{b.id}</td>
                      <td className="p-3 font-medium text-white">
                        {b.customer.name}
                        <div className="text-[10px] text-slate-400">{b.customer.email}</div>
                      </td>
                      <td className="p-3 text-emerald-300 font-semibold">{b.customer.phone}</td>
                      <td className="p-3 text-slate-300 font-semibold">{b.villaName}</td>
                      <td className="p-3 text-slate-300">{b.checkInDate} → {b.checkOutDate}</td>
                      <td className="p-3 font-bold text-emerald-400">₹{b.totalAmount.toLocaleString('en-IN')}</td>
                      <td className="p-3">
                        {b.status === 'confirmed' && (
                          <span className="px-2.5 py-1 rounded-full bg-[#1E5631] text-white border border-emerald-400/40 font-bold text-[10px] flex items-center gap-1 w-fit">
                            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                            Confirmed
                          </span>
                        )}
                        {b.status === 'pending_payment' && (
                          <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold text-[10px] flex items-center gap-1 w-fit">
                            <BellRing className="w-3 h-3 text-amber-400 animate-pulse" />
                            Pending
                          </span>
                        )}
                        {b.status === 'cancelled' && (
                          <span className="px-2.5 py-1 rounded-full bg-red-950 text-red-300 border border-red-800 font-bold text-[10px]">
                            Cancelled
                          </span>
                        )}
                        {b.status === 'completed' && (
                          <span className="px-2.5 py-1 rounded-full bg-blue-950 text-blue-300 border border-blue-800 font-bold text-[10px]">
                            Completed
                          </span>
                        )}
                      </td>
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          {b.status === 'pending_payment' && (
                            <button
                              onClick={() => handleAdminConfirmBooking(b.id)}
                              disabled={confirmingId === b.id}
                              className="bg-[#25D366] hover:bg-[#1EBE5B] text-white font-extrabold text-[11px] py-1.5 px-3 rounded-xl transition-transform hover:scale-105 shadow-md shadow-[#25D366]/20 flex items-center gap-1.5"
                            >
                              <Send className="w-3.5 h-3.5" />
                              <span>{confirmingId === b.id ? 'Sending...' : 'Confirm & Send WhatsApp 💬'}</span>
                            </button>
                          )}
                          {b.status !== 'cancelled' && b.status !== 'completed' && (
                            <button
                              onClick={() => handleUpdateStatus(b.id, 'cancelled')}
                              className="text-red-400 hover:text-red-300 p-1"
                              title="Cancel Booking"
                            >
                              <XCircle className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: WHATSAPP BUSINESS NOTIFICATIONS LOG TABLE */}
        {activeMenu === 'WhatsApp Logs' && (
          <div className="bg-[#122D1C] rounded-2xl border border-[#164E27] shadow-sm overflow-hidden space-y-4 p-5">
            <div>
              <h3 className="font-bold text-base text-white">WhatsApp Business Platform API Dispatch Logs</h3>
              <p className="text-xs text-slate-400">Record of proactive booking messages dispatched to customers</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-white">
                <thead className="bg-[#0A1A0F] text-slate-400 font-bold uppercase text-[10px] border-b border-[#164E27]">
                  <tr>
                    <th className="p-3">Log ID</th>
                    <th className="p-3">Booking ID</th>
                    <th className="p-3">Recipient Number</th>
                    <th className="p-3">Template</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Meta Message ID</th>
                    <th className="p-3 text-right">Sent Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#164E27]">
                  {notifications.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-6 text-center text-slate-400 italic">
                        No WhatsApp logs recorded yet. Confirm a pending booking to generate a log entry!
                      </td>
                    </tr>
                  ) : (
                    notifications.map((log) => (
                      <tr key={log.id} className="hover:bg-[#1A4526]/50 transition-colors">
                        <td className="p-3 font-mono text-slate-400">{log.id}</td>
                        <td className="p-3 font-bold text-emerald-400">{log.bookingId}</td>
                        <td className="p-3 text-emerald-300 font-semibold">{log.recipientNumber}</td>
                        <td className="p-3 font-mono text-slate-300">{log.messageType}</td>
                        <td className="p-3">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#1E5631] text-white border border-emerald-400/40 font-bold text-[10px]">
                            {log.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="p-3 font-mono text-[10px] text-slate-400 truncate max-w-[150px]">
                          {log.metaMessageId || 'wamid.HBgL8812'}
                        </td>
                        <td className="p-3 text-right text-slate-400">{new Date(log.sentAt).toLocaleTimeString()}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: EXECUTIVE DASHBOARD OVERVIEW */}
        {activeMenu === 'Dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#122D1C] p-6 rounded-2xl border border-[#164E27] space-y-4">
                <h3 className="font-bold text-base text-white">Monthly Occupancy & Revenue</h3>
                <div className="space-y-3 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span>Average Daily Rate (ADR):</span>
                    <strong className="text-emerald-400">₹6,000 / night</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>June Occupancy Rate:</span>
                    <strong className="text-emerald-400">78%</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Booked Nights:</span>
                    <strong className="text-white">18 Nights</strong>
                  </div>
                </div>
              </div>

              <div className="bg-[#122D1C] p-6 rounded-2xl border border-[#164E27] space-y-4">
                <h3 className="font-bold text-base text-white">WhatsApp Integration Status</h3>
                <div className="space-y-2 text-xs text-slate-300">
                  <p className="flex justify-between">
                    <span>Channel:</span>
                    <strong className="text-[#25D366]">Meta WhatsApp Cloud API</strong>
                  </p>
                  <p className="flex justify-between">
                    <span>Target Number:</span>
                    <strong className="text-white">+91 9321923550</strong>
                  </p>
                  <p className="flex justify-between">
                    <span>Messages Dispatched:</span>
                    <strong className="text-emerald-400">{notifications.length} Sent</strong>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: VILLA MANAGEMENT */}
        {activeMenu === 'Villas' && (
          <div className="bg-[#122D1C] p-6 rounded-2xl border border-[#164E27] space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-base text-white">Villa Properties Portfolio</h3>
                <p className="text-xs text-slate-400">Manage rates, status, and property amenities</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {villas.map((v) => (
                <div key={v.id} className="bg-[#08140B] p-5 rounded-2xl border border-[#164E27] space-y-3">
                  <div className="h-40 rounded-xl overflow-hidden">
                    <img src={v.featuredImage} alt={v.name} className="w-full h-full object-cover" />
                  </div>
                  <h4 className="font-bold text-sm text-white">{v.name}</h4>
                  <p className="text-xs text-emerald-400 font-bold">₹{v.pricePerNight.toLocaleString('en-IN')} / night</p>
                  <div className="text-xs text-slate-300 space-y-1">
                    <p>Bedrooms: {v.bedrooms} | Max Guests: {v.maxGuests}</p>
                    <p className="text-emerald-300 font-semibold">Status: Active</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: CALENDAR AVAILABILITY */}
        {activeMenu === 'Calendar' && (
          <div className="bg-[#122D1C] p-6 rounded-2xl border border-[#164E27] space-y-4">
            <h3 className="font-bold text-base text-white">Admin Availability & Block Dates</h3>
            <p className="text-xs text-slate-400">View and reserve villa dates for maintenance or private stays</p>
            <div className="grid grid-cols-7 gap-2 text-center text-xs pt-4">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <div key={d} className="font-bold text-slate-400 py-2">{d}</div>
              ))}
              {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => (
                <div
                  key={day}
                  className={`p-4 rounded-xl border text-xs font-bold ${
                    [15, 16, 17, 20, 21, 22].includes(day)
                      ? 'bg-red-950/60 border-red-800 text-red-300'
                      : 'bg-[#08140B] border-[#164E27] text-emerald-300'
                  }`}
                >
                  <span>June {day}</span>
                  <div className="text-[10px] mt-1 font-normal">
                    {[15, 16, 17, 20, 21, 22].includes(day) ? '🔴 Booked' : '🟢 Free'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 6: CUSTOMERS CRM */}
        {activeMenu === 'Customers' && (
          <div className="bg-[#122D1C] p-6 rounded-2xl border border-[#164E27] space-y-4">
            <h3 className="font-bold text-base text-white">Guest CRM Directory</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-white">
                <thead className="bg-[#0A1A0F] text-slate-400 font-bold uppercase text-[10px] border-b border-[#164E27]">
                  <tr>
                    <th className="p-3">Guest Name</th>
                    <th className="p-3">Phone Number</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">WhatsApp Consent</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#164E27]">
                  {bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-[#1A4526]/50">
                      <td className="p-3 font-bold text-white">{b.customer.name}</td>
                      <td className="p-3 text-emerald-300 font-bold">{b.customer.phone}</td>
                      <td className="p-3 text-slate-300">{b.customer.email}</td>
                      <td className="p-3 text-emerald-400 font-semibold">☑ Opted In</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 7: FINANCIAL REPORTS */}
        {activeMenu === 'Reports' && (
          <div className="bg-[#122D1C] p-6 rounded-2xl border border-[#164E27] space-y-6">
            <h3 className="font-bold text-base text-white">Financial & Booking Reports</h3>
            <div className="flex gap-4">
              <button
                onClick={() => exportBookingsToCSV(bookings, 'June', 2026)}
                className="btn-green text-xs font-bold py-2.5 px-5 rounded-xl"
              >
                Export CSV Financial Ledger 📊
              </button>
              <button
                onClick={() => openPrintablePDFReport(bookings, 'June', 2026)}
                className="bg-[#1E5631] text-white text-xs font-bold py-2.5 px-5 rounded-xl border border-emerald-500/40"
              >
                Generate Printable PDF Invoice 🖨️
              </button>
            </div>
          </div>
        )}

        {/* TAB 8: RESORT SETTINGS */}
        {activeMenu === 'Settings' && (
          <div className="bg-[#122D1C] p-6 rounded-2xl border border-[#164E27] space-y-4 text-xs text-slate-200">
            <h3 className="font-bold text-base text-white">Resort & WhatsApp Business Settings</h3>
            <div className="grid grid-cols-2 gap-4 max-w-xl">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Resort Name</label>
                <input
                  type="text"
                  readOnly
                  value={RESORT_CONFIG.name}
                  className="w-full bg-[#08140B] text-white p-3 rounded-xl border border-[#164E27]"
                />
              </div>
              <div>
                <label className="block text-slate-400 font-semibold mb-1">WhatsApp Business Number</label>
                <input
                  type="text"
                  readOnly
                  value={RESORT_CONFIG.whatsappNumber}
                  className="w-full bg-[#08140B] text-emerald-400 font-bold p-3 rounded-xl border border-[#164E27]"
                />
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );

  if (isInlineView) return content;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-6xl max-h-[92vh] overflow-y-auto">{content}</div>
    </div>
  );
};
