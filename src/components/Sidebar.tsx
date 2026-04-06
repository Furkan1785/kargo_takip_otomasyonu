"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  BarChart3, 
  Package, 
  Users, 
  Building2, 
  Settings, 
  Bell, 
  LogOut, 
  PlusCircle, 
  History, 
  UserCircle 
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface SidebarProps {
  role: "ADMIN" | "STAFF" | "CUSTOMER";
  userName: string;
}

export default function Sidebar({ role, userName }: SidebarProps) {
  const pathname = usePathname();

  const menuItems = {
    ADMIN: [
      { name: "Dashboard", href: "/admin/dashboard", icon: BarChart3 },
      { name: "Tüm Kargolar", href: "/admin/shipments", icon: Package },
      { name: "Kullanıcılar", href: "/admin/users", icon: Users },
      { name: "Personel", href: "/admin/staff", icon: UserCircle },
      { name: "Şubeler", href: "/admin/branches", icon: Building2 },
      { name: "Raporlar", href: "/admin/reports", icon: BarChart3 },
      { name: "Ayarlar", href: "/admin/settings", icon: Settings },
    ],
    STAFF: [
      { name: "Dashboard", href: "/staff/dashboard", icon: BarChart3 },
      { name: "Atanan Kargolar", href: "/staff/shipments", icon: Package },
    ],
    CUSTOMER: [
      { name: "Dashboard", href: "/customer/dashboard", icon: BarChart3 },
      { name: "Yeni Kargo Gönder", href: "/customer/new-shipment", icon: PlusCircle },
      { name: "Kargolarım", href: "/customer/shipments", icon: Package },
      { name: "Bildirimler", href: "/customer/notifications", icon: Bell },
    ],
  };

  const currentItems = menuItems[role];

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen sticky top-0 border-r border-slate-800">
      <div className="p-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary-600 rounded-lg flex items-center justify-center">
            <Package className="text-white" size={24} />
          </div>
          <span className="font-bold text-xl text-white tracking-tight">Kargo Takip</span>
        </div>
      </div>

      <nav className="flex-1 px-4 py-4 space-y-1">
        {currentItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group",
                isActive 
                  ? "bg-primary-600 text-white shadow-lg shadow-primary-900/20" 
                  : "hover:bg-slate-800 hover:text-white"
              )}
            >
              <Icon size={20} className={cn(isActive ? "text-white" : "text-slate-500 group-hover:text-slate-300")} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-slate-700 flex items-center justify-center text-xs font-bold text-white uppercase">
                {userName[0]}
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{userName}</p>
                <p className="text-xs text-slate-500 capitalize">{role.toLowerCase()}</p>
            </div>
        </div>
        <form action="/login/logout" method="POST">
            <button className="flex items-center gap-3 w-full px-3 py-2.5 mt-4 text-slate-400 hover:text-red-400 hover:bg-red-950/30 rounded-lg transition-all">
                <LogOut size={20} />
                <span className="font-medium">Çıkış Yap</span>
            </button>
        </form>
      </div>
    </aside>
  );
}
