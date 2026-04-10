import React, { useState, useEffect } from 'react';
import DocumentTable from './components/DocumentTable_Simple';
import StatsBar from './components/StatsBar';
import DocumentForm from './components/DocumentForm_Complete';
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
        console.log('🔄 Cargando documentos desde la base de datos...');
        const docs = await documentApi.getAll();
        console.log(`✅ Se cargaron ${docs.length} documentos desde la base de datos`);
        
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
        console.error('❌ Error al cargar documentos desde la base de datos:', error);
        console.log('🔄 Usando documentos de ejemplo como respaldo...');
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
      console.log('💾 Guardando documento en la base de datos...');
      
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
      console.log('✅ Documento guardado exitosamente:', result);
      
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
      console.error('❌ Error al guardar documento en la base de datos:', error);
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
        console.log('🗑️ Eliminando documento de la base de datos:', doc.nombre_unidad_documental);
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
        console.log('✅ Documento eliminado exitosamente');
      } catch (error) {
        console.error('❌ Error al eliminar documento:', error);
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
        console.log('📝 Actualizando documento existente...');
        const updatedDoc = { ...selectedDocument, ...newDocument };
        await documentApi.update(selectedDocument.id, updatedDoc);
      } else {
        // Crear nuevo documento
        console.log('📝 Creando nuevo documento...');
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
      console.log('✅ Operación completada exitosamente');
    } catch (error) {
      console.error('❌ Error al guardar documento:', error);
      alert('Error al guardar el documento: ' + error.message);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <header style={{ backgroundColor: '#1e40af', color: 'white', padding: '20px', borderRadius: '8px', marginBottom: '30px', textAlign: 'center' }}>
        <h1 style={{ margin: 0, fontSize: '28px', fontWeight: 'bold' }}>📋 Sistema de Gestión Documental</h1>
        <p style={{ margin: '5px 0 0 0', fontSize: '16px', opacity: 0.9 }}>Alcaldía Municipal de Ovejas</p>
      </header>

      {/* Stats Bar */}
      <StatsBar documents={documents} />

      {/* Action Buttons */}
      <section style={{ marginBottom: '30px' }}>
        <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button 
            onClick={() => setShowForm(true)}
            style={{ background: '#10b981', color: 'white', padding: '12px 24px', border: 'none', borderRadius: '6px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            ➕ Nuevo Documento
          </button>
          
          {documents.length > 0 && (
            <button 
              onClick={() => handleEdit(documents[0])}
              style={{ background: '#f59e0b', color: 'white', padding: '12px 24px', border: 'none', borderRadius: '6px', fontSize: '16px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              ✏️ Editar Documento
            </button>
          )}
        </div>
      </section>

      {/* Document Table */}
      <section>
        <h2 style={{ fontSize: '20px', fontWeight: 'bold', color: '#111827', marginBottom: '24px' }}>Lista de Documentos</h2>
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
