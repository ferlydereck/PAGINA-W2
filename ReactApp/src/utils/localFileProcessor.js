// Método definitivo: procesador local sin dependencias de red
export async function localFileProcessor(documents) {
  try {
    console.log('=== MÉTODO DEFINITIVO: PROCESADOR LOCAL SIN RED ===');
    console.log('Objetivo: Procesar archivo localmente sin fetch ni servidor');
    
    // Verificar si hay documentos
    if (documents.length === 0) {
      throw new Error('No hay documentos para llenar las celdas');
    }
    
    const doc = documents[0];
    console.log('Documento a procesar:', doc);
    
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
      <div style="font-size: 16px; margin-bottom: 10px;">Procesando archivo local...</div>
      <div style="font-size: 12px; color: #666;">Sin dependencias de red</div>
    `;
    document.body.appendChild(loadingMessage);
    
    setTimeout(() => {
      // Eliminar mensaje de carga
      document.body.removeChild(loadingMessage);
      
      // Crear interfaz de procesamiento local definitivo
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
        min-width: 600px;
        max-width: 700px;
      `;
      
      // Preparar los datos para las celdas
      const cellData = {
        E4: {
          label: 'ENTIDAD REMITENTE',
          value: doc.entidad_remitente || 'Alcaldia Ovejas'
        },
        E5: {
          label: 'ENTIDAD PRODUCTORA', 
          value: doc.entidad_productora || 'Alcaldia Ovejas'
        },
        E6: {
          label: 'UNIDAD ADMINISTRATIVA',
          value: doc.unidad_administrativa || ''
        },
        E7: {
          label: 'OFICINA PRODUCTORA',
          value: doc.oficina_productora || ''
        },
        E8: {
          label: 'OBJETO',
          value: doc.objeto || ''
        }
      };
      
      dialog.innerHTML = `
        <h3 style="margin: 0 0 20px 0; color: #333;">Procesador Local FUID.xlsx</h3>
        <div style="text-align: left; margin: 0 0 20px 0; font-size: 14px; color: #555;">
          <p style="margin: 0 0 15px 0;"><strong>MÉTODO DEFINITIVO - SIN DEPENDENCIAS</strong></p>
          <p style="margin: 0 0 15px 0;">Para procesar el archivo FUID.xlsx localmente:</p>
          <ol style="margin: 0 0 15px 0; padding-left: 20px;">
            <li>Abre el archivo FUID.xlsx en esta ruta:</li>
            <li style="background: #f5f5f5; padding: 10px; border-radius: 4px; font-family: monospace; margin: 5px 0; word-break: break-all;">
              C:\\Users\\ferna\\CascadeProjects\\gestion_documental\\programa 1\\ReactApp\\public\\templates\\FUID.xlsx
            </li>
            <li>Copia y pega estos valores en las celdas correspondientes:</li>
          </ol>
          
          <div style="background: #e8f4fd; padding: 15px; border-radius: 6px; margin: 10px 0;">
            <strong style="color: #1976d2;">DATOS PARA COPIAR Y PEGAR:</strong><br>
            <table style="width: 100%; border-collapse: collapse; margin: 10px 0;">
              <tr>
                <td style="border: 1px solid #ddd; padding: 8px; background: #f9f9f9; font-weight: bold;">Celda</td>
                <td style="border: 1px solid #ddd; padding: 8px; background: #f9f9f9; font-weight: bold;">Campo</td>
                <td style="border: 1px solid #ddd; padding: 8px; background: #f9f9f9; font-weight: bold;">Valor</td>
                <td style="border: 1px solid #ddd; padding: 8px; background: #f9f9f9; font-weight: bold;">Copiar</td>
              </tr>
              <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">E4</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${cellData.E4.label}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${cellData.E4.value}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">
                  <button onclick="navigator.clipboard.writeText('${cellData.E4.value}')" style="padding: 4px 8px; font-size: 12px;">Copiar</button>
                </td>
              </tr>
              <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">E5</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${cellData.E5.label}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${cellData.E5.value}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">
                  <button onclick="navigator.clipboard.writeText('${cellData.E5.value}')" style="padding: 4px 8px; font-size: 12px;">Copiar</button>
                </td>
              </tr>
              <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">E6</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${cellData.E6.label}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${cellData.E6.value}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">
                  <button onclick="navigator.clipboard.writeText('${cellData.E6.value}')" style="padding: 4px 8px; font-size: 12px;">Copiar</button>
                </td>
              </tr>
              <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">E7</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${cellData.E7.label}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${cellData.E7.value}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">
                  <button onclick="navigator.clipboard.writeText('${cellData.E7.value}')" style="padding: 4px 8px; font-size: 12px;">Copiar</button>
                </td>
              </tr>
              <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">E8</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${cellData.E8.label}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">${cellData.E8.value}</td>
                <td style="border: 1px solid #ddd; padding: 8px;">
                  <button onclick="navigator.clipboard.writeText('${cellData.E8.value}')" style="padding: 4px 8px; font-size: 12px;">Copiar</button>
                </td>
              </tr>
            </table>
          </div>
          
          <p style="margin: 15px 0 0 0; font-size: 12px; color: #888;">
            <strong>Ventajas:</strong> 100% original, sin servidor, sin fetch, sin recreación.
          </p>
        </div>
        <div style="display: flex; gap: 10px; justify-content: center;">
          <button id="btnCopyAll" style="
            background: #2196f3;
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 14px;
          ">Copiar Todos</button>
          <button id="btnOpenFile" style="
            background: #4caf50;
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 6px;
            cursor: pointer;
            font-size: 14px;
          ">Abrir Archivo</button>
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
      document.getElementById('btnCopyAll').onclick = () => {
        const allData = Object.entries(cellData)
          .map(([cell, data]) => `${cell} - ${data.label}: ${data.value}`)
          .join('\n');
        navigator.clipboard.writeText(allData).then(() => {
          alert('Todos los datos copiados al portapapeles:\n\n' + allData);
        }).catch(() => {
          alert('No se pudo copiar automáticamente. Copia manualmente los datos de la tabla.');
        });
      };
      
      document.getElementById('btnOpenFile').onclick = () => {
        try {
          const filePath = 'C:\\Users\\ferna\\CascadeProjects\\gestion_documental\\programa 1\\ReactApp\\public\\templates\\FUID.xlsx';
          window.open('file:///' + filePath.replace(/\\/g, '/'), '_blank');
        } catch (error) {
          alert('No se pudo abrir el archivo automáticamente.\n\nAbre manualmente esta ruta:\nC:\\Users\\ferna\\CascadeProjects\\gestion_documental\\programa 1\\ReactApp\\public\\templates\\FUID.xlsx');
        }
      };
      
      document.getElementById('btnClose').onclick = () => {
        document.body.removeChild(dialog);
      };
      
    }, 1000);
    
    return true;
    
  } catch (error) {
    console.error('Error en procesador local:', error);
    
    // Eliminar mensaje de carga si existe
    const loadingElement = document.querySelector('div[style*="position: fixed"]');
    if (loadingElement) {
      document.body.removeChild(loadingElement);
    }
    
    throw error;
  }
}
