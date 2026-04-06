import Sidebar from "./Sidebar";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Bell, Package, ChevronRight } from "lucide-react";

interface Props {
  children: React.ReactNode;
  role: "ADMIN" | "STAFF" | "CUSTOMER";
}

export default async function RoleLayout({ children, role }: Props) {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  if (session.role !== role) {
      if (session.role === "ADMIN") {
          // Admin can see everything
      } else {
          redirect("/login");
      }
  }

  return (
    <div className="flex min-h-screen bg-slate-50/50 relative font-sans">
      <Sidebar role={session.role} userName={session.name} />
      <main className="flex-1 overflow-auto">
        <header className="h-20 bg-white/70 backdrop-blur-xl border-b border-slate-200 sticky top-0 flex items-center justify-between px-10 z-30 shadow-sm">
           <div className="flex items-center gap-4">
              <div className="px-3 py-1 bg-slate-100 rounded-lg text-[10px] font-black text-slate-400 uppercase tracking-widest">Sistem Paneli</div>
              <ChevronRight size={14} className="text-slate-300" />
              <span className="text-slate-900 font-black uppercase tracking-tighter text-lg">{role === 'ADMIN' ? 'YÖNETİCİ' : role === 'STAFF' ? 'PERSONEL' : 'MÜŞTERİ'}</span>
           </div>
           <div className="flex items-center gap-6">
               <div className="hidden md:flex flex-col items-end">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Hoş Geldiniz</p>
                  <p className="text-xs font-bold text-slate-900 leading-none">{session.name}</p>
               </div>
               <button className="relative p-2.5 bg-slate-50 text-slate-400 hover:text-primary-600 hover:bg-white border border-transparent hover:border-slate-100 rounded-2xl transition-all shadow-sm group">
                   <Bell size={20} />
                   <div className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-slate-50 group-hover:border-white" />
               </button>
               <div className="w-10 h-10 rounded-2xl bg-primary-600 flex items-center justify-center text-white font-black uppercase text-sm shadow-lg shadow-primary-500/30 ring-4 ring-white">
                   {session.name[0]}
               </div>
           </div>
        </header>
        <div className="p-10 max-w-7xl mx-auto animate-fade-in">
          {children}
        </div>
      </main>
    </div>
  );
}

