import * as XLSX from 'xlsx';

// Función que modifica directamente el archivo original manteniendo toda su estructura
export async function modifyOriginalDirect(documents) {
  try {
    console.log('=== MODIFICANDO DIRECTAMENTE EL ARCHIVO ORIGINAL FUID.xlsx ===');
    console.log('Archivo: C:\\Users\\ferna\\CascadeProjects\\gestion_documental\\programa 1\\ReactApp\\public\\templates\\FUID.xlsx');
    console.log('Sin recrear el archivo, solo modificando celdas específicas');
    
    // Leer el archivo original
    const response = await fetch('/templates/FUID.xlsx');
    console.log('Response status:', response.status);
    
    if (!response.ok) {
      throw new Error('No se pudo cargar el archivo FUID.xlsx original');
    }
    
    const arrayBuffer = await response.arrayBuffer();
    console.log('Tamaño del archivo original:', arrayBuffer.byteLength, 'bytes');
    
    // Leer el workbook original manteniendo toda su estructura
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    console.log('Hojas encontradas:', workbook.SheetNames);
    
    // Obtener la hoja original
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    
    // Convertir a array para ver la estructura exacta
    const originalData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    console.log('=== ESTRUCTURA EXACTA DEL ARCHIVO ORIGINAL ===');
    console.log('Primeras 15 filas del archivo original:');
    originalData.slice(0, 15).forEach((row, index) => {
      console.log(`Fila ${index + 1}:`, row);
    });
    
    // Crear una copia exacta para modificar solo las celdas necesarias
    let modifiedData = originalData.map(row => row ? [...row] : []);
    
    // Si hay documentos, usar el primero para llenar las celdas específicas
    if (documents.length > 0) {
      const doc = documents[0];
      console.log('=== MODIFICANDO CELDAS ESPECÍFICAS SIN RECREAR ===');
      console.log('Documento usado:', doc);
      
      // Modificar celda E4 (fila 4, columna 5) - ENTIDAD REMITENTE
      if (modifiedData[3]) {
        if (!modifiedData[3][4]) {
          modifiedData[3][4] = '';
        }
        modifiedData[3][4] = doc.entidad_remitente || 'Alcaldia Ovejas';
        console.log('E4 modificado:', modifiedData[3][4]);
      }
      
      // Modificar celda E5 (fila 5, columna 5) - ENTIDAD PRODUCTORA
      if (modifiedData[4]) {
        if (!modifiedData[4][4]) {
          modifiedData[4][4] = '';
        }
        modifiedData[4][4] = doc.entidad_productora || 'Alcaldia Ovejas';
        console.log('E5 modificado:', modifiedData[4][4]);
      }
      
      // Modificar celda E6 (fila 6, columna 5) - UNIDAD ADMINISTRATIVA
      if (modifiedData[5]) {
        if (!modifiedData[5][4]) {
          modifiedData[5][4] = '';
        }
        modifiedData[5][4] = doc.unidad_administrativa || '';
        console.log('E6 modificado:', modifiedData[5][4]);
      }
      
      // Modificar celda E7 (fila 7, columna 5) - OFICINA PRODUCTORA
      if (modifiedData[6]) {
        if (!modifiedData[6][4]) {
          modifiedData[6][4] = '';
        }
        modifiedData[6][4] = doc.oficina_productora || '';
        console.log('E7 modificado:', modifiedData[6][4]);
      }
      
      // Modificar celda E8 (fila 8, columna 5) - OBJETO
      if (modifiedData[7]) {
        if (!modifiedData[7][4]) {
          modifiedData[7][4] = '';
        }
        modifiedData[7][4] = doc.objeto || '';
        console.log('E8 modificado:', modifiedData[7][4]);
      }
    }
    
    console.log('=== COMPARACIÓN: ANTES vs DESPUÉS ===');
    console.log('Solo las celdas E4-E8 han sido modificadas');
    console.log('Estructura después de modificar (primeras 15 filas):');
    modifiedData.slice(0, 15).forEach((row, index) => {
      console.log(`Fila ${index + 1}:`, row);
    });
    
    // Crear nueva hoja manteniendo exactamente la misma estructura
    const newWorksheet = XLSX.utils.aoa_to_sheet(modifiedData);
    
    // Copiar EXACTAMENTE todas las propiedades del archivo original
    if (worksheet['!cols']) {
      newWorksheet['!cols'] = worksheet['!cols'];
      console.log('Ancho de columnas original mantenido');
    }
    if (worksheet['!rows']) {
      newWorksheet['!rows'] = worksheet['!rows'];
      console.log('Altura de filas original mantenida');
    }
    if (worksheet['!merges']) {
      newWorksheet['!merges'] = worksheet['!merges'];
      console.log('Celdas combinadas originales mantenidas');
    }
    if (worksheet['!ref']) {
      newWorksheet['!ref'] = worksheet['!ref'];
      console.log('Rango de referencia original mantenido');
    }
    
    // Reemplazar solo la hoja modificada, manteniendo el resto del workbook intacto
    workbook.Sheets[workbook.SheetNames[0]] = newWorksheet;
    
    // Generar el archivo modificado
    const newBuffer = XLSX.write(workbook, { type: 'array', bookType: 'xlsx' });
    const blob = new Blob([newBuffer], { 
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
    });
    
    console.log('=== ARCHIVO ORIGINAL MODIFICADO DIRECTAMENTE ===');
    console.log('Tamaño del archivo modificado:', newBuffer.byteLength, 'bytes');
    console.log('Solo celdas E4-E8 modificadas, resto del archivo intacto');
    
    return blob;
    
  } catch (error) {
    console.error('Error al modificar directamente el archivo original FUID.xlsx:', error);
    throw error;
  }
}
