// Función que llama al endpoint del servidor para modificar celdas E4-E8 directamente
export async function serverCellEdit(documents) {
  try {
    console.log('=== MÉTODO SERVIDOR: MODIFICACIÓN DIRECTA EN SERVIDOR ===');
    console.log('Enviando datos al servidor para modificar celdas E4-E8');
    
    // Verificar si hay documentos
    if (documents.length === 0) {
      throw new Error('No hay documentos para llenar las celdas');
    }
    
    const doc = documents[0];
    console.log('Documento a enviar:', doc);
    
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
      <div style="font-size: 16px; margin-bottom: 10px;">Modificando en servidor...</div>
      <div style="font-size: 12px; color: #666;">Celdas E4-E8 directamente</div>
    `;
    document.body.appendChild(loadingMessage);
    
    // Llamar al endpoint del servidor
    const response = await fetch('/api/modify-fuid-cells', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(doc)
    });
    
    console.log('Response status:', response.status);
    console.log('Response headers:', response.headers.get('content-type'));
    
    if (!response.ok) {
      // Si hay error, lanzar mensaje simple sin leer el stream
      throw new Error(`Error en el servidor: ${response.status} ${response.statusText}`);
    }
    
    // Eliminar mensaje de carga
    document.body.removeChild(loadingMessage);
    
    // Obtener el blob del archivo modificado
    const blob = await response.blob();
    console.log('Archivo modificado recibido del servidor:', blob.size, 'bytes');
    console.log('Tipo de contenido:', blob.type);
    
    // Abrir el archivo en nueva ventana
    const url = window.URL.createObjectURL(blob);
    const printWindow = window.open(url, '_blank');
    
    printWindow.onload = () => {
      console.log('Archivo modificado en servidor abierto exitosamente');
      setTimeout(() => {
        alert('Archivo FUID.xlsx modificado directamente en el servidor.\n\nMétodo: Modificación directa en servidor.\n\nCeldas modificadas:\n- E4: ENTIDAD REMITENTE\n- E5: ENTIDAD PRODUCTORA\n- E6: UNIDAD ADMINISTRATIVA\n- E7: OFICINA PRODUCTORA\n- E8: OBJETO\n\nEl archivo fue modificado directamente en el servidor sin recreación.');
      }, 1000);
    };
    
    return true;
    
  } catch (error) {
    console.error('Error en método de servidor:', error);
    
    // Eliminar mensaje de carga si existe
    const loadingElement = document.querySelector('div[style*="position: fixed"]');
    if (loadingElement) {
      document.body.removeChild(loadingElement);
    }
    
    throw error;
  }
}
