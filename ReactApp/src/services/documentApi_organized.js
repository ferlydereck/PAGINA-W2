// API Service para conectar con el backend organizado como el formulario
const API_BASE_URL = 'http://localhost:5001/api';

// Configuración de headers para las peticiones
const getHeaders = () => ({
  'Content-Type': 'application/json',
  'Accept': 'application/json'
});

// Manejo de errores de API
const handleApiError = (error) => {
  console.error('API Error:', error);
  if (error.response) {
    // Error del servidor
    console.error('Response data:', error.response.data);
    console.error('Response status:', error.response.status);
    throw new Error(error.response.data?.error || `Error ${error.response.status}: ${error.response.statusText}`);
  } else if (error.request) {
    // Error de red
    console.error('Request error:', error.request);
    throw new Error('Error de conexión con el servidor. Verifique que el API esté funcionando.');
  } else {
    // Error de configuración
    console.error('Config error:', error.message);
    throw new Error('Error al configurar la petición: ' + error.message);
  }
};

// API Service para documentos con estructura del formulario
export const documentApi = {
  // Obtener todos los documentos
  async getAll() {
    try {
      console.log('🔍 Obteniendo todos los documentos desde el API...');
      const response = await fetch(`${API_BASE_URL}/documentos`, {
        method: 'GET',
        headers: getHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const documents = await response.json();
      console.log(`✅ Se obtuvieron ${documents.length} documentos desde la base de datos`);
      return documents;
    } catch (error) {
      return handleApiError(error);
    }
  },

  // Crear nuevo documento con estructura del formulario
  async create(documentData) {
    try {
      console.log('📝 Creando nuevo documento en la base de datos...');

      // Preparar datos para el API con estructura del formulario
      const apiData = {
        entidad_remitente: documentData.entidad_remitente || 'Alcaldia Ovejas',
        entidad_productora: documentData.entidad_productora || 'Alcaldia Ovejas',
        unidad_administrativa: documentData.unidad_administrativa || '',
        oficina_productora: documentData.oficina_productora || '',
        codigo_dependencia: documentData.codigo_dependencia || '',
        objeto: documentData.objeto || '',
        registro_anio: documentData.registro_anio || String(new Date().getFullYear()),
        registro_mes: documentData.registro_mes || String(new Date().getMonth() + 1).padStart(2, '0'),
        registro_dia: documentData.registro_dia || String(new Date().getDate()).padStart(2, '0'),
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
        numero_folios: documentData.numero_folios || '',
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

      const response = await fetch(`${API_BASE_URL}/documentos`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(apiData)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData?.error || `HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();
      console.log('✅ Documento guardado exitosamente:', result);
      
      documentData.id = result.id;
      return result;
    } catch (error) {
      return handleApiError(error);
    }
  },

  // Eliminar documento
  async delete(id) {
    try {
      console.log(`🗑️ Eliminando documento ID: ${id}...`);
      const response = await fetch(`${API_BASE_URL}/documentos/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData?.error || `HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();
      console.log('✅ Documento eliminado exitosamente');
      return result;
    } catch (error) {
      return handleApiError(error);
    }
  }
};

export default documentApi;
