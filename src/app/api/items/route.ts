import { NextResponse } from 'next/server';
import { demoItems } from '@/lib/demo-data';

export async function GET() {
  return NextResponse.json({ items: demoItems, total: demoItems.length });
}

export async function POST(request: Request) {
  const body = await request.json();

  // Validate required fields
  if (!body.name || typeof body.daily_rate !== 'number') {
    return NextResponse.json(
      { error: 'Name and daily_rate are required' },
      { status: 400 }
    );
  }

  const newItem = {
    id: crypto.randomUUID(),
    name: body.name,
    description: body.description || null,
    category_id: body.category_id || null,
    daily_rate: body.daily_rate,
    weekly_rate: body.weekly_rate || null,
    quantity: body.quantity || 1,
    image_url: body.image_url || null,
    status: body.status || 'available',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  return NextResponse.json({ item: newItem }, { status: 201 });
}
