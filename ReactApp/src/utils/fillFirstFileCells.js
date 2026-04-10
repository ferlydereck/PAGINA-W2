import * as XLSX from 'xlsx';

// Función para analizar y llenar celdas específicas del primer archivo FUID.xlsx
export async function fillFirstFileCells(documents) {
  try {
    console.log('=== ANALIZANDO Y LLENANDO CELDAS DEL PRIMER ARCHIVO FUID.xlsx ===');
    console.log('Archivo: C:\\Users\\ferna\\CascadeProjects\\gestion_documental\\programa 1\\ReactApp\\public\\templates\\FUID.xlsx');
    console.log('Celdas a llenar:');
    console.log('E4 - ENTIDAD REMITENTE');
    console.log('E5 - ENTIDAD PRODUCTORA');
    console.log('E6 - UNIDAD ADMINISTRATIVA');
    console.log('E7 - OFICINA PRODUCTORA');
    console.log('E8 - OBJETO');
    
    // Leer el primer archivo FUID.xlsx
    const response = await fetch('/templates/FUID.xlsx');
    console.log('Response status:', response.status);
    
    if (!response.ok) {
      throw new Error('No se pudo cargar el archivo FUID.xlsx');
    }
    
    const arrayBuffer = await response.arrayBuffer();
    console.log('Tamaño del archivo:', arrayBuffer.byteLength, 'bytes');
    
    // Leer el workbook
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    console.log('Hojas encontradas:', workbook.SheetNames);
    
    // Obtener la primera hoja
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    
    // Convertir a array para analizar la estructura exacta
    const originalData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    console.log('=== ANÁLISIS DE ESTRUCTURA DEL PRIMER ARCHIVO ===');
    console.log('Estructura completa (primeras 15 filas):');
    originalData.slice(0, 15).forEach((row, index) => {
      console.log(`Fila ${index + 1}:`, row);
    });
    
    // Crear una copia exacta de los datos originales
    let modifiedData = originalData.map(row => [...row]);
    
    // Si hay documentos, usar el primero para llenar las celdas específicas
    if (documents.length > 0) {
      const doc = documents[0];
      console.log('=== LLENANDO CELDAS ESPECÍFICAS ===');
      console.log('Usando documento:', doc);
      
      // Llenar celda E4 (fila 4, columna 5) - ENTIDAD REMITENTE
      // Asegurarse de que la fila 4 existe y tenga al menos 5 columnas
      if (!modifiedData[3]) {
        modifiedData[3] = [];
      }
      while (modifiedData[3].length < 5) {
        modifiedData[3].push('');
      }
      modifiedData[3][4] = doc.entidad_remitente || 'Alcaldia Ovejas';
      console.log('E4 (fila 4, col 5) - ENTIDAD REMITENTE:', modifiedData[3][4]);
      
      // Llenar celda E5 (fila 5, columna 5) - ENTIDAD PRODUCTORA
      if (!modifiedData[4]) {
        modifiedData[4] = [];
      }
      while (modifiedData[4].length < 5) {
        modifiedData[4].push('');
      }
      modifiedData[4][4] = doc.entidad_productora || 'Alcaldia Ovejas';
      console.log('E5 (fila 5, col 5) - ENTIDAD PRODUCTORA:', modifiedData[4][4]);
      
      // Llenar celda E6 (fila 6, columna 5) - UNIDAD ADMINISTRATIVA
      if (!modifiedData[5]) {
        modifiedData[5] = [];
      }
      while (modifiedData[5].length < 5) {
        modifiedData[5].push('');
      }
      modifiedData[5][4] = doc.unidad_administrativa || '';
      console.log('E6 (fila 6, col 5) - UNIDAD ADMINISTRATIVA:', modifiedData[5][4]);
      
      // Llenar celda E7 (fila 7, columna 5) - OFICINA PRODUCTORA
      if (!modifiedData[6]) {
        modifiedData[6] = [];
      }
      while (modifiedData[6].length < 5) {
        modifiedData[6].push('');
      }
      modifiedData[6][4] = doc.oficina_productora || '';
      console.log('E7 (fila 7, col 5) - OFICINA PRODUCTORA:', modifiedData[6][4]);
      
      // Llenar celda E8 (fila 8, columna 5) - OBJETO
      if (!modifiedData[7]) {
        modifiedData[7] = [];
      }
      while (modifiedData[7].length < 5) {
        modifiedData[7].push('');
      }
      modifiedData[7][4] = doc.objeto || '';
      console.log('E8 (fila 8, col 5) - OBJETO:', modifiedData[7][4]);
    }
    
    console.log('=== ESTRUCTURA FINAL DESPUÉS DE LLENAR CELDAS ===');
    console.log('Datos modificados (primeras 15 filas):');
    modifiedData.slice(0, 15).forEach((row, index) => {
      console.log(`Fila ${index + 1}:`, row);
    });
    
    // Crear nueva hoja con los datos modificados
    const newWorksheet = XLSX.utils.aoa_to_sheet(modifiedData);
    
    // Mantener exactamente el mismo formato que el archivo original
    if (worksheet['!cols']) {
      newWorksheet['!cols'] = worksheet['!cols'];
    }
    if (worksheet['!rows']) {
      newWorksheet['!rows'] = worksheet['!rows'];
    }
    if (worksheet['!merges']) {
      newWorksheet['!merges'] = worksheet['!merges'];
    }
    
    // Reemplazar la hoja original
    workbook.Sheets[workbook.SheetNames[0]] = newWorksheet;
    
    // Generar el archivo modificado
    const newBuffer = XLSX.write(workbook, { type: 'array', bookType: 'xlsx' });
    const blob = new Blob([newBuffer], { 
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
    });
    
    console.log('=== ARCHIVO MODIFICADO CORRECTAMENTE ===');
    console.log('Primer archivo FUID.xlsx con celdas E4-E8 llenas');
    console.log('Tamaño del archivo modificado:', newBuffer.byteLength, 'bytes');
    
    return blob;
    
  } catch (error) {
    console.error('Error al analizar y llenar celdas del primer archivo FUID.xlsx:', error);
    throw error;
  }
}
