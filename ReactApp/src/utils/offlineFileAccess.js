// Método que funciona sin servidor - acceso offline al archivo
export async function offlineFileAccess(documents) {
  try {
    console.log('=== MÉTODO OFFLINE: ACCESO SIN SERVIDOR ===');
    console.log('Objetivo: Proporcionar acceso al archivo sin dependencia del servidor');
    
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
      <div style="font-size: 16px; margin-bottom: 10px;">Preparando acceso offline...</div>
      <div style="font-size: 12px; color: #666;">Sin dependencia del servidor</div>
    `;
    document.body.appendChild(loadingMessage);
    
    // Método offline: crear una interfaz para acceder al archivo local
    setTimeout(() => {
      // Eliminar mensaje de carga
      document.body.removeChild(loadingMessage);
      
      // Crear diálogo de instrucciones offline
      const dialog = document.createElement('div');
      dialog.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: white;
        padding: 30px;
        border-radius: 12px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
        z-index: 10000;
        text-align: center;
        min-width: 500px;
        max-width: 600px;
      `;
      
      dialog.innerHTML = `
        <h3 style="margin: 0 0 20px 0; color: #333;">Acceso al Archivo FUID.xlsx Original</h3>
        <div style="text-align: left; margin: 0 0 20px 0; font-size: 14px; color: #555;">
          <p style="margin: 0 0 15px 0;"><strong>MÉTODO OFFLINE - SIN SERVIDOR</strong></p>
          <p style="margin: 0 0 15px 0;">Para acceder al archivo FUID.xlsx original:</p>
          <ol style="margin: 0 0 15px 0; padding-left: 20px;">
            <li>Abre el explorador de archivos</li>
            <li>Navega a esta ruta:</li>
            <li style="background: #f5f5f5; padding: 10px; border-radius: 4px; font-family: monospace; margin: 5px 0;">
              C:\\Users\\ferna\\CascadeProjects\\gestion_documental\\programa 1\\ReactApp\\public\\templates\\FUID.xlsx
            </li>
            <li>Doble clic en el archivo FUID.xlsx para abrirlo en Excel</li>
            <li>Llena manualmente las siguientes celdas:</li>
          </ol>
          <div style="background: #e8f4fd; padding: 15px; border-radius: 6px; margin: 10px 0;">
            <strong style="color: #1976d2;">CELDAS A LLENAR:</strong><br>
            <strong>E4</strong> - ENTIDAD REMITENTE: ${doc.entidad_remitente || 'Alcaldia Ovejas'}<br>
            <strong>E5</strong> - ENTIDAD PRODUCTORA: ${doc.entidad_productora || 'Alcaldia Ovejas'}<br>
            <strong>E6</strong> - UNIDAD ADMINISTRATIVA: ${doc.unidad_administrativa || ''}<br>
            <strong>E7</strong> - OFICINA PRODUCTORA: ${doc.oficina_productora || ''}<br>
            <strong>E8</strong> - OBJETO: ${doc.objeto || ''}
          </div>
          <p style="margin: 15px 0 0 0; font-size: 12px; color: #888;">
            <strong>Nota:</strong> Este método funciona sin servidor y garantiza 100% el archivo original.
          </p>
        </div>
        <div style="display: flex; gap: 10px; justify-content: center;">
          <button id="btnCopyPath" style="
            background: #2196f3;
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 14px;
          ">Copiar Ruta</button>
          <button id="btnOpenExplorer" style="
            background: #4caf50;
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 14px;
          ">Abrir Explorador</button>
          <button id="btnClose" style="
            background: #f44336;
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 14px;
          ">Cerrar</button>
        </div>
      `;
      
      document.body.appendChild(dialog);
      
      // Event listeners para los botones
      document.getElementById('btnCopyPath').onclick = () => {
        const path = 'C:\\Users\\ferna\\CascadeProjects\\gestion_documental\\programa 1\\ReactApp\\public\\templates\\FUID.xlsx';
        navigator.clipboard.writeText(path).then(() => {
          alert('Ruta copiada al portapapeles:\n' + path);
        }).catch(() => {
          alert('No se pudo copiar automáticamente. Copia manualmente esta ruta:\n' + path);
        });
      };
      
      document.getElementById('btnOpenExplorer').onclick = () => {
        try {
          // Intentar abrir el explorador de archivos en la carpeta
          const folderPath = 'C:\\Users\\ferna\\CascadeProjects\\gestion_documental\\programa 1\\ReactApp\\public\\templates';
          window.open('file:///' + folderPath.replace(/\\/g, '/'), '_blank');
        } catch (error) {
          alert('No se pudo abrir el explorador automáticamente.\n\nAbre manualmente esta ruta:\n' + folderPath);
        }
      };
      
      document.getElementById('btnClose').onclick = () => {
        document.body.removeChild(dialog);
      };
      
    }, 1000);
    
    return true;
    
  } catch (error) {
    console.error('Error en método offline:', error);
    
    // Eliminar mensaje de carga si existe
    const loadingElement = document.querySelector('div[style*="position: fixed"]');
    if (loadingElement) {
      document.body.removeChild(loadingElement);
    }
    
    // Si todo falla, mostrar instrucciones básicas
    alert('MÉTODO OFFLINE:\n\nPara acceder al archivo FUID.xlsx original:\n1. Ve a: C:\\Users\\ferna\\CascadeProjects\\gestion_documental\\programa 1\\ReactApp\\public\\templates\\FUID.xlsx\n2. Abre el archivo en Excel\n3. Llena las celdas E4-E8 con los datos del documento');
    
    throw error;
  }
}
