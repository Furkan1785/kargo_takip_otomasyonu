import RoleLayout from "@/components/RoleLayout";
import { 
  Settings, 
  Database, 
  Trash2, 
  RefreshCw, 
  ShieldAlert, 
  BellRing,
  Smartphone,
  Globe,
  HelpCircle
} from "lucide-react";
import ResetButton from "./ResetButton";

export default function AdminSettings() {
  return (
    <RoleLayout role="ADMIN">
      <div className="space-y-8 max-w-5xl mx-auto pb-20">
        <div className="flex items-center gap-4 pb-6 border-b border-slate-200">
           <div className="p-3 bg-slate-900 text-white rounded-2xl shadow-xl">
              <Settings size={28} />
           </div>
           <div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">Sistem Ayarları</h1>
              <p className="text-slate-500 font-medium">Platform yapılandırması ve veri yönetimi.</p>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <div className="dashboard-card border-none ring-1 ring-slate-100 shadow-xl shadow-slate-200/50">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-8 flex items-center gap-2">
                 <ShieldAlert size={16} /> Güvenlik & Oturum
              </h3>
              <div className="space-y-6">
                 <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-white border border-transparent hover:border-slate-100 transition shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg"><Smartphone size={20} /></div>
                        <div>
                            <p className="text-sm font-bold text-slate-800 uppercase tracking-tighter">İki Faktörlü Doğrulama</p>
                            <p className="text-xs text-slate-500 font-medium">Extra güvenlik katmanı.</p>
                        </div>
                    </div>
                    <div className="w-10 h-6 bg-slate-300 rounded-full cursor-not-allowed"></div>
                 </div>
                 <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-white border border-transparent hover:border-slate-100 transition shadow-sm group">
                    <div className="flex items-center gap-4">
                        <div className="p-2 bg-blue-100 text-blue-600 rounded-lg group-hover:bg-blue-600 group-hover:text-white transition"><Globe size={20} /></div>
                        <div>
                            <p className="text-sm font-bold text-slate-800 uppercase tracking-tighter">API Erişimi</p>
                            <p className="text-xs text-slate-500 font-medium text-blue-500">Pasif</p>
                        </div>
                    </div>
                    <button className="text-xs font-bold text-primary-600 uppercase tracking-widest p-2 px-3 border border-primary-200 rounded-lg hover:bg-primary-50 transition">AKTİF ET</button>
                 </div>
              </div>
           </div>

           <div className="dashboard-card border-none ring-1 ring-rose-100 shadow-xl shadow-rose-200/20 bg-rose-50/10">
              <h3 className="text-sm font-bold uppercase tracking-widest text-rose-500 mb-8 flex items-center gap-2">
                 <Database size={16} /> Veritabanı Yönetimi
              </h3>
              <div className="space-y-6">
                 <div className="p-6 bg-white border border-rose-100 rounded-2xl shadow-sm space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-rose-100 text-rose-600 rounded-lg"><Trash2 size={24} /></div>
                        <div>
                            <p className="text-sm font-bold text-slate-800 uppercase tracking-tighter">Tehlikeli Bölge</p>
                            <p className="text-xs text-slate-400 font-medium">Demo ve işlem verilerini sıfırlayın.</p>
                        </div>
                    </div>
                    <p className="text-xs text-rose-400 font-medium leading-relaxed italic bg-rose-50/50 p-2 rounded-lg">
                        Dikkat: Bu işlem geri alınamaz. Tüm kargolar, bildirimler ve geçmiş kayıtlar kalıcı olarak silinecektir.
                    </p>
                    <ResetButton />
                 </div>

                 <div className="flex items-center gap-2 p-4 bg-slate-900 rounded-xl text-white shadow-lg shadow-slate-900/10">
                    <HelpCircle size={18} className="text-amber-500" />
                    <p className="text-[10px] font-bold uppercase tracking-widest">Sistem Versiyonu: v1.0.4-STABLE</p>
                 </div>
              </div>
           </div>
        </div>

        <div className="dashboard-card bg-slate-50 border-none shadow-inner p-10 flex flex-col items-center justify-center space-y-6">
           <div className="w-20 h-20 bg-white rounded-3xl shadow-xl flex items-center justify-center">
               <BellRing size={40} className="text-primary-600 animate-pulse" />
           </div>
           <div className="text-center space-y-1">
               <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter">Bildirim Merkezi</h3>
               <p className="text-slate-500 font-medium text-sm">Sistem duyuruları ve otomatik bilgilendirme kanalları.</p>
           </div>
           <button className="btn-secondary px-10 h-10 text-xs font-bold uppercase tracking-widest shadow-sm">Yönet</button>
        </div>
      </div>
    </RoleLayout>
  );
}
