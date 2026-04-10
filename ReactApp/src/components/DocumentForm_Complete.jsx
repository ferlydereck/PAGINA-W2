import React, { useState } from "react";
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
  { codigo: "121", oficina: "Lider de Programa (Desarrollo Económico)" },
  { codigo: "122", oficina: "Técnico Operativo (SISBEN)" },
  { codigo: "130", oficina: "SECRETARIO DE HACIENDA" },
  { codigo: "131", oficina: "Profesional (Presupuesto)" },
  { codigo: "140", oficina: "SECRETARIO DE EDUCACIÓN" },
  { codigo: "141", oficina: "Auxiliar Administrativo (Bibliotecario)" },
  { codigo: "142", oficina: "Técnico Administrativo" },
  { codigo: "150", oficina: "SECRETARIA DE SALUD" },
  { codigo: "151", oficina: "Profesional en Promocion y Prevencion en Salud" },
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
  entidad_remitente: "Alcaldia Ovejas", 
  entidad_productora: "Alcaldia Ovejas", 
  unidad_administrativa: "",
  oficina_productora: "", 
  codigo_dependencia: "", 
  objeto: "",
  registro_anio: new Date().getFullYear().toString(), 
  registro_mes: String(new Date().getMonth() + 1).padStart(2, '0'), 
  registro_dia: String(new Date().getDate()).padStart(2, '0'), 
  numero_transferencia_entrada: "",
  numero_orden: "", 
  codigo_expediente: "", 
  nombre_serie: "", 
  nombre_unidad_documental: "",
  fecha_inicial: "", 
  fecha_final: "",
  soporte_fisico: false, 
  soporte_electronico: false,
  papel_caja: "", 
  papel_carpeta: "", 
  papel_tomo: "", 
  numero_folios: "",
  otro_tipo: "", 
  otro_cantidad: "", 
  otro_numero_carpeta: "", 
  otro_numero_caja: "",
  electronico_ubicacion: "", 
  electronico_cantidad: "", 
  electronico_tamano: "",
  notas: "", 
  contratista: "",
  archivo_numero_transferencia: "",
  bodega: "", 
  estante: "", 
  entrepano: "", 
  numero_consecutivo: "",
};

