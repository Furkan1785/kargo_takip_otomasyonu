import { LucideIcon, ChevronRight } from "lucide-react";
import Link from "next/link";

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color: string;
  href?: string;
}

export default function StatsCard({ title, value, icon: Icon, color, href }: StatsCardProps) {
  const content = (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 flex items-center justify-between hover:shadow-xl hover:border-primary-100 transition-all duration-300 group relative overflow-hidden active:scale-95">
      <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-bl-full -mr-8 -mt-8 group-hover:bg-primary-50 transition-colors" />
      
      <div className="relative z-10">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 group-hover:text-primary-500 transition-colors">{title}</p>
        <p className="text-3xl font-black text-slate-900 tracking-tighter">{value.toLocaleString()}</p>
        {href && (
          <div className="flex items-center gap-1 mt-2 text-[10px] font-bold text-primary-600 uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0">
            Detayları Gör <ChevronRight size={12} />
          </div>
        )}
      </div>
      <div className={`relative z-10 p-4 rounded-2xl text-white shadow-lg ${color.replace('bg-', 'shadow-').replace('500', '500/30')} ${color} transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
        <Icon size={28} />
      </div>
    </div>
  );

  if (href) {
    return <Link href={href}>{content}</Link>;
  }

  return content;
}
