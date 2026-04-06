import RoleLayout from "@/components/RoleLayout";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { 
  Bell, 
  Clock, 
  Trash2, 
  CheckCircle2, 
  AlertCircle, 
  Info,
  Layers,
  Search,
  ArrowLeft
} from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import { tr } from "date-fns/locale";

export default async function CustomerNotifications() {
  const session = await getSession();

  const notifications = await prisma.notification.findMany({
    where: { userId: session.userId },
    orderBy: { createdAt: "desc" },
  });

  return (
    <RoleLayout role="CUSTOMER">
      <div className="space-y-8 max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
           <div>
              <Link href="/customer/dashboard" className="flex items-center gap-2 text-slate-400 hover:text-primary-600 transition font-bold text-xs uppercase tracking-widest mb-3">
                 <ArrowLeft size={16} /> Paneli Görüntüle
              </Link>
              <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-4">
                 <Bell size={32} className="text-primary-600" />
                 Bildirim Merkezi
              </h1>
              <p className="text-slate-500 mt-2 font-medium">Kargolarınız ile ilgili en yeni güncellemeleri takip edin.</p>
           </div>
           
           <div className="flex items-center gap-3">
              <button className="btn-secondary h-12 px-6 flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest shadow-sm hover:border-slate-300 transition duration-300">
                  <CheckCircle2 size={18} />
                  <span>Tümünü Okundu İşaretle</span>
              </button>
           </div>
        </div>

        <div className="space-y-4">
           {notifications.length === 0 ? (
              <div className="dashboard-card p-24 flex flex-col items-center justify-center border-dashed border-2 text-slate-300">
                  <Bell size={64} className="opacity-10 mb-6" />
                  <p className="text-xl font-black uppercase tracking-[0.2em] text-slate-200">BİLDİRİMİNİZ BULUNMUYOR</p>
                  <p className="text-sm font-medium text-slate-300 mt-2 italic">Yeni güncellemeler olduğunda burada görüntülenecektir.</p>
              </div>
           ) : notifications.map((n: any) => (
              <div key={n.id} className="dashboard-card !p-0 overflow-hidden bg-white border-none shadow-xl shadow-slate-200/40 relative group hover:ring-2 hover:ring-primary-500/20 transition-all duration-300">
                 <div className="flex flex-col md:flex-row items-stretch">
                    <div className="w-1 md:w-2 bg-primary-600 shrink-0" />
                    <div className="flex-1 p-8 flex items-start gap-6">
                       <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center text-primary-600 shadow-sm border border-primary-100 group-hover:scale-110 transition duration-300">
                          {n.title.includes("Kargo") ? <Layers size={28} /> : 
                           n.title.includes("Teslim") ? <CheckCircle2 size={28} /> : 
                           <Info size={28} />}
                       </div>
                       <div className="flex-1 space-y-2">
                          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                             <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter leading-none">{n.title}</h3>
                             <span className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.2em] flex items-center gap-1.5"><Clock size={12} /> {format(n.createdAt, "dd MMMM yyyy HH:mm", { locale: tr })}</span>
                          </div>
                          <p className="text-base text-slate-500 font-medium leading-relaxed italic">{n.message}</p>
                          <div className="pt-4 flex items-center gap-6">
                             <button className="text-[10px] font-black text-slate-400 hover:text-rose-600 transition flex items-center gap-1.5 uppercase tracking-widest">
                                <Trash2 size={12} /> SİL
                             </button>
                             <button className="text-[10px] font-black text-slate-400 hover:text-primary-600 transition flex items-center gap-1.5 uppercase tracking-widest">
                                <CheckCircle2 size={12} /> ARŞİVLE
                             </button>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>
           ))}
        </div>
        
        {notifications.length > 5 && (
           <div className="flex justify-center pt-8">
              <button className="btn-secondary px-12 h-12 text-xs font-black uppercase tracking-[0.3em] hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all shadow-xl shadow-slate-200/40 active:scale-95">DAHA FAZLA YÜKLE</button>
           </div>
        )}
      </div>
    </RoleLayout>
  );
}
