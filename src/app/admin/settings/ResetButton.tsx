"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { RefreshCw, Trash2 } from "lucide-react";
import { resetDemoData } from "./actions";

export default function ResetButton() {
  const [loading, setLoading] = useState(false);

  const handleReset = async () => {
    if (!confirm("TÜM SİSTEMİ SIFIRLAMAK İSTEDİĞİNİZE EMİN MİSİNİZ? (Sadece ana admin kalacaktır)")) return;
    
    setLoading(true);
    const res = await resetDemoData();
    if (res.success) {
      toast.success("Tüm veriler temizlendi! Sisteme tekrar kurulum yapabilirsiniz.");
      window.location.href = "/setup";
    } else {
      toast.error(res.message);
      setLoading(false);
    }
  };

  return (
    <button
        onClick={handleReset}
        disabled={loading}
        className="w-full h-12 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl flex items-center justify-center gap-3 transition-all active:scale-95 shadow-lg shadow-rose-500/20 disabled:opacity-50"
    >
        {loading ? (
            <RefreshCw size={20} className="animate-spin" />
        ) : (
            <Trash2 size={20} />
        )}
        Demo Verilerini Sıfırla
    </button>
  );
}
