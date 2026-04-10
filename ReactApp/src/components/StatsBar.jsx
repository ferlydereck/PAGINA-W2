import React from "react";
import { FileText, FileCheck, Clock, Archive } from "lucide-react";

export default function StatsBar({ documents }) {
  const total = documents?.length || 0;
  const borradores = documents?.filter((d) => d.status === "borrador")?.length || 0;
  const aprobados = documents?.filter((d) => d.status === "aprobado")?.length || 0;
  const archivados = documents?.filter((d) => d.status === "archivado")?.length || 0;

  const stats = [
    { label: "Total", value: total, icon: FileText, color: "text-primary bg-primary/10" },
    { label: "Borradores", value: borradores, icon: Clock, color: "text-amber-600 bg-amber-50" },
    { label: "Aprobados", value: aprobados, icon: FileCheck, color: "text-emerald-600 bg-emerald-50" },
    { label: "Archivados", value: archivados, icon: Archive, color: "text-slate-500 bg-slate-100" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className="bg-card rounded-xl border border-border p-4 flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${stat.color}`}>
            <stat.icon className="w-5 h-5" />
          </div>
          <div>
            <p className="text-2xl font-bold leading-none">{stat.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
