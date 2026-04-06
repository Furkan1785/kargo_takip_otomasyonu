import RoleLayout from "@/components/RoleLayout";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  Bell, 
  PlusCircle, 
  ChevronRight,
  TrendingUp,
  MapPin,
  Clock,
  ArrowRight
} from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import Link from "next/link";
import { format } from "date-fns";
import { tr } from "date-fns/locale";

export default async function CustomerDashboard() {
  const session = await getSession();

  const [activeShipments, notifications] = await Promise.all([
     prisma.shipment.findMany({
        where: { customerId: session.userId, currentStatus: { notIn: ["Teslim Edildi", "İade Edildi"] } },
        include: { originBranch: true, destinationBranch: true },
        orderBy: { updatedAt: "desc" },
        take: 5
     }),
     prisma.notification.findMany({
        where: { userId: session.userId },
        orderBy: { createdAt: "desc" },
        take: 3
     })
  ]);

  const totalCount = await prisma.shipment.count({ where: { customerId: session.userId } });

  return (
    <RoleLayout role="CUSTOMER">
      <div className="space-y-8 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
           <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">Kargo Paneline Hoş Geldiniz</h1>
              <p className="text-slate-500 mt-2 font-medium">Kargolarınızı takip edin ve yeni gönderi oluşturun.</p>
           </div>
           
           <div className="flex items-center gap-4">
              <Link href="/customer/new-shipment" className="btn-primary h-12 px-6 flex items-center justify-center gap-2 font-bold text-sm uppercase tracking-wider shadow-lg shadow-primary-500/20 active:scale-95 transition-all">
                  <PlusCircle size={20} />
                  <span>Yeni Kargo Gönder</span>
              </Link>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
           <div className="dashboard-card bg-slate-900 text-white border-none relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary-600 rounded-full blur-[60px] opacity-20 -mr-12 -mt-12"></div>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2 relative">
                 <Package size={14} /> Toplam Kargo
              </h3>
              <p className="text-4xl font-black text-white relative">{totalCount}</p>
              <Link href="/customer/shipments" className="mt-6 flex items-center gap-2 text-xs font-bold text-primary-400 hover:text-primary-300 transition relative">
                 Tümünü Gör <ArrowRight size={14} />
              </Link>
           </div>
           
           <div className="dashboard-card relative overflow-hidden group">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-2">
                 <Truck size={14} className="text-amber-500" /> Süreçtekiler
              </h3>
              <p className="text-4xl font-black text-slate-800">{activeShipments.length}</p>
              <div className="mt-6 text-xs font-bold text-amber-600 flex items-center gap-2">
                 <Clock size={14} /> Aktif Takip
              </div>
           </div>

           <div className="dashboard-card md:col-span-2 bg-primary-50/50 border-primary-100 flex items-center gap-8 group">
              <div className="p-4 bg-white rounded-2xl shadow-xl shadow-primary-500/10 group-hover:scale-110 transition duration-300">
                 <TrendingUp size={32} className="text-primary-600" />
              </div>
              <div className="space-y-1">
                 <h4 className="text-lg font-black text-slate-800 uppercase tracking-tighter">Hızlı Takip</h4>
                 <p className="text-sm text-slate-500 font-medium">Takip numarası ile anında sorgulama yapın.</p>
                 <Link href="/track" className="inline-flex items-center gap-2 text-xs font-bold text-primary-600 hover:gap-3 transition-all mt-3">
                    TAKİP SAYFASINA GİT <ChevronRight size={14} />
                 </Link>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 space-y-6">
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                 <Package size={16} /> Aktif Kargolarım
              </h3>
              <div className="space-y-4">
                 {activeShipments.length === 0 ? (
                    <div className="dashboard-card p-20 flex flex-col items-center justify-center border-dashed border-2 text-slate-300">
                        <Package size={48} className="opacity-20 mb-4" />
                        <p className="text-lg font-bold">Şu an aktif kargonuz bulunmuyor.</p>
                        <Link href="/customer/new-shipment" className="text-xs font-bold text-primary-600 uppercase tracking-widest mt-2 hover:underline">Şimdi Gönderi Oluştur</Link>
                    </div>
                 ) : activeShipments.map((s: any) => (
                    <Link 
                       key={s.id} 
                       href={`/customer/shipments/${s.id}`}
                       className="dashboard-card !p-5 flex items-center justify-between hover:border-primary-500 hover:shadow-xl transition-all group"
                    >
                       <div className="flex items-center gap-6">
                          <div className="w-14 h-14 rounded-2xl bg-white border border-slate-100 flex items-center justify-center text-primary-600 shadow-sm group-hover:bg-primary-600 group-hover:text-white transition duration-300">
                             <Truck size={28} />
                          </div>
                          <div>
                             <p className="text-base font-black text-slate-900 leading-tight flex items-center gap-2 group-hover:text-primary-600 transition">
                                {s.trackingNumber}
                             </p>
                             <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold uppercase tracking-tighter mt-1">
                                {s.originBranch.city} <ChevronRight size={10} className="text-slate-300" /> {s.destinationBranch.city}
                             </div>
                          </div>
                       </div>
                       <div className="flex flex-col items-end gap-2">
                          <StatusBadge status={s.currentStatus} />
                          <span className="text-[10px] font-bold text-slate-300 uppercase flex items-center gap-1">
                             <Clock size={10} /> {format(s.updatedAt, "dd.MM HH:mm")}
                          </span>
                       </div>
                    </Link>
                 ))}
              </div>
           </div>

           <div className="space-y-6">
              <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 flex items-center gap-2">
                 <Bell size={16} /> Son Bildirimler
              </h3>
              <div className="dashboard-card !p-0 overflow-hidden shadow-xl shadow-slate-200/50">
                 <div className="p-4 border-b border-slate-50 flex items-center justify-between bg-white">
                    <span className="text-xs font-black text-primary-600 uppercase tracking-widest">Gelen Kutusu</span>
                    {notifications.length > 0 && <div className="w-2 h-2 rounded-full bg-primary-600 animate-ping" />}
                 </div>
                 <div className="divide-y divide-slate-50">
                    {notifications.length === 0 ? (
                       <div className="p-10 text-center text-slate-300 text-xs font-bold uppercase tracking-widest">Mesajınız bulunmuyor.</div>
                    ) : notifications.map((n: any) => (
                       <div key={n.id} className="p-5 hover:bg-slate-50 transition border-l-4 border-l-transparent hover:border-l-primary-600">
                          <p className="text-xs font-black text-slate-900 uppercase mb-1">{n.title}</p>
                          <p className="text-xs text-slate-500 leading-relaxed font-medium">{n.message}</p>
                          <p className="text-[10px] font-bold text-slate-300 uppercase mt-3">{format(n.createdAt, "dd MMMM HH:mm", { locale: tr })}</p>
                       </div>
                    ))}
                 </div>
                 <Link href="/customer/notifications" className="block w-full py-4 text-center text-[10px] font-black text-slate-400 hover:text-primary-600 transition uppercase tracking-[0.2em] bg-slate-50/50 border-t border-slate-50">
                    Tümünü Görüntüle
                 </Link>
              </div>
              
              <div className="dashboard-card bg-emerald-50/50 border-emerald-100 p-6 flex items-center gap-4 group">
                 <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-emerald-600 shadow-xl shadow-emerald-500/10 group-hover:scale-110 transition duration-300">
                    <CheckCircle2 size={24} />
                 </div>
                 <div>
                    <p className="text-xs font-black text-emerald-700 uppercase leading-none mb-1">Destek Hattı</p>
                    <p className="text-base font-black text-slate-800 leading-tight">0850 123 45 67</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </RoleLayout>
  );
}
