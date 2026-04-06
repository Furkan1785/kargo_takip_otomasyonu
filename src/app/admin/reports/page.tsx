import RoleLayout from "@/components/RoleLayout";
import { prisma } from "@/lib/prisma";
import { 
  BarChart3, 
  FileText, 
  Download, 
  Calendar, 
  Filter, 
  ChevronRight,
  TrendingUp,
  Package,
  Clock,
  CheckCircle,
  Truck
} from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import { format } from "date-fns";
import { tr } from "date-fns/locale";
import Link from "next/link";
import { SuccessToastButton } from "@/components/InteractiveFeatures";

export default async function AdminReports() {
  const [
      latestShipments,
      totalCount,
      deliveredCount,
      activeCount,
      financials
  ] = await Promise.all([
      prisma.shipment.findMany({
        take: 10,
        orderBy: { createdAt: "desc" },
        include: { originBranch: true, destinationBranch: true }
      }),
      prisma.shipment.count(),
      prisma.shipment.count({ where: { currentStatus: "Teslim Edildi" } }),
      prisma.shipment.count({ where: { currentStatus: { not: "Teslim Edildi" } } }),
      (prisma.shipment.aggregate as any)({
        _sum: {
          price: true,
          staffCommission: true
        }
      })
  ]);

  const totalRevenue = (financials as any)._sum.price || 0;
  const totalExpenses = (financials as any)._sum.staffCommission || 0;
  const netProfit = totalRevenue - totalExpenses;
  const successRate = totalCount > 0 ? (deliveredCount / totalCount) * 100 : 0;
  const currentMonthName = format(new Date(), "MMMM yyyy", { locale: tr });

  return (
    <RoleLayout role="ADMIN">
      <div className="space-y-8 max-w-7xl mx-auto pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
           <div>
              <h1 className="text-3xl font-black text-slate-800 tracking-tighter uppercase">Finansal Raporlar & Analizler</h1>
              <p className="text-slate-500 mt-2 font-medium">Sistem performansı ve sevkiyat verileri.</p>
           </div>
           
           <div className="flex items-center gap-3">
              <SuccessToastButton 
                  message="Rapor periyodu güncellendi. Seçilen dönem verileri yükleniyor."
                  className="btn-secondary h-12 px-6 flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest border-slate-200 shadow-sm overflow-hidden group relative"
               >
                   <div className="absolute inset-0 bg-slate-50 translate-y-full group-hover:translate-y-0 transition-transform" />
                   <div className="relative flex items-center gap-2">
                      <Calendar size={18} />
                      <span>{currentMonthName}</span>
                   </div>
               </SuccessToastButton>
              <SuccessToastButton 
                  message="Veriler CSV formatında hazırlanıyor, indirme birazdan otomatik olarak başlayacaktır."
                  className="btn-primary h-12 px-6 flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest shadow-xl shadow-primary-500/20 active:scale-95 transition-all"
               >
                   <Download size={18} />
                   <span>CSV Dışa Aktar</span>
               </SuccessToastButton>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           <div className="dashboard-card bg-slate-900 border-none shadow-2xl overflow-hidden relative group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600 rounded-full blur-[80px] opacity-20 -mr-16 -mt-16 group-hover:opacity-40 transition duration-700" />
                            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2 relative z-10">
                 <FileText size={16} className="text-primary-500" /> Tahmini Net Kâr
               </h3>
               <div className="space-y-2 relative z-10">
                  <p className="text-4xl font-black text-white tracking-tighter">{netProfit.toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}</p>
                  <div className="flex items-center gap-2 text-emerald-400 text-[10px] font-black uppercase tracking-tighter">
                     <TrendingUp size={14} /> +12.5% artış
                  </div>
               </div>
               <div className="mt-8 pt-6 border-t border-slate-800/50 flex items-center justify-between relative z-10">
                  <div className="flex flex-col">
                     <span className="text-[9px] uppercase font-black text-slate-500 tracking-widest leading-none mb-1">Toplam Brüt</span>
                     <span className="font-black text-white text-lg leading-none">{totalRevenue.toLocaleString('tr-TR')} ₺</span>
                  </div>
                 <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-500 group-hover:text-primary-400 transition">
                    <ChevronRight size={24} />
                 </div>
              </div>
           </div>

           <div className="dashboard-card border-none shadow-xl shadow-slate-200/50 bg-white group overflow-hidden relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -mr-16 -mt-16 group-hover:bg-primary-50 transition duration-500" />
              
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2 relative z-10">
                 <Package size={16} className="text-indigo-500" /> Operasyon Özet
              </h3>
              <div className="grid grid-cols-2 gap-y-8 gap-x-4 relative z-10">
                 <div className="space-y-1">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Aktif</p>
                    <p className="text-2xl font-black text-slate-800 tracking-tighter">{activeCount}</p>
                 </div>
                 <div className="space-y-1">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Tamamlandı</p>
                    <p className="text-2xl font-black text-emerald-600 tracking-tighter">{deliveredCount}</p>
                 </div>
                 <div className="space-y-1">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Ort. Süre</p>
                    <p className="text-2xl font-black text-slate-800 tracking-tighter">1.2 GÜN</p>
                 </div>
                 <div className="space-y-1">
                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Başarı</p>
                    <p className="text-2xl font-black text-primary-600 tracking-tighter">%{successRate.toFixed(1)}</p>
                 </div>
              </div>
           </div>

           <div className="dashboard-card border-none shadow-xl shadow-slate-200/50 bg-white group overflow-hidden relative">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                 <Clock size={16} className="text-amber-500" /> Son İşlemler
              </h3>
              <div className="space-y-4">
                 {latestShipments.slice(0, 3).map((s: any) => (
                    <div key={s.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl group/item transition hover:bg-white border border-transparent hover:border-slate-100 hover:shadow-md">
                       <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary-600 shadow-sm border border-slate-100 transition group-hover/item:bg-primary-600 group-hover/item:text-white">
                           <Truck size={20} />
                       </div>
                       <div className="flex-1 min-w-0">
                           <p className="text-[11px] font-black text-slate-900 truncate uppercase mt-0.5 tracking-tighter">{s.trackingNumber}</p>
                           <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">{format(s.createdAt, "HH:mm")} • {s.originBranch.city}</p>
                       </div>
                    </div>
                 ))}
                 <Link href="/admin/shipments" className="w-full h-10 flex items-center justify-center text-[10px] font-black text-primary-600 hover:bg-primary-50 rounded-xl transition uppercase tracking-widest border border-slate-50 mt-2 active:scale-95">
                    Tüm Sevkiyatları Gör
                 </Link>
              </div>
           </div>
        </div>

        <div className="dashboard-card border-none shadow-xl shadow-slate-200/50 overflow-hidden !p-0 bg-white group">
          <div className="p-8 border-b border-slate-50 flex items-center justify-between bg-slate-50/30">
             <div>
                <h3 className="text-xl font-black text-slate-800 flex items-center gap-3 tracking-tighter uppercase">
                   <BarChart3 size={24} className="text-primary-600" />
                   Detaylı Sevkiyat Verileri
                </h3>
                <p className="text-xs text-slate-400 font-medium mt-1">Sistemdeki son sevkiyatların operasyonel ve mali detayları.</p>
             </div>
             <div className="flex items-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-full border border-emerald-100"><CheckCircle size={14} /> Teslim Edildi</div>
                <div className="flex items-center gap-1.5 bg-amber-50 text-amber-600 px-3 py-1.5 rounded-full border border-amber-100"><Clock size={14} /> Süreçte</div>
             </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                  <th className="px-8 py-5">Tarih / Saat</th>
                  <th className="px-8 py-5">Kargo Bilgileri</th>
                  <th className="px-8 py-5">Güzergah Analizi</th>
                  <th className="px-8 py-5">Birim Maliyet</th>
                  <th className="px-8 py-5 text-center">Operasyonel Durum</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {latestShipments.map((s: any) => (
                  <tr key={s.id} className="hover:bg-slate-50/50 transition duration-300 group/row">
                    <td className="px-8 py-5">
                        <div className="flex flex-col">
                            <span className="text-sm font-bold text-slate-800">{format(s.createdAt, "dd, MMM yyyy", { locale: tr })}</span>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{format(s.createdAt, "HH:mm")}</span>
                        </div>
                    </td>
                    <td className="px-8 py-5">
                        <div className="flex flex-col">
                            <span className="text-sm font-black text-slate-900 group-hover/row:text-primary-600 transition tracking-tighter">{s.trackingNumber}</span>
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Standart Gönderim</span>
                        </div>
                    </td>
                    <td className="px-8 py-5 text-xs font-bold text-slate-500">
                        <div className="flex items-center gap-2 group-hover/row:translate-x-1 transition-transform">
                           <span className="px-2 py-0.5 bg-slate-100 rounded text-slate-600 uppercase text-[9px]">{s.originBranch.city}</span> 
                           <ChevronRight size={10} className="text-slate-300" /> 
                           <span className="px-2 py-0.5 bg-primary-50 rounded text-primary-600 uppercase text-[9px]">{s.destinationBranch.city}</span>
                        </div>
                    </td>
                     <td className="px-8 py-5">
                       <span className="text-sm font-black text-slate-800 tracking-tighter">₺{s.price?.toLocaleString('tr-TR') || "150,00"}</span>
                    </td>
                    <td className="px-8 py-5 text-center">
                      <StatusBadge status={s.currentStatus} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="p-8 bg-slate-50/30 border-t border-slate-50 text-center">
              <Link href="/admin/shipments" className="inline-flex items-center justify-center px-10 h-12 bg-slate-900 text-white font-black text-[10px] uppercase tracking-widest rounded-2xl hover:bg-primary-600 transition-all active:scale-95 shadow-xl shadow-slate-900/10">
                  Tüm Operasyonel Verileri İncele <ChevronRight size={16} className="ml-2" />
              </Link>
          </div>
        </div>
      </div>
    </RoleLayout>
  );
}
