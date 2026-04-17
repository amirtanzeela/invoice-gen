import { Client, Invoice } from './types.ts';

export const DUMMY_CLIENTS: Client[] = [
  {
    id: 'c1',
    name: 'Lumina Digital Ltd.',
    email: 'finance@luminadigital.com',
    accountNumber: 'LD-99021',
    totalBilled: 142500,
    outstanding: 12400,
    status: 'ACTIVE',
    logo: 'https://picsum.photos/seed/lumina/200/200',
    latestInvoice: {
      id: 'INV-2024-042',
      description: 'Cloud Infrastructure Audit',
      amount: 4200,
      date: '2024-03-12'
    }
  },
  {
    id: 'c2',
    name: 'Vortex Systems',
    email: 'accounts@vortex.io',
    accountNumber: 'VS-8812',
    totalBilled: 89230.50,
    outstanding: 0,
    status: 'ACTIVE',
    logo: 'https://picsum.photos/seed/vortex/200/200',
    latestInvoice: {
      id: 'INV-2024-039',
      description: 'Bi-annual Support Contract',
      amount: 12500,
      date: '2024-02-28'
    }
  },
  {
    id: 'c3',
    name: 'Harbor & Co.',
    email: 'billing@harborco.com',
    accountNumber: 'HC-1102',
    totalBilled: 12000,
    outstanding: 0,
    status: 'INACTIVE',
    logo: 'https://picsum.photos/seed/harbor/200/200',
    latestInvoice: {
      id: 'INV-2023-112',
      description: 'Brand Refresh Project',
      amount: 6000,
      date: '2023-10-15'
    }
  },
  {
    id: 'c4',
    name: 'Skyline Venture',
    email: 'partners@skyline.vc',
    accountNumber: 'SV-5022',
    totalBilled: 205100,
    outstanding: 45000,
    status: 'ACTIVE',
    logo: 'https://picsum.photos/seed/skyline/200/200',
    latestInvoice: {
      id: 'INV-2024-045',
      description: 'Annual SaaS Licensing',
      amount: 45000,
      date: '2024-03-16'
    }
  }
];

export const DUMMY_INVOICES: Invoice[] = [
  {
    id: 'i1',
    number: 'INV-2024-001',
    issueDate: '2024-03-12',
    dueDate: '2024-03-26',
    clientId: 'c1',
    currency: 'USD',
    language: 'English (US)',
    status: 'PAID',
    items: [
      { id: 'it1', description: 'Nova Systems Branding', details: 'Phase 1 development', quantity: 1, price: 4500 }
    ],
    taxRate: 0.2,
    discount: 0,
    notes: 'Thank you for your business!'
  },
  {
    id: 'i2',
    number: 'INV-2024-002',
    issueDate: '2024-03-14',
    dueDate: '2024-03-28',
    clientId: 'c2',
    currency: 'USD',
    language: 'English (US)',
    status: 'PENDING',
    items: [
      { id: 'it2', description: 'Architecture Review', details: 'Full audit of current stacks', quantity: 1, price: 12800.50 }
    ],
    taxRate: 0.2,
    discount: 0
  },
  {
    id: 'i3',
    number: 'INV-2024-003',
    issueDate: '2024-03-15',
    dueDate: '2024-03-29',
    clientId: 'c3',
    currency: 'USD',
    language: 'English (US)',
    status: 'OVERDUE',
    items: [
      { id: 'it3', description: 'Stream Optimization', details: 'Low cost optimization strategy', quantity: 1, price: 2100 }
    ],
    taxRate: 0.2,
    discount: 0
  }
];
