export type InvoiceStatus = 'PAID' | 'PENDING' | 'OVERDUE';

export interface Client {
  id: string;
  name: string;
  email: string;
  logo?: string;
  accountNumber: string;
  totalBilled: number;
  outstanding: number;
  status: 'ACTIVE' | 'INACTIVE';
  latestInvoice?: {
    id: string;
    description: string;
    amount: number;
    date: string;
  };
}

export interface InvoiceItem {
  id: string;
  description: string;
  details?: string;
  quantity: number;
  price: number;
}

export interface Invoice {
  id: string;
  number: string;
  issueDate: string;
  dueDate: string;
  clientId: string;
  currency: string;
  language: string;
  status: InvoiceStatus;
  items: InvoiceItem[];
  taxRate: number;
  discount: number;
  notes?: string;
}

export interface AppState {
  currentScreen: 'DASHBOARD' | 'INVOICES' | 'EDITOR' | 'CLIENTS' | 'SETTINGS' | 'PREVIEW';
  selectedInvoiceId?: string;
}
