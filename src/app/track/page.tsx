import { prisma } from "@/lib/prisma";
import { 
  Package, 
  Search, 
  Truck, 
  MapPin, 
  Clock, 
  History, 
  ArrowLeft,
  ChevronRight,
  TrendingUp,
  Box,
  CornerDownRight,
  ShieldCheck,
  Zap,
  Phone,
  Layout
} from "lucide-react";
import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";
import { format } from "date-fns";
import { tr } from "date-fns/locale";

export default async function TrackPage({ searchParams }: { searchParams: { id?: string } }) {
  const trackingNumber = searchParams.id || "";
  
  const shipment = trackingNumber ? await prisma.shipment.findUnique({
    where: { trackingNumber },
    include: {
      originBranch: true,
      destinationBranch: true,
      statusHistory: {
        orderBy: { createdAt: "desc" },
        include: { actorUser: true }
      }
    }
  }) : null;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      {/* Mini Header */}
      <header className="h-20 bg-white/80 backdrop-blur-xl border-b border-slate-200 flex items-center justify-between px-8 md:px-20 z-50 sticky top-0">
         <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-slate-900 rounded-xl flex items-center justify-center text-white transition duration-300 group-hover:bg-primary-600 shadow-xl shadow-slate-900/10 group-hover:shadow-primary-600/20">
               <Package size={24} />
            </div>
            <span className="font-black text-2xl text-slate-900 tracking-tighter uppercase">Kargo Takip</span>
         </Link>
         
         <div className="flex items-center gap-6">
            <Link href="/login" className="text-xs font-black text-slate-400 uppercase tracking-widest hover:text-primary-600 transition">Giriş Yap</Link>
            <Link href="/register" className="btn-primary h-12 px-8 flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-widest shadow-xl shadow-primary-600/20 active:scale-95 transition-all">
               Hesap Oluştur
            </Link>
         </div>
      </header>

      <main className="flex-1 py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Tracking Search Form */}
          <div className="bg-white rounded-[3rem] p-4 shadow-2xl shadow-slate-200/50 group border border-slate-100 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-48 h-48 bg-primary-50 rounded-full blur-[100px] -mr-24 -mt-24 pointer-events-none"></div>
             <form action="/track" className="flex flex-col md:flex-row items-center gap-4 relative">
                <div className="relative flex-1 w-full group">
                   <Search className="absolute left-8 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary-600 transition" size={28} />
                   <input
                      name="id"
                      type="text"
                      placeholder="Kargo takip numaranızı buraya yazın..."
                      defaultValue={trackingNumber}
                      required
                      className="w-full h-24 bg-slate-50 border-2 border-transparent rounded-[2.5rem] pl-20 pr-10 text-xl font-black text-slate-900 outline-none focus:bg-white focus:border-primary-600 transition duration-300 placeholder:text-slate-300 tracking-tight"
                   />
                </div>
                <button className="w-full md:w-[220px] h-24 bg-slate-900 hover:bg-primary-600 text-white font-black text-sm uppercase tracking-[0.2em] rounded-[2.5rem] shadow-2xl shadow-slate-900/40 hover:shadow-primary-600/30 transition-all duration-300 active:scale-95 flex items-center justify-center gap-3">
                   SORGULA
                   <Zap size={20} />
                </button>
             </form>
          </div>

          {!trackingNumber ? (
            <div className="py-20 flex flex-col items-center justify-center text-center space-y-8 animate-[fadeIn_1s]">
               <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center text-slate-100 shadow-xl border border-slate-50">
                  <Package size={64} className="opacity-10" />
               </div>
               <div className="space-y-2">
                  <h3 className="text-2xl font-black text-slate-300 uppercase tracking-[0.2em]">Gönderi Takibi Hazır</h3>
                  <p className="text-slate-400 font-medium text-sm">Takip numaranızı girerek kargonuzun nerede olduğunu hemen öğrenin.</p>
               </div>
            </div>
          ) : trackingNumber && !shipment ? (
            <div className="dashboard-card bg-rose-50 border-rose-100 p-12 flex flex-col items-center justify-center text-center space-y-6 animate-shake">
               <div className="p-4 bg-white rounded-2xl shadow-xl shadow-rose-200/40 text-rose-500">
                  <Search size={48} />
               </div>
               <div className="space-y-1">
                  <h3 className="text-xl font-black text-rose-800 uppercase tracking-tighter leading-none">Takip numarası bulunamadı.</h3>
                  <p className="text-sm font-medium text-rose-600">Lütfen girdiğiniz bilgileri kontrol ederek tekrar deneyin.</p>
               </div>
            </div>
          ) : shipment && (
            <div className="space-y-8 animate-[slideUp_0.8s]">
              {/* Quick Summary Card */}
              <div className="bg-slate-900 rounded-[3rem] p-10 md:p-14 text-white shadow-[0_40px_100px_-20px_rgba(15,23,42,0.4)] relative overflow-hidden group border border-slate-800">
                 <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary-600 rounded-full blur-[120px] opacity-20 -mr-48 -mt-48 transition duration-700 group-hover:scale-125"></div>
                 
                 <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 relative">
                    <div className="space-y-6 flex-1">
                       <div className="space-y-1">
                          <p className="text-[10px] font-black text-primary-400 uppercase tracking-[0.4em] leading-none mb-3">Güncel Durum</p>
                          <h2 className="text-3xl font-black text-white tracking-tighter uppercase leading-none">{shipment.currentStatus}</h2>
                       </div>
                       
                       <div className="flex flex-wrap items-center gap-6">
                          <div className="flex flex-col">
                             <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest leading-none mb-2">Gönderim Tarihi</p>
                             <p className="text-base font-black text-slate-200 leading-none">{format(shipment.createdAt, "dd MMMM yyyy", { locale: tr })}</p>
                          </div>
                          <div className="w-px h-10 bg-slate-800 hidden md:block"></div>
                          <div className="flex flex-col">
                             <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest leading-none mb-2">Takip No</p>
                             <p className="text-base font-black text-primary-500 underline underline-offset-8 decoration-primary-900 leading-none">{shipment.trackingNumber}</p>
                          </div>
                       </div>
                    </div>
                    
                    <div className="flex flex-col items-center md:items-end gap-6">
                       <div className="w-24 h-24 bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl flex flex-col items-center justify-center text-center space-y-1 shadow-2xl">
                          <Clock size={32} className="text-primary-400" />
                       </div>
                       <div className="text-center md:text-right">
                          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Tahmini Teslimat</p>
                          <p className="text-xl font-black text-white leading-none">Salı, 14 Mart</p>
                       </div>
                    </div>
                 </div>
                 
                 {/* Visual Progress Bar */}
                 <div className="mt-16 pt-16 border-t border-slate-800/50 relative">
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-8 shadow-inner">
                        <div className="w-[65%] h-full bg-primary-600 shadow-[0_0_20px_rgba(37,99,235,0.8)]"></div>
                    </div>
                    <div className="flex items-center justify-between font-black text-[10px] text-slate-600 uppercase tracking-[0.2em]">
                        <span className="text-primary-500 flex items-center gap-1.5"><ShieldCheck size={14} /> Kabul Edildi</span>
                        <span className="text-slate-400">Transfer</span>
                        <span className="flex items-center gap-1.5"><Box size={14} /> Teslimat</span>
                    </div>
                 </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                 {/* Route Info */}
                 <div className="dashboard-card border-none bg-white shadow-xl shadow-slate-200/50 p-8 space-y-10 group overflow-visible">
                    <h4 className="text-[11px] font-black tracking-[0.2em] text-slate-300 uppercase mb-4 border-b border-slate-50 pb-4">Rota Detayları</h4>
                    <div className="relative pl-8 space-y-12 before:absolute before:left-[11px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-50">
                       <div className="relative">
                          <div className="absolute -left-[30px] top-1 w-5 h-5 rounded-full bg-white border-2 border-primary-600 shadow-xl group-hover:scale-125 transition duration-300" />
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter leading-none mb-1">Çıkış Noktası</p>
                          <p className="text-base font-black text-slate-800 leading-none truncate capitalize">{shipment.originBranch.name}</p>
                       </div>
                       <div className="relative">
                          <div className="absolute -left-[30px] top-1 w-5 h-5 rounded-full bg-slate-100 border-2 border-slate-200 group-hover:scale-125 transition duration-300" />
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter leading-none mb-1">Teslim Noktası</p>
                          <p className="text-base font-black text-slate-900 leading-none truncate capitalize">{shipment.destinationBranch.name}</p>
                       </div>
                    </div>
                    <div className="pt-6 border-t border-slate-50">
                       <div className="p-4 bg-primary-50/50 rounded-2xl border border-primary-100 flex items-center gap-4 group-hover:bg-primary-600 group-hover:text-white transition duration-500">
                          <div className="p-2 bg-white rounded-lg shadow-sm group-hover:text-primary-600"><Truck size={20} /></div>
                          <div>
                             <p className="text-[9px] font-black uppercase tracking-widest mb-1 opacity-70">Gönderim Türü</p>
                             <p className="text-xs font-black uppercase tracking-tighter capitalize">{shipment.shippingType}</p>
                          </div>
                       </div>
                    </div>
                 </div>

                 {/* Detailed History Timeline */}
                 <div className="md:col-span-2 dashboard-card border-none bg-white shadow-xl shadow-slate-200/50 p-10 overflow-hidden relative group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                    <h4 className="text-sm font-black tracking-tight text-slate-900 uppercase mb-12 flex items-center gap-3 relative">
                       <History size={24} className="text-primary-600" />
                       Sevkiyat Zaman Çizelgesi
                    </h4>
                    
                    <div className="relative pl-10 space-y-12 before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-100 relative">
                       {shipment.statusHistory.map((h: any, i: number) => (
                          <div key={h.id} className="relative group/item">
                             <div className={`absolute -left-[30px] top-1 w-5 h-5 rounded-full border-4 border-white shadow-xl transition-all duration-300 ${i === 0 ? 'bg-primary-600 scale-125 ring-8 ring-primary-50' : 'bg-slate-200 group-hover/item:bg-primary-200'}`} />
                             <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                                <div>
                                   <div className="flex items-center gap-3 mb-1">
                                      <p className={`text-xl font-black tracking-tight ${i === 0 ? 'text-slate-900' : 'text-slate-500'}`}>{h.status}</p>
                                      {i === 0 && <span className="text-[9px] font-black bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full uppercase tracking-widest animate-pulse shadow-sm">GÜNCEL</span>}
                                   </div>
                                   {h.note && <p className="text-sm font-medium text-slate-400 max-w-[400px] leading-relaxed italic">{h.note}</p>}
                                </div>
                                <div className="text-right shrink-0">
                                   <p className="text-xs font-black text-slate-900 font-mono tracking-tighter uppercase">{format(h.createdAt, "dd.MM.yyyy")}</p>
                                   <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">{format(h.createdAt, "HH:mm")}</p>
                                </div>
                             </div>
                          </div>
                       ))}
                    </div>
                 </div>
              </div>

              {/* Support CTA */}
              <div className="p-10 bg-slate-900 rounded-[3rem] flex flex-col md:flex-row items-center justify-between gap-10 shadow-2xl shadow-slate-900/40 relative overflow-hidden group">
                 <div className="absolute top-0 left-0 w-64 h-64 bg-primary-600 rounded-full blur-[100px] opacity-10 -ml-32 -mt-32"></div>
                 <div className="space-y-4 relative">
                    <h3 className="text-2xl font-black text-white tracking-tight uppercase leading-none">Yardıma mı ihtiyacınız var?</h3>
                    <p className="text-slate-400 text-base font-medium max-w-sm">Gönderinizle ilgili bir sorun mu yaşıyorsunuz? Anında destek ekibimize bağlanın.</p>
                 </div>
                 <div className="flex flex-col sm:flex-row items-center gap-4 relative w-full md:w-auto">
                    <a href="tel:08501234567" className="w-full sm:w-auto h-16 px-10 bg-white hover:bg-slate-100 text-slate-900 font-black text-xs uppercase tracking-[0.2em] rounded-2xl transition duration-300 flex items-center justify-center gap-3 shadow-xl shadow-white/5 active:scale-95">
                       <Phone size={18} />
                       0850 123 45 67
                    </a>
                    <button className="w-full sm:w-auto h-16 px-10 border-2 border-slate-800 hover:border-slate-700 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl transition duration-300 flex items-center justify-center gap-3 active:scale-95">
                       DESTEK MERKEZİ
                    </button>
                 </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Mini Footer */}
      <footer className="py-12 px-8 bg-white border-t border-slate-100">
         <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10 text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">
            <p>© 2024 KARGO TAKİP SİSTEMİ</p>
            <div className="flex items-center gap-8">
               <a href="#" className="hover:text-primary-600 transition">GİZLİLİK</a>
               <a href="#" className="hover:text-primary-600 transition">KOŞULLAR</a>
               <a href="#" className="hover:text-primary-600 transition">ÇEREZLER</a>
            </div>
         </div>
      </footer>
    </div>
  );
}
