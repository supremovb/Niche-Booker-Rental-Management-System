// Demo data for development without Supabase connection
import { Category, Item, Customer, Rental, Invoice, RentalWithDetails, InvoiceWithDetails } from './types';

export const demoCategories: Category[] = [
  { id: '1', name: 'Party Supplies', description: 'Tables, chairs, tents, decorations', color: '#6366f1', icon: 'party-popper', created_at: '2026-01-01' },
  { id: '2', name: 'Construction Tools', description: 'Power tools, scaffolding, generators', color: '#f59e0b', icon: 'wrench', created_at: '2026-01-01' },
  { id: '3', name: 'Camera Gear', description: 'Cameras, lenses, lighting equipment', color: '#06b6d4', icon: 'camera', created_at: '2026-01-01' },
  { id: '4', name: 'Audio Equipment', description: 'Speakers, microphones, mixers', color: '#10b981', icon: 'music', created_at: '2026-01-01' },
  { id: '5', name: 'Outdoor Gear', description: 'Camping, hiking, and sports equipment', color: '#ef4444', icon: 'tent', created_at: '2026-01-01' },
];

export const demoItems: Item[] = [
  { id: '1', name: 'Round Table (60")', description: 'Seats 8-10 guests comfortably', category_id: '1', daily_rate: 15, weekly_rate: 75, quantity: 20, image_url: null, status: 'available', created_at: '2026-01-01', updated_at: '2026-01-01' },
  { id: '2', name: 'Folding Chair', description: 'White resin folding chair', category_id: '1', daily_rate: 3, weekly_rate: 15, quantity: 100, image_url: null, status: 'available', created_at: '2026-01-01', updated_at: '2026-01-01' },
  { id: '3', name: 'Party Tent 20x40', description: 'White canopy tent, holds 80 guests', category_id: '1', daily_rate: 250, weekly_rate: 1200, quantity: 5, image_url: null, status: 'available', created_at: '2026-01-01', updated_at: '2026-01-01' },
  { id: '4', name: 'DeWalt Circular Saw', description: '7-1/4" lightweight circular saw', category_id: '2', daily_rate: 35, weekly_rate: 175, quantity: 8, image_url: null, status: 'available', created_at: '2026-01-01', updated_at: '2026-01-01' },
  { id: '5', name: 'Portable Generator 5500W', description: 'Gas powered, perfect for job sites', category_id: '2', daily_rate: 75, weekly_rate: 350, quantity: 4, image_url: null, status: 'available', created_at: '2026-01-01', updated_at: '2026-01-01' },
  { id: '6', name: 'Scaffolding Set', description: '5ft x 5ft scaffold tower', category_id: '2', daily_rate: 45, weekly_rate: 200, quantity: 6, image_url: null, status: 'maintenance', created_at: '2026-01-01', updated_at: '2026-01-01' },
  { id: '7', name: 'Canon EOS R5', description: 'Full-frame mirrorless camera, 45MP', category_id: '3', daily_rate: 120, weekly_rate: 600, quantity: 3, image_url: null, status: 'available', created_at: '2026-01-01', updated_at: '2026-01-01' },
  { id: '8', name: 'Sony 24-70mm f/2.8 GM', description: 'Professional zoom lens', category_id: '3', daily_rate: 55, weekly_rate: 275, quantity: 4, image_url: null, status: 'available', created_at: '2026-01-01', updated_at: '2026-01-01' },
  { id: '9', name: 'LED Panel Light Kit', description: 'Set of 3 bi-color LED panels', category_id: '3', daily_rate: 40, weekly_rate: 200, quantity: 5, image_url: null, status: 'available', created_at: '2026-01-01', updated_at: '2026-01-01' },
  { id: '10', name: 'JBL EON715 Speaker', description: '15" powered PA speaker, 1300W', category_id: '4', daily_rate: 65, weekly_rate: 300, quantity: 8, image_url: null, status: 'available', created_at: '2026-01-01', updated_at: '2026-01-01' },
  { id: '11', name: 'Shure SM58 Microphone', description: 'Dynamic vocal microphone', category_id: '4', daily_rate: 15, weekly_rate: 70, quantity: 12, image_url: null, status: 'available', created_at: '2026-01-01', updated_at: '2026-01-01' },
  { id: '12', name: '4-Person Tent', description: 'Waterproof dome tent with vestibule', category_id: '5', daily_rate: 25, weekly_rate: 120, quantity: 10, image_url: null, status: 'available', created_at: '2026-01-01', updated_at: '2026-01-01' },
];

