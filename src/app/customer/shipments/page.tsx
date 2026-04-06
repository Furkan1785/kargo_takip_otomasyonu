import RoleLayout from "@/components/RoleLayout";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { 
  Package, 
  MapPin, 
  Truck, 
  Search, 
  Plus, 
  ChevronRight,
  TrendingUp,
  Box,
  Calendar,
  Clock
} from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import Link from "next/link";
import { format } from "date-fns";
import { tr } from "date-fns/locale";

export default async function CustomerShipments({ searchParams }: { searchParams: { q?: string } }) {
  const session = await getSession();
  const query = searchParams.q || "";

  const shipments = await prisma.shipment.findMany({
    where: {
      customerId: session.userId,
      OR: [
        { trackingNumber: { contains: query } },
        { receiverName: { contains: query } },
      ]
    },
    include: {
      originBranch: true,
      destinationBranch: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <RoleLayout role="CUSTOMER">
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Kargolarım</h1>
            <p className="text-slate-500 font-medium mt-1">Sizin tarafınızdan gönderilen tüm kargoların listesi.</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <form action="">
                    <input
                    name="q"
                    type="text"
                    placeholder="Kargo Ara..."
                    defaultValue={query}
                    className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-primary-500 w-[240px] transition h-10 shadow-sm"
                    />
                </form>
             </div>
             <Link href="/customer/new-shipment" className="btn-primary h-10 px-4 flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-widest shadow-lg shadow-primary-500/10 active:scale-95 transition-all">
                <Plus size={18} />
                <span>Yeni Gönderi</span>
             </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {shipments.length === 0 ? (
              <div className="col-span-full dashboard-card p-20 flex flex-col items-center justify-center border-dashed border-2 text-slate-300">
                  <Package size={64} className="opacity-20 mb-4" />
                  <p className="text-lg font-bold">Kargonuz bulunmuyor.</p>
                  <Link href="/customer/new-shipment" className="text-xs font-bold text-primary-600 uppercase tracking-widest mt-2 hover:underline">Şimdi İlk Kargonuzu Gönderin</Link>
              </div>
          ) : shipments.map((s: any) => (
            <div key={s.id} className="dashboard-card group overflow-visible relative flex flex-col h-full bg-white hover:border-primary-500 hover:shadow-2xl transition-all duration-300">
               <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition duration-300 shadow-sm">
                      <Truck size={28} />
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Takip No</p>
                    <p className="text-lg font-black text-slate-900 group-hover:text-primary-600 transition leading-none">{s.trackingNumber}</p>
                  </div>
               </div>
               
               <div className="space-y-5 flex-1">
                  <div className="flex items-start gap-4">
                     <div className="flex flex-col items-center gap-1 mt-1 shrink-0">
                        <div className="w-2.5 h-2.5 rounded-full bg-primary-500 ring-4 ring-primary-100 shadow-sm" />
                        <div className="w-0.5 h-6 bg-slate-100" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 ring-4 ring-emerald-100 shadow-sm" />
                     </div>
                     <div className="space-y-3">
                        <div>
                           <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter leading-none mb-1">Nereden</p>
                           <p className="text-sm font-bold text-slate-700 leading-none truncate max-w-[180px]">{s.originBranch.name}</p>
                        </div>
                        <div>
                           <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tighter leading-none mb-1">Nereye</p>
                           <p className="text-sm font-bold text-slate-900 leading-none truncate max-w-[180px]">{s.destinationBranch.name}</p>
                        </div>
                     </div>
                  </div>
                  
                  <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                     <div className="flex flex-col">
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold uppercase tracking-tighter">
                           <Box size={14} className="text-slate-300" /> {s.packageType}
                        </div>
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-300 font-bold uppercase tracking-widest mt-0.5">
                           <Clock size={12} className="text-slate-200" /> {format(s.createdAt, "dd MMMM", { locale: tr })}
                        </div>
                     </div>
                     <StatusBadge status={s.currentStatus} />
                  </div>
               </div>

               <Link 
                  href={`/customer/shipments/${s.id}`}
                  className="mt-8 btn-secondary h-11 flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-[0.2em] group-hover:bg-primary-600 group-hover:text-white group-hover:border-primary-600 transition-all shadow-sm group-hover:shadow-lg group-hover:shadow-primary-600/20"
               >
                  Detayları Gör
                  <ChevronRight size={16} />
               </Link>
            </div>
          ))}
        </div>
      </div>
    </RoleLayout>
  );
}
