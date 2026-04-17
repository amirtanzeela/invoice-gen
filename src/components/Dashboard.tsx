import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Clock, AlertCircle, ChevronRight, PlusCircle, UserPlus, ArrowUpRight } from 'lucide-react';
import { DUMMY_INVOICES, DUMMY_CLIENTS } from '../constants.ts';

interface DashboardProps {
  onNewInvoice: () => void;
  onAddClient: () => void;
  onViewInvoice: (id: string) => void;
}

export function Dashboard({ onNewInvoice, onAddClient, onViewInvoice }: DashboardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Revenue Card */}
        <div className="lg:col-span-2 bg-surface-container-lowest rounded-[32px] p-8 shadow-sm border border-outline-variant/10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -mr-32 -mt-32 blur-3xl" />
          <div className="relative z-10">
            <header className="flex justify-between items-start mb-10">
              <div>
                <h2 className="text-on-surface-variant font-bold tracking-tight text-xs uppercase mb-1">Total Revenue</h2>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-extrabold text-on-surface tracking-tighter">$142,850.00</span>
                  <span className="text-primary font-bold text-xs bg-primary/5 px-2 py-1 rounded-lg flex items-center gap-1">
                    <ArrowUpRight size={12} />
                    +12.5%
                  </span>
                </div>
              </div>
              <div className="flex gap-2 p-1 bg-surface-container-low rounded-full">
                <button className="px-4 py-1.5 text-[10px] font-bold rounded-full transition-all">MONTHLY</button>
                <button className="px-4 py-1.5 bg-surface-container-lowest shadow-sm text-[10px] font-bold rounded-full">YEARLY</button>
              </div>
            </header>

            {/* Mock Chart */}
            <div className="w-full h-48 flex items-end justify-between gap-2 px-2">
              {[40, 60, 55, 85, 70, 95].map((height, i) => (
                <div key={i} className="w-full bg-surface-container-low rounded-t-xl h-full relative group">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ delay: i * 0.1, duration: 1 }}
                    className="absolute bottom-0 w-full bg-gradient-to-t from-primary to-primary-container rounded-t-xl" 
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-4 px-2">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map(month => (
                <span key={month} className="text-[10px] font-bold text-outline uppercase tracking-widest">{month}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Tonal Status Cards */}
        <div className="flex flex-col gap-6">
          <div className="flex-1 bg-primary/5 border border-primary/10 rounded-[28px] p-6 flex flex-col justify-between">
            <CheckCircle2 className="text-primary mb-3" size={24} />
            <div>
              <p className="text-on-surface-variant font-bold text-xs uppercase tracking-wider">Paid Invoices</p>
              <p className="text-3xl font-extrabold text-on-surface">$98,420</p>
            </div>
          </div>
          <div className="flex-1 bg-surface-container-low rounded-[28px] p-6 flex flex-col justify-between">
            <Clock className="text-outline mb-3" size={24} />
            <div>
              <p className="text-on-surface-variant font-bold text-xs uppercase tracking-wider">Pending</p>
              <p className="text-3xl font-extrabold text-on-surface">$34,100</p>
            </div>
          </div>
          <div className="flex-1 bg-error/5 border border-error/10 rounded-[28px] p-6 flex flex-col justify-between">
            <AlertCircle className="text-error mb-3" size={24} />
            <div>
              <p className="text-error font-bold text-xs uppercase tracking-wider">Overdue</p>
              <p className="text-3xl font-extrabold text-error">$10,330</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Recent Invoices List */}
        <div className="lg:col-span-3">
          <header className="flex justify-between items-center mb-6 px-2">
            <h3 className="text-xl font-extrabold text-on-surface">Recent Invoices</h3>
            <button className="text-sm font-bold text-primary hover:underline transition-all">View All Activity</button>
          </header>
          <div className="space-y-4">
            {DUMMY_INVOICES.map((invoice) => {
              const client = DUMMY_CLIENTS.find(c => c.id === invoice.clientId);
              return (
                <motion.div 
                  key={invoice.id}
                  whileHover={{ x: 4 }}
                  onClick={() => onViewInvoice(invoice.id)}
                  className="group bg-surface-container-lowest p-5 rounded-2xl flex items-center justify-between hover:bg-surface-container-low transition-all duration-300 cursor-pointer border border-outline-variant/10"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-surface-container-high rounded-full flex items-center justify-center font-bold text-primary">
                      {client?.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <h4 className="font-bold text-on-surface">{client?.name}</h4>
                      <p className="text-[10px] text-outline font-bold uppercase tracking-wider">
                        {invoice.number} • {new Date(invoice.issueDate).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-8">
                    <div>
                      <p className="font-extrabold text-on-surface">
                        ${invoice.items.reduce((acc, item) => acc + (item.price * item.quantity), 0).toLocaleString()}
                      </p>
                      <span className={`inline-block px-2 py-0.5 text-[8px] font-bold rounded-full uppercase ${
                        invoice.status === 'PAID' ? 'bg-primary/10 text-primary' : 
                        invoice.status === 'PENDING' ? 'bg-surface-container-high text-on-surface-variant' : 
                        'bg-error/10 text-error'
                      }`}>
                        {invoice.status}
                      </span>
                    </div>
                    <ChevronRight className="text-outline opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions & Deadlines */}
        <div className="space-y-6">
          <div className="bg-primary bg-gradient-to-br from-primary to-primary-container p-6 rounded-[32px] shadow-lg shadow-primary/20">
            <h4 className="text-white font-bold mb-4 flex items-center gap-2">
              Quick Actions
            </h4>
            <div className="space-y-3">
              <button 
                onClick={onNewInvoice}
                className="w-full bg-white/10 hover:bg-white/20 transition-all text-white text-sm font-bold py-3 px-4 rounded-xl flex items-center gap-3 active:scale-95"
              >
                <PlusCircle size={18} />
                Create New Invoice
              </button>
              <button 
                onClick={onAddClient}
                className="w-full bg-white/10 hover:bg-white/20 transition-all text-white text-sm font-bold py-3 px-4 rounded-xl flex items-center gap-3 active:scale-95"
              >
                <UserPlus size={18} />
                Add Client
              </button>
            </div>
          </div>

          <div className="bg-surface-container-low p-6 rounded-[32px]">
            <h4 className="text-on-surface font-extrabold text-xs uppercase tracking-widest mb-6">Upcoming Deadlines</h4>
            <div className="space-y-5">
              {[
                { name: 'Velocity Inc.', due: '2 days', amount: 3400, color: 'bg-error' },
                { name: 'Zenith Design', due: '5 days', amount: 1200, color: 'bg-primary' },
              ].map(deadline => (
                <div key={deadline.name} className="flex gap-4">
                  <div className={`w-1.5 h-10 ${deadline.color} rounded-full`} />
                  <div>
                    <p className="text-xs font-bold text-on-surface">{deadline.name}</p>
                    <p className="text-[10px] font-bold text-outline-variant uppercase tracking-wider">
                      Due in {deadline.due} • ${deadline.amount.toLocaleString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
