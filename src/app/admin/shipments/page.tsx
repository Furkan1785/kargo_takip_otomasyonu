import RoleLayout from "@/components/RoleLayout";
import { prisma } from "@/lib/prisma";
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  ArrowRight, 
  ChevronRight,
  Clock,
  MapPin,
  Calendar,
  Box,
  Truck,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  UserCircle
} from "lucide-react";
import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";
import { format } from "date-fns";
import { tr } from "date-fns/locale";

export default async function AdminShipments({ 
  searchParams 
}: { 
  searchParams: { q?: string; branchId?: string; customerId?: string; staffId?: string; status?: string } 
}) {
  const query = searchParams.q || "";
  const branchId = searchParams.branchId;
  const customerId = searchParams.customerId;
  const staffId = searchParams.staffId;
  const status = searchParams.status;

  const where: any = {
    AND: [
      {
        OR: [
          { trackingNumber: { contains: query } },
          { senderName: { contains: query } },
          { receiverName: { contains: query } },
        ]
      }
    ]
  };

  if (branchId) {
    where.AND.push({
      OR: [
        { originBranchId: branchId },
        { destinationBranchId: branchId },
        { currentBranchId: branchId }
      ]
    });
  }

  if (customerId) {
    where.AND.push({ customerId });
  }

  if (staffId) {
    where.AND.push({ assignedStaffId: staffId });
  }

  if (status) {
    where.AND.push({ currentStatus: status });
  }
  
  const shipments = await prisma.shipment.findMany({
    where,
    include: {
      originBranch: true,
      destinationBranch: true,
      customer: true,
      assignedStaff: true,
    },
    orderBy: { createdAt: "desc" },
  });

  const isFiltered = query || branchId || customerId || staffId || status;

  return (
    <RoleLayout role="ADMIN">
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Tüm Kargolar</h1>
            <p className="text-slate-500">Sistemdeki tüm sevkiyatları yönetin.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <form action="">
                <input
                  name="q"
                  type="text"
                  placeholder="Takip No veya İsim..."
                  defaultValue={query}
                  className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-primary-500 w-[240px] transition h-10 shadow-sm"
                />
              </form>
            </div>
            {isFiltered && (
              <Link 
                href="/admin/shipments"
                className="btn-secondary h-10 px-4 flex items-center justify-center gap-2 text-rose-600 border-rose-100 hover:bg-rose-50 transition-all font-bold text-xs uppercase tracking-widest"
              >
                <XCircle size={18} />
                <span>Filtreleri Temizle</span>
              </Link>
            )}
            <button className="btn-secondary h-10 flex items-center justify-center gap-2">
              <Filter size={18} />
              <span>Filtre</span>
            </button>
          </div>
        </div>

        <div className="dashboard-card !p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-100 uppercase text-[11px] font-bold text-slate-500 tracking-wider">
                  <th className="px-6 py-4">Takip No / Tarih</th>
                  <th className="px-6 py-4">Gönderici / Alıcı</th>
                  <th className="px-6 py-4">Rota</th>
                  <th className="px-6 py-4">Personel</th>
                  <th className="px-6 py-4 text-center">Durum</th>
                  <th className="px-6 py-4 text-right">İşlem</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {shipments.length === 0 ? (
                    <tr>
                        <td colSpan={6} className="py-20 text-center text-slate-400">
                            Hiç kargo bulunamadı.
                        </td>
                    </tr>
                ) : shipments.map((shipment: any) => (
                  <tr key={shipment.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-700 font-mono tracking-tight group-hover:text-primary-600 transition">
                            {shipment.trackingNumber}
                        </span>
                        <span className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                          <Calendar size={12} />
                          {format(shipment.createdAt, "dd MMM yyyy", { locale: tr })}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col text-sm">
                        <span className="font-semibold text-slate-600">{shipment.senderName}</span>
                        <div className="flex items-center gap-2 my-0.5">
                            <ArrowRight size={14} className="text-slate-300" />
                        </div>
                        <span className="font-semibold text-slate-600">{shipment.receiverName}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col text-xs space-y-1">
                        <div className="flex items-center gap-1.5 text-slate-500">
                            <MapPin size={14} className="shrink-0" />
                            <span className="truncate max-w-[150px]">{shipment.originBranch.name}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-slate-500">
                            <ChevronRight size={14} className="shrink-0 text-slate-300" />
                            <span className="truncate max-w-[150px] font-medium text-slate-600">{shipment.destinationBranch.name}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                        {shipment.assignedStaff ? (
                            <div className="flex items-center gap-2 text-sm">
                                <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 shadow-sm border border-primary-100 ring-2 ring-white">
                                    <UserCircle size={18} />
                                </div>
                                <span className="font-bold text-slate-700 tracking-tight">{shipment.assignedStaff.name}</span>
                            </div>
                        ) : (
                            <span className="text-[10px] bg-slate-100 text-slate-400 px-2 py-1 rounded-md font-black uppercase tracking-widest border border-slate-200">
                                ATANMAMIŞ
                            </span>
                        )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <StatusBadge status={shipment.currentStatus} />
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link 
                        href={`/admin/shipments/${shipment.id}`}
                        className="p-2 inline-flex items-center justify-center rounded-lg hover:bg-white border border-transparent hover:border-slate-200 hover:shadow-sm text-slate-400 group-hover:text-primary-600 transition-all font-medium text-sm gap-2"
                      >
                        İncele
                        <ChevronRight size={16} />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </RoleLayout>
  );
}
