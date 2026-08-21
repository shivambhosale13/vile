'use client';

import React, { useState } from 'react';
import type { Booking, BookingStatus } from '@/types';
import { getBookings, updateBookingStatus, getWhatsAppDirectLink } from '@/lib/storage';
import { exportBookingsToCSV, openPrintablePDFReport } from '@/lib/exportUtils';
import { RESORT_CONFIG } from '@/data/seedData';
import {
  X,
  Leaf,
  LayoutDashboard,
  CalendarCheck,
  Calendar as CalendarIcon,
  Users,
  BarChart3,
  Settings,
  LogOut,
  FileSpreadsheet,
  CheckCircle2,
  BellRing,
  Search,
  XCircle,
  MessageCircle,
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
  const [activeMenu, setActiveMenu] = useState<string>('Bookings');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [successToast, setSuccessToast] = useState<string | null>(null);

  const refreshData = () => {
    setBookings(getBookings());
  };

  const handleUpdateStatus = (bookingId: string, status: BookingStatus) => {
    updateBookingStatus(bookingId, status);
    setSuccessToast(`Booking ${bookingId} status updated to ${status.toUpperCase()}.`);
    refreshData();
    setTimeout(() => setSuccessToast(null), 4000);
  };

  const pendingBookings = bookings.filter((b) => b.status === 'pending');
  const confirmedBookings = bookings.filter((b) => b.status === 'confirmed');
  const upcomingBookings = bookings.filter((b) => b.status === 'confirmed' || b.status === 'pending');

  const filteredBookings = bookings.filter((b) => {
    const matchesStatus = statusFilter === 'all' || b.status === statusFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      b.id.toLowerCase().includes(q) ||
      b.customer.name.toLowerCase().includes(q) ||
      b.customer.phone.includes(q);
    return matchesStatus && matchesSearch;
  });

  const content = (
    <div className="bg-[#0C1E12] rounded-3xl overflow-hidden border border-[#164E27] shadow-2xl flex flex-col md:flex-row min-h-[640px] text-white">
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
                Manager Panel
              </span>
            </div>
          </div>

          <nav className="space-y-1">
            {[
              { name: 'Bookings', icon: CalendarCheck, count: pendingBookings.length },
              { name: 'Dashboard', icon: LayoutDashboard },
              { name: 'Calendar', icon: CalendarIcon },
              { name: 'Customers', icon: Users },
              { name: 'Monthly Reports', icon: BarChart3 },
              { name: 'Settings', icon: Settings },
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveMenu(item.name)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  activeMenu === item.name
                    ? 'bg-[#1E5631] text-white shadow-md font-bold'
                    : 'text-slate-400 hover:bg-[#122D1C] hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <item.icon className="w-4 h-4 text-emerald-400" />
                  <span>{item.name}</span>
                </div>
                {item.count !== undefined && item.count > 0 && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500 text-white font-bold">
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
              VILLA MANAGER DASHBOARD
            </span>
            <h2 className="text-2xl font-extrabold text-white mt-2">{activeMenu}</h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => exportBookingsToCSV(bookings, 'August', 2026)}
              className="bg-[#1E5631] hover:bg-[#164E27] text-white text-xs py-2 px-4 rounded-xl flex items-center gap-1.5 font-bold transition-colors shadow-md"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Download Excel</span>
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

        {/* Live Notification Banner */}
        {successToast && (
          <div className="p-4 rounded-2xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-semibold flex items-center gap-3 animate-fade-in shadow-xl">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{successToast}</span>
          </div>
        )}

        {/* Executive KPI Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#164E27]">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Pending Requests</span>
            <div className="text-3xl font-extrabold text-amber-400 mt-1">{pendingBookings.length}</div>
            <span className="text-[10px] text-amber-400 font-semibold mt-1 block">Needs Manager Review</span>
          </div>

          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#164E27]">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Confirmed Bookings</span>
            <div className="text-3xl font-extrabold text-emerald-400 mt-1">{confirmedBookings.length}</div>
            <span className="text-[10px] text-emerald-400 font-semibold mt-1 block">Confirmed Reservations</span>
          </div>

          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#164E27]">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Upcoming Stays</span>
            <div className="text-3xl font-extrabold text-white mt-1">{upcomingBookings.length}</div>
            <span className="text-[10px] text-slate-400 mt-1 block">August 2026</span>
          </div>

          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#164E27]">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Manager Contact</span>
            <div className="text-sm font-extrabold text-[#25D366] mt-2 flex items-center gap-1.5">
              <MessageCircle className="w-4 h-4 fill-[#25D366] text-[#122D1C]" />
              <span>{RESORT_CONFIG.whatsappNumber}</span>
            </div>
            <span className="text-[10px] text-slate-400 mt-1 block">Direct WhatsApp Channel</span>
          </div>
        </div>

        {/* TAB 1: BOOKINGS MANAGEMENT (NO PRICE COLUMN) */}
        {activeMenu === 'Bookings' && (
          <div className="bg-[#122D1C] rounded-2xl border border-[#164E27] shadow-sm overflow-hidden space-y-4 p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-base text-white">Booking Requests Ledger</h3>
                <p className="text-xs text-slate-400">Review incoming customer requests and manage booking statuses</p>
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
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="completed">Completed</option>
                  <option value="cancelled">Cancelled</option>
                </select>

                <button
                  onClick={() => openPrintablePDFReport(bookings, 'August', 2026)}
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
                    <th className="p-3">WhatsApp / Phone</th>
                    <th className="p-3">Check-in</th>
                    <th className="p-3">Check-out</th>
                    <th className="p-3">Guests</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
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
                      <td className="p-3 text-slate-300">{b.checkInDate}</td>
                      <td className="p-3 text-slate-300">{b.checkOutDate}</td>
                      <td className="p-3 text-slate-300 font-bold">{b.customer.guestsCount}</td>
                      <td className="p-3">
                        {b.status === 'confirmed' && (
                          <span className="px-2.5 py-1 rounded-full bg-[#1E5631] text-white border border-emerald-400/40 font-bold text-[10px] flex items-center gap-1 w-fit">
                            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                            Confirmed
                          </span>
                        )}
                        {b.status === 'pending' && (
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
                          <a
                            href={getWhatsAppDirectLink(b)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#25D366] hover:bg-[#1EBE5B] text-white text-[11px] font-bold py-1 px-2.5 rounded-lg flex items-center gap-1 text-decoration-none"
                            title="Chat on WhatsApp"
                          >
                            <MessageCircle className="w-3.5 h-3.5 fill-white text-[#25D366]" />
                            <span>WhatsApp</span>
                          </a>

                          {b.status === 'pending' && (
                            <button
                              onClick={() => handleUpdateStatus(b.id, 'confirmed')}
                              className="bg-[#1E5631] hover:bg-[#164E27] text-white font-bold text-[11px] py-1 px-2.5 rounded-lg"
                            >
                              Confirm
                            </button>
                          )}

                          {b.status !== 'cancelled' && (
                            <button
                              onClick={() => handleUpdateStatus(b.id, 'cancelled')}
                              className="text-red-400 hover:text-red-300 p-1"
                              title="Cancel Request"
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

        {/* TAB 2: EXECUTIVE DASHBOARD */}
        {activeMenu === 'Dashboard' && (
          <div className="space-y-6">
            <div className="bg-[#122D1C] p-6 rounded-2xl border border-[#164E27] space-y-4">
              <h3 className="font-bold text-base text-white">August Booking Request Activity</h3>
              <p className="text-xs text-slate-300">
                Pending requests are reviewed by the villa manager. Pricing and stay details are discussed directly with guests on WhatsApp.
              </p>
            </div>
          </div>
        )}

        {/* TAB 3: CALENDAR AVAILABILITY */}
        {activeMenu === 'Calendar' && (
          <div className="bg-[#122D1C] p-6 rounded-2xl border border-[#164E27] space-y-4">
            <h3 className="font-bold text-base text-white">Manager Calendar View</h3>
            <p className="text-xs text-slate-400">🟢 Available | 🟡 Pending | 🔴 Booked</p>
            <div className="grid grid-cols-7 gap-2 text-center text-xs pt-2">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                <div key={d} className="font-bold text-slate-400 py-2">{d}</div>
              ))}
              {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                <div
                  key={day}
                  className={`p-4 rounded-xl border text-xs font-bold ${
                    [5, 6, 7, 15, 16, 17, 18].includes(day)
                      ? 'bg-red-950/60 border-red-800 text-red-300'
                      : [20, 21, 22].includes(day)
                      ? 'bg-amber-950/60 border-amber-800 text-amber-300'
                      : 'bg-[#08140B] border-[#164E27] text-emerald-300'
                  }`}
                >
                  <span>Aug {day}</span>
                  <div className="text-[10px] mt-1 font-normal">
                    {[5, 6, 7, 15, 16, 17, 18].includes(day)
                      ? '🔴 Booked'
                      : [20, 21, 22].includes(day)
                      ? '🟡 Pending'
                      : '🟢 Free'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: CUSTOMERS CRM */}
        {activeMenu === 'Customers' && (
          <div className="bg-[#122D1C] p-6 rounded-2xl border border-[#164E27] space-y-4">
            <h3 className="font-bold text-base text-white">Guest Directory</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-white">
                <thead className="bg-[#0A1A0F] text-slate-400 font-bold uppercase text-[10px] border-b border-[#164E27]">
                  <tr>
                    <th className="p-3">Guest Name</th>
                    <th className="p-3">Phone</th>
                    <th className="p-3">Email</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#164E27]">
                  {bookings.map((b) => (
                    <tr key={b.id} className="hover:bg-[#1A4526]/50">
                      <td className="p-3 font-bold text-white">{b.customer.name}</td>
                      <td className="p-3 text-emerald-300 font-bold">{b.customer.phone}</td>
                      <td className="p-3 text-slate-300">{b.customer.email}</td>
                      <td className="p-3">
                        <a
                          href={getWhatsAppDirectLink(b)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#25D366] text-white text-[11px] px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 w-fit text-decoration-none"
                        >
                          <MessageCircle className="w-3.5 h-3.5 fill-white text-[#25D366]" /> Chat
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: MONTHLY REPORTS */}
        {activeMenu === 'Monthly Reports' && (
          <div className="bg-[#122D1C] p-6 rounded-2xl border border-[#164E27] space-y-6">
            <h3 className="font-bold text-base text-white">Monthly Reports & Downloads</h3>
            <p className="text-xs text-slate-300">Download Excel or PDF reports of all monthly booking records.</p>
            <div className="flex gap-4">
              <button
                onClick={() => exportBookingsToCSV(bookings, 'August', 2026)}
                className="btn-green text-xs font-bold py-2.5 px-5 rounded-xl"
              >
                Download Excel CSV Report 📊
              </button>
              <button
                onClick={() => openPrintablePDFReport(bookings, 'August', 2026)}
                className="bg-[#1E5631] text-white text-xs font-bold py-2.5 px-5 rounded-xl border border-emerald-500/40"
              >
                Download PDF Ledger 🖨️
              </button>
            </div>
          </div>
        )}

        {/* TAB 6: SETTINGS */}
        {activeMenu === 'Settings' && (
          <div className="bg-[#122D1C] p-6 rounded-2xl border border-[#164E27] space-y-4 text-xs text-slate-200">
            <h3 className="font-bold text-base text-white">Villa Manager Settings</h3>
            <div className="grid grid-cols-2 gap-4 max-w-xl">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Property Name</label>
                <input
                  type="text"
                  readOnly
                  value={RESORT_CONFIG.name}
                  className="w-full bg-[#08140B] text-white p-3 rounded-xl border border-[#164E27]"
                />
              </div>
              <div>
                <label className="block text-slate-400 font-semibold mb-1">WhatsApp Manager Number</label>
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
