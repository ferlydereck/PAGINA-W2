import React, { useState } from 'react';
import documentApi from '../services/documentApi';

const DEPENDENCIAS = [
  { codigo: "100", oficina: "ALCALDE" },
  { codigo: "102", oficina: "Asesor (Control Interno)" },
  { codigo: "101", oficina: "Jefe de Oficina Asesora de Jurídica" },
  { codigo: "103", oficina: "Asesor  (Contable)" },
  { codigo: "110", oficina: "SECRETARIO GENERAL Y DE GOBIERNO" },
  { codigo: "111", oficina: "Comisario de Familia" },
  { codigo: "112", oficina: "Inspector Central de Policia" },
  { codigo: "113", oficina: "Lider de Programa (Victimas)" },
  { codigo: "114", oficina: "Técnico Operativo (Archivo)" },
  { codigo: "120", oficina: "SECRETARIO DE PLANEACIÓN" },
  { codigo: "121", oficina: "Lider de Programa (Desarrollo Economico)" },
  { codigo: "122", oficina: "Técnico Operativo (SISBEN)" },
  { codigo: "130", oficina: "SECRETARIO DE HACIENDA" },
  { codigo: "131", oficina: "Prefesional (Presupuesto)" },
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
  registro_anio: "", 
  registro_mes: "", 
  registro_dia: "", 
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

function SectionTitle({ children }) {
  return (
    <div style={{
      marginTop: '24px',
      marginBottom: '16px'
    }}>
      <h3 style={{
        fontSize: '12px',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        color: '#1e40af',
        backgroundColor: '#dbeafe',
        padding: '8px 12px',
        borderRadius: '6px',
        margin: 0
      }}>
        {children}
      </h3>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      gap: '6px'
    }}>
      <label style={{
        fontSize: '12px',
        color: '#6b7280',
        fontWeight: '500'
      }}>
        {label}
      </label>
      {children}
    </div>
  );
}

