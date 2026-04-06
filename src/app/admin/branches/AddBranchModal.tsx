"use client";

import { useState } from "react";
import { Plus, X, Building2, MapPin } from "lucide-react";
import { createBranch } from "./actions";
import toast from "react-hot-toast";

export default function AddBranchModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const res = await createBranch(formData);
    
    if (res.success) {
      toast.success("Şube başarıyla eklendi.");
      setIsOpen(false);
      (e.target as HTMLFormElement).reset();
    } else {
      toast.error(res.message);
    }
    setLoading(false);
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="btn-primary h-10 px-4 flex items-center justify-center gap-2 shadow-lg shadow-primary-500/20 active:scale-95 transition-all"
      >
        <Plus size={18} />
        <span>Yeni Şube</span>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white shadow-lg shadow-primary-500/30">
                   <Building2 size={20} />
                </div>
                <h3 className="text-xl font-black text-slate-800 tracking-tight">Yeni Şube Ekle</h3>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white rounded-xl transition text-slate-400 hover:text-slate-600"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5 block ml-1">Şube Adı</label>
                  <div className="relative">
                    <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <input
                      name="name"
                      type="text"
                      required
                      placeholder="Örn: İstanbul Kadıköy Şubesi"
                      className="w-full h-14 pl-12 pr-4 bg-slate-50 border-none ring-1 ring-slate-100 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-slate-800 font-bold placeholder:text-slate-300"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1.5 block ml-1">Şehir</label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                    <input
                      name="city"
                      type="text"
                      required
                      placeholder="Örn: İstanbul"
                      className="w-full h-14 pl-12 pr-4 bg-slate-50 border-none ring-1 ring-slate-100 rounded-2xl focus:ring-2 focus:ring-primary-500 outline-none transition-all text-slate-800 font-bold placeholder:text-slate-300"
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex-1 h-14 bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold rounded-2xl transition-all uppercase tracking-widest text-xs"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-[2] h-14 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-2xl shadow-xl shadow-primary-500/20 active:scale-95 transition-all text-sm disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {loading ? "Ekleniyor..." : <><Plus size={20} /> Şubeyi Kaydet</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
