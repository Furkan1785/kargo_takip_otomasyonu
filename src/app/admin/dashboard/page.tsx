import RoleLayout from "@/components/RoleLayout";
import { prisma } from "@/lib/prisma";
import { 
  Package, 
  Truck, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  Users,
  Building2,
  ChevronRight,
  TrendingDown
} from "lucide-react";
import StatsCard from "./StatsCard";
import StatusChart from "./StatusChart";
import { format, startOfMonth } from "date-fns";
import { tr } from "date-fns/locale";
import Link from "next/link";

export default async function AdminDashboard() {
  const [
    totalShipments,
    deliveredShipments,
    activeShipments,
    returnedShipments,
    totalUsers,
    totalBranches
  ] = await Promise.all([
    prisma.shipment.count(),
    prisma.shipment.count({ where: { currentStatus: "Teslim Edildi" } }),
    prisma.shipment.count({ 
      where: { 
        currentStatus: { 
          in: ["Oluşturuldu", "Şubede Kabul Edildi", "Transfer Sürecinde", "Varış Şubesine Ulaştı", "Dağıtıma Çıktı"] 
        } 
      } 
    }),
    prisma.shipment.count({ where: { currentStatus: { in: ["Teslim Edilemedi", "İade Sürecinde", "İade Edildi"] } } }),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.branch.count(),
  ]);

  const shipmentsByStatus = await prisma.shipment.groupBy({
    by: ['currentStatus'],
    _count: true
  });

  const chartData = shipmentsByStatus.map((item: any) => ({
    name: item.currentStatus,
    value: item._count
  }));

  return (
    <RoleLayout role="ADMIN">
      <div className="space-y-8 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-800 tracking-tighter uppercase">Genel Durum Paneli</h1>
            <p className="text-slate-500 font-medium">Sistemdeki anlık sevkiyat ve operasyonel veriler.</p>
          </div>
          <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 shadow-inner">
             <button className="px-4 py-2 bg-white text-slate-800 font-black text-[10px] uppercase tracking-widest rounded-xl shadow-sm border border-slate-200 transition-all active:scale-95">Bugün</button>
             <button className="px-4 py-2 text-slate-400 font-black text-[10px] uppercase tracking-widest rounded-xl hover:text-slate-600 transition-all">Bu Hafta</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatsCard 
            title="Toplam Kargo" 
            value={totalShipments} 
            icon={Package} 
            color="bg-indigo-600" 
            href="/admin/shipments"
          />
          <StatsCard 
            title="Aktif Süreç" 
            value={activeShipments} 
            icon={Truck} 
            color="bg-amber-500" 
            href="/admin/shipments?status=Transfer Sürecinde"
          />
          <StatsCard 
            title="Teslim Edilen" 
            value={deliveredShipments} 
            icon={CheckCircle} 
            color="bg-emerald-500" 
            href="/admin/shipments?status=Teslim Edildi"
          />
          <StatsCard 
            title="İnceleme/İade" 
            value={returnedShipments} 
            icon={AlertCircle} 
            color="bg-rose-500" 
            href="/admin/shipments?status=İade Edildi"
          />
        </div>

        {/* Finansal Özet Bölümü */}
        <div className="dashboard-card border-none bg-white shadow-xl shadow-slate-200/50 overflow-hidden relative group">
           <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 rounded-full blur-[100px] opacity-20 -mr-32 -mt-32"></div>
           <div className="flex items-center justify-between mb-8 border-b border-slate-50 pb-6">
              <h3 className="text-xl font-black text-slate-800 flex items-center gap-3 uppercase tracking-tighter">
                 <TrendingUp size={24} className="text-primary-600" />
                 Finansal Özet
              </h3>
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
                 Anlık Veriler
              </div>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-4">
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Bu Ayki Brüt Gelir</p>
                 <div className="flex items-end gap-2">
                    <p className="text-4xl font-black text-slate-900 tracking-tighter">
                       {(await prisma.shipment.aggregate({ 
                         _sum: { price: true }, 
                         where: { createdAt: { gte: startOfMonth(new Date()) } } 
                       }))._sum.price?.toLocaleString('tr-TR') || 0} ₺
                    </p>
                    <div className="mb-1 text-emerald-500 font-bold text-xs flex items-center gap-1">
                       <TrendingUp size={12} /> +8%
                    </div>
                 </div>
                 <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="w-[75%] h-full bg-indigo-500 shadow-lg shadow-indigo-500/20"></div>
                 </div>
              </div>

              <div className="space-y-4">
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Bu Ayki Personel Gideri</p>
                 <div className="flex items-end gap-2">
                    <p className="text-4xl font-black text-rose-600 tracking-tighter">
                       {(await prisma.shipment.aggregate({ 
                         _sum: { staffCommission: true }, 
                         where: { createdAt: { gte: startOfMonth(new Date()) } } 
                       }))._sum.staffCommission?.toLocaleString('tr-TR') || 0} ₺
                    </p>
                    <div className="mb-1 text-rose-400 font-bold text-xs flex items-center gap-1">
                       <TrendingDown size={12} /> -2%
                    </div>
                 </div>
                 <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div className="w-[25%] h-full bg-rose-500 shadow-lg shadow-rose-500/20"></div>
                 </div>
              </div>

              <div className="space-y-4 bg-slate-900 p-6 rounded-3xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-primary-500 rounded-full blur-[50px] opacity-20 -mr-16 -mt-16"></div>
                 <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none relative z-10">Net Havuz Kârı</p>
                 <div className="flex items-end gap-2 relative z-10">
                    <p className="text-4xl font-black text-white tracking-tighter">
                       {(( (await prisma.shipment.aggregate({ _sum: { price: true }, where: { createdAt: { gte: startOfMonth(new Date()) } } }))._sum.price || 0) - 
                        ( (await prisma.shipment.aggregate({ _sum: { staffCommission: true }, where: { createdAt: { gte: startOfMonth(new Date()) } } }))._sum.staffCommission || 0)
                       ).toLocaleString('tr-TR')} ₺
                    </p>
                 </div>
                 <div className="mt-4 flex items-center justify-between relative z-10">
                    <div className="text-[10px] text-primary-400 font-bold uppercase tracking-widest">Verimlilik Skoru</div>
                    <div className="text-sm font-black text-white italic">A+</div>
                 </div>
              </div>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 dashboard-card border-none shadow-xl shadow-slate-200/50 flex flex-col min-h-[450px]">
            <div className="flex items-center justify-between mb-8 border-b border-slate-50 pb-6 px-2">
                <div>
                   <h3 className="text-xl font-black text-slate-800 flex items-center gap-2 uppercase tracking-tighter">
                       <TrendingUp size={24} className="text-primary-600" />
                       Durum Dağılım Analizi
                   </h3>
                   <p className="text-xs text-slate-400 font-medium mt-1">Sistemdeki kargoların mevcut durumlarına göre sayısal dağılımı.</p>
                </div>
                <div className="flex items-center gap-2 text-emerald-500 text-sm font-black bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-100 ring-4 ring-white shadow-sm">
                   <TrendingUp size={16} /> 12.4% Artış
                </div>
            </div>
            <div className="flex-1 w-full relative">
                <StatusChart data={chartData} />
            </div>
          </div>

          <div className="flex flex-col gap-6">
            <Link 
              href="/admin/users"
              className="dashboard-card border-none shadow-xl shadow-indigo-100/50 bg-indigo-50/10 hover:bg-white hover:shadow-indigo-500/10 transition-all duration-300 group overflow-hidden active:scale-95"
            >
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-indigo-100/20 rounded-full group-hover:scale-150 transition-transform duration-700" />
                <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-indigo-100 rounded-3xl text-indigo-700 shadow-lg shadow-indigo-500/20 ring-4 ring-white group-hover:scale-110 group-hover:rotate-3 transition-transform">
                            <Users size={28} />
                        </div>
                        <div>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest leading-none mb-1">Toplam Müşteri</p>
                            <p className="text-3xl font-black text-slate-800 tracking-tighter leading-none">{totalUsers}</p>
                        </div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-indigo-50 text-indigo-300 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition duration-300">
                         <ChevronRight size={24} />
                    </div>
                </div>
            </Link>

            <Link 
              href="/admin/branches"
              className="dashboard-card border-none shadow-xl shadow-emerald-100/50 bg-emerald-50/10 hover:bg-white hover:shadow-emerald-500/10 transition-all duration-300 group overflow-hidden active:scale-95"
            >
                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-emerald-100/20 rounded-full group-hover:scale-150 transition-transform duration-700" />
                <div className="relative z-10 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="p-4 bg-emerald-100 rounded-3xl text-emerald-700 shadow-lg shadow-emerald-500/20 ring-4 ring-white group-hover:scale-110 group-hover:rotate-3 transition-transform">
                            <Building2 size={28} />
                        </div>
                        <div>
                            <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest leading-none mb-1">Aktif Şubeler</p>
                            <p className="text-3xl font-black text-slate-800 tracking-tighter leading-none">{totalBranches}</p>
                        </div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-emerald-50 text-emerald-300 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition duration-300">
                         <ChevronRight size={24} />
                    </div>
                </div>
            </Link>

            <div className="flex-1 dashboard-card bg-slate-900 border-none shadow-2xl flex flex-col justify-center items-center text-center p-8 relative overflow-hidden group">
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 via-indigo-500 to-primary-500 animate-gradient-x" />
                 <div className="w-16 h-16 bg-white/10 rounded-3xl backdrop-blur-md flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform">
                     <TrendingUp size={32} />
                 </div>
                 <h4 className="text-white font-black text-lg tracking-tight uppercase mb-2 leading-tight px-4">Sistem Performans Raporu</h4>
                 <p className="text-slate-400 text-xs font-medium mb-6">Aylık verimlilik analizi ve personel performans skorları hazır.</p>
                 <Link href="/admin/reports" className="w-full h-12 bg-white text-slate-900 font-black text-[10px] uppercase tracking-widest rounded-2xl flex items-center justify-center gap-2 hover:bg-primary-50 transition-all active:scale-95 shadow-xl shadow-white/5">
                     Raporu Görüntüle <ChevronRight size={14} />
                 </Link>
            </div>
          </div>
        </div>
      </div>
    </RoleLayout>
  );
}
