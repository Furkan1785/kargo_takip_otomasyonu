import RoleLayout from "@/components/RoleLayout";
import { prisma } from "@/lib/prisma";
import { 
  Building2, 
  MapPin, 
  Search, 
  Plus, 
  ChevronRight,
  TrendingUp,
  Package
} from "lucide-react";
import Link from "next/link";
import AddBranchModal from "./AddBranchModal";

export default async function AdminBranches({ searchParams }: { searchParams: { q?: string } }) {
  const query = searchParams.q || "";

  const branches = await prisma.branch.findMany({
    where: {
      OR: [
        { name: { contains: query } },
        { city: { contains: query } },
      ]
    },
    include: {
      _count: {
        select: { currentShipments: true }
      }
    },
    orderBy: { createdAt: "asc" },
  });

  return (
    <RoleLayout role="ADMIN">
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Şube Yönetimi</h1>
            <p className="text-slate-500">Operasyonel şube ağınız.</p>
          </div>
          <div className="flex items-center gap-3">
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <form action="">
                    <input
                    name="q"
                    type="text"
                    placeholder="Şube veya Şehir..."
                    defaultValue={query}
                    className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-primary-500 w-[240px] transition h-10 shadow-sm"
                    />
                </form>
             </div>
             <AddBranchModal />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {branches.map((branch: any) => (
            <div key={branch.id} className="dashboard-card hover:border-primary-500 hover:shadow-xl transition-all group relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50/50 rounded-bl-[100px] -mr-10 -mt-10 group-hover:bg-primary-100/50 transition duration-500" />
               
               <div className="relative z-10">
                 <div className="flex items-start justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center text-primary-600 transition group-hover:bg-primary-600 group-hover:text-white shadow-sm ring-4 ring-white">
                        <Building2 size={24} />
                    </div>
                    <div className="p-1 px-3 bg-slate-50 border border-slate-100 rounded-full text-[10px] font-bold text-slate-400 uppercase tracking-tighter shadow-sm flex items-center gap-1.5 group-hover:bg-primary-50 group-hover:text-primary-600 transition">
                        <TrendingUp size={12} /> AKTİF
                    </div>
                 </div>
                 
                 <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-800 group-hover:text-primary-600 transition">{branch.name}</h3>
                      <div className="flex items-center gap-1.5 text-sm text-slate-400 mt-1 font-medium">
                          <MapPin size={14} className="text-slate-300" /> {branch.city}
                      </div>
                    </div>
                    
                    <Link 
                      href={`/admin/shipments?branchId=${branch.id}`}
                      className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100 mt-6 group-hover:bg-white group-hover:border-primary-100 transition shadow-sm group/btn active:scale-95"
                    >
                        <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-slate-400 group-hover/btn:bg-primary-100 group-hover/btn:text-primary-600 transition shadow-sm border border-slate-50 group-hover/btn:border-primary-100">
                             <Package size={20} />
                        </div>
                        <div className="flex-1">
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Stoktaki Kargo</p>
                            <p className="text-xl font-black text-slate-800 leading-none">{branch._count.currentShipments}</p>
                        </div>
                        <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-300 group-hover/btn:bg-primary-600 group-hover/btn:text-white transition">
                             <ChevronRight size={18} />
                        </div>
                    </Link>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </RoleLayout>
  );
}
