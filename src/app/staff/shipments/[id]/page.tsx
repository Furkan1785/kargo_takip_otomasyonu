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
  ArrowLeft
} from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import { format } from "date-fns";
import { tr } from "date-fns/locale";
import StatusUpdateForm from "@/app/admin/shipments/[id]/StatusUpdateForm";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function StaffShipmentDetail({ params }: { params: { id: string } }) {
  const shipment = await prisma.shipment.findUnique({
    where: { id: params.id },
    include: {
      originBranch: true,
      destinationBranch: true,
      customer: true,
      statusHistory: {
        orderBy: { createdAt: "desc" },
        include: { actorUser: true }
      }
    }
  });

  if (!shipment) notFound();

  const statuses = [
    "Oluşturuldu",
    "Şubede Kabul Edildi",
    "Transfer Sürecinde",
    "Varış Şubesine Ulaştı",
    "Dağıtıma Çıktı",
    "Teslim Edildi",
    "Teslim Edilemedi",
    "İade Sürecinde",
    "İade Edildi",
  ];

  return (
    <RoleLayout role="STAFF">
      <div className="space-y-6 max-w-5xl mx-auto">
        <Link href="/staff/dashboard" className="flex items-center gap-2 text-slate-400 hover:text-primary-600 transition font-bold text-sm uppercase tracking-widest">
           <ArrowLeft size={16} /> Geri Dön
        </Link>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
             <h1 className="text-3xl font-black text-slate-900 font-mono">{shipment.trackingNumber}</h1>
             <div className="flex items-center gap-3">
                <StatusBadge status={shipment.currentStatus} />
                <span className="text-xs text-slate-400 font-bold uppercase tracking-tighter">
                   Kayıt: {format(shipment.createdAt, "dd MMMM yyyy", { locale: tr })}
                </span>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           <div className="lg:col-span-2 space-y-6">
              <div className="dashboard-card group">
                 <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2 border-b border-slate-50 pb-4">
                    <User size={16} className="text-primary-500" /> Sevkiyat Bilgileri
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                       <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Alıcı</p>
                          <p className="text-lg font-bold text-slate-800">{shipment.receiverName}</p>
                          <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
                             <Phone size={14} /> {shipment.receiverPhone}
                          </div>
                       </div>
                       <div>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Adres</p>
                          <div className="flex items-start gap-2 text-slate-600 text-sm mt-1 leading-relaxed">
                             <MapPin size={16} className="shrink-0 text-slate-300 mt-1" />
                             {shipment.receiverAddress}
                          </div>
                       </div>
                    </div>
                    
                    <div className="space-y-4">
                       <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-4">
                          <Package size={24} className="text-primary-500" />
                          <div>
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Paket Tipi</p>
                             <p className="text-sm font-bold text-slate-800">{shipment.packageType} - {shipment.weight} KG</p>
                          </div>
                       </div>
                       <div className="p-4 bg-slate-50 rounded-xl border border-slate-100 flex items-center gap-4">
                          <Truck size={24} className="text-emerald-500" />
                          <div>
                             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">Gönderim Türü</p>
                             <p className="text-sm font-bold text-slate-800 capitalize">{shipment.shippingType}</p>
                          </div>
                       </div>
                    </div>
                 </div>
              </div>

              <div className="dashboard-card">
                 <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2 border-b border-slate-50 pb-4">
                    <History size={16} className="text-primary-500" /> Hareket Geçmişi
                 </h3>
                 <div className="relative pl-6 space-y-8 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                    {shipment.statusHistory.map((h: any, i: number) => (
                       <div key={h.id} className="relative">
                          <div className={`absolute -left-[23px] top-1 w-3.5 h-3.5 rounded-full border-2 border-white ${i === 0 ? 'bg-primary-600 scale-125' : 'bg-slate-300'}`} />
                          <div className="flex justify-between items-start gap-4">
                             <div>
                                <p className={`font-bold text-sm ${i === 0 ? 'text-slate-900' : 'text-slate-500'}`}>{h.status}</p>
                                {h.note && <p className="text-xs text-slate-400 mt-1">{h.note}</p>}
                             </div>
                             <span className="text-[10px] font-bold text-slate-300 uppercase shrink-0">{format(h.createdAt, "dd.MM HH:mm")}</span>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>
           </div>

           <div className="space-y-6">
              <div className="dashboard-card bg-slate-900 border-none shadow-2xl relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600 rounded-full blur-[60px] opacity-20 -mr-16 -mt-16"></div>
                 <h3 className="text-sm font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2 relative">
                    GÜNCELLEME PANELİ
                 </h3>
                 <StatusUpdateForm shipmentId={shipment.id} currentStatus={shipment.currentStatus} statuses={statuses} />
                 
                 <div className="mt-8 p-4 bg-slate-800/50 rounded-xl border border-slate-700/50 flex items-start gap-3 relative">
                    <Clock size={16} className="text-amber-500 shrink-0 mt-0.5" />
                    <p className="text-[10px] font-medium text-slate-400 leading-normal uppercase tracking-wider">
                       Yapılan her güncelleme müşteriye anlık bildirim olarak iletilecektir. Lütfen doğru bilgi girdiğinizden emin olun.
                    </p>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </RoleLayout>
  );
}
