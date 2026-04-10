import * as XLSX from 'xlsx';

// Método completamente diferente: modificar celdas específicas directamente sin recrear el archivo
export async function directCellEdit(documents) {
  try {
    console.log('=== MÉTODO NUEVO: EDICIÓN DIRECTA DE CELDAS SIN RECREAR ===');
    console.log('Archivo: C:\\Users\\ferna\\CascadeProjects\\gestion_documental\\programa 1\\ReactApp\\public\\templates\\FUID.xlsx');
    console.log('Método: Edición directa de celdas, sin recreación del archivo');
    
    // Leer el archivo original
    const response = await fetch('/templates/FUID.xlsx');
    if (!response.ok) {
      throw new Error('No se pudo cargar el archivo FUID.xlsx');
    }
    
    const arrayBuffer = await response.arrayBuffer();
    console.log('Tamaño del archivo original:', arrayBuffer.byteLength, 'bytes');
    
    // Leer el workbook original
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    
    // Obtener la estructura original
    const originalData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    console.log('Estructura original del archivo:');
    originalData.slice(0, 10).forEach((row, index) => {
      console.log(`Fila ${index + 1}:`, row);
    });
    
    // Si hay documentos, usar el primero
    if (documents.length > 0) {
      const doc = documents[0];
      console.log('Documento a usar:', doc);
      
      // MÉTODO NUEVO: Modificar directamente las celdas en el worksheet original
      // Sin recrear el array, modificando directamente las celdas
      
      // Modificar celda E4 (fila 4, columna 5)
      const cellE4 = XLSX.utils.encode_cell({ r: 3, c: 4 });
      if (!worksheet[cellE4]) {
        worksheet[cellE4] = {};
      }
      worksheet[cellE4].v = doc.entidad_remitente || 'Alcaldia Ovejas';
      worksheet[cellE4].t = 's';
      console.log('Celda E4 modificada directamente:', worksheet[cellE4].v);
      
      // Modificar celda E5 (fila 5, columna 5)
      const cellE5 = XLSX.utils.encode_cell({ r: 4, c: 4 });
      if (!worksheet[cellE5]) {
        worksheet[cellE5] = {};
      }
      worksheet[cellE5].v = doc.entidad_productora || 'Alcaldia Ovejas';
      worksheet[cellE5].t = 's';
      console.log('Celda E5 modificada directamente:', worksheet[cellE5].v);
      
      // Modificar celda E6 (fila 6, columna 5)
      const cellE6 = XLSX.utils.encode_cell({ r: 5, c: 4 });
      if (!worksheet[cellE6]) {
        worksheet[cellE6] = {};
      }
      worksheet[cellE6].v = doc.unidad_administrativa || '';
      worksheet[cellE6].t = 's';
      console.log('Celda E6 modificada directamente:', worksheet[cellE6].v);
      
      // Modificar celda E7 (fila 7, columna 5)
      const cellE7 = XLSX.utils.encode_cell({ r: 6, c: 4 });
      if (!worksheet[cellE7]) {
        worksheet[cellE7] = {};
      }
      worksheet[cellE7].v = doc.oficina_productora || '';
      worksheet[cellE7].t = 's';
      console.log('Celda E7 modificada directamente:', worksheet[cellE7].v);
      
      // Modificar celda E8 (fila 8, columna 5)
      const cellE8 = XLSX.utils.encode_cell({ r: 7, c: 4 });
      if (!worksheet[cellE8]) {
        worksheet[cellE8] = {};
      }
      worksheet[cellE8].v = doc.objeto || '';
      worksheet[cellE8].t = 's';
      console.log('Celda E8 modificada directamente:', worksheet[cellE8].v);
      
      // Verificar las celdas modificadas
      console.log('=== VERIFICACIÓN DE CELDAS MODIFICADAS ===');
      console.log('E4:', worksheet[cellE4]?.v);
      console.log('E5:', worksheet[cellE5]?.v);
      console.log('E6:', worksheet[cellE6]?.v);
      console.log('E7:', worksheet[cellE7]?.v);
      console.log('E8:', worksheet[cellE8]?.v);
      
      // Generar el archivo modificado
      const newBuffer = XLSX.write(workbook, { type: 'array', bookType: 'xlsx' });
      const blob = new Blob([newBuffer], { 
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
      });
      
      console.log('=== MÉTODO NUEVO COMPLETADO ===');
      console.log('Celdas modificadas directamente sin recrear el archivo');
      console.log('Tamaño del archivo modificado:', newBuffer.byteLength, 'bytes');
      
      // Abrir el archivo modificado
      const url = window.URL.createObjectURL(blob);
      const printWindow = window.open(url, '_blank');
      
      printWindow.onload = () => {
        console.log('Archivo con celdas modificadas directamente abierto');
        setTimeout(() => {
          alert('Archivo FUID.xlsx con celdas E4-E8 modificadas directamente.\n\nMétodo nuevo: Edición directa de celdas sin recreación.\n\nCeldas modificadas:\n- E4: ENTIDAD REMITENTE\n- E5: ENTIDAD PRODUCTORA\n- E6: UNIDAD ADMINISTRATIVA\n- E7: OFICINA PRODUCTORA\n- E8: OBJETO');
        }, 1000);
      };
      
      return true;
    } else {
      throw new Error('No hay documentos para llenar las celdas');
    }
    
  } catch (error) {
    console.error('Error en método de edición directa de celdas:', error);
    throw error;
  }
}
