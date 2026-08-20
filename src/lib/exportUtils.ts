import type { Booking } from '../types';
import { format } from 'date-fns';
import { RESORT_CONFIG } from '../data/seedData';

export function exportBookingsToCSV(bookings: Booking[], monthName: string, year: number): void {
  const headers = [
    'Booking ID',
    'Customer Name',
    'Customer Phone',
    'Customer Email',
    'Villa Name',
    'Check-In Date',
    'Check-Out Date',
    'Nights',
    'Guests',
    'Base Amount (INR)',
    'Total Amount (INR)',
    'Status',
    'Created At',
  ];

  const rows = bookings.map((b) => [
    b.id,
    `"${b.customer.name}"`,
    `"${b.customer.phone}"`,
    `"${b.customer.email}"`,
    `"${b.villaName}"`,
    b.checkInDate,
    b.checkOutDate,
    b.totalNights,
    b.customer.guestsCount,
    b.baseAmount,
    b.totalAmount,
    b.status.toUpperCase(),
    b.createdAt,
  ]);

  const csvContent =
    'data:text/csv;charset=utf-8,' +
    [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement('a');
  link.setAttribute('href', encodedUri);
  link.setAttribute('download', `Green_Valley_Villa_Report_${monthName}_${year}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function openPrintablePDFReport(bookings: Booking[], monthName: string, year: number): void {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const totalRevenue = bookings
    .filter((b) => b.status === 'confirmed' || b.status === 'completed')
    .reduce((sum, b) => sum + b.totalAmount, 0);

  const confirmedCount = bookings.filter((b) => b.status === 'confirmed' || b.status === 'completed').length;
  const pendingCount = bookings.filter((b) => b.status === 'pending_payment' || b.status === 'payment_processing').length;
  const cancelledCount = bookings.filter((b) => b.status === 'cancelled' || b.status === 'failed' || b.status === 'expired').length;

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>${RESORT_CONFIG.name} - Monthly Report (${monthName} ${year})</title>
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 30px; color: #1c2e24; }
          .header { display: flex; justify-content: space-between; align-items: center; border-b: 2px solid #1e5631; padding-bottom: 15px; margin-bottom: 20px; }
          .logo { font-size: 24px; font-weight: bold; color: #1e5631; }
          .summary-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; margin-bottom: 25px; }
          .card { background: #f8faf8; border: 1px solid #e2e8e4; padding: 15px; border-radius: 10px; text-align: center; }
          .card span { font-size: 11px; text-transform: uppercase; color: #5a6e62; font-weight: bold; }
          .card h2 { margin: 5px 0 0 0; color: #1e5631; font-size: 22px; }
          table { width: 100%; border-collapse: collapse; margin-top: 15px; font-size: 12px; }
          th { background: #1e5631; color: white; padding: 10px; text-align: left; }
          td { border-bottom: 1px solid #e2e8e4; padding: 10px; }
          tr:nth-child(even) { background: #f8faf8; }
          .status-confirmed { color: #1e5631; font-weight: bold; }
          .status-pending { color: #d97706; font-weight: bold; }
          .status-cancelled { color: #dc2626; font-weight: bold; }
          .footer { margin-top: 40px; font-size: 11px; text-align: center; color: #8a9e92; border-t: 1px solid #e2e8e4; padding-top: 15px; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="logo">🌿 ${RESORT_CONFIG.name}</div>
            <div style="font-size: 12px; color: #5a6e62;">Monthly Reservations & Financial Ledger</div>
          </div>
          <div style="text-align: right; font-size: 12px;">
            <strong>Period:</strong> ${monthName} ${year}<br/>
            <strong>Generated:</strong> ${format(new Date(), 'dd MMM yyyy, hh:mm a')}
          </div>
        </div>

        <div class="summary-grid">
          <div class="card">
            <span>Total Bookings</span>
            <h2>${bookings.length}</h2>
          </div>
          <div class="card">
            <span>Confirmed</span>
            <h2 style="color: #1e5631;">${confirmedCount}</h2>
          </div>
          <div class="card">
            <span>Pending</span>
            <h2 style="color: #d97706;">${pendingCount}</h2>
          </div>
          <div class="card">
            <span>Total Revenue</span>
            <h2 style="color: #1e5631;">₹${totalRevenue.toLocaleString('en-IN')}</h2>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Phone</th>
              <th>Villa</th>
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
                <td class="status-${b.status === 'confirmed' || b.status === 'completed' ? 'confirmed' : b.status === 'pending_payment' ? 'pending' : 'cancelled'}">
                  ${b.status.toUpperCase()}
                </td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>

        <div class="footer">
          Report generated automatically by Green Valley Villa Management System. Confidential & Internal Use Only.
        </div>

        <script>
          window.onload = function() { window.print(); }
        </script>
      </body>
    </html>
  `;

  printWindow.document.write(htmlContent);
  printWindow.document.close();
}
