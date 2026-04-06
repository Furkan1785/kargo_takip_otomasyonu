import RoleLayout from "@/components/RoleLayout";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { 
  Package, 
  Search, 
  ChevronRight,
  TrendingUp,
  MapPin,
  Clock,
  ArrowRight,
  Truck
} from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import Link from "next/link";
import { format } from "date-fns";
import { tr } from "date-fns/locale";

export default async function StaffShipments({ searchParams }: { searchParams: { q?: string } }) {
  const session = await getSession();
  const query = searchParams.q || "";

  const shipments = await prisma.shipment.findMany({
    where: {
      assignedStaffId: session.userId,
      OR: [
        { trackingNumber: { contains: query } },
        { receiverName: { contains: query } },
      ]
    },
    include: {
      originBranch: true,
      destinationBranch: true,
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <RoleLayout role="STAFF">
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800 tracking-tight">Atanan Kargolarım</h1>
            <p className="text-slate-500 font-medium mt-1">Görevinizdeki kargolar ve teslimat operasyonları.</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <form action="">
                    <input
                    name="q"
                    type="text"
                    placeholder="Sorgula..."
                    defaultValue={query}
                    className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-primary-500 w-[240px] transition h-10 shadow-sm"
                    />
                </form>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {shipments.length === 0 ? (
              <div className="col-span-full dashboard-card p-24 flex flex-col items-center justify-center border-dashed border-2 text-slate-300">
                  <Package size={64} className="opacity-10 mb-6" />
                  <p className="text-lg font-bold">Size atanmış kargo bulunmuyor.</p>
                  <p className="text-xs font-bold uppercase tracking-widest mt-2">Güncel görevler bekleniyor</p>
              </div>
          ) : shipments.map((s: any) => (
            <div key={s.id} className="dashboard-card group overflow-visible relative flex flex-col h-full bg-white hover:border-primary-500 hover:shadow-2xl transition-all duration-300">
               <div className="flex items-start justify-between mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-white group-hover:bg-primary-600 transition duration-300 shadow-xl shadow-slate-900/10">
                      <Truck size={28} />
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Kargo No</p>
                    <p className="text-lg font-mono font-black text-slate-900 leading-none">{s.trackingNumber}</p>
                  </div>
               </div>
               
               <div className="space-y-6 flex-1">
                  <div className="flex flex-col gap-4">
                     <div className="flex flex-col">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-2">Varsayılan Şube</p>
                        <p className="text-sm font-black text-slate-800 leading-none flex items-center gap-2">
                           <MapPin size={14} className="text-primary-500" /> {s.destinationBranch.name}
                        </p>
                     </div>
                     <div className="flex flex-col">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-2">Alıcı Bilgisi</p>
                        <p className="text-sm font-bold text-slate-700 leading-none truncate">{s.receiverName}</p>
                        <p className="text-[11px] font-medium text-slate-400 mt-1 uppercase tracking-tighter truncate">{s.receiverAddress}</p>
                     </div>
                  </div>
                  
                  <div className="pt-6 border-t border-slate-50 flex items-center justify-between mt-auto">
                     <div className="flex flex-col">
                        <span className="text-[10px] font-bold text-slate-300 uppercase tracking-widest flex items-center gap-1.5 leading-none">
                           <Clock size={12} /> {format(s.updatedAt, "HH:mm")}
                        </span>
                     </div>
                     <StatusBadge status={s.currentStatus} />
                  </div>
               </div>

               <Link 
                  href={`/staff/shipments/${s.id}`}
                  className="mt-10 btn-primary h-12 flex items-center justify-center gap-2 font-black text-xs uppercase tracking-[0.2em] shadow-lg shadow-primary-500/10 active:scale-95 transition-all"
               >
                  İŞLEMLER
                  <ArrowRight size={18} />
               </Link>
            </div>
          ))}
        </div>
      </div>
    </RoleLayout>
  );
}
