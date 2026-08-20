import type { Booking } from '../types';
import { RESORT_CONFIG } from '../data/seedData';

/**
 * Generate and download CSV report for bookings
 */
export const exportBookingsToCSV = (bookings: Booking[], monthName: string, year: number): void => {
  if (!bookings || bookings.length === 0) {
    alert('No booking records available to export.');
    return;
  }

  const headers = [
    'Booking ID',
    'Villa Name',
    'Customer Name',
    'Phone',
    'Email',
    'Check In',
    'Check Out',
    'Total Nights',
    'Guests',
    'Base Amount (INR)',
    'Tax (INR)',
    'Total Amount (INR)',
    'Status',
    'Created At',
  ];

  const rows = bookings.map((b) => [
    b.id,
    `"${b.villaName}"`,
    `"${b.customer.name}"`,
    `"${b.customer.phone}"`,
    `"${b.customer.email}"`,
    b.checkInDate,
    b.checkOutDate,
    b.totalNights,
    b.customer.guestsCount,
    b.baseAmount,
    b.taxAmount,
    b.totalAmount,
    b.status.toUpperCase(),
    `"${b.createdAt}"`,
  ]);

  const csvContent = [headers.join(','), ...rows.map((row) => row.join(','))].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.setAttribute('href', url);
  link.setAttribute('download', `Le_Villa_Bookings_${monthName}_${year}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Opens a printable PDF ledger report window for resort management
 */
export const openPrintablePDFReport = (bookings: Booking[], monthName: string, year: number): void => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    alert('Pop-up blocked. Please allow pop-ups to open the ledger report.');
    return;
  }

  const totalRevenue = bookings
    .filter((b) => b.status === 'confirmed' || b.status === 'completed')
    .reduce((sum, b) => sum + b.totalAmount, 0);

  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>Le Villa - Monthly Booking Ledger (${monthName} ${year})</title>
        <style>
          body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 30px; color: #1C2E24; }
          .header { text-align: center; margin-bottom: 30px; border-bottom: 2px solid #1E5631; padding-bottom: 15px; }
          .header h1 { margin: 0; color: #1E5631; font-size: 24px; text-transform: uppercase; letter-spacing: 1px; }
          .header p { margin: 5px 0 0 0; color: #5A6E62; font-size: 13px; }
          .meta { display: flex; justify-content: space-between; margin-bottom: 20px; font-size: 13px; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 12px; }
          th { background: #1E5631; color: white; padding: 10px; text-align: left; text-transform: uppercase; font-size: 10px; }
          td { padding: 9px 10px; border-bottom: 1px solid #E2E8E4; }
          tr:nth-child(even) { background: #F8FAF8; }
          .status { font-weight: bold; padding: 3px 8px; border-radius: 4px; font-size: 10px; display: inline-block; }
          .status-confirmed { background: #EAF3EC; color: #1E5631; }
          .status-pending { background: #FEF3C7; color: #92400E; }
          .summary { margin-top: 30px; border-top: 2px solid #1E5631; padding-top: 15px; text-align: right; font-size: 14px; }
          @media print {
            .no-print { display: none; }
          }
        </style>
      </head>
      <body>
        <div className="no-print" style="margin-bottom: 20px; text-align: right;">
          <button onclick="window.print()" style="background: #1E5631; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-weight: bold;">Print Ledger / Save as PDF</button>
        </div>

        <div class="header">
          <h1>Le Villa</h1>
          <p>Monthly Booking & Financial Ledger Report - ${monthName} ${year}</p>
        </div>

        <div class="meta">
          <div><strong>Contact:</strong> ${RESORT_CONFIG.phone} | ${RESORT_CONFIG.email}</div>
          <div><strong>Generated:</strong> ${new Date().toLocaleDateString('en-IN')}</div>
        </div>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Villa</th>
              <th>Check-in</th>
              <th>Check-out</th>
              <th>Nights</th>
              <th>Guests</th>
              <th>Status</th>
              <th style="text-align: right;">Amount (INR)</th>
            </tr>
          </thead>
          <tbody>
            ${bookings
              .map(
                (b) => `
              <tr>
                <td><strong>${b.id}</strong></td>
                <td>${b.customer.name}<br><small style="color:#5A6E62">${b.customer.phone}</small></td>
                <td>${b.villaName}</td>
                <td>${b.checkInDate}</td>
                <td>${b.checkOutDate}</td>
                <td>${b.totalNights}</td>
                <td>${b.customer.guestsCount}</td>
                <td>
                  <span class="status ${b.status === 'confirmed' ? 'status-confirmed' : 'status-pending'}">
                    ${b.status.replace('_', ' ').toUpperCase()}
                  </span>
                </td>
                <td style="text-align: right; font-weight: bold;">₹${b.totalAmount.toLocaleString('en-IN')}</td>
              </tr>
            `
              )
              .join('')}
          </tbody>
        </table>

        <div class="summary">
          <p><strong>Total Bookings Count:</strong> ${bookings.length}</p>
          <p style="font-size: 16px; color: #1E5631;"><strong>Total Confirmed Revenue: ₹${totalRevenue.toLocaleString('en-IN')}</strong></p>
        </div>
      </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
};
