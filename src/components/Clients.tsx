import React from 'react';
import { motion } from 'motion/react';
import { Search, UserPlus, FileText, MoreHorizontal, ArrowUpRight } from 'lucide-react';
import { DUMMY_CLIENTS } from '../constants.ts';

export function Clients() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2">Clients</h1>
          <p className="text-on-surface-variant font-medium">Manage your relationships and track global billing.</p>
        </div>
        <button className="flex items-center gap-2 px-6 py-3.5 bg-gradient-to-br from-primary to-primary-container text-white rounded-2xl font-bold shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
          <UserPlus size={18} />
          Add New Client
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 px-2">
        <div className="relative flex-grow">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={18} />
          <input 
            className="w-full pl-12 pr-4 py-4 bg-surface-container-low border-none rounded-2xl focus:bg-surface-container-lowest focus:ring-2 focus:ring-primary/20 transition-all text-on-surface font-medium placeholder:text-outline-variant outline-none" 
            placeholder="Search clients, companies, or IDs..." 
          />
        </div>
        <div className="flex gap-2 p-1 bg-surface-container-low rounded-2xl">
          <button className="px-6 py-3 bg-surface-container-lowest shadow-sm text-primary font-bold rounded-xl text-sm transition-all">All</button>
          <button className="px-6 py-3 text-on-surface-variant font-bold rounded-xl text-sm hover:bg-surface-container-high transition-all">Active</button>
          <button className="px-6 py-3 text-on-surface-variant font-bold rounded-xl text-sm hover:bg-surface-container-high transition-all">Inactive</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {DUMMY_CLIENTS.map((client, idx) => (
          <motion.div 
            key={client.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="group bg-surface-container-lowest p-6 rounded-[32px] transition-all hover:shadow-xl hover:shadow-primary/5 relative overflow-hidden border border-outline-variant/10"
          >
            <div className="absolute top-4 right-4">
              <span className={`text-[8px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${
                client.status === 'ACTIVE' ? 'bg-primary/5 text-primary' : 'bg-surface-container-high text-outline'
              }`}>
                {client.status}
              </span>
            </div>
            
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 rounded-2xl overflow-hidden bg-surface-container-high border border-outline-variant/10 shadow-inner">
                <img src={client.logo} alt={client.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-extrabold text-on-surface mb-0.5">{client.name}</h3>
                <p className="text-outline text-[10px] font-bold uppercase tracking-widest">{client.accountNumber}</p>
                
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] text-outline uppercase font-bold tracking-widest mb-1">Total Billed</p>
                    <p className="text-2xl font-display font-extrabold text-on-surface tracking-tighter">${client.totalBilled.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-outline uppercase font-bold tracking-widest mb-1">Outstanding</p>
                    <p className={`text-2xl font-display font-extrabold tracking-tighter ${client.outstanding > 0 ? 'text-primary' : 'text-on-surface-variant'}`}>
                      ${client.outstanding.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {client.latestInvoice && (
              <div className="mt-6 pt-6 border-t border-outline-variant/10 border-dashed">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest flex items-center gap-1">
                    <FileText size={12} />
                    Latest Invoice: {client.latestInvoice.id}
                  </span>
                  <span className="text-[10px] font-bold text-outline uppercase tracking-widest">
                    {new Date(client.latestInvoice.date).toLocaleDateString()}
                  </span>
                </div>
                <div className="bg-surface-container-low p-3 rounded-xl flex justify-between items-center group-hover:bg-primary/5 transition-all">
                  <span className="text-sm font-bold text-on-surface">{client.latestInvoice.description}</span>
                  <div className="flex items-center gap-2">
                    <span className="font-extrabold text-on-surface">${client.latestInvoice.amount.toLocaleString()}</span>
                    <button className="p-1 hover:text-primary transition-colors">
                      <MoreHorizontal size={14} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        ))}
      </div>

      <div className="mt-12 flex justify-center pb-12">
        <button className="px-8 py-3 bg-surface-container-low text-on-surface font-extrabold text-sm uppercase tracking-widest rounded-xl hover:bg-surface-container-high transition-all active:scale-95">
          Load More Clients
        </button>
      </div>
    </motion.div>
  );
}
