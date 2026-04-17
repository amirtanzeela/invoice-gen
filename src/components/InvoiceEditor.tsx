import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Upload, Plus, Trash2, Search, UserPlus, Globe, DollarSign } from 'lucide-react';
import { DUMMY_CLIENTS } from '../constants.ts';
import { InvoiceItem } from '../types.ts';

export function InvoiceEditor() {
  const [items, setItems] = useState<InvoiceItem[]>([
    { id: '1', description: 'Premium Branding Package - Phase 1', details: 'Visual identity and strategy', quantity: 1, price: 2500 }
  ]);

  const addItem = () => {
    setItems([...items, { id: Math.random().toString(), description: '', quantity: 0, price: 0 }]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="max-w-5xl mx-auto space-y-12 pb-24"
    >
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Branding Upload */}
        <div className="md:col-span-4 aspect-video rounded-3xl bg-surface-container-low border-2 border-dashed border-outline-variant/30 flex flex-col items-center justify-center gap-3 group hover:bg-surface-container-high transition-all cursor-pointer">
          <Upload className="text-outline group-hover:text-primary transition-colors" size={32} />
          <p className="font-bold text-xs uppercase tracking-widest text-outline">Upload Logo</p>
          <p className="text-[10px] text-outline-variant font-bold">Recommended: 400x400px PNG</p>
        </div>

        {/* Invoice Meta */}
        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/10">
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-outline mb-1.5">Invoice Number</label>
              <input 
                className="w-full bg-surface-container-low rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                defaultValue="INV-2024-001"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-outline mb-1.5">Issue Date</label>
                <input type="date" className="w-full bg-surface-container-low rounded-xl px-4 py-3 text-xs font-bold focus:ring-2 focus:ring-primary/20 outline-none" />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-outline mb-1.5">Due Date</label>
                <input type="date" className="w-full bg-surface-container-low rounded-xl px-4 py-3 text-xs font-bold focus:ring-2 focus:ring-primary/20 outline-none" />
              </div>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-outline mb-1.5">Currency</label>
              <div className="relative group">
                <select className="w-full bg-surface-container-low rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-primary/20 outline-none appearance-none">
                  <option>USD - US Dollar</option>
                  <option>GBP - British Pound</option>
                  <option>EUR - Euro</option>
                </select>
                <DollarSign className="absolute right-4 top-1/2 -translate-y-1/2 text-outline" size={16} />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-widest text-outline mb-1.5">Language</label>
              <div className="relative">
                <select className="w-full bg-surface-container-low rounded-xl px-4 py-3 text-sm font-bold focus:ring-2 focus:ring-primary/20 outline-none appearance-none">
                  <option>English (US)</option>
                  <option>French (FR)</option>
                  <option>Spanish (ES)</option>
                </select>
                <Globe className="absolute right-4 top-1/2 -translate-y-1/2 text-outline" size={16} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bill To & From */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-surface-container-low p-8 rounded-3xl space-y-6">
          <h3 className="text-xl font-bold">From</h3>
          <div className="space-y-4">
            <input 
              className="w-full bg-surface-container-lowest rounded-xl px-4 py-3 text-sm font-bold outline-none border border-transparent focus:border-primary/20 transition-all"
              placeholder="Your Company Name"
            />
            <textarea 
              className="w-full bg-surface-container-lowest rounded-xl px-4 py-3 text-sm font-medium outline-none border border-transparent focus:border-primary/20 transition-all h-24 resize-none"
              placeholder="Address, City, Country"
            />
          </div>
        </div>

        <div className="bg-surface-container-low p-8 rounded-3xl space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold">Bill To</h3>
            <button className="text-primary text-[10px] font-bold uppercase tracking-widest flex items-center gap-1 hover:underline">
              <UserPlus size={14} /> New Client
            </button>
          </div>
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={16} />
              <input 
                className="w-full bg-surface-container-lowest rounded-xl pl-12 pr-4 py-3 text-sm font-medium outline-none border border-transparent focus:border-primary/20 transition-all"
                placeholder="Search existing clients..."
              />
            </div>
            <div className="bg-surface-container-lowest p-4 rounded-2xl flex items-center gap-4 border border-outline-variant/10 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-primary/5 flex items-center justify-center text-primary font-bold">GC</div>
              <div>
                <p className="text-sm font-bold">Global Connect Ltd.</p>
                <p className="text-xs text-outline font-medium">finance@globalconnect.com</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Line Items */}
      <section className="bg-surface-container-lowest rounded-[40px] p-8 shadow-sm border border-outline-variant/10 overflow-x-hidden">
        <div className="grid grid-cols-12 gap-4 mb-8 px-4">
          <div className="col-span-6 text-[10px] font-bold uppercase tracking-widest text-outline">Description</div>
          <div className="col-span-2 text-[10px] font-bold uppercase tracking-widest text-outline text-center">Qty</div>
          <div className="col-span-2 text-[10px] font-bold uppercase tracking-widest text-outline text-right">Price</div>
          <div className="col-span-2 text-[10px] font-bold uppercase tracking-widest text-outline text-right">Total</div>
        </div>

        <div className="space-y-4">
          {items.map((item, idx) => (
            <motion.div 
              key={item.id}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="grid grid-cols-12 gap-4 p-4 items-center bg-surface-container-low rounded-2xl group border border-transparent hover:border-primary/10 transition-all"
            >
              <div className="col-span-6 flex flex-col gap-1">
                <input 
                  className="bg-transparent text-sm font-bold outline-none"
                  value={item.description}
                  onChange={(e) => {
                    const newItems = [...items];
                    newItems[idx].description = e.target.value;
                    setItems(newItems);
                  }}
                  placeholder="Item name"
                />
                <input 
                  className="bg-transparent text-[10px] font-bold text-outline-variant uppercase outline-none"
                  value={item.details || ''}
                  onChange={(e) => {
                    const newItems = [...items];
                    newItems[idx].details = e.target.value;
                    setItems(newItems);
                  }}
                  placeholder="Add details..."
                />
              </div>
              <div className="col-span-2">
                <input 
                  type="number"
                  className="w-full bg-surface-container-lowest rounded-xl border-none text-center text-sm font-bold py-2 outline-none focus:ring-2 focus:ring-primary/10"
                  value={item.quantity}
                  onChange={(e) => {
                    const newItems = [...items];
                    newItems[idx].quantity = parseInt(e.target.value) || 0;
                    setItems(newItems);
                  }}
                />
              </div>
              <div className="col-span-2">
                <input 
                  className="bg-transparent text-right text-sm font-bold outline-none pr-4"
                  value={item.price}
                  onChange={(e) => {
                    const newItems = [...items];
                    newItems[idx].price = parseFloat(e.target.value) || 0;
                    setItems(newItems);
                  }}
                />
              </div>
              <div className="col-span-2 flex items-center justify-end gap-3 font-display">
                <span className="text-sm font-extrabold">${(item.quantity * item.price).toLocaleString()}</span>
                <button 
                  onClick={() => removeItem(item.id)}
                  className="p-2 text-outline hover:text-error hover:bg-error/5 rounded-full opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        <button 
          onClick={addItem}
          className="mt-8 w-full py-4 border-2 border-dashed border-outline-variant/30 rounded-2xl flex items-center justify-center gap-3 text-primary font-bold text-sm uppercase tracking-widest hover:bg-primary/5 transition-all"
        >
          <Plus size={18} /> Add New Item
        </button>
      </section>

      {/* Totals Section */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-7 bg-surface-container-low p-8 rounded-[32px] space-y-8">
          <h3 className="text-xl font-bold">Adjustments</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-outline">Tax Type</label>
              <select className="w-full bg-surface-container-lowest rounded-xl px-4 py-3 text-sm font-bold outline-none border border-transparent focus:border-primary/20 transition-all">
                <option>VAT (20%)</option>
                <option>GST (10%)</option>
                <option>Sales Tax (8%)</option>
                <option>No Tax</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-outline">Discount (%)</label>
              <input 
                type="number"
                className="w-full bg-surface-container-lowest rounded-xl px-4 py-3 text-sm font-bold outline-none"
                placeholder="0"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-outline">Notes</label>
            <textarea 
              className="w-full bg-surface-container-lowest rounded-xl px-4 py-3 text-sm font-medium outline-none min-h-[120px] resize-none"
              placeholder="Payment is due within 30 days."
            />
          </div>
        </div>

        <div className="md:col-span-5 flex flex-col justify-end gap-6 py-4 px-2">
          <div className="space-y-4">
            <div className="flex justify-between items-center py-2 border-b border-outline-variant/10 text-on-surface-variant font-bold text-xs uppercase tracking-wider">
              <span>Subtotal</span>
              <span className="text-on-surface text-sm">$2,500.00</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-outline-variant/10 text-on-surface-variant font-bold text-xs uppercase tracking-wider">
              <span>VAT (20%)</span>
              <span className="text-on-surface text-sm">$500.00</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-outline-variant/10 text-on-surface-variant font-bold text-xs uppercase tracking-wider">
              <span>Discount</span>
              <span className="text-error text-sm">-$0.00</span>
            </div>
          </div>
          
          <div className="flex justify-between items-end pt-4">
            <span className="font-display text-2xl font-extrabold uppercase tracking-tight">Grand Total</span>
            <div className="text-right">
              <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">USD</p>
              <p className="font-display text-5xl font-extrabold bg-gradient-to-br from-primary to-primary-container bg-clip-text text-transparent tracking-tighter">
                $3,000.00
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Action Bar */}
      <div className="fixed bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 w-full max-w-lg px-6 z-50">
        <div className="bg-surface-container-low/80 backdrop-blur-2xl p-4 rounded-3xl border border-outline-variant/20 shadow-2xl flex gap-3">
          <button className="flex-1 bg-surface-container-lowest hover:bg-surface-container-high text-on-surface py-3 rounded-2xl font-bold text-sm tracking-tight transition-all active:scale-95 border border-outline-variant/10">
            Preview
          </button>
          <button className="flex-2 bg-gradient-to-br from-primary to-primary-container text-white py-3 px-8 rounded-2xl font-extrabold text-sm tracking-tight shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95">
            Save Invoice
          </button>
        </div>
      </div>
    </motion.div>
  );
}
