import { jsPDF } from 'jspdf';
import { InvoiceWithDetails } from './types';
import { format } from 'date-fns';

export function generateInvoicePDF(invoice: InvoiceWithDetails) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();

  // Header gradient bar
  doc.setFillColor(99, 102, 241);
  doc.rect(0, 0, pageWidth, 40, 'F');

  // Company name
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('Niche-Booker', 20, 25);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Rental Management System', 20, 33);

  // Invoice label
  doc.setFontSize(28);
  doc.setFont('helvetica', 'bold');
  doc.text('INVOICE', pageWidth - 20, 25, { align: 'right' });

  // Invoice details box
  doc.setTextColor(100, 116, 139);
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  const detailsY = 55;
  doc.text(`Invoice Number:`, 20, detailsY);
  doc.text(`Date:`, 20, detailsY + 7);
  doc.text(`Due Date:`, 20, detailsY + 14);
  doc.text(`Status:`, 20, detailsY + 21);

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.text(invoice.invoice_number, 75, detailsY);
  doc.text(format(new Date(invoice.created_at), 'MMM dd, yyyy'), 75, detailsY + 7);
  doc.text(format(new Date(invoice.due_date), 'MMM dd, yyyy'), 75, detailsY + 14);
  doc.text(invoice.status.toUpperCase(), 75, detailsY + 21);

  // Bill To
  const billY = 55;
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text('BILL TO:', pageWidth - 80, billY);
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.text(invoice.customer.name, pageWidth - 80, billY + 7);
  doc.setFont('helvetica', 'normal');
  if (invoice.customer.company) {
    doc.text(invoice.customer.company, pageWidth - 80, billY + 14);
  }
  doc.text(invoice.customer.email, pageWidth - 80, billY + 21);
  if (invoice.customer.phone) {
    doc.text(invoice.customer.phone, pageWidth - 80, billY + 28);
  }

  // Divider
  doc.setDrawColor(226, 232, 240);
  doc.line(20, 95, pageWidth - 20, 95);

  // Table header
  const tableY = 108;
  doc.setFillColor(248, 250, 252);
  doc.rect(20, tableY - 7, pageWidth - 40, 12, 'F');
  doc.setTextColor(100, 116, 139);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'bold');
  doc.text('ITEM', 25, tableY);
  doc.text('PERIOD', 85, tableY);
  doc.text('QTY', 125, tableY);
  doc.text('RATE', 145, tableY);
  doc.text('AMOUNT', pageWidth - 25, tableY, { align: 'right' });

  // Table row
  const rowY = tableY + 15;
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(invoice.rental.item.name, 25, rowY);
  doc.text(
    `${format(new Date(invoice.rental.start_date), 'MMM dd')} - ${format(new Date(invoice.rental.end_date), 'MMM dd, yyyy')}`,
    85, rowY
  );
  doc.text(String(invoice.rental.quantity), 125, rowY);
  doc.text(`$${invoice.rental.daily_rate.toFixed(2)}/day`, 145, rowY);
  doc.text(`$${invoice.amount.toFixed(2)}`, pageWidth - 25, rowY, { align: 'right' });

  // Totals
  doc.setDrawColor(226, 232, 240);
  doc.line(120, rowY + 12, pageWidth - 20, rowY + 12);

  const totalsX = 140;
  const totalsValX = pageWidth - 25;
  let totalsY = rowY + 25;

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.text('Subtotal:', totalsX, totalsY);
  doc.setTextColor(15, 23, 42);
  doc.text(`$${invoice.amount.toFixed(2)}`, totalsValX, totalsY, { align: 'right' });

  totalsY += 8;
  doc.setTextColor(100, 116, 139);
  doc.text('Tax (8%):', totalsX, totalsY);
  doc.setTextColor(15, 23, 42);
  doc.text(`$${invoice.tax.toFixed(2)}`, totalsValX, totalsY, { align: 'right' });

  totalsY += 10;
  doc.setFillColor(99, 102, 241);
  doc.rect(120, totalsY - 6, pageWidth - 140, 12, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('TOTAL:', totalsX, totalsY + 2);
  doc.text(`$${invoice.total.toFixed(2)}`, totalsValX, totalsY + 2, { align: 'right' });

  // Footer
  const footerY = 260;
  doc.setDrawColor(226, 232, 240);
  doc.line(20, footerY, pageWidth - 20, footerY);
  doc.setTextColor(100, 116, 139);
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('Thank you for your business! Payment is due within 30 days of invoice date.', pageWidth / 2, footerY + 8, { align: 'center' });
  doc.text('Niche-Booker Rental Management System | www.niche-booker.com', pageWidth / 2, footerY + 14, { align: 'center' });

  return doc;
}
