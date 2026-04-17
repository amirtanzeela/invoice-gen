import React from 'react';
import { motion } from 'motion/react';
import { FileText, ChevronRight, PlusCircle, Search, Filter } from 'lucide-react';
import { DUMMY_INVOICES, DUMMY_CLIENTS } from '../constants.ts';

interface InvoicesProps {
  onViewInvoice: (id: string) => void;
  onNewInvoice: () => void;
}

export function Invoices({ onViewInvoice, onNewInvoice }: InvoicesProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-8 pb-20"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2">Invoices</h1>
          <p className="text-on-surface-variant font-medium">Browse, filter, and manage your billing history.</p>
        </div>
        <button 
          onClick={onNewInvoice}
          className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-br from-primary to-primary-container text-white rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
        >
          <PlusCircle size={18} />
          Create Invoice
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 px-2">
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={18} />
          <input 
            className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-2xl focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 transition-all text-on-surface font-medium placeholder:text-outline-variant outline-none" 
            placeholder="Search by invoice number or client..." 
          />
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-6 py-4 bg-surface-container-low text-on-surface font-bold rounded-2xl hover:bg-surface-container-high transition-all">
            <Filter size={18} />
            Filters
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {DUMMY_INVOICES.map((invoice, idx) => {
          const client = DUMMY_CLIENTS.find(c => c.id === invoice.clientId);
          const total = invoice.items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
          
          return (
            <motion.div 
              key={invoice.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.05 }}
              onClick={() => onViewInvoice(invoice.id)}
              className="group bg-surface-container-lowest p-6 rounded-[28px] flex items-center justify-between hover:bg-surface-container-low transition-all duration-300 cursor-pointer border border-outline-variant/10 shadow-sm"
            >
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center text-primary relative">
                  <FileText size={24} />
                  <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-surface ${
                    invoice.status === 'PAID' ? 'bg-primary' : 
                    invoice.status === 'PENDING' ? 'bg-outline-variant' : 
                    'bg-error'
                  }`} />
                </div>
                <div>
                  <h4 className="font-extrabold text-on-surface text-lg tracking-tight">{client?.name}</h4>
                  <p className="text-[10px] font-bold text-outline uppercase tracking-widest mt-1">
                    {invoice.number} • Issued on {new Date(invoice.issueDate).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-12">
                <div className="hidden md:block">
                  <p className="text-[10px] font-bold text-outline-variant uppercase tracking-widest mb-1">Due Date</p>
                  <p className="text-xs font-bold text-on-surface">{new Date(invoice.dueDate).toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-display font-extrabold text-on-surface tracking-tighter">${total.toLocaleString()}</p>
                  <span className={`inline-block px-2.5 py-1 text-[8px] font-bold rounded-full uppercase ${
                    invoice.status === 'PAID' ? 'bg-primary/10 text-primary' : 
                    invoice.status === 'PENDING' ? 'bg-surface-container-high text-on-surface-variant' : 
                    'bg-error/10 text-error'
                  }`}>
                    {invoice.status}
                  </span>
                </div>
                <ChevronRight className="text-outline-variant group-hover:text-primary transition-all group-hover:translate-x-1" size={24} />
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
