"use client";

import { useState } from "react";
import { registerAction } from "./actions";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Package, User, Mail, Lock, Zap } from "lucide-react";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const res = await registerAction(formData);
    if (!res.success) {
      toast.error(res.message || "Kayıt başarısız.");
      setLoading(false);
    } else {
      toast.success("Kayıt başarılı! Giriş yapabilirsiniz.");
      router.push("/login");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-100 rounded-full blur-[120px] -mr-48 -mt-48 opacity-40" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-100 rounded-full blur-[120px] -ml-48 -mb-48 opacity-40" />
      
      <div className="max-w-md w-full animate-slide-up relative z-10">
        <div className="dashboard-card !p-12 space-y-10 border-none shadow-[0_40px_100px_-20px_rgba(15,23,42,0.1)]">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-600 rounded-[2rem] text-white shadow-2xl shadow-emerald-500/40 mb-2 rotate-[5deg]">
               <Package size={40} />
            </div>
            <div className="space-y-1">
              <h2 className="text-4xl font-black text-slate-800 tracking-tighter uppercase">Kayıt Ol</h2>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Yeni Hesap Oluştur</p>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block ml-1">İsim Soyisim</label>
                <div className="relative group">
                   <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-600 transition" size={20} />
                   <input
                     name="name"
                     type="text"
                     required
                     className="input-field pl-14"
                     placeholder="Adınız Soyadınız"
                   />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block ml-1">E-posta Adresi</label>
                <div className="relative group">
                   <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-600 transition" size={20} />
                   <input
                     name="email"
                     type="email"
                     required
                     className="input-field pl-14"
                     placeholder="eposta@adres.com"
                   />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block ml-1">Şifre</label>
                <div className="relative group">
                   <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-emerald-600 transition" size={20} />
                   <input
                     name="password"
                     type="password"
                     required
                     className="input-field pl-14"
                     placeholder="******"
                   />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-16 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-2xl transition-all active:scale-95 disabled:opacity-50 shadow-xl shadow-emerald-500/20 uppercase tracking-widest flex items-center justify-center gap-3 relative overflow-hidden group/btn"
            >
              <span className="relative z-10 flex items-center gap-2">
                 {loading ? "Hesap Oluşturuluyor..." : <><Zap size={18} /> HESABI OLUŞTUR</>}
              </span>
            </button>
          </form>

          <div className="pt-6 border-t border-slate-50 text-center">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              Zaten hesabınız var mı? 
              <Link href="/login" className="text-emerald-600 font-black ml-2 hover:underline">GİRİŞ YAPIN</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
