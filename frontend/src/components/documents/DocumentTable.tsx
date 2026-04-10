import React from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, FileText } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export type Document = {
  id: string | number;
  estado?: string;
  nombre_unidad_documental?: string;
  numero_orden?: string;
  entidad_productora?: string;
  oficina_productora?: string;
  nombre_serie?: string;
  soporte_fisico?: boolean;
  soporte_electronico?: boolean;
  fecha_inicial?: string;
};

type DocumentTableProps = {
  documents?: Document[];
  isLoading?: boolean;
  onEdit?: (document: Document) => void;
  onDelete?: (document: Document) => void;
};

export default function DocumentTable({ documents = [], isLoading, onEdit, onDelete }: DocumentTableProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array(4)
          .fill(0)
          .map((_, i) => (
            <Skeleton key={i} className="h-14 w-full rounded-lg" />
          ))}
      </div>
    );
  }

  if (!documents.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-4">
          <FileText className="w-8 h-8 text-muted-foreground" />
        </div>
        <p className="text-lg font-medium">No hay documentos</p>
        <p className="text-sm text-muted-foreground mt-1">Crea tu primer documento con el botón "Nuevo Documento"</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <TableHead className="font-semibold">Unidad Documental</TableHead>
            <TableHead className="font-semibold">Entidad Productora</TableHead>
            <TableHead className="font-semibold">Oficina Productora</TableHead>
            <TableHead className="font-semibold">Serie / Subserie</TableHead>
            <TableHead className="font-semibold">Soporte</TableHead>
            <TableHead className="font-semibold">Fecha Inicial</TableHead>
            <TableHead className="font-semibold text-right">Acciones</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {documents.map((doc) => (
            <TableRow key={doc.id} className="group">
              <TableCell>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <FileText className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{doc.nombre_unidad_documental || "—"}</p>
                    {doc.numero_orden && (
                      <p className="text-xs text-muted-foreground">Nº Orden: {doc.numero_orden}</p>
                    )}
                  </div>
                </div>
              </TableCell>
              <TableCell className="text-sm">{doc.entidad_productora || "—"}</TableCell>
              <TableCell className="text-sm">{doc.oficina_productora || "—"}</TableCell>
              <TableCell className="text-sm max-w-[160px] truncate">{doc.nombre_serie || "—"}</TableCell>
              <TableCell>
                <div className="flex gap-1 flex-wrap">
                  {doc.soporte_fisico && (
                    <Badge variant="secondary" className="bg-blue-50 text-blue-700 text-xs">
                      Físico
                    </Badge>
                  )}
                  {doc.soporte_electronico && (
                    <Badge variant="secondary" className="bg-emerald-50 text-emerald-700 text-xs">
                      Electrónico
                    </Badge>
                  )}
                  {!doc.soporte_fisico && !doc.soporte_electronico && (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </div>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {doc.fecha_inicial
                  ? format(new Date(doc.fecha_inicial), "dd MMM yyyy", { locale: es })
                  : "—"}
              </TableCell>
              <TableCell>
                <div className="flex items-center justify-end gap-1">
                  <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onEdit?.(doc)}>
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 text-destructive hover:text-destructive"
                    onClick={() => onDelete?.(doc)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
