"use client";

import { useState, Suspense } from "react";
import { loginAction } from "./actions";
import { useSearchParams, useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Package, Lock, Mail, ChevronRight, Zap } from "lucide-react";
import Link from "next/link";

function LoginContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const initialEmail = searchParams.get("email") || "";
  const initialPassword = searchParams.get("password") || "";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const res = await loginAction(formData);
    if (!res.success) {
      toast.error(res.message || "Giriş başarısız.");
      setLoading(false);
    } else {
      toast.success("Giriş başarılı!");
      router.push(res.redirectTo || "/");
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-100 rounded-full blur-[120px] -mr-48 -mt-48 opacity-50" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-100 rounded-full blur-[120px] -ml-48 -mb-48 opacity-50" />
      
      <div className="max-w-md w-full animate-slide-up relative z-10">
        <div className="dashboard-card !p-12 space-y-10 border-none shadow-[0_40px_100px_-20px_rgba(15,23,42,0.1)]">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-600 rounded-[2rem] text-white shadow-2xl shadow-primary-500/40 mb-2 rotate-[-5deg]">
               <Package size={40} />
            </div>
            <div className="space-y-1">
              <h2 className="text-4xl font-black text-slate-800 tracking-tighter uppercase">Giriş Yap</h2>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Kargo Takip Otomasyonu</p>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block ml-1">E-posta Adresi</label>
                <div className="relative group">
                   <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary-600 transition" size={20} />
                   <input
                     name="email"
                     type="email"
                     defaultValue={initialEmail}
                     required
                     className="input-field pl-14"
                     placeholder="eposta@adres.com"
                   />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 block ml-1">Şifre</label>
                <div className="relative group">
                   <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-primary-600 transition" size={20} />
                   <input
                     name="password"
                     type="password"
                     defaultValue={initialPassword}
                     required
                     className="input-field pl-14"
                     placeholder="******"
                   />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end">
               <a href="#" className="text-[10px] font-black text-primary-600 uppercase tracking-widest hover:underline">Şifremi Unuttum</a>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary h-16 text-xs flex items-center justify-center gap-3 relative overflow-hidden group/btn"
            >
              <div className="absolute inset-0 bg-primary-700 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 flex items-center gap-2">
                 {loading ? "Giriş Yapılıyor..." : <><Zap size={18} /> OTURUM AÇ</>}
              </span>
            </button>
          </form>

          <div className="pt-6 border-t border-slate-50 text-center">
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              Hesabınız yok mu? 
              <Link href="/register" className="text-primary-600 font-black ml-2 hover:underline">ŞİMDİ KAYDOLUN</Link>
            </p>
          </div>
        </div>

        {/* Info Area */}
        <div className="mt-12 text-center text-[10px] font-black text-slate-300 uppercase tracking-[0.3em] space-x-6">
           <a href="/" className="hover:text-slate-400 transition">ANASAYFA</a>
           <span>•</span>
           <a href="#" className="hover:text-slate-400 transition">DESTEK</a>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 flex items-center justify-center font-black text-slate-200 uppercase tracking-widest">Yükleniyor...</div>}>
      <LoginContent />
    </Suspense>
  );
}
