export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          business_name: string | null;
          full_name: string | null;
          phone: string | null;
          role: 'admin' | 'customer';
          avatar_url: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          business_name?: string | null;
          full_name?: string | null;
          phone?: string | null;
          role?: 'admin' | 'customer';
          avatar_url?: string | null;
        };
        Update: {
          business_name?: string | null;
          full_name?: string | null;
          phone?: string | null;
          avatar_url?: string | null;
        };
      };
      categories: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          color: string;
          icon: string;
          created_at: string;
        };
        Insert: {
          name: string;
          description?: string | null;
          color?: string;
          icon?: string;
        };
        Update: {
          name?: string;
          description?: string | null;
          color?: string;
          icon?: string;
        };
      };
      items: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          category_id: string | null;
          daily_rate: number;
          weekly_rate: number | null;
          quantity: number;
          image_url: string | null;
          status: 'available' | 'maintenance' | 'retired';
          created_at: string;
          updated_at: string;
        };
        Insert: {
          name: string;
          description?: string | null;
          category_id?: string | null;
          daily_rate: number;
          weekly_rate?: number | null;
          quantity?: number;
          image_url?: string | null;
          status?: 'available' | 'maintenance' | 'retired';
        };
        Update: {
          name?: string;
          description?: string | null;
          category_id?: string | null;
          daily_rate?: number;
          weekly_rate?: number | null;
          quantity?: number;
          image_url?: string | null;
          status?: 'available' | 'maintenance' | 'retired';
        };
      };
      customers: {
        Row: {
          id: string;
          user_id: string | null;
          name: string;
          email: string;
          phone: string | null;
          address: string | null;
          company: string | null;
          notes: string | null;
          total_rentals: number;
          total_spent: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          user_id?: string | null;
          name: string;
          email: string;
          phone?: string | null;
          address?: string | null;
          company?: string | null;
          notes?: string | null;
        };
        Update: {
          name?: string;
          email?: string;
          phone?: string | null;
          address?: string | null;
          company?: string | null;
          notes?: string | null;
        };
      };
      rentals: {
        Row: {
          id: string;
          customer_id: string;
          item_id: string;
          start_date: string;
          end_date: string;
          quantity: number;
          daily_rate: number;
          total_amount: number;
          status: 'pending' | 'active' | 'completed' | 'cancelled' | 'overdue';
          notes: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          customer_id: string;
          item_id: string;
          start_date: string;
          end_date: string;
          quantity?: number;
          daily_rate: number;
          total_amount: number;
          status?: 'pending' | 'active' | 'completed' | 'cancelled' | 'overdue';
          notes?: string | null;
        };
        Update: {
          start_date?: string;
          end_date?: string;
          quantity?: number;
          daily_rate?: number;
          total_amount?: number;
          status?: 'pending' | 'active' | 'completed' | 'cancelled' | 'overdue';
          notes?: string | null;
        };
      };
      invoices: {
        Row: {
          id: string;
          rental_id: string;
          customer_id: string;
          invoice_number: string;
          amount: number;
          tax: number;
          total: number;
          status: 'draft' | 'sent' | 'paid' | 'overdue';
          due_date: string;
          paid_date: string | null;
          created_at: string;
        };
        Insert: {
          rental_id: string;
          customer_id: string;
          invoice_number: string;
          amount: number;
          tax?: number;
          total: number;
          status?: 'draft' | 'sent' | 'paid' | 'overdue';
          due_date: string;
          paid_date?: string | null;
        };
        Update: {
          status?: 'draft' | 'sent' | 'paid' | 'overdue';
          paid_date?: string | null;
        };
      };
    };
  };
};

export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Category = Database['public']['Tables']['categories']['Row'];
export type Item = Database['public']['Tables']['items']['Row'];
export type Customer = Database['public']['Tables']['customers']['Row'];
export type Rental = Database['public']['Tables']['rentals']['Row'];
export type Invoice = Database['public']['Tables']['invoices']['Row'];

export type RentalWithDetails = Rental & {
  customer: Customer;
  item: Item;
};

export type InvoiceWithDetails = Invoice & {
  customer: Customer;
  rental: RentalWithDetails;
};
