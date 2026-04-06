"use client";

import { useState } from "react";
import { setupDemoData } from "./actions";
import { Loader2, CheckCircle2 } from "lucide-react";

export default function SetupClient() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [status, setStatus] = useState("");

  const handleSetup = async () => {
    setLoading(true);
    setStatus("Şubeler ve kullanıcılar oluşturuluyor...");
    try {
      const res = await setupDemoData();
      if (res.success) {
        setSuccess(true);
        setStatus("Veriler başarıyla oluşturuldu.");
      } else {
        setStatus("Hata: " + res.message);
      }
    } catch (e) {
      setStatus("Bir hata oluştu.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col items-center space-y-8 animate-fade-in pt-4">
        <div className="w-24 h-24 bg-emerald-100 rounded-[2.5rem] flex items-center justify-center text-emerald-600 shadow-xl shadow-emerald-500/10">
          <CheckCircle2 size={48} className="animate-in zoom-in-50 duration-500" />
        </div>
        
        <div className="text-center space-y-2">
            <h3 className="text-2xl font-black text-slate-800 tracking-tighter uppercase whitespace-nowrap">SİSTEM HAZIR!</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-relaxed">
                Tüm demo verileri ve Furkan admin hesabı <br/>başarıyla oluşturuldu.
            </p>
        </div>

        <div className="flex flex-col gap-3 w-full">
            <a href="/login?email=furkan@admin.com&password=admin123" 
               className="btn-primary h-14 flex items-center justify-center gap-3 active:scale-95 shadow-2xl">
               <span className="relative z-10">ADMIN GİRİŞİ YAP</span>
            </a>
            <a href="/login" 
               className="btn-secondary h-14 flex items-center justify-center gap-3 border-none bg-slate-100/50 hover:bg-slate-100 shadow-none">
               GİRİŞ EKRANINA DÖN
            </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <button
        onClick={handleSetup}
        disabled={loading}
        className="w-full btn-primary h-16 flex items-center justify-center gap-3 relative overflow-hidden group/btn"
      >
        <div className="absolute inset-0 bg-primary-700 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
        <span className="relative z-10 flex items-center gap-2">
           {loading ? (
             <>
               <Loader2 className="animate-spin" />
               HAZIRLANIYOR...
             </>
           ) : (
             "DEMO VERİLERİNİ OLUŞTUR"
           )}
        </span>
      </button>
      {status && (
        <p className={`text-sm text-center font-medium ${success ? 'text-green-600' : loading ? 'text-primary-600' : 'text-red-600'}`}>
            {status}
        </p>
      )}
    </div>
  );
}
