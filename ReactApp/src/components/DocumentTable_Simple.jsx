import React from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export default function DocumentTable({ documents, isLoading, onEdit, onDelete }) {
  if (isLoading) {
    return (
      <div style={{ padding: '12px' }}>
        <div style={{ textAlign: 'center' }}>Cargando documentos...</div>
      </div>
    );
  }

  if (!documents?.length) {
    return (
      <div style={{ padding: '80px', textAlign: 'center' }}>
        <div style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>No hay documentos</div>
        <div style={{ fontSize: '14px', color: '#6b7280' }}>Crea tu primer documento con el botón "Nuevo Documento"</div>
      </div>
    );
  }

  return (
    <div style={{ background: 'white', borderRadius: '8px', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
      <div style={{ maxHeight: '500px', overflow: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ position: 'sticky', top: 0, background: '#f8fafc', zIndex: 10 }}>
            <tr style={{ borderBottom: '1px solid #e5e7eb' }}>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Unidad Documental</th>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Entidad Productora</th>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Oficina Productora</th>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Serie / Subserie</th>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Soporte</th>
              <th style={{ padding: '16px', textAlign: 'left', fontWeight: 'bold', color: '#374151' }}>Fecha Inicial</th>
              <th style={{ padding: '16px', textAlign: 'right', fontWeight: 'bold', color: '#374151' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc) => (
              <tr key={doc.id} style={{ borderBottom: '1px solid #e5e7eb' }}>
                <td style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '6px', background: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      📄
                    </div>
                    <div>
                      <div style={{ fontWeight: 'medium', fontSize: '14px' }}>{doc.nombre_unidad_documental || "—"}</div>
                      {doc.numero_orden && (
                        <div style={{ fontSize: '12px', color: '#6b7280' }}>Nº Orden: {doc.numero_orden}</div>
                      )}
                    </div>
                  </div>
                </td>
                <td style={{ padding: '16px', fontSize: '14px' }}>{doc.entidad_productora || "—"}</td>
                <td style={{ padding: '16px', fontSize: '14px' }}>{doc.oficina_productora || "—"}</td>
                <td style={{ padding: '16px', fontSize: '14px', maxWidth: '160px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{doc.nombre_serie || "—"}</td>
                <td style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                    {doc.soporte_fisico && (
                      <span style={{ background: '#dbeafe', color: '#1e40af', padding: '2px 6px', borderRadius: '4px', fontSize: '12px' }}>Físico</span>
                    )}
                    {doc.soporte_electronico && (
                      <span style={{ background: '#d1fae5', color: '#065f46', padding: '2px 6px', borderRadius: '4px', fontSize: '12px' }}>Electrónico</span>
                    )}
                    {!doc.soporte_fisico && !doc.soporte_electronico && (
                      <span style={{ fontSize: '12px', color: '#6b7280' }}>—</span>
                    )}
                  </div>
                </td>
                <td style={{ padding: '16px', fontSize: '14px', color: '#6b7280' }}>
                  {doc.fecha_inicial ? format(new Date(doc.fecha_inicial), "dd MMM yyyy", { locale: es }) : "—"}
                </td>
                <td style={{ padding: '16px', textAlign: 'right' }}>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '4px' }}>
                    <button 
                      onClick={() => {
                        console.log('Botón editar clickeado con documento:', doc);
                        onEdit(doc);
                      }} 
                      style={{ padding: '6px 8px', background: '#f3f4f6', border: '1px solid #d1d5db', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
                    >
                      ✏️
                    </button>
                    <button 
                      onClick={() => onDelete(doc)} 
                      style={{ padding: '6px 8px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '12px' }}
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
