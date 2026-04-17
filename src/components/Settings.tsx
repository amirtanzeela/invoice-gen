import React from 'react';
import { motion } from 'motion/react';
import { Building2, Palette, Languages, ReceiptText, Sun, Moon, Save, ChevronDown, Edit3, PlusCircle } from 'lucide-react';

export function Settings() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-6xl mx-auto space-y-12 pb-24"
    >
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-2">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight text-on-surface">Preferences</h2>
          <p className="text-on-surface-variant mt-1 font-medium">Refine your digital workspace and brand identity.</p>
        </div>
        <div className="flex items-center gap-2 bg-surface-container-low p-1.5 rounded-full w-fit border border-outline-variant/10 shadow-sm">
          <button className="flex items-center gap-2 px-6 py-2 rounded-full bg-surface-container-lowest shadow-sm text-primary font-bold text-xs uppercase tracking-widest transition-all">
            <Sun size={16} />
            Light
          </button>
          <button className="flex items-center gap-2 px-6 py-2 rounded-full text-outline hover:text-on-surface transition-all font-bold text-xs uppercase tracking-widest">
            <Moon size={16} />
            Dark
          </button>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Company Profile */}
        <div className="bg-surface-container-lowest p-8 rounded-[40px] border border-outline-variant/10 shadow-sm space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
              <Building2 size={24} />
            </div>
            <h3 className="text-xl font-extrabold">Company Profile</h3>
          </div>
          <div className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-outline">Legal Entity Name</label>
              <input className="w-full bg-surface-container-low border-none rounded-2xl px-5 py-4 font-bold text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none" defaultValue="The Curator Studio Ltd." />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-outline">Contact Email</label>
              <input className="w-full bg-surface-container-low border-none rounded-2xl px-5 py-4 font-bold text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none" defaultValue="billing@curator.design" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-outline">Registered Office</label>
              <textarea className="w-full bg-surface-container-low border-none rounded-2xl px-5 py-4 font-bold text-sm focus:ring-2 focus:ring-primary/20 transition-all outline-none h-32 resize-none" defaultValue="77 Editorial Way, Creative Quarter, London, EC1 2AB" />
            </div>
          </div>
        </div>

        {/* Design & Branding */}
        <div className="bg-surface-container-lowest p-8 rounded-[40px] border border-outline-variant/10 shadow-sm space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
              <Palette size={24} />
            </div>
            <h3 className="text-xl font-extrabold">Design & Branding</h3>
          </div>
          <div className="space-y-8">
            <div className="space-y-4">
              <label className="text-[10px] font-bold uppercase tracking-widest text-outline">Primary Brand Color</label>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 rounded-full bg-primary shadow-inner border-4 border-surface" />
                <div className="flex-1">
                  <input className="w-full bg-surface-container-low border-none rounded-2xl px-5 py-4 text-sm font-mono font-bold uppercase outline-none" defaultValue="#002FBB" />
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <label className="text-[10px] font-bold uppercase tracking-widest text-outline">Typography Style</label>
              <div className="grid grid-cols-2 gap-4">
                <button className="p-5 rounded-2xl border-4 border-primary bg-primary/5 text-primary text-left transition-all">
                  <p className="text-xl font-display font-extrabold tracking-tight">Manrope</p>
                  <p className="text-[9px] uppercase font-bold tracking-widest opacity-60">Editorial Modern</p>
                </button>
                <button className="p-5 rounded-2xl border-4 border-transparent bg-surface-container-low text-on-surface-variant text-left hover:bg-surface-container-high transition-all">
                  <p className="text-xl font-serif italic">Playfair</p>
                  <p className="text-[9px] uppercase font-bold tracking-widest opacity-60">Classic Premium</p>
                </button>
              </div>
            </div>
            <div className="space-y-4">
              <label className="text-[10px] font-bold uppercase tracking-widest text-outline">Logo Display</label>
              <div className="h-32 rounded-3xl border-2 border-dashed border-outline-variant/30 flex items-center justify-center bg-surface-container-low group hover:bg-surface-container-high transition-all cursor-pointer">
                <div className="flex flex-col items-center gap-2">
                   <div className="p-3 bg-surface-container-lowest rounded-full shadow-sm text-outline group-hover:text-primary transition-colors">
                     <span className="font-bold">UP</span>
                   </div>
                   <span className="text-[10px] font-bold uppercase tracking-widest text-outline">Upload SVG/PNG</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Regional Settings */}
        <div className="bg-surface-container-lowest p-8 rounded-[40px] border border-outline-variant/10 shadow-sm space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary">
              <Languages size={24} />
            </div>
            <h3 className="text-xl font-extrabold">Regional Settings</h3>
          </div>
          <div className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-bold uppercase tracking-widest text-outline">Default Currency</label>
              <div className="relative">
                <select className="w-full bg-surface-container-low border-none rounded-2xl px-5 py-4 appearance-none focus:ring-2 focus:ring-primary/20 font-bold text-sm">
                  <option>USD - United States Dollar</option>
                  <option selected>GBP - British Pound Sterling</option>
                  <option>EUR - Euro</option>
                </select>
                <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-outline pointer-events-none" size={20} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-outline">Date Format</label>
                <div className="relative">
                  <select className="w-full bg-surface-container-low border-none rounded-2xl px-5 py-4 appearance-none focus:ring-2 focus:ring-primary/20 font-bold text-sm">
                    <option>MM/DD/YYYY</option>
                    <option selected>DD/MM/YYYY</option>
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-outline pointer-events-none" size={20} />
                </div>
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-bold uppercase tracking-widest text-outline">Timezone</label>
                <div className="relative">
                  <select className="w-full bg-surface-container-low border-none rounded-2xl px-5 py-4 appearance-none focus:ring-2 focus:ring-primary/20 font-bold text-sm">
                    <option selected>GMT+0 (London)</option>
                    <option>EST (New York)</option>
                  </select>
                  <ChevronDown className="absolute right-5 top-1/2 -translate-y-1/2 text-outline pointer-events-none" size={20} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tax Rules */}
        <div className="bg-surface-container-lowest p-8 rounded-[40px] border border-outline-variant/10 shadow-sm space-y-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-error/5 flex items-center justify-center text-error">
              <ReceiptText size={24} />
            </div>
            <h3 className="text-xl font-extrabold">Tax Rules</h3>
          </div>
          <div className="space-y-6">
            <div className="flex items-center justify-between p-5 bg-surface-container-low rounded-3xl group border border-transparent hover:border-primary/5 transition-all">
              <div>
                <p className="font-extrabold text-sm">Value Added Tax (VAT)</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">Standard UK Rate</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-mono font-bold text-primary text-xl tracking-tighter">20.00%</span>
                <button className="p-2.5 bg-surface-container-lowest rounded-full shadow-sm text-outline hover:text-primary transition-all active:scale-90">
                  <Edit3 size={16} />
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between p-5 bg-surface-container-low/60 rounded-3xl opacity-60 grayscale filter">
              <div>
                <p className="font-extrabold text-sm">GST Configuration</p>
                <p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/60">Australian Operations</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-bold text-outline text-xs uppercase tracking-widest">Inactive</span>
                <button className="p-2.5 bg-surface-container-lowest rounded-full shadow-sm text-outline">
                  <PlusCircle size={16} />
                </button>
              </div>
            </div>
          </div>
          <button className="w-full flex items-center justify-center gap-3 py-4 bg-primary bg-gradient-to-br from-primary to-primary-container text-white rounded-2xl font-extrabold text-sm uppercase tracking-widest shadow-xl shadow-primary/20 transition-all hover:scale-[1.02] active:scale-95">
             <Save size={18} />
             Save All Changes
          </button>
        </div>
      </div>
    </motion.div>
  );
}
