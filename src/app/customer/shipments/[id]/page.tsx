import RoleLayout from "@/components/RoleLayout";
import { prisma } from "@/lib/prisma";
import { 
  Package, 
  MapPin, 
  Truck, 
  Clock, 
  History,
  Phone,
  User,
  ChevronRight,
  ArrowLeft,
  Calendar,
  Box,
  TrendingUp,
  CreditCard,
  Layers,
  CheckCircle2,
  AlertCircle
} from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import { format } from "date-fns";
import { tr } from "date-fns/locale";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SuccessToastButton, ScrollToButton } from "@/components/InteractiveFeatures";

export default async function CustomerShipmentDetail({ params }: { params: { id: string } }) {
  const shipment = await prisma.shipment.findUnique({
    where: { id: params.id },
    include: {
      originBranch: true,
      destinationBranch: true,
      assignedStaff: {
        include: {
          branch: true
        }
      },
      statusHistory: {
        orderBy: { createdAt: "desc" },
        include: { actorUser: true }
      }
    } as any
  }) as any;

  if (!shipment) notFound();

  return (
    <RoleLayout role="CUSTOMER">
      <div className="space-y-6 max-w-5xl mx-auto pb-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
           <div className="space-y-3">
              <Link href="/customer/shipments" className="flex items-center gap-2 text-slate-400 hover:text-primary-600 transition font-bold text-xs uppercase tracking-widest">
                 <ArrowLeft size={16} /> Kargolarım
              </Link>
              <h1 className="text-4xl font-black text-slate-900 font-mono tracking-tighter">{shipment.trackingNumber}</h1>
              <div className="flex items-center gap-3">
                 <StatusBadge status={shipment.currentStatus} />
                 <span className="text-xs text-slate-400 font-bold uppercase tracking-tighter flex items-center gap-1.5">
                    <Calendar size={14} className="text-slate-300" />
                    Gönderim: {format(shipment.createdAt, "dd MMMM yyyy", { locale: tr })}
                 </span>
              </div>
           </div>

           <div className="flex items-center gap-3">
              <SuccessToastButton
                message="Gerçek zamanlı takip sistemi şu an simüle ediliyor. Kuryemiz hareket halindedir."
                className="btn-secondary h-12 px-6 flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest shadow-sm hover:border-primary-500 hover:text-primary-600 transition duration-300"
              >
                  <TrendingUp size={18} />
                  <span>Gerçek Zamanlı Takip</span>
              </SuccessToastButton>
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 space-y-8">
              {/* Route Map Visualizer */}
              <div className="dashboard-card bg-slate-50 border-none shadow-inner p-10 flex flex-col items-center group relative overflow-hidden">
                 <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition duration-500"></div>
                 <div className="w-full flex items-center justify-between mb-10 relative px-4 md:px-12">
                     <div className="flex flex-col items-center gap-3 relative z-10">
                        <div className="w-16 h-16 bg-white rounded-3xl shadow-xl flex items-center justify-center text-primary-600 border border-slate-100 group-hover:scale-110 transition duration-300 ring-4 ring-primary-50">
                            <MapPin size={32} />
                        </div>
                        <p className="text-xs font-black text-slate-900 uppercase tracking-tighter">{shipment.originBranch.city}</p>
                     </div>
                     <div className="flex-1 h-1 bg-slate-200 relative mx-4 rounded-full overflow-hidden min-w-[50px]">
                        <div className="absolute h-full bg-primary-600 w-2/3 animate-[shimmer_2s_infinite]"></div>
                     </div>
                     <div className="flex flex-col items-center gap-3 relative z-10">
                        <div className="w-16 h-16 bg-white rounded-3xl shadow-xl flex items-center justify-center text-slate-400 border border-slate-100 group-hover:scale-110 transition duration-300">
                            <Truck size={32} />
                        </div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">TRANSFER</p>
                     </div>
                     <div className="flex-1 h-1 bg-slate-200 relative mx-4 rounded-full overflow-hidden min-w-[50px]"></div>
                     <div className="flex flex-col items-center gap-3 relative z-10">
                        <div className="w-16 h-16 bg-slate-900 rounded-3xl shadow-xl flex items-center justify-center text-white border border-slate-800 transition duration-300 group-hover:shadow-primary-600/20 group-hover:scale-110">
                            <Package size={32} />
                        </div>
                        <p className="text-xs font-black text-slate-900 uppercase tracking-tighter">{shipment.destinationBranch.city}</p>
                     </div>
                 </div>
                 <div className="flex items-center gap-3 py-3 px-6 bg-white rounded-2xl border border-slate-100 shadow-sm text-sm font-bold text-slate-500 uppercase tracking-widest relative">
                    <Clock size={16} className="text-primary-600" /> Tahmini Teslimat: <span className="text-slate-900">Salı, 14 Mart</span>
                 </div>
              </div>

              {/* Detail Panels Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="dashboard-card border-none bg-white shadow-xl shadow-slate-200/50">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2 border-b border-slate-50 pb-4">
                       <User size={14} className="text-primary-500" /> ALICI BİLGİSİ
                    </h3>
                    <div className="space-y-4">
                       <div>
                          <p className="text-lg font-black text-slate-900 tracking-tight leading-none mb-1">{shipment.receiverName}</p>
                          <p className="text-xs text-slate-500 font-bold flex items-center gap-1.5"><Phone size={12} /> {shipment.receiverPhone}</p>
                       </div>
                       <div className="pt-2">
                          <p className="text-xs text-slate-400 font-bold uppercase tracking-tight mb-2">Teslimat Adresi</p>
                          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 leading-relaxed text-sm font-medium text-slate-700">
                             {shipment.receiverAddress}
                          </div>
                       </div>
                    </div>
                 </div>

                 <div className="dashboard-card border-none bg-white shadow-xl shadow-slate-200/50">
                    <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2 border-b border-slate-50 pb-4">
                       <Box size={14} className="text-primary-500" /> GÖNDERİ ÖZETİ
                    </h3>
                    <div className="space-y-5">
                       <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-400 font-bold uppercase tracking-tight">Paket Tipi</span>
                          <span className="text-slate-700 font-black flex items-center gap-1.5"><Layers size={14} className="text-primary-400" /> {shipment.packageType}</span>
                       </div>
                       <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-400 font-bold uppercase tracking-tight">Ağırlık</span>
                          <span className="text-slate-700 font-black">{shipment.weight} KG</span>
                       </div>
                       <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-400 font-bold uppercase tracking-tight">Hizmet Türü</span>
                          <span className="text-primary-600 font-black uppercase tracking-widest flex items-center gap-1.5"><Truck size={14} /> {shipment.shippingType}</span>
                       </div>
                       <div className="pt-4 border-t border-slate-50 mt-4">
                          <div className="flex items-center justify-between">
                             <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Ödeme Durumu</span>
                             <div className="flex items-center gap-1.5 text-emerald-600 font-black text-sm">
                                <CreditCard size={14} /> ÖDENDİ
                             </div>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Detailed Timeline */}
              <div id="shipment-history" className="dashboard-card border-none bg-white shadow-xl shadow-slate-200/50">
                 <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-10 flex items-center gap-3">
                    <History size={20} className="text-primary-600" /> Kargo Hareketleri
                 </h3>
                 <div className="relative pl-10 space-y-12 before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                    {shipment.statusHistory.map((h: any, i: number) => (
                       <div key={h.id} className="relative group">
                          <div className={`absolute -left-[30px] top-1.5 w-5 h-5 rounded-full border-4 border-white shadow-xl transition-all duration-300 ${i === 0 ? 'bg-primary-600 scale-125 ring-8 ring-primary-100/50 z-10' : 'bg-slate-200 group-hover:bg-primary-300'}`} />
                          <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                             <div className="space-y-1">
                                <div className="flex items-center gap-3">
                                   <p className={`text-lg font-black tracking-tight leading-none ${i === 0 ? 'text-slate-900 group-hover:text-primary-600 transition' : 'text-slate-500'}`}>{h.status}</p>
                                   {i === 0 && <span className="bg-primary-100 text-primary-700 text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest animate-pulse">AKTİF</span>}
                                </div>
                                {h.note && <p className="text-sm font-medium text-slate-500 max-w-[400px] leading-relaxed italic">{h.note}</p>}
                                <div className="mt-4 pt-4 border-t border-slate-50 md:hidden">
                                    <span className="text-xs font-bold text-slate-400">{format(h.createdAt, "dd MMMM yyyy HH:mm", { locale: tr })}</span>
                                </div>
                             </div>
                             <div className="hidden md:flex flex-col items-end gap-1">
                                <p className="text-sm font-black text-slate-900 font-mono tracking-tighter uppercase">{format(h.createdAt, "dd MMM yyyy")}</p>
                                <p className="text-xs font-bold text-slate-300 uppercase tracking-widest">{format(h.createdAt, "HH:mm")}</p>
                             </div>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
           </div>

            <div className="space-y-8">
               {/* Sorumlu Personel Bilgisi */}
               <div className="dashboard-card bg-slate-50 border-white shadow-xl shadow-slate-200/50 p-6 space-y-4">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 flex items-center gap-2 border-b border-white pb-3">
                     <User size={14} className="text-primary-500" /> SORUMLU PERSONEL
                  </h4>

                  {shipment.assignedStaff ? (
                     <div className="space-y-4">
                        <div className="flex items-center gap-3">
                           <div className="w-12 h-12 bg-primary-100 rounded-2xl flex items-center justify-center text-primary-600 font-bold text-xl">
                              {shipment.assignedStaff.name.charAt(0)}
                           </div>
                           <div>
                              <p className="text-sm font-black text-slate-900 leading-none mb-1">{shipment.assignedStaff.name}</p>
                              <p className="text-[10px] font-bold text-primary-600 uppercase tracking-tighter bg-primary-50 px-2 py-0.5 rounded-full inline-block">
                                 {shipment.assignedStaff.branch?.name || "Bölge Operasyon"}
                              </p>
                           </div>
                        </div>

                        <div className="pt-2">
                           <a
                              href={`tel:${shipment.assignedStaff.phone}`}
                              className="w-full h-12 bg-white border border-slate-200 text-slate-900 font-black text-xs uppercase tracking-widest rounded-xl hover:border-emerald-500 hover:text-emerald-600 transition duration-300 shadow-sm flex items-center justify-center gap-3 active:scale-95"
                           >
                              <Phone size={18} className="text-emerald-500" />
                              {shipment.assignedStaff.phone || "Telefon Yok"}
                           </a>
                        </div>

                        <p className="text-[10px] text-slate-400 font-bold text-center leading-relaxed italic">
                           Kuryemiz ile çalışma saatleri içerisinde iletişime geçebilirsiniz.
                        </p>
                     </div>
                  ) : (
                     <div className="flex flex-col items-center py-4 text-center space-y-2">
                        <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-300">
                           <History size={20} />
                        </div>
                        <p className="text-xs font-bold text-slate-500">Personel Atanıyor...</p>
                        <p className="text-[10px] text-slate-400 leading-relaxed px-4">
                           Kargonuz işleme alındığında personel bilgileri burada görünecektir.
                        </p>
                     </div>
                  )}
               </div>

               <div className="dashboard-card bg-slate-900 border-none shadow-2xl p-8 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600 rounded-full blur-[60px] opacity-20 -mr-16 -mt-16 group-hover:scale-150 transition duration-700"></div>
                 <h4 className="text-white text-lg font-black tracking-tight uppercase mb-6 relative">Hizmet Kalitesi</h4>
                 <div className="space-y-6 relative">
                    <div className="p-4 bg-slate-800/50 rounded-2xl border border-slate-700/50 space-y-3">
                        <div className="flex items-center justify-between font-bold text-xs uppercase tracking-widest text-slate-400">
                           <span>Müşteri Desteği</span>
                           <span className="text-primary-400 h-6 px-2 bg-primary-950/50 rounded flex items-center">7/24</span>
                        </div>
                         <p className="text-sm font-medium text-slate-300 leading-relaxed">Kargonuz ile ilgili her türlü sorunuz için destek ekibimizle iletişime geçebilirsiniz.</p>
                        <SuccessToastButton
                          message="Destek talebiniz alındı. Bir temsilci en kısa sürede sizinle iletişime geçecektir."
                          className="w-full h-10 bg-white text-slate-900 font-black text-xs uppercase tracking-widest rounded-xl hover:bg-primary-500 hover:text-white transition duration-300 shadow-lg shadow-white/5 active:scale-95"
                        >
                          Destek Al
                        </SuccessToastButton>
                    </div>

                    <div className="flex items-center gap-4 text-white">
                        <div className="w-10 h-10 rounded-full border border-slate-700 flex items-center justify-center text-primary-500 shadow-xl shadow-primary-500/10"><CheckCircle2 size={24} /></div>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">SİGORTALI GÖNDERİM</p>
                    </div>
                 </div>
              </div>

              <div className="dashboard-card border-none bg-amber-50 shadow-xl shadow-amber-500/5 p-8 border-l-4 border-l-amber-500">
                 <div className="flex items-center gap-3 mb-6">
                    <AlertCircle size={24} className="text-amber-600" />
                    <h3 className="text-sm font-black uppercase tracking-widest text-amber-700">Önemli Hatırlatma</h3>
                 </div>
                 <p className="text-sm font-medium text-amber-900/70 leading-relaxed">
                    Kargonuz teslim edildiğinde lütfen hasar kontrolü yapınız. Herhangi bir sorun durumunda kurye gitmeden tutanak tutturmanız gerekmektedir.
                 </p>
              </div>

              <ScrollToButton
                 targetId="shipment-history"
                 className="dashboard-card border-slate-100 flex flex-col items-center justify-center p-10 space-y-6 bg-white shadow-xl shadow-slate-200/40 w-full hover:border-primary-500 transition group"
               >
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-200 animate-bounce group-hover:bg-primary-50 group-hover:text-primary-500">
                     <History size={40} />
                  </div>
                  <p className="text-xs font-black text-slate-400 uppercase tracking-widest text-center leading-relaxed group-hover:text-slate-600">Detaylı geçmiş kayıtları sistemimizde güvenle saklanmaktadır. <br/> <span className="text-primary-600">Görüntülemek İçin Tıklayın</span></p>
               </ScrollToButton>
           </div>
        </div>
      </div>
    </RoleLayout>
  );
}
