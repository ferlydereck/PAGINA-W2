// Método alternativo que accede directamente al archivo sin fetch
export async function directFileAccess(documents) {
  try {
    console.log('=== MÉTODO ALTERNATIVO: ACCESO DIRECTO SIN FETCH ===');
    console.log('Objetivo: Abrir el archivo original directamente sin recreación');
    
    // Verificar si hay documentos
    if (documents.length === 0) {
      throw new Error('No hay documentos para llenar las celdas');
    }
    
    const doc = documents[0];
    console.log('Documento a usar:', doc);
    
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
      <div style="font-size: 16px; margin-bottom: 10px;">Abriendo archivo original...</div>
      <div style="font-size: 12px; color: #666;">Acceso directo sin fetch</div>
    `;
    document.body.appendChild(loadingMessage);
    
    // Método alternativo: crear una URL directa al archivo
    // Usamos la URL completa del servidor
    const fileUrl = 'http://localhost:3000/templates/FUID.xlsx';
    console.log('Intentando abrir URL directa:', fileUrl);
    
    // Eliminar mensaje de carga
    document.body.removeChild(loadingMessage);
    
    // Abrir el archivo en una nueva ventana directamente
    const printWindow = window.open(fileUrl, '_blank');
    
    // Verificar si la ventana se abrió correctamente
    if (!printWindow || printWindow.closed || typeof printWindow.closed === 'undefined') {
      // Si el popup está bloqueado, mostrar instrucciones
      alert('El navegador bloqueó la ventana emergente.\n\nPara abrir el archivo FUID.xlsx original:\n1. Abre manualmente esta URL en tu navegador:\nhttp://localhost:3000/templates/FUID.xlsx\n\nO permite ventanas emergentes en este sitio.\n\nLuego llena manualmente las celdas:\n- E4: ENTIDAD REMITENTE\n- E5: ENTIDAD PRODUCTORA\n- E6: UNIDAD ADMINISTRATIVA\n- E7: OFICINA PRODUCTORA\n- E8: OBJETO');
    } else {
      printWindow.onload = () => {
        console.log('Archivo FUID.xlsx abierto exitosamente');
        setTimeout(() => {
          alert('Archivo FUID.xlsx original abierto.\n\nMÉTODO ALTERNATIVO EXITOSO:\n\nPara llenar las celdas E4-E8 manualmente:\n1. Abre el archivo en Excel\n2. Llena las celdas:\n   - E4: ENTIDAD REMITENTE\n   - E5: ENTIDAD PRODUCTORA\n   - E6: UNIDAD ADMINISTRATIVA\n   - E7: OFICINA PRODUCTORA\n   - E8: OBJETO\n\nEste es el archivo original 100% sin modificaciones.');
        }, 1000);
      };
    }
    
    return true;
    
  } catch (error) {
    console.error('Error en método de acceso directo:', error);
    
    // Eliminar mensaje de carga si existe
    const loadingElement = document.querySelector('div[style*="position: fixed"]');
    if (loadingElement) {
      document.body.removeChild(loadingElement);
    }
    
    // Si todo falla, mostrar instrucciones manuales
    alert('No se pudo abrir el archivo automáticamente.\n\nINSTRUCCIONES MANUALES:\n1. Asegúrate de que el servidor esté corriendo en http://localhost:3000\n2. Abre manualmente esta URL en tu navegador:\nhttp://localhost:3000/templates/FUID.xlsx\n3. Descarga el archivo y ábrelo en Excel\n4. Llena manualmente las celdas:\n   - E4: ENTIDAD REMITENTE\n   - E5: ENTIDAD PRODUCTORA\n   - E6: UNIDAD ADMINISTRATIVA\n   - E7: OFICINA PRODUCTORA\n   - E8: OBJETO');
    
    throw error;
  }
}
