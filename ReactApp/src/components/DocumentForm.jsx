import React, { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Label } from "../ui/label";
import { Checkbox } from "../ui/checkbox";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../ui/dialog";
import { Loader2 } from "lucide-react";
import { ScrollArea } from "../ui/scroll-area";
import { Separator } from "../ui/separator";
import { base44 } from "../api/base44";

const DEPENDENCIAS = [
  { codigo: "100", oficina: "ALCALDE" },
  { codigo: "102", oficina: "Asesor (Control Interno)" },
  { codigo: "101", oficina: "Jefe de Oficina Asesora de Jurídica" },
  { codigo: "103", oficina: "Asesor (Contable)" },
  { codigo: "110", oficina: "SECRETARIO GENERAL Y DE GOBIERNO" },
  { codigo: "111", oficina: "Comisario de Familia" },
  { codigo: "112", oficina: "Inspector Central de Policía" },
  { codigo: "113", oficina: "Lider de Programa (Victimas)" },
  { codigo: "114", oficina: "Técnico Operativo (Archivo)" },
  { codigo: "120", oficina: "SECRETARIO DE PLANEACIÓN" },
  { codigo: "121", oficina: "Lider de Programa (Desarrollo Economico)" },
  { codigo: "122", oficina: "Técnico Operativo (SISBEN)" },
  { codigo: "130", oficina: "SECRETARIO DE HACIENDA" },
  { codigo: "131", oficina: "SECRETARIO DE HACIENDA" },
  { codigo: "140", oficina: "SECRETARIO DE EDUCACIÓN" },
  { codigo: "141", oficina: "SECRETARIO DE EDUCACIÓN" },
  { codigo: "142", oficina: "Técnico Administrativo" },
  { codigo: "150", oficina: "SECRETARIA DE SALUD" },
  { codigo: "151", oficina: "Profesional en Promoción y Prevención en Salud" },
];

const SECRETARIA_MAP = {
  "100": "ALCALDE",
  "101": "ALCALDE",
  "102": "ALCALDE",
  "103": "ALCALDE",
  "110": "SECRETARIO GENERAL Y DE GOBIERNO",
  "111": "SECRETARIO GENERAL Y DE GOBIERNO",
  "112": "SECRETARIO GENERAL Y DE GOBIERNO",
  "113": "SECRETARIO GENERAL Y DE GOBIERNO",
  "114": "SECRETARIO GENERAL Y DE GOBIERNO",
  "120": "SECRETARIO DE PLANEACIÓN",
  "121": "SECRETARIO DE PLANEACIÓN",
  "122": "SECRETARIO DE PLANEACIÓN",
  "130": "SECRETARIO DE HACIENDA",
  "131": "SECRETARIO DE HACIENDA",
  "140": "SECRETARIO DE EDUCACIÓN",
  "141": "SECRETARIO DE EDUCACIÓN",
  "142": "SECRETARIO DE EDUCACIÓN",
  "150": "SECRETARIA DE SALUD",
  "151": "SECRETARIA DE SALUD",
};

const EMPTY = {
  entidad_remitente: "Alcaldia Ovejas", entidad_productora: "Alcaldia Ovejas", unidad_administrativa: "",
  oficina_productora: "", codigo_dependencia: "", objeto: "",
  registro_anio: "", registro_mes: "", registro_dia: "", numero_transferencia_entrada: "",
  numero_orden: "", codigo_expediente: "", nombre_serie: "", nombre_unidad_documental: "",
  fecha_inicial: "", fecha_final: "",
  soporte_fisico: false, soporte_electronico: false,
  papel_caja: "", papel_carpeta: "", papel_tomo: "", numero_folios: "",
  otro_tipo: "", otro_cantidad: "", otro_numero_carpeta: "", otro_numero_caja: "",
  electronico_ubicacion: "", electronico_cantidad: "", electronico_tamano: "",
  notas: "", contratista: "",
  archivo_numero_transferencia: "",
  bodega: "", estante: "", entrepano: "", numero_consecutivo: "",
};

function SectionTitle({ children }) {
  return (
    <div className="mt-6 mb-4">
      <h3 className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/8 px-3 py-2 rounded-md">
        {children}
      </h3>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs text-muted-foreground font-medium">{label}</Label>
      {children}
    </div>
  );
}

