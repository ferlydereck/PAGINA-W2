import * as XLSX from 'xlsx';

// Método inspirado en JXLS - modifica plantilla Excel directamente sin recrear
export async function jxlsStyleEdit(documents) {
  try {
    console.log('=== MÉTODO JXLS STYLE - MODIFICACIÓN DIRECTA DE PLANTILLA ===');
    console.log('Inspirado en: JxlsHelper.getInstance().processTemplate()');
    
    // Verificar si hay documentos
    if (documents.length === 0) {
      throw new Error('No hay documentos para llenar las celdas');
    }
    
    const doc = documents[0];
    console.log('Documento a usar (context):', doc);
    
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
      <div style="font-size: 16px; margin-bottom: 10px;">Procesando plantilla...</div>
      <div style="font-size: 12px; color: #666;">Estilo JXLS - Modificación directa</div>
    `;
    document.body.appendChild(loadingMessage);
    
    // Enfoque JXLS: Leer plantilla, aplicar contexto, generar reporte
    try {
      // 1. Cargar plantilla (como FileInputStream en Java)
      const response = await fetch('/templates/FUID.xlsx');
      if (!response.ok) {
        throw new Error('No se pudo cargar la plantilla FUID.xlsx');
      }
      
      const arrayBuffer = await response.arrayBuffer();
      console.log('Plantilla cargada:', arrayBuffer.byteLength, 'bytes');
      
      // 2. Preparar el contexto (como Context en Java)
      const context = {
        entidad_remitente: doc.entidad_remitente || 'Alcaldia Ovejas',
        entidad_productora: doc.entidad_productora || 'Alcaldia Ovejas',
        unidad_administrativa: doc.unidad_administrativa || '',
        oficina_productora: doc.oficina_productora || '',
        objeto: doc.objeto || ''
      };
      console.log('Contexto preparado:', context);
      
      // 3. Procesar plantilla (como JxlsHelper.processTemplate en Java)
      const workbook = XLSX.read(arrayBuffer, { type: 'array' });
      const worksheet = workbook.Sheets[workbook.SheetNames[0]];
      
      // Modificar celdas específicas basadas en el contexto
      console.log('=== PROCESANDO PLANTILLA CON CONTEXTO ===');
      
      // E4 - ENTIDAD REMITENTE
      const cellE4 = XLSX.utils.encode_cell({ r: 3, c: 4 });
      if (!worksheet[cellE4]) worksheet[cellE4] = {};
      worksheet[cellE4].v = context.entidad_remitente;
      worksheet[cellE4].t = 's';
      console.log('E4 procesada:', worksheet[cellE4].v);
      
      // E5 - ENTIDAD PRODUCTORA
      const cellE5 = XLSX.utils.encode_cell({ r: 4, c: 4 });
      if (!worksheet[cellE5]) worksheet[cellE5] = {};
      worksheet[cellE5].v = context.entidad_productora;
      worksheet[cellE5].t = 's';
      console.log('E5 procesada:', worksheet[cellE5].v);
      
      // E6 - UNIDAD ADMINISTRATIVA
      const cellE6 = XLSX.utils.encode_cell({ r: 5, c: 4 });
      if (!worksheet[cellE6]) worksheet[cellE6] = {};
      worksheet[cellE6].v = context.unidad_administrativa;
      worksheet[cellE6].t = 's';
      console.log('E6 procesada:', worksheet[cellE6].v);
      
      // E7 - OFICINA PRODUCTORA
      const cellE7 = XLSX.utils.encode_cell({ r: 6, c: 4 });
      if (!worksheet[cellE7]) worksheet[cellE7] = {};
      worksheet[cellE7].v = context.oficina_productora;
      worksheet[cellE7].t = 's';
      console.log('E7 procesada:', worksheet[cellE7].v);
      
      // E8 - OBJETO
      const cellE8 = XLSX.utils.encode_cell({ r: 7, c: 4 });
      if (!worksheet[cellE8]) worksheet[cellE8] = {};
      worksheet[cellE8].v = context.objeto;
      worksheet[cellE8].t = 's';
      console.log('E8 procesada:', worksheet[cellE8].v);
      
      // 4. Generar reporte final (como FileOutputStream en Java)
      const newBuffer = XLSX.write(workbook, { type: 'array', bookType: 'xlsx' });
      const blob = new Blob([newBuffer], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
      
      console.log('Reporte final generado:', newBuffer.byteLength, 'bytes');
      
      // Eliminar mensaje de carga
      document.body.removeChild(loadingMessage);
      
      // Abrir el reporte procesado
      const url = window.URL.createObjectURL(blob);
      const printWindow = window.open(url, '_blank');
      
      printWindow.onload = () => {
        console.log('Reporte FUID.xlsx procesado abierto exitosamente');
        setTimeout(() => {
          alert('Reporte FUID.xlsx generado exitosamente.\n\nMÉTODO JXLS STYLE IMPLEMENTADO:\n\nCeldas procesadas con contexto:\n- E4: ENTIDAD REMITENTE\n- E5: ENTIDAD PRODUCTORA\n- E6: UNIDAD ADMINISTRATIVA\n- E7: OFICINA PRODUCTORA\n- E8: OBJETO\n\nEl archivo ha sido procesado manteniendo la estructura original de la plantilla.');
        }, 1000);
      };
      
      return true;
      
    } catch (fetchError) {
      console.error('Error al cargar plantilla:', fetchError);
      throw new Error('Error de red al cargar la plantilla. Asegúrate de que el servidor esté corriendo.');
    }
    
  } catch (error) {
    console.error('Error en método JXLS style:', error);
    
    // Eliminar mensaje de carga si existe
    const loadingElement = document.querySelector('div[style*="position: fixed"]');
    if (loadingElement) {
      document.body.removeChild(loadingElement);
    }
    
    throw error;
  }
}
