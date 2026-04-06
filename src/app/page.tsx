import { 
  Package, 
  Truck, 
  Search, 
  ArrowRight, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  ExternalLink,
  ChevronRight,
  TrendingUp,
  Box,
  Globe,
  Star,
  Zap,
  Phone
} from "lucide-react";
import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";
import { format } from "date-fns";
import { tr } from "date-fns/locale";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header / Navbar */}
      <header className="fixed top-0 w-full h-20 bg-white/80 backdrop-blur-xl border-b border-slate-100 flex items-center justify-between px-8 md:px-20 z-50">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary-600/30 group hover:rotate-6 transition duration-300">
               <Package size={24} />
            </div>
            <span className="font-black text-2xl text-slate-900 tracking-tighter uppercase">Kargo Takip</span>
         </div>
         
         <nav className="hidden md:flex items-center gap-10 text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
            <a href="#hizmetler" className="hover:text-primary-600 transition">Hizmetler</a>
            <a href="#filo" className="hover:text-primary-600 transition">Filomuz</a>
            <a href="#destek" className="hover:text-primary-600 transition">Destek</a>
         </nav>
         
         <div className="flex items-center gap-4">
            <Link href="/login" className="text-xs font-black text-slate-800 uppercase tracking-widest px-6 py-2.5 hover:text-primary-600 transition">Giriş Yap</Link>
            <Link href="/register" className="btn-primary h-12 px-8 flex items-center justify-center gap-2 font-bold text-xs uppercase tracking-[0.15em] shadow-xl shadow-primary-600/20 active:scale-95 transition-all">
               Hesap Oluştur
            </Link>
         </div>
      </header>

      {/* Hero Section */}
      <section className="pt-48 pb-32 md:pb-60 px-8 relative overflow-hidden bg-slate-50">
         <div className="absolute inset-0 bg-white opacity-40 pointer-events-none"></div>
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-50 rounded-full blur-[120px] -mr-96 -mt-96 opacity-60"></div>
         
         <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-20 relative">
            <div className="flex-1 space-y-10">
               <div className="inline-flex items-center gap-2.5 p-1 pr-6 bg-white rounded-full border border-slate-200 shadow-xl shadow-slate-200/5 group hover:border-primary-500 transition duration-500">
                  <div className="w-8 h-8 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold group-hover:scale-110 transition duration-300">
                     <Zap size={16} />
                  </div>
                  <span className="text-[10px] font-black text-slate-900 uppercase tracking-[0.2em] leading-none mt-0.5">Yapay Zeka Destekli Lojistik</span>
               </div>
               
               <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.95] tracking-tighter">
                  Kargonuz <br /> 
                  <span className="text-primary-600">Her Adımda</span> <br /> 
                  Güvende.
               </h1>
               
               <p className="text-xl text-slate-500 max-w-lg font-medium leading-relaxed italic border-l-4 border-l-primary-600 pl-6">
                  "Üniversite Sunum Hazırlığı için özel geliştirilmiş premium kargo otomasyon sistemi ile geleceğin lojistiğini deneyimleyin."
               </p>
               
               <div className="flex flex-col md:flex-row gap-4">
                  <Link href="/register" className="btn-primary h-14 px-10 flex items-center justify-center gap-3 text-sm font-black uppercase tracking-widest shadow-2xl shadow-primary-600/30 hover:translate-y-[-2px]">
                     ÜCRETSİZ KAYDOLUN
                     <ArrowRight size={20} />
                  </Link>
                  <a href="#takip" className="btn-secondary h-14 px-10 flex items-center justify-center gap-3 text-sm font-black uppercase tracking-widest bg-white border-2 border-slate-100 hover:border-slate-300 transition duration-300">
                     SİSTEMİ İNCELE
                  </a>
               </div>
            </div>
            
            <div className="flex-1 w-full max-w-lg">
               {/* Tracking Box */}
               <div id="takip" className="bg-slate-900 rounded-[2.5rem] p-10 shadow-2xl shadow-slate-900/40 relative overflow-hidden group border border-slate-800">
                  <div className="absolute top-0 right-0 w-48 h-48 bg-primary-600 rounded-full blur-[80px] opacity-20 -mr-24 -mt-24"></div>
                  
                  <div className="space-y-3 mb-10 relative">
                     <h2 className="text-2xl font-black text-white tracking-tight uppercase">ANLIK TAKİP</h2>
                     <p className="text-slate-400 text-sm font-medium">Lütfen takip numaranızı girerek kargonuzu sorgulayın.</p>
                  </div>
                  
                  <form action="/track" className="space-y-4 relative">
                     <div className="relative group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-primary-500 transition duration-300" size={24} />
                        <input
                           name="id"
                           type="text"
                           placeholder="TRK-2024-XXXXXX"
                           className="w-full h-20 bg-slate-800/50 border-2 border-slate-700/50 rounded-2xl pl-16 pr-8 text-white font-black text-xl outline-none focus:border-primary-600 focus:bg-slate-800 transition duration-300 placeholder:text-slate-600 tracking-wider"
                        />
                     </div>
                     <button className="w-full h-16 bg-primary-600 hover:bg-primary-700 text-white font-black text-sm uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-primary-600/30 transition duration-300 active:scale-95 flex items-center justify-center gap-3">
                        KARGOMU BUL
                        <ArrowRight size={20} />
                     </button>
                  </form>
                  
                  <div className="mt-10 pt-8 border-t border-slate-800 flex items-center justify-between text-[11px] font-bold text-slate-500 uppercase tracking-widest relative">
                     <div className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                        SİSTEM AKTİF
                     </div>
                     <div className="flex items-center gap-2">
                        <ShieldCheck size={14} className="text-primary-600" />
                        SSL KORUMALI
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </section>

      {/* Feature Section */}
      <section className="py-40 bg-white border-t border-slate-50 relative overflow-hidden">
         <div className="max-w-6xl mx-auto px-8 relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
               <FeatureCard 
                  icon={Globe} 
                  title="Global Erişim" 
                  desc="Dünyanın her noktasına kesintisiz lojistik ağı ile anında sevkiyat imkanı sağlıyoruz." 
               />
               <FeatureCard 
                  icon={ShieldCheck} 
                  title="Tam Güvenlik" 
                  desc="Tüm gönderileriniz akıllı sigorta sistemimiz ile ilk adımdan son adıma kadar korunur." 
               />
               <FeatureCard 
                  icon={Star} 
                  title="Premium Hizmet" 
                  desc="Yüksek öncelikli gönderileriniz için ekspres kurye ve özel paketleme çözümleri." 
               />
            </div>
         </div>
      </section>
      
      {/* Testimonial / Social Proof */}
      <section className="pb-40 bg-white">
         <div className="max-w-4xl mx-auto px-8">
            <div className="p-12 md:p-20 bg-slate-50 rounded-[3rem] border border-slate-100 flex flex-col items-center text-center space-y-8 relative overflow-hidden">
               <div className="absolute top-0 left-0 w-24 h-24 bg-primary-50 rounded-full blur-3xl -ml-12 -mt-12"></div>
               <div className="flex gap-2">
                  {[1,2,3,4,5].map(i => <Star key={i} size={20} className="text-amber-400 fill-amber-400" />)}
               </div>
               <p className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight uppercase">
                  "TÜRKİYE'NİN EN MODERN <br /> TAŞIMA PANELİ."
               </p>
               <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-xs ring-4 ring-white shadow-xl">KT</div>
                  <p className="text-sm font-black text-slate-900 mt-4 uppercase tracking-[0.2em]">Kargo Takip Operasyon Grubu</p>
                  <p className="text-xs font-bold text-slate-400 mt-1 uppercase tracking-widest">Sistem Geliştirici Ekip</p>
               </div>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-32 px-8">
         <div className="max-w-6xl mx-auto space-y-20">
            <div className="flex flex-col md:flex-row justify-between gap-16">
               <div className="space-y-6 max-w-xs">
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 bg-primary-600 rounded-xl flex items-center justify-center text-white">
                        <Package size={24} />
                     </div>
                     <span className="font-black text-2xl text-white tracking-tighter uppercase">Kargo Takip</span>
                  </div>
                  <p className="text-slate-500 text-sm font-medium leading-relaxed">
                     Lojistik süreçlerini dijitalleştiren Türkiye'nin yenilikçi otomasyon sistemi. Presentation Ready Demo.
                  </p>
               </div>
               
               <div className="grid grid-cols-2 lg:grid-cols-3 gap-16 flex-1 max-w-2xl">
                  <FooterCol title="ÜRÜN" items={["Kargo Gönder", "Fiyat Hesapla", "Tüm Şubeler"]} />
                  <FooterCol title="KURUMSAL" items={["Hakkımızda", "Karariyer", "Lojistik Ağı"]} />
                  <FooterCol title="DESTEK" items={["0850 123 45 67", "Canlı Destek", "SSS"]} />
               </div>
            </div>
            
            <div className="pt-20 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8 text-[11px] font-bold text-slate-600 uppercase tracking-widest">
               <p>© 2024 KARGO TAKİP SİSTEMİ. TÜM HAKLARI SAKLIDIR.</p>
               <div className="flex items-center gap-8">
                  <a href="#" className="hover:text-white transition">GİZLİLİK POLİTİKASI</a>
                  <a href="#" className="hover:text-white transition">MESAFELİ SATIŞ</a>
               </div>
            </div>
         </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon: Icon, title, desc }: any) {
   return (
      <div className="group space-y-6">
         <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-primary-600 group-hover:text-white transition duration-500 shadow-sm group-hover:shadow-2xl group-hover:shadow-primary-600/20 group-hover:scale-110">
            <Icon size={32} />
         </div>
         <h3 className="text-xl font-black text-slate-800 uppercase tracking-tighter">{title}</h3>
         <p className="text-sm font-medium text-slate-500 leading-relaxed">{desc}</p>
         <div className="w-12 h-1 bg-slate-100 group-hover:w-24 group-hover:bg-primary-600 transition-all duration-500 rounded-full"></div>
      </div>
   );
}

function FooterCol({ title, items }: any) {
   return (
      <div className="space-y-6">
         <h4 className="text-[10px] font-black text-white uppercase tracking-[0.3em]">{title}</h4>
         <div className="flex flex-col gap-4">
            {items.map((it: any) => (
               <a key={it} href="#" className="text-xs font-bold text-slate-500 hover:text-white transition tracking-tight">{it}</a>
            ))}
         </div>
      </div>
   );
}
