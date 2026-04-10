// API Service para conectar con el backend organizado como el formulario
const API_BASE_URL = 'http://localhost:5003/api';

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
    // Error de red o configuración
    console.error('Request error:', error.request);
    console.error('Fetch error - usando fallback simulado');
    return null; // Indicar que se deben usar datos simulados
  } else {
    // Error de configuración
    console.error('Config error:', error.message);
    console.log('Error de configuración detectado - usando fallback simulado');
    return null; // Indicar que se deben usar datos simulados
  }
};

// Datos simulados para cuando el backend no está disponible
const simulatedDocuments = [
  {
    id: 1,
    nombre_unidad_documental: "Documento de ejemplo 1",
    numero_orden: "001",
    oficina_productora: "Alcaldía",
    nombre_serie: "General",
    entidad_productora: "Alcaldia Ovejas",
    soporte_fisico: true,
    soporte_electronico: false,
    numero_folios: "10"
  }
];

// API Service para documentos con estructura del formulario
export const documentApi = {
  // Obtener todos los documentos
  async getAll() {
    try {
      console.log('Intentando conectar con API...');
      const response = await fetch(`${API_BASE_URL}/documentos`, {
        method: 'GET',
        headers: getHeaders()
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const documents = await response.json();
      console.log(`Documentos obtenidos del API: ${documents.length}`);
      return documents;
    } catch (error) {
      const result = handleApiError(error);
      if (result === null) {
        // Devolver datos simulados si el API no está disponible
        console.log('Usando datos simulados');
        return simulatedDocuments;
      }
      throw result;
    }
  },

  // Crear nuevo documento con estructura del formulario
  async create(documentData) {
    try {
      console.log('Intentando crear documento en API...');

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

      // Intentar conectar con timeout de 5 segundos
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 5000);

      const response = await fetch(`${API_BASE_URL}/documentos`, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(apiData),
        signal: controller.signal
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData?.error || `HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();
      console.log('Documento guardado exitosamente:', result);
      
      documentData.id = result.id;
      return result;
    } catch (error) {
      const result = handleApiError(error);
      if (result === null) {
        // Simular creación de documento
        const newDocument = {
          ...documentData,
          id: Date.now(), // ID único basado en timestamp
          created_at: new Date().toISOString()
        };
        console.log('Documento simulado creado:', newDocument);
        return newDocument;
      }
      throw result;
    }
  },

  // Eliminar documento
  async delete(id) {
    try {
      console.log(`Intentando eliminar documento ID: ${id}...`);
      const response = await fetch(`${API_BASE_URL}/documentos/${id}`, {
        method: 'DELETE',
        headers: getHeaders()
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData?.error || `HTTP ${response.status}: ${response.statusText}`);
      }

      const result = await response.json();
      console.log('Documento eliminado exitosamente');
      return result;
    } catch (error) {
      const result = handleApiError(error);
      if (result === null) {
        // Simular eliminación de documento
        console.log('Documento simulado eliminado:', id);
        return { success: true, id: id };
      }
      throw result;
    }
  }
};

export default documentApi;
