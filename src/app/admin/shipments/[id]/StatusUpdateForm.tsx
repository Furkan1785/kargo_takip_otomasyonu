"use client";

import { useState } from "react";
import { updateShipmentStatus } from "./actions";
import toast from "react-hot-toast";

interface StatusUpdateFormProps {
  shipmentId: string;
  currentStatus: string;
  statuses: string[];
}

export default function StatusUpdateForm({ 
  shipmentId, 
  currentStatus, 
  statuses 
}: StatusUpdateFormProps) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const res = await updateShipmentStatus(formData);
    if (res.success) {
      toast.success("Durum güncellendi!");
    } else {
      toast.error(res.message);
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="hidden" name="shipmentId" value={shipmentId} />
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-400 uppercase">Yeni Durum</label>
        <select
          name="status"
          defaultValue={currentStatus}
          className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primary-500 transition"
        >
          {statuses.map((s) => (
            <option key={s} value={s} className="bg-slate-900">
              {s}
            </option>
          ))}
        </select>
      </div>
      <div className="space-y-2">
        <label className="text-xs font-bold text-slate-400 uppercase">Not (Opsiyonel)</label>
        <textarea
          name="note"
          rows={2}
          placeholder="Durum değişikliği hakkında not..."
          className="w-full bg-slate-800 border border-slate-700 text-white rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-primary-500 transition text-sm"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full btn-primary !bg-white !text-slate-900 hover:!bg-slate-100 font-bold py-2.5 rounded-lg transition active:scale-95 disabled:opacity-50"
      >
        {loading ? "Güncelleniyor..." : "Durumu Güncelle"}
      </button>
    </form>
  );
}
