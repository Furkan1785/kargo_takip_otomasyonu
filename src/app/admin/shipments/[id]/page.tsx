import RoleLayout from "@/components/RoleLayout";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { 
  Package, 
  MapPin, 
  MapPinIcon,
  Truck, 
  Clock, 
  Bell, 
  History,
  User,
  Phone,
  Weight,
  Layers,
  ChevronRight,
  AlertCircle
} from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import { format } from "date-fns";
import { tr } from "date-fns/locale";
import StatusUpdateForm from "./StatusUpdateForm";
import StaffAssignForm from "./StaffAssignForm";
import { notFound } from "next/navigation";

export default async function ShipmentDetail({ params }: { params: { id: string } }) {
  const shipment = await prisma.shipment.findUnique({
    where: { id: params.id },
    include: {
      originBranch: true,
      destinationBranch: true,
      currentBranch: true,
      customer: true,
      assignedStaff: true,
      statusHistory: {
        orderBy: { createdAt: "desc" },
        include: { actorUser: true }
      }
    }
  });

  if (!shipment) notFound();

  const allStaff = await prisma.user.findMany({
    where: { role: "STAFF" }
  });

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
    <RoleLayout role="ADMIN">
      <div className="space-y-8 max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
          <div className="space-y-3">
             <div className="flex items-center gap-2 text-slate-400 font-medium text-sm">
                <Link href="/admin/shipments" className="hover:text-primary-600 transition">Kargolar</Link>
                <ChevronRight size={14} />
                <span className="text-slate-900">{shipment.trackingNumber}</span>
             </div>
             <h1 className="text-4xl font-black text-slate-900 font-mono tracking-tighter">
                {shipment.trackingNumber}
             </h1>
             <div className="flex items-center gap-4">
                <StatusBadge status={shipment.currentStatus} />
                <span className="text-slate-400 text-sm flex items-center gap-1">
                   <Clock size={14} />
                   Son Güncelleme: {format(shipment.updatedAt, "dd MMMM HH:mm", { locale: tr })}
                </span>
             </div>
          </div>
          
          <div className="flex items-center gap-3">
            <StaffAssignForm shipmentId={shipment.id} currentStaffId={shipment.assignedStaffId || ""} staffList={allStaff} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Info Columns */}
          <div className="lg:col-span-2 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Sender & Receiver Card */}
              <div className="dashboard-card overflow-visible">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6 flex items-center gap-2">
                   <User size={16} /> Gönderici ve Alıcı Bilgileri
                </h3>
                <div className="space-y-6">
                  <div className="space-y-2 group">
                    <p className="text-xs font-bold text-primary-600 uppercase">Gönderici</p>
                    <p className="text-lg font-bold text-slate-800">{shipment.senderName}</p>
                    <p className="text-sm text-slate-500 flex items-center gap-2">
                        <Phone size={14} /> {shipment.senderPhone}
                    </p>
                    <p className="text-sm text-slate-500 flex items-start gap-2 pt-1 border-t border-slate-50 mt-2">
                        <MapPin size={14} className="mt-1 shrink-0 text-slate-400" /> {shipment.senderAddress}
                    </p>
                  </div>
                  <div className="w-full h-px bg-slate-100" />
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-emerald-600 uppercase">Alıcı</p>
                    <p className="text-lg font-bold text-slate-800">{shipment.receiverName}</p>
                    <p className="text-sm text-slate-500 flex items-center gap-2">
                        <Phone size={14} /> {shipment.receiverPhone}
                    </p>
                    <p className="text-sm text-slate-500 flex items-start gap-2 pt-1 border-t border-slate-50 mt-2">
                        <MapPin size={14} className="mt-1 shrink-0 text-slate-400" /> {shipment.receiverAddress}
                    </p>
                  </div>
                </div>
              </div>

              {/* Package & Branch Details */}
              <div className="space-y-6">
                <div className="dashboard-card h-full">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6">
                     Paket Detayları
                  </h3>
                  <div className="grid grid-cols-2 gap-6">
                     <div className="space-y-1">
                        <p className="text-xs text-slate-400 uppercase font-medium">Tur</p>
                        <p className="font-bold text-slate-700 flex items-center gap-2 capitalize">
                           <Package size={16} className="text-primary-500" /> {shipment.packageType}
                        </p>
                     </div>
                     <div className="space-y-1">
                        <p className="text-xs text-slate-400 uppercase font-medium">Ağırlık</p>
                        <p className="font-bold text-slate-700 flex items-center gap-2">
                           <Weight size={16} className="text-primary-500" /> {shipment.weight} KG
                        </p>
                     </div>
                     <div className="space-y-1">
                        <p className="text-xs text-slate-400 uppercase font-medium">Gönderim</p>
                        <p className="font-bold text-slate-700 capitalize flex items-center gap-2">
                           <Truck size={16} className="text-primary-500" /> {shipment.shippingType}
                        </p>
                     </div>
                     <div className="space-y-1 flex flex-col justify-center">
                        <p className="text-xs text-slate-400 uppercase font-medium">Özellik</p>
                        <div className="flex gap-2 mt-1">
                            {shipment.fragile && <span className="bg-orange-100 text-orange-700 p-1 px-2 rounded text-[10px] font-bold">KIRILABİLİR</span>}
                            {shipment.cashOnDelivery && <span className="bg-blue-100 text-blue-700 p-1 px-2 rounded text-[10px] font-bold">KAPIDA ÖDEME</span>}
                        </div>
                     </div>
                  </div>
                  
                  <div className="mt-8 space-y-4 pt-6 border-t border-slate-100">
                    <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                            <MapPinIcon size={16} className="text-slate-500" />
                        </div>
                        <div>
                            <p className="text-xs text-slate-400 uppercase font-bold">Çıkış Şubesi</p>
                            <p className="text-sm font-semibold text-slate-700">{shipment.originBranch.name}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center shrink-0">
                            <div className="w-2 h-2 rounded-full bg-primary-600 animate-pulse" />
                        </div>
                        <div>
                            <p className="text-xs text-slate-400 uppercase font-bold">Varış Şubesi</p>
                            <p className="text-sm font-bold text-slate-900">{shipment.destinationBranch.name}</p>
                        </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* History Section */}
            <div className="dashboard-card">
              <h3 className="text-lg font-bold text-slate-800 mb-8 flex items-center gap-3">
                 <History size={24} className="text-primary-600" />
                 Kargo Geçmişi ve Hareketleri
              </h3>
              <div className="relative pl-8 space-y-10 before:absolute before:left-[15px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100">
                 {shipment.statusHistory.map((history: any, idx: number) => (
                    <div key={history.id} className="relative group">
                       <div className={`absolute -left-10 top-0 w-4 h-4 rounded-full border-4 border-white shadow-sm transition duration-300 ${idx === 0 ? 'bg-primary-600 scale-125 ring-4 ring-primary-100' : 'bg-slate-300 group-hover:bg-primary-400'}`} />
                       <div className="flex flex-col md:flex-row md:items-start justify-between gap-2">
                          <div>
                            <p className={`font-bold ${idx === 0 ? 'text-slate-900 text-lg' : 'text-slate-600'}`}>{history.status}</p>
                            {history.note && <p className="text-slate-500 text-sm mt-1">{history.note}</p>}
                            <div className="flex items-center gap-2 mt-2">
                               <StatusBadge status={history.status} />
                               {history.actorUser && (
                                   <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-0.5 rounded-full font-bold uppercase tracking-tight">
                                      İşlem: {history.actorUser.name}
                                   </span>
                               )}
                            </div>
                          </div>
                          <div className="text-slate-400 text-right shrink-0">
                             <p className="text-xs font-bold font-mono">{format(history.createdAt, "dd.MM.yyyy")}</p>
                             <p className="text-[10px] uppercase font-bold tracking-wider">{format(history.createdAt, "HH:mm")}</p>
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
            </div>
          </div>

          {/* Action Column */}
          <div className="space-y-8">
            <div className="dashboard-card border-slate-900 bg-slate-900 text-white overflow-visible">
               <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                  <Layers size={16} /> Durum Yönetimi
               </h3>
               <StatusUpdateForm shipmentId={shipment.id} currentStatus={shipment.currentStatus} statuses={statuses} />
            </div>

            <div className="dashboard-card bg-primary-50/50 border-primary-100">
               <h3 className="text-sm font-bold uppercase tracking-widest text-primary-600 mb-4 flex items-center gap-2">
                  <Bell size={16} /> Bilgilendirme
               </h3>
               <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Durum güncellendiğinde müşteriye otomatik olarak bildirim gönderilecektir. Kayıtlı müşteri:
               </p>
               <div className="p-3 bg-white rounded-lg shadow-sm border border-primary-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold">
                     {shipment.customer.name[0]}
                  </div>
                  <div>
                     <p className="text-sm font-bold text-slate-800">{shipment.customer.name}</p>
                     <p className="text-xs text-slate-500">{shipment.customer.email}</p>
                  </div>
               </div>
            </div>
            
            <div className="dashboard-card border-slate-200">
                <div className="flex items-center gap-3 mb-4">
                    <AlertCircle size={20} className="text-slate-400" />
                    <h3 className="text-sm font-bold uppercase tracking-widest text-slate-500">Özet Bilgi</h3>
                </div>
                <div className="space-y-3">
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Tahmini Teslimat:</span>
                        <span className="font-semibold text-slate-700">3 İş Günü</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-slate-400">Maliyet:</span>
                        <span className="font-bold text-emerald-600">65.00 TL</span>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </div>
    </RoleLayout>
  );
}


export const dynamic = 'force-dynamic';

