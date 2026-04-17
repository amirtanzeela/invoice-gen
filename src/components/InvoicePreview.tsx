import React from 'react';
import { motion } from 'motion/react';
import { Mail, Link as LinkIcon, Download, Copy, ArrowLeft, Printer } from 'lucide-react';
import { Invoice, Client } from '../types.ts';
import { DUMMY_CLIENTS } from '../constants.ts';

interface InvoicePreviewProps {
  invoice: Invoice;
  onBack: () => void;
}

export function InvoicePreview({ invoice, onBack }: InvoicePreviewProps) {
  const client = DUMMY_CLIENTS.find(c => c.id === invoice.clientId);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 pb-24 relative"
    >
      {/* Sidebar Controls */}
      <div className="md:w-16 order-2 md:order-1">
        <div className="sticky top-24 flex md:flex-col gap-4">
          <button 
            onClick={onBack}
            className="w-14 h-14 bg-surface-container-lowest text-on-surface rounded-full flex items-center justify-center shadow-lg border border-outline-variant/10 hover:bg-surface-container-low transition-all"
            title="Go Back"
          >
            <ArrowLeft size={20} />
          </button>
          <button 
            className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-xl shadow-primary/20 hover:scale-110 active:scale-95 transition-all"
            title="Export to PDF"
          >
            <Download size={20} />
          </button>
          <button 
            className="w-14 h-14 bg-surface-container-lowest text-on-surface rounded-full flex items-center justify-center shadow-lg border border-outline-variant/10 hover:bg-surface-container-low transition-all"
            title="Share Link"
          >
            <LinkIcon size={20} />
          </button>
          <button 
            className="w-14 h-14 bg-surface-container-lowest text-on-surface rounded-full flex items-center justify-center shadow-lg border border-outline-variant/10 hover:bg-surface-container-low transition-all"
            title="Send Email"
          >
            <Mail size={20} />
          </button>
        </div>
      </div>

      {/* Main Document */}
      <div className="flex-1 order-1 md:order-2">
        <div className="bg-surface-container-lowest shadow-2xl rounded-3xl overflow-hidden border border-outline-variant/10 min-h-[1000px] flex flex-col">
          {/* Document Header */}
          <div className="p-10 md:p-16 flex flex-col md:flex-row justify-between items-start gap-12 bg-surface-container-low/30">
            <div className="space-y-6">
              <div className="text-3xl font-extrabold bg-gradient-to-br from-primary to-primary-container bg-clip-text text-transparent font-display tracking-tight">
                The Curator.
              </div>
              <div className="space-y-1 text-on-surface-variant text-sm leading-relaxed">
                <p className="font-bold text-on-surface text-base">Digital Curator Global Inc.</p>
                <p>1200 Avenue of the Americas</p>
                <p>New York, NY 10036</p>
                <p>United States</p>
                <p className="mt-4 font-bold text-xs uppercase tracking-widest opacity-60">VAT: US994855230</p>
              </div>
            </div>
            
            <div className="md:text-right space-y-6 flex-1 max-w-xs">
              <h2 className="text-6xl font-extrabold font-display tracking-tighter text-on-surface/5 uppercase select-none leading-none">INVOICE</h2>
              <div className="space-y-3">
                <div className="flex justify-between md:justify-end gap-12">
                  <span className="text-outline uppercase text-[10px] font-bold tracking-widest mt-1">Invoice Number</span>
                  <span className="font-display font-extrabold text-on-surface text-lg">{invoice.number}</span>
                </div>
                <div className="flex justify-between md:justify-end gap-12">
                  <span className="text-outline uppercase text-[10px] font-bold tracking-widest mt-1">Date Issued</span>
                  <span className="font-bold text-on-surface-variant">{new Date(invoice.issueDate).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between md:justify-end gap-12">
                  <span className="text-outline uppercase text-[10px] font-bold tracking-widest mt-1">Due Date</span>
                  <span className="font-bold text-on-surface-variant font-display">{new Date(invoice.dueDate).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="px-10 md:px-16 py-12 grid grid-cols-1 md:grid-cols-2 gap-12 border-t border-outline-variant/10">
            <div>
              <span className="text-outline uppercase text-[10px] font-bold tracking-widest mb-4 block">Bill To</span>
              <div className="space-y-1 text-on-surface-variant text-sm leading-relaxed">
                <p className="font-extrabold text-on-surface text-xl tracking-tight">{client?.name}</p>
                <p>Digital Solutions Dept.</p>
                <p>Main Street Avenue 501</p>
                <p>CA 94103, San Francisco</p>
              </div>
            </div>
            <div className="md:text-right">
              <span className="text-outline uppercase text-[10px] font-bold tracking-widest mb-4 block">Project Reference</span>
              <p className="text-on-surface font-extrabold text-lg tracking-tight">Q4 Brand Refresh - Phase 2</p>
            </div>
          </div>

          <div className="px-10 md:px-16 pb-12 flex-grow">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b-2 border-surface-container-high">
                  <th className="py-4 text-outline uppercase text-[10px] font-bold tracking-widest">Description</th>
                  <th className="py-4 text-outline uppercase text-[10px] font-bold tracking-widest text-center w-24">Qty</th>
                  <th className="py-4 text-outline uppercase text-[10px] font-bold tracking-widest text-right w-32">Rate</th>
                  <th className="py-4 text-outline uppercase text-[10px] font-bold tracking-widest text-right w-32">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant/10">
                {invoice.items.map(item => (
                  <tr key={item.id}>
                    <td className="py-8 pr-4">
                      <p className="font-extrabold text-on-surface text-lg tracking-tight">{item.description}</p>
                      <p className="text-xs text-on-surface-variant mt-1.5 font-medium">{item.details}</p>
                    </td>
                    <td className="py-8 text-center text-on-surface font-bold">{item.quantity}</td>
                    <td className="py-8 text-right text-on-surface font-bold">${item.price.toLocaleString()}</td>
                    <td className="py-8 text-right text-on-surface font-extrabold">${(item.quantity * item.price).toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Totals Section */}
          <div className="px-10 md:px-16 pb-16 flex justify-end">
            <div className="w-full md:w-80 space-y-4">
              <div className="flex justify-between items-center text-sm font-bold text-on-surface-variant">
                <span>Subtotal</span>
                <span>$10,750.00</span>
              </div>
              <div className="flex justify-between items-center text-sm font-bold text-on-surface-variant">
                <span>VAT (0%)</span>
                <span>$0.00</span>
              </div>
              <div className="pt-6 mt-6 border-t-2 border-outline-variant/20 flex justify-between items-center">
                <span className="font-extrabold text-on-surface uppercase text-xs tracking-widest">Total Amount</span>
                <span className="text-4xl font-display font-extrabold text-primary tracking-tighter">$10,750.00</span>
              </div>
            </div>
          </div>

          {/* Footer Details */}
          <div className="bg-surface-container-low p-10 md:p-16 border-t border-outline-variant/10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <span className="text-outline uppercase text-[10px] font-bold tracking-widest mb-3 block">Notes</span>
                <p className="text-xs text-on-surface-variant leading-relaxed font-medium italic">
                  Payment is due within 14 days. Please include the invoice number as reference in your transfer. Thank you for your continued partnership.
                </p>
              </div>
              <div>
                <span className="text-outline uppercase text-[10px] font-bold tracking-widest mb-3 block">Payment Details</span>
                <div className="text-xs text-on-surface-variant space-y-1.5 font-bold">
                  <p><span className="text-outline-variant font-medium mr-2">Bank:</span> Global Financial Partners</p>
                  <p><span className="text-outline-variant font-medium mr-2">IBAN:</span> US00 4588 3211 4455 0098</p>
                  <p><span className="text-outline-variant font-medium mr-2">SWIFT:</span> GFPUSNY</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
