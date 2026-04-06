import RoleLayout from "@/components/RoleLayout";
import { prisma } from "@/lib/prisma";
import { 
  UserCircle, 
  Mail, 
  Shield, 
  Package, 
  ExternalLink,
  Search,
  UserPlus,
  ChevronRight,
  TrendingUp
} from "lucide-react";
import Link from "next/link";
import AddUserModal from "../users/AddUserModal";

export default async function AdminStaff({ searchParams }: { searchParams: { q?: string } }) {
  const query = searchParams.q || "";

  const [staff, branches] = await Promise.all([
    prisma.user.findMany({
      where: {
        role: "STAFF",
        OR: [
          { name: { contains: query } },
          { email: { contains: query } },
        ]
      },
      include: {
        branch: true,
        _count: {
          select: { assignedShipments: true }
        }
      } as any,
      orderBy: { createdAt: "desc" },
    }),
    prisma.branch.findMany({ select: { id: true, name: true } })
  ]);

  return (
    <RoleLayout role="ADMIN">
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Personel Yönetimi</h1>
            <p className="text-slate-500">Sistemdeki aktif görevli personeller.</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <form action="">
                    <input
                    name="q"
                    type="text"
                    placeholder="Personel Ara..."
                    defaultValue={query}
                    className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-primary-500 w-[240px] transition h-10 shadow-sm"
                    />
                </form>
             </div>
             <AddUserModal role="STAFF" branches={branches} />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {staff.map((p: any) => (
            <div key={p.id} className="dashboard-card border-none ring-1 ring-slate-100 bg-white hover:ring-primary-500 hover:shadow-xl hover:shadow-primary-600/5 transition-all duration-300 group overflow-hidden relative">
               <div className="absolute top-0 right-0 w-24 h-24 bg-primary-100/30 rounded-bl-[60px] -mr-12 -mt-12 group-hover:bg-primary-600/10 transition-colors" />

               <div className="relative z-10">
                 <div className="flex items-center gap-4 mb-8">
                    <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-lg ring-4 ring-white">
                        <UserCircle size={28} />
                    </div>
                    <div>
                        <h3 className="font-black text-slate-900 text-lg leading-tight tracking-tight group-hover:text-primary-600 transition truncate max-w-[180px]">{p.name}</h3>
                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-extrabold uppercase tracking-widest mt-1">
                            <Shield size={12} className="text-primary-500" /> 
                            {p.branch?.name || "ŞUBE ATANMADI"}
                        </div>
                    </div>
                 </div>
                 
                 <div className="space-y-4 mb-8">
                    <div className="flex items-center justify-between p-3 bg-slate-50 border border-slate-50 rounded-xl hover:bg-white hover:border-slate-100 transition group-hover:shadow-sm">
                        <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">E-posta</span>
                        <span className="text-slate-700 font-bold text-xs truncate max-w-[140px]">{p.email}</span>
                    </div>
                    
                    <Link 
                      href={`/admin/shipments?staffId=${p.id}`}
                      className="flex items-center justify-between p-4 bg-primary-50/50 hover:bg-white border border-transparent hover:border-primary-100 rounded-2xl transition hover:shadow-md group/btn active:scale-95"
                    >
                        <div className="flex flex-col">
                            <span className="text-[10px] text-primary-500 font-black uppercase tracking-widest mb-1">Atanan Kargo</span>
                            <div className="flex items-center gap-2 text-primary-700 font-black text-xl leading-none">
                                <Package size={18} />
                                {p._count.assignedShipments}
                            </div>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center shadow-sm group-hover/btn:bg-primary-600 group-hover/btn:text-white transition group-hover/btn:rotate-[-5deg]">
                            <ChevronRight size={20} />
                        </div>
                    </Link>
                 </div>

                 <div className="flex items-center gap-2">
                    <button className="flex-1 h-10 bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs font-black uppercase tracking-widest rounded-xl transition-all">
                       İşlemler
                    </button>
                    <button className="flex-1 h-10 bg-slate-900 hover:bg-primary-600 text-white text-xs font-black uppercase tracking-widest rounded-xl transition-all shadow-lg shadow-slate-900/10">
                       Profil
                    </button>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </RoleLayout>
  );
}
