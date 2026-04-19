import { NextResponse } from 'next/server';
import { demoCustomers } from '@/lib/demo-data';

export async function GET() {
  return NextResponse.json({ customers: demoCustomers, total: demoCustomers.length });
}

export async function POST(request: Request) {
  const body = await request.json();

  if (!body.name || !body.email) {
    return NextResponse.json(
      { error: 'Name and email are required' },
      { status: 400 }
    );
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(body.email)) {
    return NextResponse.json(
      { error: 'Invalid email format' },
      { status: 400 }
    );
  }

  const newCustomer = {
    id: crypto.randomUUID(),
    user_id: null,
    name: body.name,
    email: body.email,
    phone: body.phone || null,
    address: body.address || null,
    company: body.company || null,
    notes: body.notes || null,
    total_rentals: 0,
    total_spent: 0,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  return NextResponse.json({ customer: newCustomer }, { status: 201 });
}
