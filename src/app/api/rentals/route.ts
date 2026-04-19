import { NextResponse } from 'next/server';
import { demoRentals, demoItems, demoCustomers } from '@/lib/demo-data';

export async function GET() {
  const rentalsWithDetails = demoRentals.map(r => ({
    ...r,
    customer: demoCustomers.find(c => c.id === r.customer_id),
    item: demoItems.find(i => i.id === r.item_id),
  }));
  return NextResponse.json({ rentals: rentalsWithDetails, total: demoRentals.length });
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.customer_id || !body.item_id || !body.start_date || !body.end_date) {
    return NextResponse.json(
      { error: 'customer_id, item_id, start_date, and end_date are required' },
      { status: 400 }
    );
  }

  const item = demoItems.find(i => i.id === body.item_id);
  if (!item) {
    return NextResponse.json({ error: 'Item not found' }, { status: 404 });
  }

  const start = new Date(body.start_date);
  const end = new Date(body.end_date);
  const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  const quantity = body.quantity || 1;
  const totalAmount = days * item.daily_rate * quantity;

  const newRental = {
    id: crypto.randomUUID(),
    customer_id: body.customer_id,
    item_id: body.item_id,
    start_date: body.start_date,
    end_date: body.end_date,
    quantity,
    daily_rate: item.daily_rate,
    total_amount: totalAmount,
    status: 'pending',
    notes: body.notes || null,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  return NextResponse.json({ rental: newRental }, { status: 201 });
}