export const demoCustomers: Customer[] = [
  { id: '1', user_id: null, name: 'Sarah Johnson', email: 'sarah@eventspro.com', phone: '(555) 123-4567', address: '123 Oak Street, Springfield', company: 'Events Pro LLC', notes: 'Preferred customer, always pays on time', total_rentals: 12, total_spent: 4850, created_at: '2026-01-15', updated_at: '2026-04-10' },
  { id: '2', user_id: null, name: 'Mike Chen', email: 'mike@buildright.com', phone: '(555) 234-5678', address: '456 Maple Ave, Riverside', company: 'BuildRight Construction', notes: null, total_rentals: 8, total_spent: 3200, created_at: '2026-02-01', updated_at: '2026-04-05' },
  { id: '3', user_id: null, name: 'Emily Rodriguez', email: 'emily@photostudio.com', phone: '(555) 345-6789', address: '789 Pine Rd, Lakewood', company: 'Emily R Photography', notes: 'Needs gear for weekend shoots usually', total_rentals: 15, total_spent: 6100, created_at: '2025-11-20', updated_at: '2026-04-12' },
  { id: '4', user_id: null, name: 'James Wilson', email: 'james.w@gmail.com', phone: '(555) 456-7890', address: '321 Elm Blvd, Oakville', company: null, notes: 'Individual customer', total_rentals: 3, total_spent: 450, created_at: '2026-03-01', updated_at: '2026-04-01' },
  { id: '5', user_id: null, name: 'Lisa Park', email: 'lisa@soundwave.io', phone: '(555) 567-8901', address: '654 Cedar Ln, Brookfield', company: 'Soundwave Events', notes: 'Handles large corporate events', total_rentals: 20, total_spent: 12500, created_at: '2025-09-15', updated_at: '2026-04-18' },
];

const today = new Date();
const fmt = (d: Date) => d.toISOString().split('T')[0];
const addDays = (d: Date, n: number) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };

export const demoRentals: Rental[] = [
  { id: '1', customer_id: '1', item_id: '3', start_date: fmt(addDays(today, -2)), end_date: fmt(addDays(today, 1)), quantity: 2, daily_rate: 250, total_amount: 1500, status: 'active', notes: 'Wedding reception', created_at: fmt(addDays(today, -5)), updated_at: fmt(addDays(today, -2)) },
  { id: '2', customer_id: '2', item_id: '5', start_date: fmt(addDays(today, -1)), end_date: fmt(addDays(today, 6)), quantity: 1, daily_rate: 75, total_amount: 525, status: 'active', notes: 'Job site power', created_at: fmt(addDays(today, -3)), updated_at: fmt(addDays(today, -1)) },
  { id: '3', customer_id: '3', item_id: '7', start_date: fmt(addDays(today, 2)), end_date: fmt(addDays(today, 4)), quantity: 1, daily_rate: 120, total_amount: 360, status: 'pending', notes: 'Portrait session', created_at: fmt(today), updated_at: fmt(today) },
  { id: '4', customer_id: '5', item_id: '10', start_date: fmt(addDays(today, 3)), end_date: fmt(addDays(today, 5)), quantity: 4, daily_rate: 65, total_amount: 780, status: 'pending', notes: 'Corporate gala', created_at: fmt(today), updated_at: fmt(today) },
  { id: '5', customer_id: '1', item_id: '1', start_date: fmt(addDays(today, -10)), end_date: fmt(addDays(today, -8)), quantity: 10, daily_rate: 15, total_amount: 450, status: 'completed', notes: 'Birthday party', created_at: fmt(addDays(today, -15)), updated_at: fmt(addDays(today, -8)) },
  { id: '6', customer_id: '4', item_id: '12', start_date: fmt(addDays(today, -14)), end_date: fmt(addDays(today, -11)), quantity: 2, daily_rate: 25, total_amount: 150, status: 'completed', notes: 'Camping trip', created_at: fmt(addDays(today, -20)), updated_at: fmt(addDays(today, -11)) },
  { id: '7', customer_id: '3', item_id: '9', start_date: fmt(addDays(today, -5)), end_date: fmt(addDays(today, -2)), quantity: 1, daily_rate: 40, total_amount: 120, status: 'completed', notes: null, created_at: fmt(addDays(today, -7)), updated_at: fmt(addDays(today, -2)) },
  { id: '8', customer_id: '2', item_id: '4', start_date: fmt(addDays(today, -20)), end_date: fmt(addDays(today, -15)), quantity: 2, daily_rate: 35, total_amount: 350, status: 'completed', notes: 'Renovation project', created_at: fmt(addDays(today, -25)), updated_at: fmt(addDays(today, -15)) },
  { id: '9', customer_id: '5', item_id: '11', start_date: fmt(addDays(today, 5)), end_date: fmt(addDays(today, 7)), quantity: 6, daily_rate: 15, total_amount: 270, status: 'pending', notes: 'Conference', created_at: fmt(addDays(today, -1)), updated_at: fmt(addDays(today, -1)) },
  { id: '10', customer_id: '1', item_id: '2', start_date: fmt(addDays(today, -3)), end_date: fmt(addDays(today, -1)), quantity: 50, daily_rate: 3, total_amount: 450, status: 'overdue', notes: 'Still not returned', created_at: fmt(addDays(today, -7)), updated_at: fmt(today) },
];

