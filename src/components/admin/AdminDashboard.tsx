'use client';

import React, { useState } from 'react';
import type { Booking, BookingStatus } from '@/types';
import { getBookings, updateBookingStatus } from '@/lib/storage';
import { exportBookingsToCSV, openPrintablePDFReport } from '@/lib/exportUtils';
import { formatWhatsAppBookingMessage, generateWhatsAppLink } from '@/lib/whatsapp';
import {
  X,
  Leaf,
  LayoutDashboard,
  CalendarCheck,
  Home,
  Calendar,
  Users,
  BarChart3,
  MessageSquare,
  Settings,
  LogOut,
  FileSpreadsheet,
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
  const [activeMenu, setActiveMenu] = useState<string>('Dashboard');

  const refreshData = () => {
    setBookings(getBookings());
  };

  const handleStatusChange = (id: string, status: BookingStatus) => {
    updateBookingStatus(id, status);
    refreshData();
  };

  const content = (
    <div className="bg-[#0C1E12] rounded-3xl overflow-hidden border border-[#1C4628] shadow-2xl flex flex-col md:flex-row min-h-[640px] text-white">
      {/* Left Sidebar (Dark Green #050D07) */}
      <aside className="w-full md:w-64 bg-[#050D07] text-white p-6 space-y-8 shrink-0 flex flex-col justify-between border-r border-[#1C4628]">
        <div className="space-y-6">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#1E5631] text-white flex items-center justify-center font-bold">
              <Leaf className="w-4 h-4 fill-white/20" />
            </div>
            <span className="font-serif-heading font-bold text-base text-white">
              Green Valley Villa
            </span>
          </div>

          {/* Navigation Menu */}
          <nav className="space-y-1">
            {[
              { name: 'Dashboard', icon: LayoutDashboard },
              { name: 'Bookings', icon: CalendarCheck },
              { name: 'Villas', icon: Home },
              { name: 'Calendar', icon: Calendar },
              { name: 'Customers', icon: Users },
              { name: 'Reports', icon: BarChart3 },
              { name: 'WhatsApp Logs', icon: MessageSquare },
              { name: 'Settings', icon: Settings },
            ].map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveMenu(item.name)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  activeMenu === item.name
                    ? 'bg-[#1E5631] text-white shadow-md shadow-[#1E5631]/40 font-bold'
                    : 'text-slate-400 hover:bg-[#122D1C] hover:text-white'
                }`}
              >
                <item.icon className="w-4 h-4 text-emerald-400" />
                <span>{item.name}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Logout */}
        <div className="pt-4 border-t border-[#1C4628]">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-950/40 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Admin View Container */}
      <main className="flex-1 p-6 sm:p-8 bg-[#08140B] space-y-6 overflow-y-auto">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-[#1C4628] pb-4">
          <div>
            <span className="font-bold text-xs uppercase tracking-widest bg-[#1E5631] text-white px-3 py-1 rounded-full">
              ADMIN DASHBOARD
            </span>
            <h2 className="text-2xl font-extrabold text-white mt-2">Dashboard</h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => exportBookingsToCSV(bookings, 'June', 2026)}
              className="btn-[#1E5631] text-xs py-2 px-4 rounded-xl flex items-center gap-1.5"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Export Report</span>
            </button>

            {!isInlineView && (
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-[#122D1C] text-slate-300 border border-[#1C4628] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* 4 Dashboard KPI Cards Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#1C4628] shadow-sm">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Total Bookings</span>
            <div className="text-3xl font-extrabold text-white mt-1">32</div>
            <span className="text-[10px] text-slate-400 mt-1 block">This Month</span>
          </div>

          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#1C4628] shadow-sm">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Pending Bookings</span>
            <div className="text-3xl font-extrabold text-amber-400 mt-1">12</div>
            <span className="text-[10px] text-amber-400 font-semibold mt-1 block">Pending</span>
          </div>

          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#1C4628] shadow-sm">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Confirmed Bookings</span>
            <div className="text-3xl font-extrabold text-emerald-400 mt-1">18</div>
            <span className="text-[10px] text-emerald-400 font-semibold mt-1 block">Confirmed</span>
          </div>

          <div className="bg-[#122D1C] p-5 rounded-2xl border border-[#1C4628] shadow-sm">
            <span className="text-[11px] font-bold text-slate-400 uppercase block">Total Villas</span>
            <div className="text-3xl font-extrabold text-white mt-1">6</div>
            <span className="text-[10px] text-slate-400 mt-1 block">Active</span>
          </div>
        </div>

        {/* Recent Bookings Table Section */}
        <div className="bg-[#122D1C] rounded-2xl border border-[#1C4628] shadow-sm overflow-hidden space-y-4 p-5">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-white">Recent Bookings</h3>
            <button
              onClick={() => openPrintablePDFReport(bookings, 'June', 2026)}
              className="text-xs text-emerald-400 font-bold underline"
            >
              View All Ledger
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-white">
              <thead className="bg-[#0A1A0F] text-slate-400 font-bold uppercase text-[10px] border-b border-[#1C4628]">
                <tr>
                  <th className="p-3">Booking ID</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Villa</th>
                  <th className="p-3">Check-in</th>
                  <th className="p-3">Check-out</th>
                  <th className="p-3">Guests</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1C4628]">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-[#1A4526]/50 transition-colors">
                    <td className="p-3 font-bold text-emerald-400">{b.id}</td>
                    <td className="p-3 font-medium text-white">{b.customer.name}</td>
                    <td className="p-3 text-slate-300">{b.villaName}</td>
                    <td className="p-3 text-slate-300">{b.checkInDate}</td>
                    <td className="p-3 text-slate-300">{b.checkOutDate}</td>
                    <td className="p-3 font-semibold text-white">{b.customer.guestsCount}</td>
                    <td className="p-3">
                      {b.status === 'confirmed' ? (
                        <span className="px-2.5 py-1 rounded-full bg-[#1E5631] text-white border border-emerald-400/40 font-bold text-[10px]">
                          Confirmed
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold text-[10px]">
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="p-3 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <select
                          value={b.status}
                          onChange={(e) => handleStatusChange(b.id, e.target.value as BookingStatus)}
                          className="bg-[#08140B] border border-[#1C4628] text-[11px] p-1 rounded-lg text-white focus:outline-none"
                        >
                          <option value="pending_payment">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="completed">Completed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>

                        <a
                          href={generateWhatsAppLink(
                            b.customer.phone,
                            formatWhatsAppBookingMessage(b, 'confirmation')
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-1.5 rounded-lg bg-[#25D366]/20 text-[#25D366] hover:bg-[#25D366] hover:text-white transition-colors"
                          title="WhatsApp Direct Message"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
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