export default function DocumentForm_Moderno({ document, onClose, onSaved }) {
  const isEditing = !!document;
  const [form, setForm] = useState(() => {
    const today = new Date();
    const initialForm = document ? { ...EMPTY, ...document } : { ...EMPTY };
    
    // Si es un nuevo documento, establecer fecha actual
    if (!document) {
      initialForm.registro_anio = today.getFullYear().toString();
      initialForm.registro_mes = String(today.getMonth() + 1).padStart(2, '0');
      initialForm.registro_dia = String(today.getDate()).padStart(2, '0');
    }
    
    return initialForm;
  });
  const [saving, setSaving] = useState(false);

  const set = (key, value) => setForm((prev) => ({ ...prev, [key]: value }));
  
  const today = new Date();
  const currentYear = today.getFullYear().toString();
  const currentMonth = String(today.getMonth() + 1).padStart(2, '0');
  const currentDay = String(today.getDate()).padStart(2, '0');

  const inp = (key) => ({
    value: form[key] || "",
    onChange: (e) => set(key, e.target.value),
    style: {
      height: '36px',
      fontSize: '14px',
      padding: '8px 12px',
      border: '1px solid #d1d5db',
      borderRadius: '6px',
      width: '100%'
    }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      if (isEditing) {
        await documentApi.update(document.id, form);
        console.log('Documento actualizado:', document.id, form);
      } else {
        const result = await documentApi.create(form);
        console.log('Documento creado:', result);
      }
      
      onSaved(form);
      onClose();
    } catch (error) {
      console.error('Error al guardar:', error);
      alert('Error al guardar el documento: ' + error.message);
    } finally {
      setSaving(false);
    }
  };

  const selectStyle = {
    height: '36px',
    fontSize: '14px',
    padding: '8px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    width: '100%',
    backgroundColor: 'white'
  };

  const textareaStyle = {
    resize: 'none',
    height: '80px',
    fontSize: '14px',
    padding: '8px 12px',
    border: '1px solid #d1d5db',
    borderRadius: '6px',
    width: '100%'
  };

  return (
    <form onSubmit={handleSubmit}>

      {/* INFORMACIÓN DE LA DEPENDENCIA */}
      <SectionTitle>Información de la Dependencia</SectionTitle>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '16px'
      }}>
        <Field label="Entidad Remitente">
          <input {...inp("entidad_remitente")} placeholder="Alcaldia Ovejas" />
        </Field>
        <Field label="Entidad Productora">
          <input {...inp("entidad_productora")} placeholder="Alcaldia Ovejas" />
        </Field>
        <Field label="Unidad Administrativa">
          <input {...inp("unidad_administrativa")} />
        </Field>
        <Field label="Oficina Productora">
          <select
            value={form.oficina_productora || ""}
            onChange={(e) => {
              const found = DEPENDENCIAS.find(d => d.oficina === e.target.value);
              const codigo = found ? found.codigo : "";
              setForm(prev => ({ 
                ...prev, 
                oficina_productora: e.target.value, 
                codigo_dependencia: codigo, 
                unidad_administrativa: SECRETARIA_MAP[codigo] || prev.unidad_administrativa 
              }));
            }}
            style={selectStyle}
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
              setForm(prev => ({ 
                ...prev, 
                codigo_dependencia: e.target.value, 
                oficina_productora: found ? found.oficina : prev.oficina_productora, 
                unidad_administrativa: SECRETARIA_MAP[e.target.value] || prev.unidad_administrativa 
              }));
            }}
            style={selectStyle}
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
            style={selectStyle}
          >
            <option value="">Seleccionar...</option>
            <option value="Transferencia Primaria">Transferencia Primaria</option>
            <option value="Transferencia Secundaria">Transferencia Secundaria</option>
          </select>
        </Field>
      </div>

      <div style={{
        height: '1px',
        backgroundColor: '#e5e7eb',
        margin: '24px 0'
      }} />

      {/* REGISTRO DE ENTRADA */}
      <SectionTitle>Registro de Entrada</SectionTitle>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '16px'
      }}>
        <Field label="Año">
          <input {...inp("registro_anio")} placeholder={currentYear} maxLength={4} />
        </Field>
        <Field label="Mes">
          <input {...inp("registro_mes")} placeholder={currentMonth} maxLength={2} />
        </Field>
        <Field label="Día">
          <input {...inp("registro_dia")} placeholder={currentDay} maxLength={2} />
        </Field>
        <Field label="Nº T: Número de Transferencia">
          <input {...inp("numero_transferencia_entrada")} />
        </Field>
      </div>

      <div style={{
        height: '1px',
        backgroundColor: '#e5e7eb',
        margin: '24px 0'
      }} />

      {/* INFORMACIÓN DE LOS EXPEDIENTES */}
      <SectionTitle>Información de los Expedientes</SectionTitle>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '16px'
      }}>
        <Field label="Número de Orden">
          <input {...inp("numero_orden")} />
        </Field>
        <Field label="Código">
          <textarea
            {...inp("codigo_expediente")}
            style={{
              ...textareaStyle,
              height: '60px',
              resize: 'none'
            }}
            placeholder="Primera línea&#10;Segunda línea"
          />
        </Field>
        <Field label="Nombre de la Serie, Subserie o Asuntos">
          <textarea
            value={form.nombre_serie || ""}
            onChange={(e) => set("nombre_serie", e.target.value)}
            style={textareaStyle}
            placeholder="Escriba aquí..."
          />
        </Field>
        <Field label="Nombre de la Unidad Documental *">
          <input {...inp("nombre_unidad_documental")} required />
        </Field>
      </div>

      <div style={{
        height: '1px',
        backgroundColor: '#e5e7eb',
        margin: '24px 0'
      }} />

      {/* FECHAS EXTREMAS */}
      <SectionTitle>Fechas Extremas</SectionTitle>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px'
      }}>
        <Field label="Fecha Inicial">
          <input 
            type="date" 
            value={form.fecha_inicial} 
            onChange={(e) => set("fecha_inicial", e.target.value)} 
            style={selectStyle}
          />
        </Field>
        <Field label="Fecha Final">
          <input 
            type="date" 
            value={form.fecha_final} 
            onChange={(e) => set("fecha_final", e.target.value)} 
            style={selectStyle}
          />
        </Field>
      </div>

      <div style={{
        height: '1px',
        backgroundColor: '#e5e7eb',
        margin: '24px 0'
      }} />

      {/* SOPORTE O FORMATO */}
      <SectionTitle>Soporte o Formato</SectionTitle>
      <div style={{
        display: 'flex',
        gap: '32px'
      }}>
        <label style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer'
        }}>
          <input
            type="checkbox"
            checked={form.soporte_fisico}
            onChange={(e) => set("soporte_fisico", e.target.checked)}
            style={{ width: '16px', height: '16px' }}
          />
          <span style={{ fontSize: '14px', fontWeight: '500' }}>Físico</span>
        </label>
        <label style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer'
        }}>
          <input
            type="checkbox"
            checked={form.soporte_electronico}
            onChange={(e) => set("soporte_electronico", e.target.checked)}
            style={{ width: '16px', height: '16px' }}
          />
          <span style={{ fontSize: '14px', fontWeight: '500' }}>Electrónico</span>
        </label>
      </div>

      <div style={{
        height: '1px',
        backgroundColor: '#e5e7eb',
        margin: '24px 0'
      }} />

      {/* UNIDAD DE CONSERVACIÓN - PAPEL */}
      <SectionTitle>Unidad de Conservación - Papel</SectionTitle>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '16px'
      }}>
        <Field label="Caja">
          <input {...inp("papel_caja")} />
        </Field>
        <Field label="Carpeta">
          <input {...inp("papel_carpeta")} />
        </Field>
        <Field label="Tomo / Legajo / Libro">
          <input {...inp("papel_tomo")} />
        </Field>
        <Field label="Número de Folios">
          <input {...inp("numero_folios")} />
        </Field>
      </div>

      <div style={{
        height: '1px',
        backgroundColor: '#e5e7eb',
        margin: '24px 0'
      }} />

      {/* UNIDAD DE CONSERVACIÓN - OTRO */}
      <SectionTitle>Unidad de Conservación - Otro</SectionTitle>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '16px'
      }}>
        <Field label="Tipo">
          <input {...inp("otro_tipo")} />
        </Field>
        <Field label="Cantidad">
          <input {...inp("otro_cantidad")} />
        </Field>
        <Field label="Número de Carpeta">
          <input {...inp("otro_numero_carpeta")} />
        </Field>
        <Field label="Número de Caja">
          <input {...inp("otro_numero_caja")} />
        </Field>
      </div>

      <div style={{
        height: '1px',
        backgroundColor: '#e5e7eb',
        margin: '24px 0'
      }} />

      {/* UNIDAD DE CONSERVACIÓN - ELECTRÓNICO */}
      <SectionTitle>Unidad de Conservación - Electrónico</SectionTitle>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '16px'
      }}>
        <Field label="Ubicación">
          <input {...inp("electronico_ubicacion")} />
        </Field>
        <Field label="Cantidad de Documentos Electrónicos">
          <input {...inp("electronico_cantidad")} />
        </Field>
        <Field label="Tamaño de los Documentos Electrónicos">
          <input {...inp("electronico_tamano")} />
        </Field>
      </div>

      <div style={{
        height: '1px',
        backgroundColor: '#e5e7eb',
        margin: '24px 0'
      }} />

      {/* NOTAS Y CONTRATISTA */}
      <SectionTitle>Notas y Contratista</SectionTitle>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        <Field label="Notas">
          <textarea
            value={form.notas}
            onChange={(e) => set("notas", e.target.value)}
            style={textareaStyle}
            placeholder="Observaciones adicionales..."
          />
        </Field>
        <Field label="Contratista">
          <input {...inp("contratista")} />
        </Field>
      </div>

      <div style={{
        height: '1px',
        backgroundColor: '#e5e7eb',
        margin: '24px 0'
      }} />

      {/* USO EXCLUSIVO ARCHIVO CENTRAL */}
      <SectionTitle>Uso Exclusivo para el Archivo Central</SectionTitle>
      <p style={{
        fontSize: '12px',
        fontWeight: '600',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        color: '#6b7280',
        marginBottom: '12px'
      }}>
        Ubicación Topográfica
      </p>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
        gap: '16px'
      }}>
        <Field label="Bodega">
          <select
            value={form.bodega || ""}
            onChange={(e) => set("bodega", e.target.value)}
            style={selectStyle}
          >
            <option value="">Seleccionar...</option>
            <option value="Archivo de Gestión">Archivo de Gestión</option>
            <option value="Archivo Central">Archivo Central</option>
          </select>
        </Field>
        <Field label="Estante">
          <input {...inp("estante")} />
        </Field>
        <Field label="Entrepaño">
          <select
            value={form.entrepano || ""}
            onChange={(e) => set("entrepano", e.target.value)}
            style={selectStyle}
          >
            <option value="">Seleccionar...</option>
            {["A","B","C","D","E","F"].map((l) => (
              <option key={l} value={l}>{l}</option>
            ))}
          </select>
        </Field>
        <Field label="Número Consecutivo">
          <input {...inp("numero_consecutivo")} />
        </Field>
      </div>

      <div style={{
        padding: '16px 0',
        borderTop: '1px solid #e5e7eb',
        marginTop: '24px',
        display: 'flex',
        justifyContent: 'flex-end',
        gap: '12px'
      }}>
        <button
          type="button"
          onClick={onClose}
          style={{
            padding: '8px 16px',
            border: '1px solid #d1d5db',
            borderRadius: '6px',
            backgroundColor: 'white',
            color: '#374151',
            fontSize: '14px',
            cursor: 'pointer'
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
            borderRadius: '6px',
            backgroundColor: saving ? '#9ca3af' : '#1e40af',
            color: 'white',
            fontSize: '14px',
            cursor: saving ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          {saving && (
            <div style={{
              width: '16px',
              height: '16px',
              border: '2px solid #ffffff',
              borderTop: '2px solid transparent',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }} />
          )}
          {isEditing ? "Guardar Cambios" : "Crear Documento"}
        </button>
      </div>

    </form>
  );
}
