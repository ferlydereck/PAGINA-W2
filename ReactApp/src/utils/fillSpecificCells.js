import * as XLSX from 'xlsx';

// Función para llenar celdas específicas del archivo FUID.xlsx
export async function fillSpecificFUIDCells(documents) {
  try {
    console.log('=== PASO 2: Llenando celdas específicas del archivo FUID.xlsx ORIGINAL ===');
    console.log('Archivo original: C:\\Users\\ferna\\CascadeProjects\\gestion_documental\\programa 1\\ReactApp\\public\\templates\\FUID.xlsx');
    console.log('Celdas a llenar:');
    console.log('E4 - ENTIDAD REMITENTE');
    console.log('E5 - ENTIDAD PRODUCTORA');
    console.log('E6 - UNIDAD ADMINISTRATIVA');
    console.log('E7 - OFICINA PRODUCTORA');
    console.log('E8 - OBJETO');
    
    // Leer el archivo FUID.xlsx original
    const response = await fetch('/templates/FUID.xlsx');
    console.log('Response status:', response.status);
    console.log('Usando el archivo original FUID.xlsx de 80,003 bytes');
    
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
    
    // Convertir a array para ver la estructura
    const originalData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    console.log('Estructura original (primeras 10 filas):');
    originalData.slice(0, 10).forEach((row, index) => {
      console.log(`Fila ${index}:`, row);
    });
    
    // Crear una copia de los datos originales
    let modifiedData = originalData.map(row => [...row]);
    
    // Si hay documentos, usar el primero para llenar las celdas específicas
    if (documents.length > 0) {
      const doc = documents[0];
      console.log('Usando documento para llenar celdas:', doc);
      
      // Llenar celda E4 (fila 3, columna 4) - ENTIDAD REMITENTE
      if (modifiedData[3]) {
        modifiedData[3][4] = doc.entidad_remitente || 'Alcaldia Ovejas';
        console.log('E4 - ENTIDAD REMITENTE:', modifiedData[3][4]);
      }
      
      // Llenar celda E5 (fila 4, columna 4) - ENTIDAD PRODUCTORA
      if (modifiedData[4]) {
        modifiedData[4][4] = doc.entidad_productora || 'Alcaldia Ovejas';
        console.log('E5 - ENTIDAD PRODUCTORA:', modifiedData[4][4]);
      }
      
      // Llenar celda E6 (fila 5, columna 4) - UNIDAD ADMINISTRATIVA
      if (modifiedData[5]) {
        modifiedData[5][4] = doc.unidad_administrativa || '';
        console.log('E6 - UNIDAD ADMINISTRATIVA:', modifiedData[5][4]);
      }
      
      // Llenar celda E7 (fila 6, columna 4) - OFICINA PRODUCTORA
      if (modifiedData[6]) {
        modifiedData[6][4] = doc.oficina_productora || '';
        console.log('E7 - OFICINA PRODUCTORA:', modifiedData[6][4]);
      }
      
      // Llenar celda E8 (fila 7, columna 4) - OBJETO
      if (modifiedData[7]) {
        modifiedData[7][4] = doc.objeto || '';
        console.log('E8 - OBJETO:', modifiedData[7][4]);
      }
    }
    
    console.log('Datos modificados (primeras 10 filas):');
    modifiedData.slice(0, 10).forEach((row, index) => {
      console.log(`Fila ${index}:`, row);
    });
    
    // Crear nueva hoja con los datos modificados
    const newWorksheet = XLSX.utils.aoa_to_sheet(modifiedData);
    
    // Mantener el mismo formato que el original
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
    
    console.log('Archivo FUID.xlsx con celdas específicas llenado correctamente');
    console.log('Tamaño del archivo modificado:', newBuffer.byteLength, 'bytes');
    
    return blob;
    
  } catch (error) {
    console.error('Error al llenar celdas específicas del FUID.xlsx:', error);
    throw error;
  }
}
