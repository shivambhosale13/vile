import type { Booking } from '../types';
import { format } from 'date-fns';
import { RESORT_CONFIG } from '../data/seedData';

/**
 * Export filtered monthly bookings as a CSV file (compatible with Excel & Sheets)
 */
export const exportBookingsToCSV = (bookings: Booking[], monthName: string, year: number) => {
  const headers = [
    'Booking ID',
    'Customer Name',
    'Phone',
    'Email',
    'Villa Name',
    'Check-in Date',
    'Check-out Date',
    'Nights',
    'Guests',
    'Base Amount (INR)',
    'Tax (INR)',
    'Total Amount (INR)',
    'Status',
    'Payment Gateway',
    'Created At',
  ];

  const rows = bookings.map((b) => [
    `"${b.id}"`,
    `"${b.customer.name.replace(/"/g, '""')}"`,
    `"${b.customer.phone}"`,
    `"${b.customer.email}"`,
    `"${b.villaName.replace(/"/g, '""')}"`,
    `"${b.checkInDate}"`,
    `"${b.checkOutDate}"`,
    b.totalNights,
    b.customer.guestsCount,
    b.baseAmount,
    b.taxAmount,
    b.totalAmount,
    `"${b.status.toUpperCase()}"`,
    `"${b.paymentGateway || 'WhatsApp Manual'}"`,
    `"${format(new Date(b.createdAt), 'yyyy-MM-dd HH:mm')}"`,
  ]);

  const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `Le_Villa_Report_${monthName.replace(/\s+/g, '_')}_${year}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Open print-ready PDF window containing formatted report for specified month
 */
export const openPrintablePDFReport = (bookings: Booking[], monthName: string, year: number) => {
  const totalRevenue = bookings
    .filter((b) => b.status === 'confirmed' || b.status === 'completed')
    .reduce((sum, b) => sum + b.totalAmount, 0);

  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const html = `
<!DOCTYPE html>
<html>
<head>
  <title>Le Villa - ${monthName} ${year} Monthly Booking Report</title>
  <style>
    body { font-family: 'Helvetica Neue', Arial, sans-serif; color: #1e293b; margin: 30px; }
    .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #047857; padding-bottom: 15px; margin-bottom: 20px; }
    .logo { font-size: 24px; font-weight: bold; color: #047857; letter-spacing: 1px; }
    .subtitle { font-size: 13px; color: #64748b; }
    .title-bar { background: #f8fafc; padding: 12px 16px; border-radius: 8px; margin-bottom: 20px; border: 1px solid #e2e8f0; }
    .summary-grid { display: flex; gap: 20px; margin-bottom: 20px; }
    .summary-card { flex: 1; background: #f1f5f9; padding: 12px; border-radius: 6px; }
    .summary-card div:first-child { font-size: 12px; color: #64748b; font-weight: bold; text-transform: uppercase; }
    .summary-card div:last-child { font-size: 20px; font-weight: bold; color: #0f172a; margin-top: 4px; }
    table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 12px; }
    th { background: #047857; color: white; padding: 10px 8px; text-align: left; font-weight: 600; }
    td { padding: 9px 8px; border-bottom: 1px solid #e2e8f0; }
    tr:nth-child(even) { background: #f8fafc; }
    .status-badge { display: inline-block; padding: 3px 8px; border-radius: 12px; font-size: 10px; font-weight: bold; text-transform: uppercase; }
    .status-confirmed { background: #dcfce7; color: #166534; }
    .status-pending_payment { background: #fef9c3; color: #854d0e; }
    .status-cancelled { background: #fee2e2; color: #991b1b; }
    .status-completed { background: #e0e7ff; color: #3730a3; }
    .footer { margin-top: 40px; font-size: 11px; text-align: center; color: #94a3b8; border-top: 1px solid #e2e8f0; padding-top: 15px; }
    @media print {
      body { margin: 15px; }
      .no-print { display: none; }
    }
  </style>
</head>
<body>
  <div class="header">
    <div>
      <div class="logo">🏰 LE VILLA</div>
      <div class="subtitle">LUXURY ECO RESORT & SPA | OFFICIAL MONTHLY RECORD</div>
    </div>
    <div style="text-align: right;">
      <button class="no-print" onclick="window.print()" style="background: #047857; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-weight: bold;">🖨 Print / Save PDF</button>
    </div>
  </div>

  <div class="title-bar">
    <h2 style="margin:0; font-size: 18px; color: #047857;">Monthly Booking & Revenue Report</h2>
    <div style="font-size: 13px; color: #475569; margin-top: 4px;">Period: <strong>${monthName} ${year}</strong> | Generated on ${format(new Date(), 'dd MMMM yyyy, HH:mm')}</div>
  </div>

  <div class="summary-grid">
    <div class="summary-card">
      <div>Total Reservations</div>
      <div>${bookings.length}</div>
    </div>
    <div class="summary-card">
      <div>Confirmed / Completed</div>
      <div>${bookings.filter((b) => b.status === 'confirmed' || b.status === 'completed').length}</div>
    </div>
    <div class="summary-card">
      <div>Total Confirmed Revenue</div>
      <div>₹${totalRevenue.toLocaleString('en-IN')}</div>
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th>Booking ID</th>
        <th>Customer</th>
        <th>Phone</th>
        <th>Villa Name</th>
        <th>Check-In</th>
        <th>Check-Out</th>
        <th>Guests</th>
        <th>Total Amount</th>
        <th>Status</th>
      </tr>
    </thead>
    <tbody>
      ${bookings
        .map(
          (b) => `
        <tr>
          <td><strong>${b.id}</strong></td>
          <td>${b.customer.name}</td>
          <td>${b.customer.phone}</td>
          <td>${b.villaName}</td>
          <td>${b.checkInDate}</td>
          <td>${b.checkOutDate}</td>
          <td>${b.customer.guestsCount}</td>
          <td><strong>₹${b.totalAmount.toLocaleString('en-IN')}</strong></td>
          <td><span class="status-badge status-${b.status}">${b.status.replace('_', ' ')}</span></td>
        </tr>
      `
        )
        .join('')}
    </tbody>
  </table>

  <div class="footer">
    Le Villa Resort Management | ${RESORT_CONFIG.location} | Phone: ${RESORT_CONFIG.phone} | Email: ${RESORT_CONFIG.email}
  </div>
</body>
</html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
};
