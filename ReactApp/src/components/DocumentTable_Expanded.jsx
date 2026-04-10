import React, { useState } from "react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

export default function DocumentTable_Expanded({ documents, isLoading, onEdit, onDelete }) {
  const [expandedDoc, setExpandedDoc] = useState(null);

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

  const toggleExpand = (docId) => {
    setExpandedDoc(expandedDoc === docId ? null : docId);
  };

  const formatDate = (dateString) => {
    if (!dateString) return "—";
    try {
      return format(new Date(dateString), 'dd/MM/yyyy', { locale: es });
    } catch {
      return dateString;
    }
  };

  return (
    <div style={{ background: 'white', borderRadius: '8px', border: '1px solid #e5e7eb', overflow: 'hidden' }}>
      <div style={{ maxHeight: '600px', overflow: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ position: 'sticky', top: 0, background: '#f8fafc', zIndex: 10 }}>
            <tr style={{ borderBottom: '2px solid #e5e7eb' }}>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151', fontSize: '12px' }}>ID</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151', fontSize: '12px' }}>Unidad Documental</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151', fontSize: '12px' }}>Entidad Remitente</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151', fontSize: '12px' }}>Oficina Productora</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151', fontSize: '12px' }}>Número Orden</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151', fontSize: '12px' }}>Serie</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151', fontSize: '12px' }}>Soporte</th>
              <th style={{ padding: '12px', textAlign: 'left', fontWeight: 'bold', color: '#374151', fontSize: '12px' }}>Fecha Inicial</th>
              <th style={{ padding: '12px', textAlign: 'center', fontWeight: 'bold', color: '#374151', fontSize: '12px' }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((doc) => (
              <React.Fragment key={doc.id}>
                <tr style={{ borderBottom: '1px solid #e5e7eb', backgroundColor: expandedDoc === doc.id ? '#f9fafb' : 'white' }}>
                  <td style={{ padding: '12px', fontSize: '12px', fontWeight: 'medium' }}>#{doc.id}</td>
                  <td style={{ padding: '12px', fontSize: '12px' }}>
                    <div style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {doc.nombre_unidad_documental || "—"}
                    </div>
                  </td>
                  <td style={{ padding: '12px', fontSize: '12px' }}>
                    <div style={{ maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {doc.entidad_remitente || "—"}
                    </div>
                  </td>
                  <td style={{ padding: '12px', fontSize: '12px' }}>
                    <div style={{ maxWidth: '150px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {doc.oficina_productora || "—"}
                    </div>
                  </td>
                  <td style={{ padding: '12px', fontSize: '12px' }}>{doc.numero_orden || "—"}</td>
                  <td style={{ padding: '12px', fontSize: '12px' }}>
                    <div style={{ maxWidth: '120px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {doc.nombre_serie || "—"}
                    </div>
                  </td>
                  <td style={{ padding: '12px' }}>
                    <div style={{ display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                      {doc.soporte_fisico && (
                        <span style={{ background: '#dbeafe', color: '#1e40af', padding: '2px 6px', borderRadius: '4px', fontSize: '10px' }}>Físico</span>
                      )}
                      {doc.soporte_electronico && (
                        <span style={{ background: '#d1fae5', color: '#065f46', padding: '2px 6px', borderRadius: '4px', fontSize: '10px' }}>Electrónico</span>
                      )}
                      {!doc.soporte_fisico && !doc.soporte_electronico && (
                        <span style={{ fontSize: '12px', color: '#6b7280' }}>—</span>
                      )}
                    </div>
                  </td>
                  <td style={{ padding: '12px', fontSize: '12px' }}>{formatDate(doc.fecha_inicial)}</td>
                  <td style={{ padding: '12px', textAlign: 'center' }}>
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'center', alignItems: 'center' }}>
                      <button
                        onClick={() => toggleExpand(doc.id)}
                        style={{
                          background: expandedDoc === doc.id ? '#f59e0b' : '#3b82f6',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          padding: '4px 8px',
                          fontSize: '11px',
                          cursor: 'pointer'
                        }}
                      >
                        {expandedDoc === doc.id ? '▲' : '▼'}
                      </button>
                      <button
                        onClick={() => onEdit(doc)}
                        style={{
                          background: '#10b981',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          padding: '4px 8px',
                          fontSize: '11px',
                          cursor: 'pointer'
                        }}
                      >
                        ✏️
                      </button>
                      <button
                        onClick={() => onDelete(doc)}
                        style={{
                          background: '#ef4444',
                          color: 'white',
                          border: 'none',
                          borderRadius: '4px',
                          padding: '4px 8px',
                          fontSize: '11px',
                          cursor: 'pointer'
                        }}
                      >
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
                
                {/* Fila expandida con información completa */}
                {expandedDoc === doc.id && (
                  <tr style={{ backgroundColor: '#f9fafb' }}>
                    <td colSpan="9" style={{ padding: '0', border: 'none' }}>
                      <div style={{ padding: '20px', backgroundColor: '#f9fafb', border: '1px solid #e5e7eb', borderRadius: '0 0 8px 8px' }}>
                        <h4 style={{ margin: '0 0 16px 0', fontSize: '14px', fontWeight: 'bold', color: '#374151' }}>
                          📋 Información Completa del Documento #{doc.id}
                        </h4>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                          
                          {/* Información de la Dependencia */}
                          <div>
                            <h5 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', textTransform: 'uppercase' }}>
                              Información de la Dependencia
                            </h5>
                            <div style={{ fontSize: '11px', lineHeight: '1.5' }}>
                              <div><strong>Entidad Remitente:</strong> {doc.entidad_remitente || "—"}</div>
                              <div><strong>Entidad Productora:</strong> {doc.entidad_productora || "—"}</div>
                              <div><strong>Unidad Administrativa:</strong> {doc.unidad_administrativa || "—"}</div>
                              <div><strong>Oficina Productora:</strong> {doc.oficina_productora || "—"}</div>
                              <div><strong>Código Dependencia:</strong> {doc.codigo_dependencia || "—"}</div>
                              <div><strong>Objeto:</strong> {doc.objeto || "—"}</div>
                            </div>
                          </div>

                          {/* Registro de Entrada */}
                          <div>
                            <h5 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', textTransform: 'uppercase' }}>
                              Registro de Entrada
                            </h5>
                            <div style={{ fontSize: '11px', lineHeight: '1.5' }}>
                              <div><strong>Año:</strong> {doc.registro_anio || "—"}</div>
                              <div><strong>Mes:</strong> {doc.registro_mes || "—"}</div>
                              <div><strong>Día:</strong> {doc.registro_dia || "—"}</div>
                              <div><strong>N° Transferencia:</strong> {doc.numero_transferencia_entrada || "—"}</div>
                            </div>
                          </div>

                          {/* Información de Expedientes */}
                          <div>
                            <h5 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', textTransform: 'uppercase' }}>
                              Información de Expedientes
                            </h5>
                            <div style={{ fontSize: '11px', lineHeight: '1.5' }}>
                              <div><strong>Número Orden:</strong> {doc.numero_orden || "—"}</div>
                              <div><strong>Código Expediente:</strong> {doc.codigo_expediente || "—"}</div>
                              <div><strong>Nombre Serie:</strong> {doc.nombre_serie || "—"}</div>
                              <div><strong>Unidad Documental:</strong> {doc.nombre_unidad_documental || "—"}</div>
                            </div>
                          </div>

                          {/* Fechas Extremas */}
                          <div>
                            <h5 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', textTransform: 'uppercase' }}>
                              Fechas Extremas
                            </h5>
                            <div style={{ fontSize: '11px', lineHeight: '1.5' }}>
                              <div><strong>Fecha Inicial:</strong> {formatDate(doc.fecha_inicial)}</div>
                              <div><strong>Fecha Final:</strong> {formatDate(doc.fecha_final)}</div>
                            </div>
                          </div>

                          {/* Soporte */}
                          <div>
                            <h5 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', textTransform: 'uppercase' }}>
                              Soporte y Formato
                            </h5>
                            <div style={{ fontSize: '11px', lineHeight: '1.5' }}>
                              <div><strong>Soporte Físico:</strong> {doc.soporte_fisico ? "Sí" : "No"}</div>
                              <div><strong>Soporte Electrónico:</strong> {doc.soporte_electronico ? "Sí" : "No"}</div>
                              <div><strong>Número Folios:</strong> {doc.numero_folios || "—"}</div>
                            </div>
                          </div>

                          {/* Unidad de Conservación - Papel */}
                          <div>
                            <h5 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', textTransform: 'uppercase' }}>
                              Unidad de Conservación - Papel
                            </h5>
                            <div style={{ fontSize: '11px', lineHeight: '1.5' }}>
                              <div><strong>Caja:</strong> {doc.papel_caja || "—"}</div>
                              <div><strong>Carpeta:</strong> {doc.papel_carpeta || "—"}</div>
                              <div><strong>Tomo/Legajo:</strong> {doc.papel_tomo || "—"}</div>
                            </div>
                          </div>

                          {/* Unidad de Conservación - Otro */}
                          <div>
                            <h5 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', textTransform: 'uppercase' }}>
                              Unidad de Conservación - Otro
                            </h5>
                            <div style={{ fontSize: '11px', lineHeight: '1.5' }}>
                              <div><strong>Tipo:</strong> {doc.otro_tipo || "—"}</div>
                              <div><strong>Cantidad:</strong> {doc.otro_cantidad || "—"}</div>
                              <div><strong>Número Carpeta:</strong> {doc.otro_numero_carpeta || "—"}</div>
                              <div><strong>Número Caja:</strong> {doc.otro_numero_caja || "—"}</div>
                            </div>
                          </div>

                          {/* Unidad de Conservación - Electrónico */}
                          <div>
                            <h5 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', textTransform: 'uppercase' }}>
                              Unidad de Conservación - Electrónico
                            </h5>
                            <div style={{ fontSize: '11px', lineHeight: '1.5' }}>
                              <div><strong>Ubicación:</strong> {doc.electronico_ubicacion || "—"}</div>
                              <div><strong>Cantidad:</strong> {doc.electronico_cantidad || "—"}</div>
                              <div><strong>Tamaño:</strong> {doc.electronico_tamano || "—"}</div>
                            </div>
                          </div>

                          {/* Notas y Contratista */}
                          <div>
                            <h5 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', textTransform: 'uppercase' }}>
                              Notas y Contratista
                            </h5>
                            <div style={{ fontSize: '11px', lineHeight: '1.5' }}>
                              <div><strong>Notas:</strong> {doc.notas || "—"}</div>
                              <div><strong>Contratista:</strong> {doc.contratista || "—"}</div>
                            </div>
                          </div>

                          {/* Ubicación Topográfica */}
                          <div>
                            <h5 style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: 'bold', color: '#3b82f6', textTransform: 'uppercase' }}>
                              Ubicación Topográfica
                            </h5>
                            <div style={{ fontSize: '11px', lineHeight: '1.5' }}>
                              <div><strong>Bodega:</strong> {doc.bodega || "—"}</div>
                              <div><strong>Estante:</strong> {doc.estante || "—"}</div>
                              <div><strong>Entrepaño:</strong> {doc.entrapano || "—"}</div>
                              <div><strong>Número Consecutivo:</strong> {doc.numero_consecutivo || "—"}</div>
                              <div><strong>N° Transferencia Archivo:</strong> {doc.archivo_numero_transferencia || "—"}</div>
                            </div>
                          </div>

                        </div>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