export default function DocumentForm({ open, onClose, document, onSaved }) {
  const isEditing = !!document;
  const [form, setForm] = useState(document ? { ...EMPTY, ...document } : { ...EMPTY });
  const [saving, setSaving] = useState(false);

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  const inp = (key) => ({
    value: form[key] || "",
    onChange: (e) => set(key, e.target.value),
    className: "h-9 text-sm",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    if (isEditing) {
      await base44.entities.Document.update(document.id, form);
    } else {
      await base44.entities.Document.create(form);
    }
    setSaving(false);
    onSaved();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl p-0 gap-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b">
          <DialogTitle className="text-xl font-bold">
            {isEditing ? "Editar Documento" : "Nuevo Documento"}
          </DialogTitle>
        </DialogHeader>

        <ScrollArea className="max-h-[75vh]">
          <form id="doc-form" onSubmit={handleSubmit} className="px-6 pb-6">

            {/* INFORMACIÓN DE LA DEPENDENCIA */}
            <SectionTitle>Información de la Dependencia</SectionTitle>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Entidad Remitente"><Input {...inp("entidad_remitente")} placeholder="Alcaldia Ovejas" /></Field>
              <Field label="Entidad Productora"><Input {...inp("entidad_productora")} placeholder="Alcaldia Ovejas" /></Field>
              <Field label="Unidad Administrativa"><Input {...inp("unidad_administrativa")} /></Field>
              <Field label="Oficina Productora">
                <select
                  value={form.oficina_productora || ""}
                  onChange={(e) => {
                    const found = DEPENDENCIAS.find(d => d.oficina === e.target.value);
                    const codigo = found ? found.codigo : "";
                    setForm(prev => ({ ...prev, oficina_productora: e.target.value, codigo_dependencia: codigo, unidad_administrativa: SECRETARIA_MAP[codigo] || prev.unidad_administrativa }));
                  }}
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Seleccionar...</option>
                  {DEPENDENCIAS.map((d) => (
                    <option key={d.codigo} value={d.oficina}>{d.oficina}</option>
                  ))}
                </select>
              </Field>
              <Field label="Código Dependencia">
                <select
                  value={form.codigo_dependencia || ""}
                  onChange={(e) => {
                    const found = DEPENDENCIAS.find(d => d.codigo === e.target.value);
                    setForm(prev => ({ ...prev, codigo_dependencia: e.target.value, oficina_productora: found ? found.oficina : prev.oficina_productora, unidad_administrativa: SECRETARIA_MAP[e.target.value] || prev.unidad_administrativa }));
                  }}
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Seleccionar...</option>
                  {DEPENDENCIAS.map((d) => (
                    <option key={d.codigo} value={d.codigo}>{d.codigo}</option>
                  ))}
                </select>
              </Field>
              <Field label="Objeto">
                <select
                  value={form.objeto || ""}
                  onChange={(e) => set("objeto", e.target.value)}
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Seleccionar...</option>
                  <option value="Transferencia Primaria">Transferencia Primaria</option>
                  <option value="Transferencia Secundaria">Transferencia Secundaria</option>
                </select>
              </Field>
            </div>

            <Separator className="mt-6" />

            {/* REGISTRO DE ENTRADA */}
            <SectionTitle>Registro de Entrada</SectionTitle>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Field label="Año"><Input {...inp("registro_anio")} placeholder="2026" maxLength={4} /></Field>
              <Field label="Mes"><Input {...inp("registro_mes")} placeholder="01" maxLength={2} /></Field>
              <Field label="Día"><Input {...inp("registro_dia")} placeholder="15" maxLength={2} /></Field>
              <Field label="Nº T: Número de Transferencia"><Input {...inp("numero_transferencia_entrada")} /></Field>
            </div>

            <Separator className="mt-6" />

            {/* INFORMACIÓN DE LOS EXPEDIENTES */}
            <SectionTitle>Información de los Expedientes</SectionTitle>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Número de Orden"><Input {...inp("numero_orden")} /></Field>
              <Field label="Código"><Input {...inp("codigo_expediente")} /></Field>
              <Field label="Nombre de la Serie, Subserie o Asuntos">
                <Textarea
                  value={form.nombre_serie || ""}
                  onChange={(e) => set("nombre_serie", e.target.value)}
                  className="resize-none h-20 text-sm"
                  placeholder="Escriba aquí..."
                />
              </Field>
              <Field label="Nombre de la Unidad Documental *">
                <Input {...inp("nombre_unidad_documental")} required />
              </Field>
            </div>

            <Separator className="mt-6" />

            {/* FECHAS EXTREMAS */}
            <SectionTitle>Fechas Extremas</SectionTitle>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Fecha Inicial">
                <Input type="date" value={form.fecha_inicial} onChange={(e) => set("fecha_inicial", e.target.value)} className="h-9 text-sm" />
              </Field>
              <Field label="Fecha Final">
                <Input type="date" value={form.fecha_final} onChange={(e) => set("fecha_final", e.target.value)} className="h-9 text-sm" />
              </Field>
            </div>

            <Separator className="mt-6" />

            {/* SOPORTE O FORMATO */}
            <SectionTitle>Soporte o Formato</SectionTitle>
            <div className="flex gap-8">
              <label className="flex items-center gap-2 cursor-pointer">
                <Checkbox
                  checked={form.soporte_fisico}
                  onCheckedChange={(v) => set("soporte_fisico", v)}
                />
                <span className="text-sm font-medium">Físico</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <Checkbox
                  checked={form.soporte_electronico}
                  onCheckedChange={(v) => set("soporte_electronico", v)}
                />
                <span className="text-sm font-medium">Electrónico</span>
              </label>
            </div>

            <Separator className="mt-6" />

            {/* UNIDAD DE CONSERVACIÓN - PAPEL */}
            <SectionTitle>Unidad de Conservación — Papel</SectionTitle>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Field label="Caja"><Input {...inp("papel_caja")} /></Field>
              <Field label="Carpeta"><Input {...inp("papel_carpeta")} /></Field>
              <Field label="Tomo / Legajo / Libro"><Input {...inp("papel_tomo")} /></Field>
              <Field label="Número de Folios"><Input {...inp("numero_folios")} /></Field>
            </div>

            <Separator className="mt-6" />

            {/* UNIDAD DE CONSERVACIÓN - OTRO */}
            <SectionTitle>Unidad de Conservación — Otro</SectionTitle>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Field label="Tipo"><Input {...inp("otro_tipo")} /></Field>
              <Field label="Cantidad"><Input {...inp("otro_cantidad")} /></Field>
              <Field label="Número de Carpeta"><Input {...inp("otro_numero_carpeta")} /></Field>
              <Field label="Número de Caja"><Input {...inp("otro_numero_caja")} /></Field>
            </div>

            <Separator className="mt-6" />

            {/* UNIDAD DE CONSERVACIÓN - ELECTRÓNICO */}
            <SectionTitle>Unidad de Conservación — Electrónico</SectionTitle>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Field label="Ubicación"><Input {...inp("electronico_ubicacion")} /></Field>
              <Field label="Cantidad de Documentos Electrónicos"><Input {...inp("electronico_cantidad")} /></Field>
              <Field label="Tamaño de los Documentos Electrónicos"><Input {...inp("electronico_tamano")} /></Field>
            </div>

            <Separator className="mt-6" />

            {/* NOTAS Y CONTRATISTA */}
            <SectionTitle>Notas y Contratista</SectionTitle>
            <div className="space-y-4">
              <Field label="Notas">
                <Textarea
                  value={form.notas}
                  onChange={(e) => set("notas", e.target.value)}
                  className="resize-none h-20 text-sm"
                  placeholder="Observaciones adicionales..."
                />
              </Field>
              <Field label="Contratista"><Input {...inp("contratista")} /></Field>
            </div>

            <Separator className="mt-6" />

            {/* USO EXCLUSIVO ARCHIVO CENTRAL */}
            <SectionTitle>Uso Exclusivo para el Archivo Central</SectionTitle>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Ubicación Topográfica</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <Field label="Bodega">
                <select
                  value={form.bodega || ""}
                  onChange={(e) => set("bodega", e.target.value)}
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Seleccionar...</option>
                  <option value="Archivo de Gestión">Archivo de Gestión</option>
                  <option value="Archivo Central">Archivo Central</option>
                </select>
              </Field>
              <Field label="Estante"><Input {...inp("estante")} /></Field>
              <Field label="Entrepaño">
                <select
                  value={form.entrepano || ""}
                  onChange={(e) => set("entrepano", e.target.value)}
                  className="h-9 w-full rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Seleccionar...</option>
                  {["A","B","C","D","E","F"].map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </Field>
              <Field label="Número Consecutivo"><Input {...inp("numero_consecutivo")} /></Field>
            </div>

          </form>
        </ScrollArea>

        <div className="px-6 py-4 border-t flex justify-end gap-3 bg-card">
          <Button type="button" variant="outline" onClick={onClose}>Cancelar</Button>
          <Button type="submit" form="doc-form" disabled={saving}>
            {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
            {isEditing ? "Guardar Cambios" : "Crear Documento"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
