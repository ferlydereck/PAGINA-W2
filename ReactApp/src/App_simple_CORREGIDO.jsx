import React, { useState, useEffect } from 'react';
import DocumentTable_Simple from './components/DocumentTable_Simple';
import DocumentTable_Expanded from './components/DocumentTable_Expanded';
import DocumentForm_Complete from './components/DocumentForm_Complete';
import documentApi from './services/documentApi';
import * as XLSX from 'xlsx';

function App_simple() {
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingDocument, setEditingDocument] = useState(null);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [expandedView, setExpandedView] = useState(true); // true = expandida, false = simple

  // Cargar documentos al iniciar
  useEffect(() => {
    const loadDocuments = async () => {
      try {
        const docs = await documentApi.getAll();
        console.log('Documentos cargados:', docs);
        
        // Mapear documentos para visualización
        const mappedDocs = docs.map(doc => ({
          ...doc,
          display_nombre: doc.nombre_unidad_documental || 'Sin nombre',
          display_entidad: `N° Orden: ${doc.numero_orden || 'N/A'}`,
          display_oficina: doc.oficina_productora || 'Sin oficina',
          display_serie: doc.nombre_serie || 'General',
          status: 'aprobado'
        }));
        
        setDocuments(mappedDocs);
        setIsLoading(false);
      } catch (error) {
        console.error('Error al cargar documentos:', error);
        setIsLoading(false);
      }
    };

    loadDocuments();
  }, []);

  const handleFormClose = () => {
    setShowForm(false);
    setEditingDocument(null);
    setSelectedDocument(null);
  };

  const handleFormSaved = (savedDocument) => {
    console.log('Documento guardado en el formulario:', savedDocument);
    
    // Recargar la lista de documentos
    const loadDocuments = async () => {
      try {
        const docs = await documentApi.getAll();
        console.log('Documentos recargados después de guardar:', docs);
        
        const mappedDocs = docs.map(doc => ({
          ...doc,
          display_nombre: doc.nombre_unidad_documental || 'Sin nombre',
          display_entidad: `N° Orden: ${doc.numero_orden || 'N/A'}`,
          display_oficina: doc.oficina_productora || 'Sin oficina',
          display_serie: doc.nombre_serie || 'General',
          status: 'aprobado'
        }));
        
        setDocuments(mappedDocs);
      } catch (error) {
        console.error('Error al recargar documentos:', error);
      }
    };

    loadDocuments();
    handleFormClose();
  };

  const handleEdit = (document) => {
    console.log('Editando documento:', document);
    setEditingDocument(document);
    setSelectedDocument(document);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este documento?')) {
      return;
    }

    try {
      await documentApi.delete(id);
      console.log('Documento eliminado:', id);
      
      // Recargar la lista
      const updatedDocs = documents.filter(doc => doc.id !== id);
      setDocuments(updatedDocs);
    } catch (error) {
      console.error('Error al eliminar documento:', error);
      alert('Error al eliminar el documento: ' + error.message);
    }
  };

  const saveDocument = async (documentData) => {
    try {
      console.log('Guardando documento en la base de datos:', documentData);
      
      const apiData = {
        entidad_remitente: documentData.entidad_remitente || 'Alcaldia Ovejas',
        entidad_productora: documentData.entidad_productora || 'Alcaldia Ovejas',
        unidad_administrativa: documentData.unidad_administrativa || '',
        oficina_productora: documentData.oficina_productora || '',
        codigo_dependencia: documentData.codigo_dependencia || '',
        objeto: documentData.objeto || '',
        registro_anio: documentData.registro_anio || new Date().getFullYear().toString(),
        registro_mes: documentData.registro_mes || '',
        registro_dia: documentData.registro_dia || '',
        numero_transferencia_entrada: documentData.numero_transferencia_entrada || '',
        numero_orden: documentData.numero_orden || '',
        codigo_expediente: documentData.codigo_expediente || '',
        nombre_serie: documentData.nombre_serie || '',
        nombre_unidad_documental: documentData.nombre_unidad_documental || '',
        fecha_inicial: documentData.fecha_inicial || '',
        fecha_final: documentData.fecha_final || '',
        soporte_fisico: documentData.soporte_fisico || false,
        soporte_electronico: documentData.soporte_electronico || false,
        papel_caja: documentData.papel_caja || '',
        papel_carpeta: documentData.papel_carpeta || '',
        papel_tomo: documentData.papel_tomo || '',
        numero_folios: documentData.numero_folios || 1,
        otro_tipo: documentData.otro_tipo || '',
        otro_cantidad: documentData.otro_cantidad || '',
        otro_numero_carpeta: documentData.otro_numero_carpeta || '',
        otro_numero_caja: documentData.otro_numero_caja || '',
        electronico_ubicacion: documentData.electronico_ubicacion || '',
        electronico_cantidad: documentData.electronico_cantidad || '',
        electronico_tamano: documentData.electronico_tamano || '',
        notas: documentData.notas || '',
        contratista: documentData.contratista || '',
        archivo_numero_transferencia: documentData.archivo_numero_transferencia || '',
        bodega: documentData.bodega || '',
        estante: documentData.estante || '',
        entrapano: documentData.entrapano || '',
        numero_consecutivo: documentData.numero_consecutivo || ''
      };

      const result = await documentApi.create(apiData);
      console.log('Documento guardado exitosamente:', result);
      
      // Recargar la lista de documentos
      const updatedDocs = await documentApi.getAll();
      const mappedDocs = updatedDocs.map(doc => ({
        // Mantener todos los campos originales intactos
        ...doc,
        
        // Solo agregar campos calculados para visualización
        display_nombre: doc.nombre_unidad_documental || 'Sin nombre',
        display_entidad: `N° Orden: ${doc.numero_orden || 'N/A'}`,
        display_oficina: doc.oficina_productora || 'Sin oficina',
        display_serie: doc.nombre_serie || 'General',
        status: 'aprobado'
      }));
      
      setDocuments(mappedDocs);
      return result;
    } catch (error) {
      console.error('Error al guardar documento en la base de datos:', error);
      throw error;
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
        <div style="font-size: 16px; margin-bottom: 10px;">Exportando Inventario FUID...</div>
        <div style="font-size: 12px; color: #666;">Generando CSV con ${documents.length} documentos</div>
      `;
      document.body.appendChild(loadingMessage);
      
      // Crear contenido CSV con formato FUID simple
      let csvContent = '';
      
      // Encabezados del formato FUID
      csvContent += '"Numero Caja","Entidad Productora","Nombre Unidad Documental","Fecha Inicial","Fecha Final","Soporte Fisico","Soporte Electronico","Cantidad Documentos"\n';
      
      // Agregar datos de cada documento en formato FUID
      documents.forEach(doc => {
        const rowData = [
          `"${(doc.papel_caja || '').replace(/"/g, '""')}"`, // Numero Caja
          `"${(doc.entidad_productora || '').replace(/"/g, '""')}"`, // Entidad Productora
          `"${(doc.nombre_unidad_documental || '').replace(/"/g, '""')}"`, // Nombre Unidad Documental
          `"${doc.fecha_inicial || ''}"`, // Fecha Inicial
          `"${doc.fecha_final || ''}"`, // Fecha Final
          doc.soporte_fisico ? 'Sí' : 'No', // Soporte Fisico
          doc.soporte_electronico ? 'Sí' : 'No', // Soporte Electronico
          doc.numero_folios || '1' // Cantidad Documentos
        ];
        
        csvContent += rowData.join(',') + '\n';
      });
      
      // Crear blob con codificación UTF-8 BOM para Excel
      const BOM = '\uFEFF';
      const blob = new Blob([BOM + csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `Inventario_Documental_FUID_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      // Eliminar mensaje de carga
      document.body.removeChild(loadingMessage);
      
      // Mostrar mensaje de éxito
      alert('INVENTARIO DOCUMENTAL FUID EXPORTADO\n\nSe ha generado el archivo CSV con formato FUID:\n\n✅ Formato simplificado de 8 campos\n✅ Numero Caja, Entidad Productora, Nombre Unidad Documental\n✅ Fechas Inicial y Final, Soportes\n✅ Cantidad de Documentos\n\nTotal documentos exportados: ' + documents.length);
      
    } catch (error) {
      console.error('Error al exportar base de datos:', error);
      
      // Eliminar mensaje de carga si existe
      const loadingElement = document.querySelector('div[style*="position: fixed"]');
      if (loadingElement) {
        document.body.removeChild(loadingElement);
      }
      
      alert('Error al exportar la base de datos: ' + error.message);
    }
  };

  const handleExportFUID = async () => {
    try {
      // Intentar cargar el archivo FUID.xlsx
      const response = await fetch('/templates/FUID.xlsx');
      if (!response.ok) {
        throw new Error('No se pudo cargar el archivo FUID.xlsx');
      }
      
      const arrayBuffer = await response.arrayBuffer();
      const workbook = XLSX.read(arrayBuffer, { type: 'array' });
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      
      // Convertir a datos y procesar
      const jsonData = XLSX.utils.sheet_to_json(worksheet);
      console.log('Datos del FUID.xlsx:', jsonData);
      
      // Aquí puedes procesar los datos como necesites
      alert('Archivo FUID.xlsx cargado correctamente con ' + jsonData.length + ' registros');
      
    } catch (error) {
      console.error('Error al procesar FUID.xlsx:', error);
      alert('Error al procesar FUID.xlsx: ' + error.message);
    }
  };

  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '18px',
        color: '#666'
      }}>
        <div>Cargando documentos...</div>
link.setAttribute('download', `Inventario_Documental_FUID_${new Date().toISOString().split('T')[0]}.csv`);    );
  }

  return (
    <div style={{ 
      maxWidth: '1400px', 
      margin: '0 auto', 
      padding: '30px', 
      fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      backgroundColor: '#f9fafb',
    }}>
      <div style={{ 
        marginBottom: '30px',
        textAlign: 'center'
      }}>
        <h1 style={{ 
          color: '#1f2937', 
          marginBottom: '10px',
          fontSize: '32px',
          fontWeight: 'bold',
          textShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          Sistema de Gestión Documental
        </h1>
        <p style={{ 
          color: '#6b7280', 
          fontSize: '16px',
          marginBottom: '20px'
        }}>
          Alcaldía Municipal de Ovejas - Departamento de Sucre
        </p>
      </div>

      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginBottom: '20px',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <button 
          onClick={() => setShowForm(true)}
          style={{ 
            background: 'linear-gradient(135deg, #3b82f6 0%, #1e40af 100%)', 
            color: 'white', 
            padding: '15px 30px', 
            border: 'none', 
            borderRadius: '8px', 
            fontSize: '16px', 
            cursor: 'pointer', 
            fontWeight: 'bold',
            boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)',
            transition: 'all 0.3s ease',
            minWidth: '180px'
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.4)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 15px rgba(59, 130, 246, 0.3)';
          }}
        >
          Nuevo Documento
        </button>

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
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 15px rgba(156, 163, 175, 0.3)';
          }}
        >
          Editar Documento
        </button>

        <button 
          onClick={handleExportDatabase}
          style={{ 
            background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', 
            color: 'white', 
            padding: '15px 30px', 
            border: 'none', 
            borderRadius: '8px', 
            fontSize: '16px', 
            cursor: 'pointer', 
            fontWeight: 'bold',
            boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)',
            transition: 'all 0.3s ease',
            minWidth: '180px'
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 20px rgba(16, 185, 129, 0.4)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 15px rgba(16, 185, 129, 0.3)';
          }}
        >
          Base de Datos
        </button>

        <button 
          onClick={handleExportFUID}
          style={{ 
            background: 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)', 
            color: 'white', 
            padding: '15px 30px', 
            border: 'none', 
            borderRadius: '8px', 
            fontSize: '16px', 
            cursor: 'pointer', 
            fontWeight: 'bold',
            boxShadow: '0 4px 15px rgba(59, 130, 246, 0.3)',
            transition: 'all 0.3s ease',
            minWidth: '180px'
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 20px rgba(59, 130, 246, 0.4)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 15px rgba(59, 130, 246, 0.3)';
          }}
        >
          Cargar FUID
        </button>

        <button 
          onClick={() => setExpandedView(!expandedView)}
          style={{ 
            background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)', 
            color: 'white', 
            padding: '15px 30px', 
            border: 'none', 
            borderRadius: '8px', 
            fontSize: '16px', 
            cursor: 'pointer', 
            fontWeight: 'bold',
            boxShadow: '0 4px 15px rgba(245, 158, 11, 0.3)',
            transition: 'all 0.3s ease',
            minWidth: '180px'
          }}
          onMouseOver={(e) => {
            e.target.style.transform = 'translateY(-2px)';
            e.target.style.boxShadow = '0 6px 20px rgba(245, 158, 11, 0.4)';
          }}
          onMouseOut={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 15px rgba(245, 158, 11, 0.3)';
          }}
        >
          {expandedView ? 'Vista Simple' : 'Vista Expandida'}
        </button>
      </div>

      {showForm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '12px',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
            maxWidth: '800px',
            width: '90%',
            maxHeight: '90vh',
            overflowY: 'auto'
          }}>
            <DocumentForm_Complete
              document={editingDocument}
              onClose={handleFormClose}
              onSaved={handleFormSaved}
            />
          </div>
        </div>
      )}

      <div style={{ 
        marginBottom: '20px',
        textAlign: 'center'
      }}>
        <h2 style={{ 
          color: '#374151', 
          marginBottom: '15px',
          fontSize: '24px',
          fontWeight: '600'
        }}>
          Lista de Documentos ({documents.length})
        </h2>
      </div>

      {documents.length === 0 ? (
        <div style={{
          textAlign: 'center',
          padding: '60px 20px',
          backgroundColor: '#fef3c7',
          border: '2px dashed #f59e0b',
          borderRadius: '12px',
          margin: '20px 0'
        }}>
          <div style={{ fontSize: '18px', color: '#92400e', marginBottom: '10px' }}>
            📄 No hay documentos registrados
          </div>
          <div style={{ fontSize: '16px', color: '#6b7280' }}>
            Comienza agregando tu primer documento usando el botón "Nuevo Documento"
          </div>
        </div>
      ) : (
        <div style={{ 
          backgroundColor: 'white',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
          overflow: 'hidden'
        }}>
          {expandedView ? (
            <DocumentTable_Expanded
              documents={documents}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ) : (
            <DocumentTable_Simple
              documents={documents}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          )}
        </div>
      )}
    </div>
  );
}

export default App_simple;
