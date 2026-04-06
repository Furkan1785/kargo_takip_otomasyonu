"use client";

import { useRouter } from "next/navigation";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from "recharts";

interface StatusChartProps {
  data: { name: string; value: number }[];
}

const COLORS = [
  "#6366f1", // Oluşturuldu - Indigo
  "#3b82f6", // Şubede Kabul Edildi - Blue
  "#f59e0b", // Transfer Sürecinde - Amber
  "#8b5cf6", // Varış Şubesine Ulaştı - Violet
  "#f97316", // Dağıtıma Çıktı - Orange
  "#10b981", // Teslim Edildi - Emerald
  "#ef4444", // Teslim Edilemedi - Red
  "#facc15", // İade Sürecinde - Yellow
  "#dc2626", // İade Edildi - Dark Red
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl shadow-2xl backdrop-blur-md bg-opacity-90 animate-in zoom-in-95 duration-200">
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{payload[0].payload.name}</p>
        <p className="text-xl font-black text-white leading-none">
          {payload[0].value} <span className="text-xs font-medium text-slate-400">KARGO</span>
        </p>
        <p className="text-[8px] font-bold text-primary-400 mt-2 uppercase tracking-widest">Tıklayarak Listele</p>
      </div>
    );
  }
  return null;
};

export default function StatusChart({ data }: StatusChartProps) {
  const router = useRouter();

  const handleCellClick = (entry: any) => {
    router.push(`/admin/shipments?status=${entry.name}`);
  };

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart 
        data={data} 
        margin={{ top: 20, right: 30, left: 0, bottom: 60 }}
      >
        <defs>
          {COLORS.map((color, i) => (
            <linearGradient key={`grad-${i}`} id={`barGrad-${i}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={color} stopOpacity={1} />
              <stop offset="100%" stopColor={color} stopOpacity={0.6} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid 
          strokeDasharray="3 3" 
          stroke="#f1f5f9" 
          vertical={false} 
        />
        <XAxis 
          dataKey="name" 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} 
          angle={-35} 
          textAnchor="end"
          interval={0}
          dy={10}
        />
        <YAxis 
          axisLine={false} 
          tickLine={false} 
          tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 700 }} 
          tickFormatter={(value) => `${value}`}
        />
        <Tooltip
          content={<CustomTooltip />}
          cursor={{ fill: '#f8fafc', radius: 12 }}
        />
        <Bar 
          dataKey="value" 
          radius={[12, 12, 4, 4]} 
          barSize={32}
          animationDuration={1500}
          animationEasing="ease-out"
        >
          {data.map((entry, index) => (
            <Cell 
              key={`cell-${index}`} 
              fill={`url(#barGrad-${index % COLORS.length})`}
              className="hover:opacity-80 transition-opacity cursor-pointer active:scale-95"
              onClick={() => handleCellClick(entry)}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