export default function DocumentForm({ open, onClose, document, onSaved }) {
  const isEditing = !!document;
  console.log('DocumentForm - document recibido:', document);
  console.log('DocumentForm - isEditing:', isEditing);
  
  const [form, setForm] = useState(() => {
    if (isEditing) {
      console.log('DocumentForm - cargando documento existente:', document);
      return { ...document };
    } else {
      console.log('DocumentForm - cargando formulario vacío');
      return { ...EMPTY };
    }
  });
  const [saving, setSaving] = useState(false);

  // Resetear el formulario cuando cambia el modo de edición
  React.useEffect(() => {
    if (open) {
      if (isEditing) {
        console.log('DocumentForm - modo edición, cargando documento:', document);
        setForm({ ...document });
      } else {
        console.log('DocumentForm - modo nuevo, reseteando a EMPTY');
        setForm({ ...EMPTY });
      }
    }
  }, [open, document, isEditing]);

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    console.log('DocumentForm - iniciando guardado, isEditing:', isEditing);
    console.log('DocumentForm - datos a guardar:', form);
    
    try {
      let savedDocument;
      if (isEditing) {
        console.log('DocumentForm - actualizando documento ID:', document.id);
        savedDocument = await base44.entities.Document.update(document.id, form);
      } else {
        console.log('DocumentForm - creando nuevo documento');
        savedDocument = await base44.entities.Document.create(form);
      }
      
      console.log('DocumentForm - documento guardado exitosamente:', savedDocument);
      alert(isEditing ? '¡Documento actualizado exitosamente!' : '¡Documento creado exitosamente!');
      onSaved(savedDocument || form);
      onClose();
    } catch (error) {
      console.error('Error al guardar documento:', error);
      alert('Error al guardar el documento: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  if (!open) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        background: 'white',
        borderRadius: '8px',
        width: '90%',
        maxWidth: '1200px',
        maxHeight: '90vh',
        overflow: 'auto',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)'
      }}>
        {/* Header */}
        <div style={{
          padding: '24px',
          borderBottom: '1px solid #e5e7eb',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold', margin: 0 }}>
            {isEditing ? "Editar Documento" : "Nuevo Documento"}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              fontSize: '20px',
              cursor: 'pointer',
              padding: '4px'
            }}
          >
            ×
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSubmit} style={{ padding: '24px' }}>
          {/* INFORMACIÓN DE LA DEPENDENCIA */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', marginBottom: '16px', textTransform: 'uppercase' }}>
              Información de la Dependencia
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Entidad Remitente</label>
                <input
                  type="text"
                  value={form.entidad_remitente || ""}
                  onChange={(e) => set("entidad_remitente", e.target.value)}
                  placeholder="Alcaldia Ovejas"
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Entidad Productora</label>
                <input
                  type="text"
                  value={form.entidad_productora || ""}
                  onChange={(e) => set("entidad_productora", e.target.value)}
                  placeholder="Alcaldia Ovejas"
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Unidad Administrativa</label>
                <input
                  type="text"
                  value={form.unidad_administrativa || ""}
                  onChange={(e) => set("unidad_administrativa", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Oficina Productora</label>
                <select
                  value={form.oficina_productora || ""}
                  onChange={(e) => {
                    const found = DEPENDENCIAS.find(d => d.oficina === e.target.value);
                    const codigo = found ? found.codigo : "";
                    setForm(prev => ({ ...prev, oficina_productora: e.target.value, codigo_dependencia: codigo, unidad_administrativa: SECRETARIA_MAP[codigo] || prev.unidad_administrativa }));
                  }}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                >
                  <option value="">Seleccionar...</option>
                  {DEPENDENCIAS.map((d) => (
                    <option key={d.codigo} value={d.oficina}>{d.oficina}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Código Dependencia</label>
                <select
                  value={form.codigo_dependencia || ""}
                  onChange={(e) => {
                    const found = DEPENDENCIAS.find(d => d.codigo === e.target.value);
                    setForm(prev => ({ ...prev, codigo_dependencia: e.target.value, oficina_productora: found ? found.oficina : prev.oficina_productora, unidad_administrativa: SECRETARIA_MAP[e.target.value] || prev.unidad_administrativa }));
                  }}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                >
                  <option value="">Seleccionar...</option>
                  {DEPENDENCIAS.map((d) => (
                    <option key={d.codigo} value={d.codigo}>{d.codigo}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Objeto</label>
                <select
                  value={form.objeto || ""}
                  onChange={(e) => set("objeto", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                >
                  <option value="">Seleccionar...</option>
                  <option value="Transferencia Primaria">Transferencia Primaria</option>
                  <option value="Transferencia Secundaria">Transferencia Secundaria</option>
                </select>
              </div>
            </div>
          </div>

          <div style={{ height: '1px', background: '#e5e7eb', margin: '24px 0' }}></div>

          {/* REGISTRO DE ENTRADA */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', marginBottom: '16px', textTransform: 'uppercase' }}>
              Registro de Entrada
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Año</label>
                <input
                  type="text"
                  value={form.registro_anio || ""}
                  onChange={(e) => set("registro_anio", e.target.value)}
                  placeholder="2026"
                  maxLength={4}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Mes</label>
                <input
                  type="text"
                  value={form.registro_mes || ""}
                  onChange={(e) => set("registro_mes", e.target.value)}
                  placeholder="01"
                  maxLength={2}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Día</label>
                <input
                  type="text"
                  value={form.registro_dia || ""}
                  onChange={(e) => set("registro_dia", e.target.value)}
                  placeholder="15"
                  maxLength={2}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Nº T: Número de Transferencia</label>
                <input
                  type="text"
                  value={form.numero_transferencia_entrada || ""}
                  onChange={(e) => set("numero_transferencia_entrada", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
            </div>
          </div>

          <div style={{ height: '1px', background: '#e5e7eb', margin: '24px 0' }}></div>

          {/* INFORMACIÓN DE LOS EXPEDIENTES */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', marginBottom: '16px', textTransform: 'uppercase' }}>
              Información de los Expedientes
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Número de Orden</label>
                <input
                  type="text"
                  value={form.numero_orden || ""}
                  onChange={(e) => set("numero_orden", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Código</label>
                <textarea
                  value={form.codigo_expediente || ""}
                  onChange={(e) => set("codigo_expediente", e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      const newValue = e.target.value + "\n\n";
                      set("codigo_expediente", newValue);
                      // Mover el cursor al final
                      setTimeout(() => {
                        e.target.selectionStart = e.target.selectionEnd = newValue.length;
                      }, 0);
                    }
                  }}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px', minHeight: '60px', resize: 'vertical' }}
                  placeholder="Escriba el código aquí..."
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Nombre de la Serie, Subserie o Asuntos</label>
                <textarea
                  value={form.nombre_serie || ""}
                  onChange={(e) => set("nombre_serie", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px', minHeight: '80px', resize: 'vertical' }}
                  placeholder="Escriba aquí..."
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Nombre de la Unidad Documental *</label>
                <input
                  type="text"
                  value={form.nombre_unidad_documental || ""}
                  onChange={(e) => set("nombre_unidad_documental", e.target.value)}
                  required
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
            </div>
          </div>

          <div style={{ height: '1px', background: '#e5e7eb', margin: '24px 0' }}></div>

          {/* FECHAS EXTREMAS */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', marginBottom: '16px', textTransform: 'uppercase' }}>
              Fechas Extremas
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Fecha Inicial</label>
                <input
                  type="date"
                  value={form.fecha_inicial}
                  onChange={(e) => set("fecha_inicial", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Fecha Final</label>
                <input
                  type="date"
                  value={form.fecha_final}
                  onChange={(e) => set("fecha_final", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
            </div>
          </div>

          <div style={{ height: '1px', background: '#e5e7eb', margin: '24px 0' }}></div>

          {/* SOPORTE O FORMATO */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', marginBottom: '16px', textTransform: 'uppercase' }}>
              Soporte o Formato
            </h3>
            <div style={{ display: 'flex', gap: '32px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={form.soporte_fisico}
                  onChange={(e) => set("soporte_fisico", e.target.checked)}
                  style={{ width: '16px', height: '16px' }}
                />
                <span style={{ fontSize: '14px', fontWeight: 'medium' }}>Físico</span>
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={form.soporte_electronico}
                  onChange={(e) => set("soporte_electronico", e.target.checked)}
                  style={{ width: '16px', height: '16px' }}
                />
                <span style={{ fontSize: '14px', fontWeight: 'medium' }}>Electrónico</span>
              </label>
            </div>
          </div>

          <div style={{ height: '1px', background: '#e5e7eb', margin: '24px 0' }}></div>

          {/* UNIDAD DE CONSERVACIÓN - PAPEL */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', marginBottom: '16px', textTransform: 'uppercase' }}>
              Unidad de Conservación — Papel
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Caja</label>
                <input
                  type="text"
                  value={form.papel_caja || ""}
                  onChange={(e) => set("papel_caja", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Carpeta</label>
                <input
                  type="text"
                  value={form.papel_carpeta || ""}
                  onChange={(e) => set("papel_carpeta", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Tomo / Legajo / Libro</label>
                <input
                  type="text"
                  value={form.papel_tomo || ""}
                  onChange={(e) => set("papel_tomo", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Número de Folios</label>
                <input
                  type="text"
                  value={form.numero_folios || ""}
                  onChange={(e) => set("numero_folios", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
            </div>
          </div>

          <div style={{ height: '1px', background: '#e5e7eb', margin: '24px 0' }}></div>

          {/* UNIDAD DE CONSERVACIÓN - OTRO */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', marginBottom: '16px', textTransform: 'uppercase' }}>
              Unidad de Conservación — Otro
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Tipo</label>
                <input
                  type="text"
                  value={form.otro_tipo || ""}
                  onChange={(e) => set("otro_tipo", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Cantidad</label>
                <input
                  type="text"
                  value={form.otro_cantidad || ""}
                  onChange={(e) => set("otro_cantidad", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Número de Carpeta</label>
                <input
                  type="text"
                  value={form.otro_numero_carpeta || ""}
                  onChange={(e) => set("otro_numero_carpeta", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Número de Caja</label>
                <input
                  type="text"
                  value={form.otro_numero_caja || ""}
                  onChange={(e) => set("otro_numero_caja", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
            </div>
          </div>

          <div style={{ height: '1px', background: '#e5e7eb', margin: '24px 0' }}></div>

          {/* UNIDAD DE CONSERVACIÓN - ELECTRÓNICO */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', marginBottom: '16px', textTransform: 'uppercase' }}>
              Unidad de Conservación — Electrónico
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Ubicación</label>
                <input
                  type="text"
                  value={form.electronico_ubicacion || ""}
                  onChange={(e) => set("electronico_ubicacion", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Cantidad de Documentos Electrónicos</label>
                <input
                  type="text"
                  value={form.electronico_cantidad || ""}
                  onChange={(e) => set("electronico_cantidad", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Tamaño de los Documentos Electrónicos</label>
                <input
                  type="text"
                  value={form.electronico_tamano || ""}
                  onChange={(e) => set("electronico_tamano", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
            </div>
          </div>

          <div style={{ height: '1px', background: '#e5e7eb', margin: '24px 0' }}></div>

          {/* NOTAS Y CONTRATISTA */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', marginBottom: '16px', textTransform: 'uppercase' }}>
              Notas y Contratista
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Notas</label>
                <textarea
                  value={form.notas || ""}
                  onChange={(e) => set("notas", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px', minHeight: '80px', resize: 'vertical' }}
                  placeholder="Observaciones adicionales..."
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Contratista</label>
                <input
                  type="text"
                  value={form.contratista || ""}
                  onChange={(e) => set("contratista", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
            </div>
          </div>

          <div style={{ height: '1px', background: '#e5e7eb', margin: '24px 0' }}></div>

          {/* USO EXCLUSIVO ARCHIVO CENTRAL */}
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', marginBottom: '16px', textTransform: 'uppercase' }}>
              Uso Exclusivo para el Archivo Central
            </h3>
            <p style={{ fontSize: '12px', fontWeight: 'bold', color: '#6b7280', marginBottom: '12px', textTransform: 'uppercase' }}>
              Ubicación Topográfica
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Bodega</label>
                <select
                  value={form.bodega || ""}
                  onChange={(e) => set("bodega", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                >
                  <option value="">Seleccionar...</option>
                  <option value="Archivo de Gestión">Archivo de Gestión</option>
                  <option value="Archivo Central">Archivo Central</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Estante</label>
                <input
                  type="text"
                  value={form.estante || ""}
                  onChange={(e) => set("estante", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Entrepaño</label>
                <select
                  value={form.entrepano || ""}
                  onChange={(e) => set("entrepano", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                >
                  <option value="">Seleccionar...</option>
                  {["A","B","C","D","E","F"].map((l) => (
                    <option key={l} value={l}>{l}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 'medium', marginBottom: '4px' }}>Número Consecutivo</label>
                <input
                  type="text"
                  value={form.numero_consecutivo || ""}
                  onChange={(e) => set("numero_consecutivo", e.target.value)}
                  style={{ width: '100%', padding: '8px', border: '1px solid #d1d5db', borderRadius: '4px', fontSize: '14px' }}
                />
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '32px' }}>
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '8px 16px',
                border: '1px solid #d1d5db',
                borderRadius: '4px',
                fontSize: '14px',
                cursor: 'pointer',
                background: 'white'
              }}
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={saving}
              style={{
                padding: '8px 16px',
                border: 'none',
                borderRadius: '4px',
                fontSize: '14px',
                cursor: saving ? 'not-allowed' : 'pointer',
                background: saving ? '#9ca3af' : '#3b82f6',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
            >
              {saving && <span>⏳</span>}
              {isEditing ? "Guardar Cambios" : "Crear Documento"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
