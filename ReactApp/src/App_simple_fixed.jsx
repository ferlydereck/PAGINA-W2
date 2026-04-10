import React, { useState, useEffect } from 'react';
import DocumentTable from './components/DocumentTable_Simple';
import StatsBar from './components/StatsBar';
import DocumentForm from './components/DocumentForm_Complete';
import { readAndFillOriginalFUID } from './utils/fuidExcel';
import documentApi from './services/documentApi';
import './index.css';

export default function App() {
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState(null);

  useEffect(() => {
    // Cargar documentos desde la base de datos usando el API
    const loadDocuments = async () => {
      try {
        console.log('Cargando documentos desde la base de datos...');
        const docs = await documentApi.getAll();
        console.log(`Se cargaron ${docs.length} documentos desde la base de datos`);
        
        // Mapear los campos de la base de datos al formato que usa la aplicación
        const mappedDocs = docs.map(doc => ({
          id: doc.id,
          nombre_unidad_documental: doc.nombreUnidadDocumental || doc.asunto,
          entidad_productora: `N° Orden: ${doc.numeroOrden || 'N/A'}`,
          oficina_productora: doc.oficinaProductora || doc.nombreRemitente,
          nombre_serie: doc.nombreSerie || 'General',
          soporte_fisico: doc.soporteFisico || false,
          soporte_electronico: doc.soporteElectronico || false,
          fecha_inicial: doc.fechaInicial || doc.fechaRecepcion,
          status: doc.estado === 'Recibido' ? 'aprobado' : 'borrador',
          
          // Mantener todos los campos originales para el FUID
          ...doc
        }));
        
        setDocuments(mappedDocs);
      } catch (error) {
        console.error('Error al cargar documentos desde la base de datos:', error);
        console.log('Usando documentos de ejemplo como respaldo...');
        setDocuments([]);
      }
      setIsLoading(false);
    };

    // Probar conexión y cargar documentos
    loadDocuments();
  }, []);

  // Función para guardar documentos en la base de datos
  const saveDocument = async (documentData) => {
    try {
      console.log('Guardando documento en la base de datos...');
      
      // Preparar datos para el API
      const apiData = {
        // Campos básicos
        numeroRadicado: documentData.numeroRadicado || `RAD-${new Date().getFullYear()}-${String(new Date().getHours()).padStart(2, '0')}${String(new Date().getMinutes()).padStart(2, '0')}${String(new Date().getSeconds()).padStart(2, '0')}`,
        fechaRecepcion: documentData.fechaRecepcion || new Date().toISOString(),
        procedencia: documentData.procedencia || documentData.oficina_productora || 'N/A',
        nombreRemitente: documentData.nombreRemitente || 'N/A',
        asunto: documentData.nombre_unidad_documental || 'Documento nuevo',
        tieneAnexos: documentData.tieneAnexos || false,
        numeroFolios: documentData.numeroFolios || 1,
        rutaOrigen: documentData.rutaOrigen || null,
        estado: documentData.status === 'aprobado' ? 'Recibido' : 'Pendiente',

        // Campos FUID - Información de Remitente
        entidadRemitente: documentData.entidadRemitente || 'Alcaldia Ovejas',
        entidadProductora: documentData.entidadProductora || '',
        unidadAdministrativa: documentData.unidadAdministrativa || '',
        oficinaProductora: documentData.oficinaProductora || documentData.oficina_productora || '',
        objeto: documentData.objeto || '',

        // Campos FUID - Registro de Entrada
        registroAnio: documentData.registroAnio || new Date().getFullYear(),
        registroMes: documentData.registroMes || String(new Date().getMonth() + 1).padStart(2, '0'),
        registroDia: documentData.registroDia || String(new Date().getDate()).padStart(2, '0'),
        numeroTransferenciaEntrada: documentData.numeroTransferenciaEntrada || '',

        // Campos FUID - Información de Expedientes
        numeroOrden: documentData.numeroOrden || (documentData.entidad_productora?.replace('N° Orden: ', '') || ''),
        codigoExpediente: documentData.codigoExpediente || '',
        nombreSerie: documentData.nombreSerie || documentData.nombre_serie || 'General',
        nombreUnidadDocumental: documentData.nombreUnidadDocumental || documentData.nombre_unidad_documental || 'Documento',
        fechaInicial: documentData.fechaInicial || (documentData.fecha_inicial ? new Date(documentData.fecha_inicial).toISOString() : null),
        fechaFinal: documentData.fechaFinal || null,
        soporteFisico: documentData.soporteFisico || documentData.soporte_fisico || false,
        soporteElectronico: documentData.soporteElectronico || documentData.soporte_electronico || false,

        // Campos FUID - Organización Física/Electrónica
        papelCaja: documentData.papelCaja || '',
        papelCarpeta: documentData.papelCarpeta || '',
        papelTomo: documentData.papelTomo || '',
        numeroFoliosExpediente: documentData.numeroFoliosExpediente || documentData.numeroFolios || 1,
        otroTipo: documentData.otroTipo || '',
        otroCantidad: documentData.otroCantidad || '',
        electronicoUbicacion: documentData.electronicoUbicacion || '',
        electronicoCantidad: documentData.electronicoCantidad || '',
        electronicoTamano: documentData.electronicoTamano || '',
        notas: documentData.notas || ''
      };

      const result = await documentApi.create(apiData);
      console.log('Documento guardado exitosamente:', result);
      
      // Recargar la lista de documentos
      const updatedDocs = await documentApi.getAll();
      const mappedDocs = updatedDocs.map(doc => ({
        id: doc.id,
        nombre_unidad_documental: doc.nombreUnidadDocumental || doc.asunto,
        entidad_productora: `N° Orden: ${doc.numeroOrden || 'N/A'}`,
        oficina_productora: doc.oficinaProductora || doc.nombreRemitente,
        nombre_serie: doc.nombreSerie || 'General',
        soporte_fisico: doc.soporteFisico || false,
        soporte_electronico: doc.soporteElectronico || false,
        fecha_inicial: doc.fechaInicial || doc.fechaRecepcion,
        status: doc.estado === 'Recibido' ? 'aprobado' : 'borrador',
        ...doc
      }));
      
      setDocuments(mappedDocs);
      return result;
    } catch (error) {
      console.error('Error al guardar documento en la base de datos:', error);
      throw error;
    }
  };

  const handleEdit = (doc) => {
    console.log('App_simple - handleEdit llamado con:', doc);
    setSelectedDocument(doc);
    setShowForm(true);
  };

  const handleDelete = async (doc) => {
    if (window.confirm(`¿Está seguro que desea eliminar "${doc.nombre_unidad_documental}"?`)) {
      try {
        console.log('Eliminando documento de la base de datos:', doc.nombre_unidad_documental);
        await documentApi.delete(doc.id);
        
        // Recargar la lista de documentos
        const updatedDocs = await documentApi.getAll();
        const mappedDocs = updatedDocs.map(d => ({
          id: d.id,
          nombre_unidad_documental: d.nombreUnidadDocumental || d.asunto,
          entidad_productora: `N° Orden: ${d.numeroOrden || 'N/A'}`,
          oficina_productora: d.oficinaProductora || d.nombreRemitente,
          nombre_serie: d.nombreSerie || 'General',
          soporte_fisico: d.soporteFisico || false,
          soporte_electronico: d.soporteElectronico || false,
          fecha_inicial: d.fechaInicial || d.fechaRecepcion,
          status: d.estado === 'Recibido' ? 'aprobado' : 'borrador',
          ...d
        }));
        
        setDocuments(mappedDocs);
        console.log('Documento eliminado exitosamente');
      } catch (error) {
        console.error('Error al eliminar documento:', error);
        alert('Error al eliminar el documento: ' + error.message);
      }
    }
  };

  const handleFormClose = () => {
    setShowForm(false);
    setSelectedDocument(null);
  };

  const handleFormSaved = async (newDocument) => {
    console.log('App_simple - handleFormSaved llamado con:', newDocument);
    console.log('App_simple - selectedDocument actual:', selectedDocument);
    
    try {
      if (selectedDocument) {
        // Actualizar documento existente
        console.log('Actualizando documento existente...');
        const updatedDoc = { ...selectedDocument, ...newDocument };
        await documentApi.update(selectedDocument.id, updatedDoc);
      } else {
        // Crear nuevo documento
        console.log('Creando nuevo documento...');
        await saveDocument(newDocument);
      }
      
      // Cerrar formulario y limpiar selección
      handleFormClose();
      
      // Recargar documentos para mostrar los cambios
      const updatedDocs = await documentApi.getAll();
      const mappedDocs = updatedDocs.map(doc => ({
        id: doc.id,
        nombre_unidad_documental: doc.nombreUnidadDocumental || doc.asunto,
        entidad_productora: `N° Orden: ${doc.numeroOrden || 'N/A'}`,
        oficina_productora: doc.oficinaProductora || doc.nombreRemitente,
        nombre_serie: doc.nombreSerie || 'General',
        soporte_fisico: doc.soporteFisico || false,
        soporte_electronico: doc.soporteElectronico || false,
        fecha_inicial: doc.fechaInicial || doc.fechaRecepcion,
        status: doc.estado === 'Recibido' ? 'aprobado' : 'borrador',
        ...doc
      }));
      
      setDocuments(mappedDocs);
      console.log('Operación completada exitosamente');
    } catch (error) {
      console.error('Error al guardar documento:', error);
      alert('Error al guardar el documento: ' + error.message);
    }
  };

  const handlePrintFUID = async () => {
    if (documents.length === 0) {
      alert('No hay documentos para procesar en el FUID');
      return;
    }
    
    try {
      // Mostrar mensaje de carga
      const loadingMessage = document.createElement('div');
      loadingMessage.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        text-align: center;
      `;
      loadingMessage.innerHTML = `
        <div style="font-size: 16px; margin-bottom: 10px;">Procesando FUID.xlsx...</div>
        <div style="font-size: 12px; color: #666;">Generando formato con ${documents.length} documentos</div>
      `;
      document.body.appendChild(loadingMessage);
      
      // Leer y llenar el archivo FUID.xlsx original
      const filledExcelBlob = await readAndFillOriginalFUID(documents);
      
      // Eliminar mensaje de carga
      document.body.removeChild(loadingMessage);
      
      // Abrir directamente el archivo Excel en una nueva ventana
      const url = window.URL.createObjectURL(filledExcelBlob);
      const printWindow = window.open(url, '_blank');
      
      // Mostrar mensaje de éxito
      setTimeout(() => {
        alert('ARCHIVO FUID.XLSX GENERADO\n\nTu archivo ha sido generado con éxito con los datos del sistema.\n\nPuedes:\nVer el contenido en la nueva ventana\nImprimir directamente desde Excel\nDescargar el archivo desde el navegador');
      }, 1000);
      
    } catch (error) {
      console.error('Error al procesar FUID.xlsx:', error);
      
      // Eliminar mensaje de carga si existe
      const loadingElement = document.querySelector('div[style*="position: fixed"]');
      if (loadingElement) {
        document.body.removeChild(loadingElement);
      }
      
      if (error.message.includes('No se pudo cargar el archivo')) {
        alert('No se encontró el archivo FUID.xlsx en la carpeta templates.\n\nPor favor, verifica que el archivo esté en:\nReactApp\\public\\templates\\FUID.xlsx');
      } else {
        alert('Error al procesar FUID.xlsx: ' + error.message);
      }
    }
  };

  const handleExportDatabase = async () => {
    if (documents.length === 0) {
      alert('No hay documentos para exportar');
      return;
    }
    
    try {
      // Mostrar mensaje de carga
      const loadingMessage = document.createElement('div');
      loadingMessage.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 20px;
        border-radius: 8px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        text-align: center;
      `;
      loadingMessage.innerHTML = `
        <div style="font-size: 16px; margin-bottom: 10px;">Exportando Base de Datos...</div>
        <div style="font-size: 12px; color: #666;">Generando Excel con ${documents.length} documentos</div>
      `;
      document.body.appendChild(loadingMessage);
      
      // Crear contenido CSV/Excel
      const headers = [
        'ID', 'Número Radicado', 'Fecha Recepción', 'Procedencia', 'Nombre Remitente', 
        'Asunto', 'Tiene Anexos', 'Número Folios', 'Estado', 'Entidad Remitente',
        'Entidad Productora', 'Unidad Administrativa', 'Oficina Productora', 'Objeto',
        'Número Orden', 'Nombre Serie', 'Nombre Unidad Documental', 'Fecha Inicial',
        'Fecha Final', 'Soporte Físico', 'Soporte Electrónico', 'Notas'
      ];
      
      const csvContent = [
        headers.join(','),
        ...documents.map(doc => [
          doc.id || '',
          `"${doc.numeroRadicado || ''}"`,
          `"${doc.fechaRecepcion || ''}"`,
          `"${doc.procedencia || ''}"`,
          `"${doc.nombreRemitente || ''}"`,
          `"${doc.asunto || ''}"`,
          doc.tieneAnexos || false,
          doc.numeroFolios || 0,
          `"${doc.estado || ''}"`,
          `"${doc.entidadRemitente || ''}"`,
          `"${doc.entidadProductora || ''}"`,
          `"${doc.unidadAdministrativa || ''}"`,
          `"${doc.oficinaProductora || ''}"`,
          `"${doc.objeto || ''}"`,
          `"${doc.numeroOrden || ''}"`,
          `"${doc.nombreSerie || ''}"`,
          `"${doc.nombreUnidadDocumental || ''}"`,
          `"${doc.fechaInicial || ''}"`,
          `"${doc.fechaFinal || ''}"`,
          doc.soporteFisico || false,
          doc.soporteElectronico || false,
          `"${doc.notas || ''}"`
        ].join(','))
      ].join('\n');
      
      // Crear blob y descargar
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `Base_Datos_Documentos_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Eliminar mensaje de carga
      document.body.removeChild(loadingMessage);
      
      // Mostrar mensaje de éxito
      setTimeout(() => {
        alert('BASE DE DATOS EXPORTADA\n\nSe ha descargado el archivo CSV con ${documents.length} documentos.\n\nEl archivo contiene todos los datos de la base de datos en formato CSV compatible con Excel.');
      }, 1000);
      
    } catch (error) {
      console.error('Error al exportar base de datos:', error);
      
      // Eliminar mensaje de carga si existe
      const loadingElement = document.querySelector('div[style*="position: fixed"]');
      if (loadingElement) {
        document.body.removeChild(loadingElement);
      }
      
      alert('Error al exportar base de datos: ' + error.message);
    }
  };

  return (
    <div style={{ 
      maxWidth: '1400px', 
      margin: '0 auto', 
      padding: '30px', 
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      backgroundColor: '#f9fafb',
      minHeight: '100vh'
    }}>
      <header style={{ 
        background: 'linear-gradient(135deg, #374151 0%, #4b5563 100%)', 
        color: 'white', 
        padding: '30px', 
        borderRadius: '12px', 
        marginBottom: '40px', 
        textAlign: 'center',
        boxShadow: '0 8px 32px rgba(55, 65, 81, 0.25)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        position: 'relative'
      }}>
        <div style={{ position: 'absolute', top: '-10px', left: '20px', background: '#9ca3af', color: '#111827', padding: '5px 15px', borderRadius: '20px', fontSize: '12px', fontWeight: 'bold' }}>
          GESTIÓN DOCUMENTAL
        </div>
        <h1 style={{ 
          margin: '0', 
          fontSize: '32px', 
          fontWeight: 'bold', 
          textShadow: '2px 2px 4px rgba(0, 0, 0, 0.2)',
          letterSpacing: '1px'
        }}>
          Sistema de Gestión Documental
        </h1>
        <p style={{ 
          margin: '10px 0 0 0', 
          fontSize: '18px', 
          opacity: 0.95,
          fontWeight: '500',
          textShadow: '1px 1px 2px rgba(0, 0, 0, 0.1)'
        }}>
          Alcaldía Municipal de Ovejas
        </p>
        <div style={{ 
          marginTop: '15px', 
          fontSize: '14px', 
          opacity: 0.8,
          fontStyle: 'italic'
        }}>
          Sistema Integral de Archivo y Correspondencia
        </div>
      </header>

      {/* Stats Bar */}
      <StatsBar documents={documents} />

      {/* Action Buttons */}
      <section style={{ marginBottom: '30px' }}>
        <div style={{ 
          display: 'flex', 
          gap: '20px', 
          justifyContent: 'center', 
          flexWrap: 'wrap',
          padding: '20px',
          backgroundColor: '#ffffff',
          borderRadius: '12px',
          border: '2px solid #e5e7eb',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)'
        }}>
          <button 
            onClick={() => setShowForm(true)}
            style={{ 
              background: 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)', 
              color: 'white', 
              padding: '15px 30px', 
              border: 'none', 
              borderRadius: '8px', 
              fontSize: '16px', 
              cursor: 'pointer', 
              fontWeight: 'bold',
              boxShadow: '0 4px 15px rgba(107, 114, 128, 0.3)',
              transition: 'all 0.3s ease',
              minWidth: '180px'
            }}
            onMouseOver={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 6px 20px rgba(107, 114, 128, 0.4)';
            }}
            onMouseOut={(e) => {
              e.target.style.transform = 'translateY(0px)';
              e.target.style.boxShadow = '0 4px 15px rgba(107, 114, 128, 0.3)';
            }}
          >
            Nuevo Documento
          </button>
          
          {documents.length > 0 && (
            <button 
              onClick={() => handleEdit(documents[0])}
              style={{ 
                background: 'linear-gradient(135deg, #9ca3af 0%, #6b7280 100%)', 
                color: 'white', 
                padding: '15px 30px', 
                border: 'none', 
                borderRadius: '8px', 
                fontSize: '16px', 
                cursor: 'pointer', 
                fontWeight: 'bold',
                boxShadow: '0 4px 15px rgba(156, 163, 175, 0.3)',
                transition: 'all 0.3s ease',
                minWidth: '180px'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(156, 163, 175, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0px)';
                e.target.style.boxShadow = '0 4px 15px rgba(156, 163, 175, 0.3)';
              }}
            >
              Editar Documento
            </button>
          )}
          
          {documents.length > 0 && (
            <button 
              onClick={handlePrintFUID}
              style={{ 
                background: 'linear-gradient(135deg, #374151 0%, #1f2937 100%)', 
                color: 'white', 
                padding: '15px 30px', 
                border: 'none', 
                borderRadius: '8px', 
                fontSize: '16px', 
                cursor: 'pointer', 
                fontWeight: 'bold',
                boxShadow: '0 4px 15px rgba(55, 65, 81, 0.3)',
                transition: 'all 0.3s ease',
                minWidth: '180px'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(55, 65, 81, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0px)';
                e.target.style.boxShadow = '0 4px 15px rgba(55, 65, 81, 0.3)';
              }}
            >
              Imprimir FUID
            </button>
          )}
          
          {documents.length > 0 && (
            <button 
              onClick={handleExportDatabase}
              style={{ 
                background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)', 
                color: 'white', 
                padding: '15px 30px', 
                border: 'none', 
                borderRadius: '8px', 
                fontSize: '16px', 
                cursor: 'pointer', 
                fontWeight: 'bold',
                boxShadow: '0 4px 15px rgba(5, 150, 105, 0.3)',
                transition: 'all 0.3s ease',
                minWidth: '180px'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 20px rgba(5, 150, 105, 0.4)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0px)';
                e.target.style.boxShadow = '0 4px 15px rgba(5, 150, 105, 0.3)';
              }}
            >
              Base de Datos
            </button>
          )}
        </div>
      </section>

      {/* Document Table */}
      <section style={{ 
        backgroundColor: '#ffffff', 
        padding: '30px', 
        borderRadius: '12px', 
        border: '1px solid #d1d5db',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.05)'
      }}>
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          marginBottom: '25px',
          paddingBottom: '15px',
          borderBottom: '2px solid #e5e7eb'
        }}>
          <div style={{ 
            width: '8px', 
            height: '8px', 
            backgroundColor: '#6b7280', 
            borderRadius: '50%',
            marginRight: '15px'
          }}></div>
          <h2 style={{ 
            fontSize: '24px', 
            fontWeight: 'bold', 
            color: '#374151', 
            margin: 0,
            flexGrow: 1
          }}>
            Lista de Documentos
          </h2>
          <div style={{ 
            fontSize: '14px', 
            color: '#6b7280',
            fontWeight: '500',
            backgroundColor: '#f3f4f6',
            padding: '6px 12px',
            borderRadius: '6px',
            border: '1px solid #d1d5db'
          }}>
            {documents.length} documento{documents.length !== 1 ? 's' : ''}
          </div>
        </div>
        <DocumentTable 
          documents={documents} 
          isLoading={isLoading}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </section>

      {/* Document Form Modal */}
      <DocumentForm
        open={showForm}
        onClose={handleFormClose}
        document={selectedDocument}
        onSaved={handleFormSaved}
      />
    </div>
  );
}
