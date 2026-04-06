import RoleLayout from "@/components/RoleLayout";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { 
  Package, 
  Truck, 
  ChevronRight,
  TrendingUp,
  Route,
  Clock,
  LayoutDashboard,
  Wallet,
  Zap,
  CheckCircle2,
  HandHelping
} from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import Link from "next/link";
import { format, startOfMonth } from "date-fns";
import { tr } from "date-fns/locale";
import { autoAssignShipments, claimShipment } from "./actions";

export default async function StaffDashboard() {
  const session = await getSession();
  if (!session) return null; // Safe guard before using session.userId

  // Otomatik atama işlemcisini tetikle (lazy processing) - Hata durumunda sayfa çökmesin
  try {
    await autoAssignShipments();
  } catch (error) {
    console.error("Auto assign error:", error);
  }

  const staff = await prisma.user.findUnique({
    where: { id: session.userId },
    include: { branch: true } as any
  });

  const assignedShipments = await prisma.shipment.findMany({
    where: { assignedStaffId: session.userId },
    include: { originBranch: true, destinationBranch: true },
    orderBy: { updatedAt: "desc" },
    take: 10
  });

  // Şubedeki sahipsiz (30 dk dolmamış) kargolar
  const thirtyMinutesAgo = new Date(Date.now() - 30 * 60 * 1000);
  const branchId = (staff as any)?.branchId;
  
  const claimableShipments = branchId ? await prisma.shipment.findMany({
    where: {
      assignedStaffId: null,
      createdAt: { gte: thirtyMinutesAgo },
      originBranchId: branchId,
    },
    include: { originBranch: true, destinationBranch: true },
    orderBy: { createdAt: "desc" }
  }) : [];

  const thisMonthStart = startOfMonth(new Date());

  const stats = {
    pending: await prisma.shipment.count({ 
        where: { assignedStaffId: session.userId, currentStatus: { not: "Teslim Edildi" } } 
    }),
    delivered: await prisma.shipment.count({ 
        where: { assignedStaffId: session.userId, currentStatus: "Teslim Edildi" } 
    }),
    // Aylık kazanç hesaplama
    earnings: await (prisma.shipment.aggregate as any)({
      _sum: { staffCommission: true },
      where: {
        assignedStaffId: session.userId,
        createdAt: { gte: thisMonthStart }
      }
    })
  };

  const totalEarnings = stats.earnings?._sum?.staffCommission || 0;

  return (
    <RoleLayout role="STAFF">
      <div className="space-y-8 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
           <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                 <LayoutDashboard size={32} className="text-primary-600" />
                 Personel Paneli
              </h1>
              <p className="text-slate-500 mt-2 font-medium">Bölgenizdeki kargolar ve performans verileriniz.</p>
           </div>
           
           <div className="flex items-center gap-6">
              <div className="flex flex-col items-end">
                 <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-2">Bu Ayki Kazancınız</p>
                 <div className="flex items-center gap-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-2xl border border-emerald-100">
                    <Wallet size={20} />
                    <span className="text-2xl font-black font-mono tracking-tighter">{totalEarnings.toLocaleString('tr-TR')} ₺</span>
                 </div>
              </div>
           </div>
        </div>
           {/* Branch Assignment Warning */}
        {!branchId && (
          <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-2xl shadow-sm space-y-2">
            <h3 className="text-amber-800 font-black flex items-center gap-2">
              <Zap size={20} /> Şube Atamanız Henüz Yapılmamış
            </h3>
            <p className="text-amber-700 text-sm font-medium">
              Kargo havuzunu görebilmek ve işlem yapabilmek için bir şubeye atanmış olmanız gerekmektedir. Lütfen yöneticinizle iletişime geçin.
            </p>
          </div>
        )}

        {/* Claimable Shipments Section */}
        {branchId && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-black uppercase tracking-widest text-primary-600 flex items-center gap-2">
                <Zap size={16} className="animate-pulse" /> Açık Görev Havuzu (Şubedeki Kargolar)
                </h3>
                <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full uppercase tracking-widest">
                    {(staff as any)?.branch?.name || "ŞUBEM"}
                </span>
            </div>
            
            {claimableShipments.length === 0 ? (
                <div className="dashboard-card border-dashed border-2 bg-slate-50/50 flex flex-col items-center justify-center p-12 text-center text-slate-300">
                    <HandHelping size={32} className="mb-2 opacity-20" />
                    <p className="text-xs font-bold uppercase tracking-widest">Şu an havuzda bekleyen kargo yok</p>
                    <p className="text-[10px] mt-1 font-medium">Yeni kargo geldiğinde burada listelenecektir.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {claimableShipments.map((s: any) => (
                    <div key={s.id} className="dashboard-card border-primary-100 bg-primary-50/30 flex items-center justify-between p-4 hover:shadow-lg transition">
                        <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-primary-500 shadow-sm border border-primary-100">
                            <Package size={20} />
                        </div>
                        <div>
                            <p className="text-sm font-black text-slate-900 leading-none mb-1">{s.trackingNumber}</p>
                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
                                {format(s.createdAt, "HH:mm")} &bull; {s.originBranch?.city} &rarr; {s.destinationBranch?.city}
                            </p>
                        </div>
                        </div>
                        <form action={async () => {
                            "use server";
                            await claimShipment(s.id);
                        }}>
                        <button type="submit" className="h-9 px-4 bg-primary-600 text-white font-black text-[10px] uppercase tracking-widest rounded-lg hover:bg-primary-700 transition flex items-center gap-2 shadow-md shadow-primary-600/20 active:scale-95">
                            <HandHelping size={14} /> ÜSTLEN
                        </button>
                    </form>
                    </div>
                ))}
                </div>
            )}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
           <div className="space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                 <Route size={16} /> Aktif Görevler
              </h3>
              {assignedShipments.length === 0 ? (
                  <div className="dashboard-card flex flex-col items-center justify-center p-20 border-dashed border-2 text-slate-300">
                      <Package size={64} className="mb-4 opacity-20" />
                      <p className="text-lg font-bold">Atanmış kargo bulunmuyor.</p>
                      <p className="text-xs uppercase tracking-widest font-black mt-1">İstirahate Çekilebilirsiniz</p>
                  </div>
              ) : (
                <div className="space-y-4">
                  {assignedShipments.map((s: any) => (
                    <Link 
                      key={s.id} 
                      href={`/staff/shipments/${s.id}`}
                      className="dashboard-card !p-5 flex items-center justify-between hover:border-primary-500 hover:shadow-xl transition-all group overflow-visible relative"
                    >
                       <div className="flex items-center gap-5">
                          <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition duration-300">
                             <Truck size={24} />
                          </div>
                          <div>
                             <p className="text-sm font-black text-slate-900 leading-tight flex items-center gap-2">
                                {s.trackingNumber}
                             </p>
                             <div className="flex items-center gap-1.5 text-xs text-slate-400 font-bold uppercase tracking-tighter mt-1">
                                {s.originBranch?.city} <ChevronRight size={10} className="text-slate-300" /> {s.destinationBranch?.city}
                             </div>
                          </div>
                       </div>
                       <div className="flex flex-col items-end gap-2">
                          <StatusBadge status={s.currentStatus} />
                          <span className="text-[10px] font-bold text-slate-300 uppercase flex items-center gap-1">
                             <Clock size={10} /> {format(s.updatedAt, "HH:mm")}
                          </span>
                       </div>
                    </Link>
                  ))}
                </div>
              )}
           </div>

           <div className="space-y-6">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2">
                 <Package size={16} /> Operasyonel Özet
              </h3>
              <div className="dashboard-card bg-slate-900 border-none relative overflow-hidden group min-h-[400px]">
                 <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600 rounded-full blur-[100px] opacity-20 -mr-32 -mt-32"></div>
                 <h4 className="text-white text-lg font-bold mb-8 relative">Günlük Performansınız</h4>
                 
                 <div className="space-y-10 relative">
                    <div className="space-y-3">
                       <div className="flex items-center justify-between">
                          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">Teslimat Oranı</p>
                          <p className="text-sm font-black text-emerald-400 leading-none">
                            %{Math.round((stats.delivered / (stats.pending + stats.delivered || 1)) * 100)}
                          </p>
                       </div>
                       <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-emerald-500 shadow-lg shadow-emerald-500/50 transition-all duration-500" 
                            style={{ width: `${Math.round((stats.delivered / (stats.pending + stats.delivered || 1)) * 100)}%` }}
                          ></div>
                       </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                       <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Kargo Başı Ücret</p>
                          <p className="text-xl font-black text-white">{(staff as any)?.commissionRate || 25} ₺</p>
                       </div>
                       <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Bekleyen Görev</p>
                          <p className="text-xl font-black text-amber-500">{stats.pending}</p>
                       </div>
                    </div>

                    <div className="p-6 bg-slate-800/50 border border-slate-700/50 rounded-2xl flex flex-col items-center justify-center text-center space-y-3 mt-4">
                        <div className="w-14 h-14 bg-emerald-500 rounded-2xl shadow-xl flex items-center justify-center text-white">
                           <CheckCircle2 size={32} />
                        </div>
                        <div>
                           <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Başarı Durumu</p>
                           <p className="text-lg font-black text-white mt-1">HARİKA İŞ ÇIKARIYORSUN!</p>
                        </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </RoleLayout>
  );
}
