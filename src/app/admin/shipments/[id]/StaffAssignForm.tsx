"use client";

import { useState } from "react";
import { assignStaffAction } from "./actions";
import toast from "react-hot-toast";

interface StaffAssignFormProps {
  shipmentId: string;
  currentStaffId: string;
  staffList: { id: string; name: string }[];
}

export default function StaffAssignForm({
  shipmentId,
  currentStaffId,
  staffList,
}: StaffAssignFormProps) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    const res = await assignStaffAction(formData);
    if (res.success) {
      toast.success("Personel atandı!");
    } else {
      toast.error(res.message);
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-3">
      <input type="hidden" name="shipmentId" value={shipmentId} />
      <div className="flex flex-col">
          <label className="text-[10px] font-bold text-slate-400 uppercase mb-1">Personel Ata</label>
          <div className="flex gap-2">
            <select
                name="staffId"
                defaultValue={currentStaffId}
                className="bg-white border border-slate-200 text-slate-700 text-sm rounded-lg px-3 py-1.5 outline-none focus:ring-2 focus:ring-primary-500 w-[180px] h-10 transition shadow-sm"
            >
                <option value="">Atanmamış</option>
                {staffList.map((s) => (
                <option key={s.id} value={s.id}>
                    {s.name}
                </option>
                ))}
            </select>
            <button
                type="submit"
                disabled={loading}
                className="btn-primary px-4 py-1.5 text-sm h-10 min-w-[80px] whitespace-nowrap shadow-md shadow-primary-500/10 active:scale-95 transition"
            >
                {loading ? "..." : "Ata"}
            </button>
          </div>
      </div>
    </form>
  );
}
