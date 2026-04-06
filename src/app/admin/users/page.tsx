import RoleLayout from "@/components/RoleLayout";
import { prisma } from "@/lib/prisma";
import { 
  User, 
  Mail, 
  ShieldCheck, 
  Package, 
  MoreVertical,
  Calendar,
  Search,
  Plus,
  ChevronRight
} from "lucide-react";
import { format } from "date-fns";
import { tr } from "date-fns/locale";
import AddUserModal from "./AddUserModal";
import Link from "next/link";

export default async function AdminUsers({ searchParams }: { searchParams: { q?: string } }) {
  const query = searchParams.q || "";

  const users = await prisma.user.findMany({
    where: {
      role: "CUSTOMER",
      OR: [
        { name: { contains: query } },
        { email: { contains: query } },
      ]
    },
    include: {
      _count: {
        select: { shipments: true }
      }
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <RoleLayout role="ADMIN">
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Müşteri Yönetimi</h1>
            <p className="text-slate-500">Sistemdeki tüm kayıtlı müşteriler.</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <form action="">
                    <input
                    name="q"
                    type="text"
                    placeholder="Müşteri Ara..."
                    defaultValue={query}
                    className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-primary-500 w-[240px] transition h-10 shadow-sm"
                    />
                </form>
             </div>
             <AddUserModal role="CUSTOMER" />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 text-slate-600">
          {users.map((user: any) => (
            <div key={user.id} className="dashboard-card group hover:border-primary-500 hover:shadow-xl transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary-100/20 rounded-bl-full -mr-8 -mt-8 group-hover:bg-primary-500/10 transition-colors" />
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600 font-black text-xl uppercase shadow-sm border border-white ring-2 ring-primary-50">
                    {user.name[0]}
                  </div>
                  <button className="text-slate-300 hover:text-slate-500 p-1">
                    <MoreVertical size={20} />
                  </button>
                </div>
                <div className="space-y-1">
                  <h3 className="font-black text-slate-800 text-lg group-hover:text-primary-600 transition truncate tracking-tight">{user.name}</h3>
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-400">
                    <Mail size={14} className="shrink-0" />
                    <span className="truncate">{user.email}</span>
                  </div>
                </div>
                
                <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between">
                  <Link 
                    href={`/admin/shipments?customerId=${user.id}`}
                    className="flex flex-col group/btn active:scale-95 transition-all"
                  >
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1 group-hover/btn:text-primary-500">Kargo Sayısı</span>
                    <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100 group-hover/btn:border-primary-100 group-hover/btn:bg-white transition-all shadow-sm">
                       <Package size={16} className="text-primary-500" />
                       <span className="font-black text-slate-800">{user._count.shipments}</span>
                       <ChevronRight size={14} className="text-slate-300 group-hover/btn:text-primary-500 ml-1" />
                    </div>
                  </Link>
                  <div className="flex flex-col text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Kayıt Tarihi</span>
                    <div className="flex items-center gap-1.5 text-slate-500 text-xs justify-end font-bold uppercase py-2">
                       <Calendar size={13} className="text-slate-300" />
                       <span>{format(user.createdAt, "dd.MM.yyyy")}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </RoleLayout>
  );
}
