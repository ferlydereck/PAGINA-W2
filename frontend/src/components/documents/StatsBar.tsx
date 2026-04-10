import React from "react";
import { FileText, FileCheck, Clock, Archive } from "lucide-react";

type StatsBarProps = {
  documents?: Array<{ estado?: string }>;
};

export default function StatsBar({ documents }: StatsBarProps) {
  const total = documents?.length || 0;
  const borradores = documents?.filter((d) => d.estado === "borrador").length || 0;
  const aprobados = documents?.filter((d) => d.estado === "aprobado").length || 0;
  const archivados = documents?.filter((d) => d.estado === "archivado").length || 0;

  const stats = [
    { label: "Total", value: total, icon: FileText, color: "text-gray-700 bg-gray-100" },
    { label: "Borradores", value: borradores, icon: Clock, color: "text-gray-600 bg-gray-50" },
    { label: "Aprobados", value: aprobados, icon: FileCheck, color: "text-gray-700 bg-gray-100" },
    { label: "Archivados", value: archivados, icon: Archive, color: "text-gray-500 bg-gray-50" },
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
