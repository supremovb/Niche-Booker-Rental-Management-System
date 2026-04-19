import { NextResponse } from 'next/server';
import { demoInvoices, demoCustomers, getDemoRentalsWithDetails } from '@/lib/demo-data';

export async function GET() {
  const invoicesWithDetails = demoInvoices.map(inv => ({
    ...inv,
    customer: demoCustomers.find(c => c.id === inv.customer_id),
    rental: getDemoRentalsWithDetails().find(r => r.id === inv.rental_id),
  }));
  return NextResponse.json({ invoices: invoicesWithDetails, total: demoInvoices.length });
}
