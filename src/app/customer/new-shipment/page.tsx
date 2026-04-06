import RoleLayout from "@/components/RoleLayout";
import { prisma } from "@/lib/prisma";
import { 
  Package, 
  Truck, 
  MapPin, 
  ArrowLeft, 
  PlusCircle, 
  Layers, 
  Scale, 
  Phone, 
  User, 
  CreditCard,
  Zap,
  Building2,
  ChevronRight,
  TrendingUp,
  Box
} from "lucide-react";
import Link from "next/link";
import { createShipment } from "./actions";
import { SuccessToastButton } from "@/components/InteractiveFeatures";

export default async function NewShipment() {
  const branches = await prisma.branch.findMany({
    orderBy: { name: "asc" }
  });

  return (
    <RoleLayout role="CUSTOMER">
      <div className="space-y-8 max-w-5xl mx-auto pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-slate-200">
           <div>
              <Link href="/customer/dashboard" className="flex items-center gap-2 text-slate-400 hover:text-primary-600 transition font-bold text-xs uppercase tracking-widest mb-3">
                 <ArrowLeft size={16} /> Paneli Görüntüle
              </Link>
              <h1 className="text-4xl font-black text-slate-900 tracking-tight flex items-center gap-4">
                 <PlusCircle size={32} className="text-primary-600" />
                 Yeni Gönderi Kaydı
              </h1>
              <p className="text-slate-500 mt-2 font-medium">Lütfen gönderi bilgilerini eksiksiz doldurun.</p>
           </div>
           
           <div className="hidden md:flex flex-col items-end gap-2 p-4 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-16 h-16 bg-primary-100 rounded-full blur-[40px] -mr-8 -mt-8 opacity-40"></div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Hesap Türü</p>
              <p className="text-sm font-black text-slate-800 flex items-center gap-2 relative">
                 <TrendingUp size={16} className="text-emerald-500" /> PREMİUM ÜYE
              </p>
           </div>
        </div>

        <form action={createShipment} className="grid grid-cols-1 lg:grid-cols-3 gap-10">
           <div className="lg:col-span-2 space-y-8">
              {/* Receiver Info Section */}
              <div className="dashboard-card border-none bg-white shadow-xl shadow-slate-200/50 p-8 space-y-10 group overflow-visible relative">
                 <div className="absolute top-0 right-0 p-8 text-primary-50 opacity-20 group-hover:opacity-100 transition duration-500 pointer-events-none">
                    <User size={64} strokeWidth={3} />
                 </div>
                 <h3 className="text-sm font-black tracking-[0.2em] text-slate-400 uppercase mb-4 border-b border-slate-50 pb-4">
                    ALICI BİLGİLERİ
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
                    <div className="space-y-3">
                       <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">İsim Soyisim</label>
                       <div className="relative group/field">
                          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/field:text-primary-600 transition" size={18} />
                          <input
                             name="receiverName"
                             required
                             type="text"
                             placeholder="Örn: Ahmet Yılmaz"
                             className="w-full h-14 bg-slate-50 border-2 border-transparent rounded-2xl pl-12 pr-4 text-sm font-bold text-slate-800 outline-none focus:bg-white focus:border-primary-600 transition duration-300"
                          />
                       </div>
                    </div>
                    <div className="space-y-3">
                       <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Telefon Numarası</label>
                       <div className="relative group/field">
                          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/field:text-primary-600 transition" size={18} />
                          <input
                             name="receiverPhone"
                             required
                             type="tel"
                             placeholder="5XX XXX XX XX"
                             className="w-full h-14 bg-slate-50 border-2 border-transparent rounded-2xl pl-12 pr-4 text-sm font-bold text-slate-800 outline-none focus:bg-white focus:border-primary-600 transition duration-300"
                          />
                       </div>
                    </div>
                    <div className="md:col-span-2 space-y-3">
                       <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Teslimat Adresi</label>
                       <div className="relative group/field">
                          <MapPin className="absolute left-4 top-5 text-slate-300 group-focus-within/field:text-primary-600 transition" size={18} />
                          <textarea
                             name="receiverAddress"
                             required
                             rows={4}
                             placeholder="Açık adres bilgilerini buraya girin..."
                             className="w-full bg-slate-50 border-2 border-transparent rounded-2xl pl-12 pr-4 pt-4 text-sm font-bold text-slate-800 outline-none focus:bg-white focus:border-primary-600 transition duration-300 resize-none"
                          />
                       </div>
                    </div>
                 </div>
              </div>

              {/* Package Details Section */}
              <div className="dashboard-card border-none bg-white shadow-xl shadow-slate-200/50 p-8 space-y-10 group overflow-visible relative">
                 <div className="absolute top-0 right-0 p-8 text-primary-50 opacity-20 pointer-events-none">
                    <Box size={64} strokeWidth={3} />
                 </div>
                 <h3 className="text-sm font-black tracking-[0.2em] text-slate-400 uppercase mb-4 border-b border-slate-50 pb-4">
                    PAKET DETAYLARI
                 </h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative">
                    <div className="space-y-3">
                       <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Paket Tipi</label>
                       <div className="relative group/field">
                          <Layers className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/field:text-primary-600 transition" size={18} />
                          <select
                             name="packageType"
                             required
                             className="w-full h-14 bg-slate-50 border-2 border-transparent rounded-2xl pl-12 pr-10 text-sm font-bold text-slate-800 outline-none appearance-none focus:bg-white focus:border-primary-600 transition duration-300"
                          >
                             <option value="Dosya/Evrak">Dosya / Evrak</option>
                             <option value="Kutu/Paket">Kutu / Paket</option>
                             <option value="Koli">Koli</option>
                          </select>
                          <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 rotate-90" size={16} />
                       </div>
                    </div>
                    <div className="space-y-3">
                       <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Tahmini Ağırlık (KG)</label>
                       <div className="relative group/field">
                          <Scale className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/field:text-primary-600 transition" size={18} />
                          <input
                             name="weight"
                             required
                             type="number"
                             min="0.1"
                             step="0.1"
                             placeholder="0.0"
                             className="w-full h-14 bg-slate-50 border-2 border-transparent rounded-2xl pl-12 pr-4 text-sm font-bold text-slate-800 outline-none focus:bg-white focus:border-primary-600 transition duration-300"
                          />
                       </div>
                    </div>
                    <div className="space-y-3">
                       <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Çıkış Şubesi</label>
                       <div className="relative group/field">
                          <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/field:text-primary-600 transition" size={18} />
                          <select
                             name="originBranchId"
                             required
                             className="w-full h-14 bg-slate-50 border-2 border-transparent rounded-2xl pl-12 pr-10 text-sm font-bold text-slate-800 outline-none appearance-none focus:bg-white focus:border-primary-600 transition duration-300"
                          >
                             {branches.map((b: any) => (
                                <option key={b.id} value={b.id}>{b.name} ({b.city})</option>
                             ))}
                          </select>
                          <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 rotate-90" size={16} />
                       </div>
                    </div>
                    <div className="space-y-3">
                       <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Hedef Şube (Teslim Alınacak)</label>
                       <div className="relative group/field">
                          <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within/field:text-primary-600 transition" size={18} />
                          <select
                             name="destinationBranchId"
                             required
                             className="w-full h-14 bg-slate-50 border-2 border-transparent rounded-2xl pl-12 pr-10 text-sm font-bold text-slate-800 outline-none appearance-none focus:bg-white focus:border-primary-600 transition duration-300"
                          >
                             {branches.map((b: any) => (
                                <option key={b.id} value={b.id}>{b.name} ({b.city})</option>
                             ))}
                          </select>
                          <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300 rotate-90" size={16} />
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           <div className="space-y-8">
              {/* Summary & Checkout Section */}
              <div className="dashboard-card bg-slate-900 border-none shadow-2xl p-8 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-primary-600 rounded-full blur-[60px] opacity-20 -mr-16 -mt-16 group-hover:scale-150 transition duration-700"></div>
                 <h4 className="text-white text-lg font-black tracking-tight uppercase mb-8 relative flex items-center gap-3">
                    <CreditCard size={24} className="text-primary-400" />
                    Ödeme Özeti
                 </h4>
                 
                 <div className="space-y-6 relative">
                     <div className="p-5 bg-slate-800/50 rounded-2xl border border-slate-700/50 space-y-4">
                         <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">GÖNDERİM ÜCRETİ</span>
                            <span className="text-sm font-black text-white">₺150.00</span>
                         </div>
                         <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">EK HİZMETLER</span>
                            <span className="text-sm font-black text-white">₺0.00</span>
                         </div>
                         <div className="pt-4 border-t border-slate-700 flex items-center justify-between">
                            <span className="text-[10px] font-black text-primary-400 uppercase tracking-[0.2em]">ÖDENECEK TUTAR</span>
                            <span className="text-2xl font-black text-white">₺150.00</span>
                         </div>
                     </div>

                    <div className="space-y-4 text-center">
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center justify-center gap-2">
                           <Zap size={14} className="text-amber-500 animate-pulse" /> Ödeme şubede veya kredi kartı ile yapılabilir.
                        </p>
                        <button type="submit" className="w-full h-16 bg-primary-600 hover:bg-primary-700 text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl shadow-[0_20px_50px_-15px_rgba(37,99,235,0.4)] transition-all duration-300 active:scale-95 flex items-center justify-center gap-3">
                           GÖNDERİYİ OLUŞTUR
                           <ArrowLeft className="rotate-180" size={20} />
                        </button>
                    </div>
                 </div>
              </div>

              <div className="dashboard-card border-none bg-indigo-50 shadow-xl shadow-indigo-500/5 p-8 border-l-4 border-l-indigo-500">
                 <div className="flex items-center gap-3 mb-4">
                    <Truck size={24} className="text-indigo-600" />
                    <h3 className="text-sm font-black uppercase tracking-widest text-indigo-700">Kurye Çağır</h3>
                 </div>
                 <p className="text-xs font-medium text-indigo-900/60 leading-relaxed mb-6">
                    Paketinizin evden alınmasını ister misiniz? Şimdi bir kurye çağırarak işlemi hızlandırabilirsiniz.
                 </p>
                 <SuccessToastButton 
                    message="Kurye talebiniz alındı. En yakın kuryemiz adresinize yönlendirilecektir."
                    className="w-full h-11 bg-indigo-600 text-white font-black text-[10px] uppercase tracking-widest rounded-xl hover:bg-indigo-700 transition active:scale-95 shadow-lg shadow-indigo-200"
                 >
                   KURYEYE BİLDİR
                 </SuccessToastButton>
              </div>
           </div>
        </form>
      </div>
    </RoleLayout>
  );
}
