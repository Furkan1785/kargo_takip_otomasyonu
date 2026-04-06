import { Package } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/password";
import { redirect } from "next/navigation";
import SetupClient from "./SetupClient";

export default async function SetupPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary-100 rounded-full blur-[120px] -mr-48 -mt-48 opacity-40" />
      
      <div className="max-w-md w-full animate-slide-up relative z-10">
        <div className="dashboard-card !p-12 space-y-10 border-none shadow-[0_40px_100px_-20px_rgba(15,23,42,0.1)]">
          <div className="text-center space-y-4">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-600 rounded-[2rem] text-white shadow-2xl shadow-primary-500/40 mb-2 rotate-[-5deg]">
               <Package size={40} />
            </div>
            <div className="space-y-1">
              <h1 className="text-4xl font-black text-slate-800 tracking-tighter uppercase">Kurulum</h1>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest pl-1">Sistem Sihirbazı</p>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-[11px] font-bold text-slate-500 text-center uppercase tracking-widest leading-relaxed">
              Uygulamayı kullanmaya başlamak için demo verilerini oluşturun. 
              Bu işlem; <span className="text-primary-600 font-black">Admin (Furkan)</span>, personel, şube ve örnek kargoları otomatik olarak yaratacaktır.
            </p>
            <SetupClient />
          </div>
        </div>
      </div>
    </div>
  );
}
