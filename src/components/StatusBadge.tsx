"use client";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { 
  Package, 
  Truck, 
  CheckCircle2, 
  AlertCircle, 
  ArrowLeftRight, 
  MapPin, 
  Navigation,
  XCircle,
  RotateCcw
} from "lucide-react";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface StatusBadgeProps {
  status: string;
}

export default function StatusBadge({ status }: StatusBadgeProps) {
  const configs: Record<string, { style: string, icon: any }> = {
    "Oluşturuldu": { 
        style: "bg-slate-100 text-slate-700 border-slate-300 shadow-sm", 
        icon: Package 
    },
    "Şubede Kabul Edildi": { 
        style: "bg-blue-100 text-blue-800 border-blue-300 shadow-blue-500/10", 
        icon: MapPin 
    },
    "Transfer Sürecinde": { 
        style: "bg-amber-100 text-amber-900 border-amber-300 shadow-amber-500/10", 
        icon: Truck 
    },
    "Varış Şubesine Ulaştı": { 
        style: "bg-indigo-100 text-indigo-900 border-indigo-300 shadow-indigo-500/10", 
        icon: Navigation 
    },
    "Dağıtıma Çıktı": { 
        style: "bg-orange-100 text-orange-900 border-orange-300 shadow-orange-500/10", 
        icon: ArrowLeftRight 
    },
    "Teslim Edildi": { 
        style: "bg-emerald-100 text-emerald-900 border-emerald-300 shadow-emerald-500/10", 
        icon: CheckCircle2 
    },
    "Teslim Edilemedi": { 
        style: "bg-rose-100 text-rose-900 border-rose-300 shadow-rose-500/10", 
        icon: XCircle 
    },
    "İade Sürecinde": { 
        style: "bg-yellow-100 text-yellow-900 border-yellow-300 shadow-yellow-500/10", 
        icon: RotateCcw 
    },
    "İade Edildi": { 
        style: "bg-red-100 text-red-900 border-red-400 shadow-red-500/10", 
        icon: AlertCircle 
    },
  };

  const config = configs[status] || { 
      style: "bg-slate-100 text-slate-700 border-slate-300", 
      icon: Package 
  };
  
  const Icon = config.icon;

  return (
    <span className={cn(
        "px-3 py-1.5 rounded-xl text-[10px] font-black border-2 uppercase tracking-widest whitespace-nowrap flex items-center gap-2 w-fit shadow-sm transition-all hover:scale-105 cursor-default",
        config.style
    )}>
      <Icon size={14} className="opacity-80 shrink-0" />
      {status}
    </span>
  );
}