export const demoInvoices: Invoice[] = [
  { id: '1', rental_id: '5', customer_id: '1', invoice_number: 'INV-2026-001', amount: 450, tax: 36, total: 486, status: 'paid', due_date: fmt(addDays(today, -5)), paid_date: fmt(addDays(today, -6)), created_at: fmt(addDays(today, -8)) },
  { id: '2', rental_id: '6', customer_id: '4', invoice_number: 'INV-2026-002', amount: 150, tax: 12, total: 162, status: 'paid', due_date: fmt(addDays(today, -8)), paid_date: fmt(addDays(today, -9)), created_at: fmt(addDays(today, -11)) },
  { id: '3', rental_id: '1', customer_id: '1', invoice_number: 'INV-2026-003', amount: 1500, tax: 120, total: 1620, status: 'sent', due_date: fmt(addDays(today, 5)), paid_date: null, created_at: fmt(addDays(today, -2)) },
  { id: '4', rental_id: '2', customer_id: '2', invoice_number: 'INV-2026-004', amount: 525, tax: 42, total: 567, status: 'draft', due_date: fmt(addDays(today, 10)), paid_date: null, created_at: fmt(today) },
  { id: '5', rental_id: '7', customer_id: '3', invoice_number: 'INV-2026-005', amount: 120, tax: 9.6, total: 129.6, status: 'paid', due_date: fmt(addDays(today, 1)), paid_date: fmt(today), created_at: fmt(addDays(today, -2)) },
  { id: '6', rental_id: '8', customer_id: '2', invoice_number: 'INV-2026-006', amount: 350, tax: 28, total: 378, status: 'overdue', due_date: fmt(addDays(today, -10)), paid_date: null, created_at: fmt(addDays(today, -15)) },
];

export function getDemoRentalsWithDetails(): RentalWithDetails[] {
  return demoRentals.map(r => ({
    ...r,
    customer: demoCustomers.find(c => c.id === r.customer_id)!,
    item: demoItems.find(i => i.id === r.item_id)!,
  }));
}

export function getDemoInvoicesWithDetails(): InvoiceWithDetails[] {
  return demoInvoices.map(inv => ({
    ...inv,
    customer: demoCustomers.find(c => c.id === inv.customer_id)!,
    rental: getDemoRentalsWithDetails().find(r => r.id === inv.rental_id)!,
  }));
}

export const demoStats = {
  totalRevenue: 28550,
  monthlyRevenue: 4850,
  activeRentals: 3,
  totalItems: 12,
  totalCustomers: 5,
  overdueRentals: 1,
  pendingRentals: 3,
  completedRentals: 4,
  revenueGrowth: 12.5,
  customerGrowth: 8.3,
};
