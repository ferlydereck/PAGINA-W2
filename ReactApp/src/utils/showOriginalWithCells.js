import * as XLSX from 'xlsx';

// Función que lee el archivo original y llena las celdas E4-E8 específicas
export async function showOriginalWithCells(documents) {
  try {
    console.log('=== MOSTRANDO ARCHIVO ORIGINAL CON CELDAS E4-E8 LLENAS ===');
    console.log('Archivo: C:\\Users\\ferna\\CascadeProjects\\gestion_documental\\programa 1\\ReactApp\\public\\templates\\FUID.xlsx');
    console.log('Celdas a llenar:');
    console.log('E4 - ENTIDAD REMITENTE');
    console.log('E5 - ENTIDAD PRODUCTORA');
    console.log('E6 - UNIDAD ADMINISTRATIVA');
    console.log('E7 - OFICINA PRODUCTORA');
    console.log('E8 - OBJETO');
    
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
    
    // Obtener la primera hoja
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    
    // Convertir a array para ver la estructura exacta
    const originalData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    console.log('=== ESTRUCTURA DEL ARCHIVO ORIGINAL ===');
    console.log('Primeras 15 filas del archivo original:');
    originalData.slice(0, 15).forEach((row, index) => {
      console.log(`Fila ${index + 1}:`, row);
    });
    
    // Crear una copia exacta de los datos originales
    let modifiedData = originalData.map(row => row ? [...row] : []);
    
    // Si hay documentos, usar el primero para llenar las celdas específicas
    if (documents.length > 0) {
      const doc = documents[0];
      console.log('=== LLENANDO CELDAS ESPECÍFICAS E4-E8 ===');
      console.log('Usando documento:', doc);
      
      // Llenar celda E4 (fila 4, columna 5) - ENTIDAD REMITENTE
      if (modifiedData[3]) {
        if (!modifiedData[3][4]) {
          modifiedData[3][4] = '';
        }
        modifiedData[3][4] = doc.entidad_remitente || 'Alcaldia Ovejas';
        console.log('E4 - ENTIDAD REMITENTE:', modifiedData[3][4]);
      }
      
      // Llenar celda E5 (fila 5, columna 5) - ENTIDAD PRODUCTORA
      if (modifiedData[4]) {
        if (!modifiedData[4][4]) {
          modifiedData[4][4] = '';
        }
        modifiedData[4][4] = doc.entidad_productora || 'Alcaldia Ovejas';
        console.log('E5 - ENTIDAD PRODUCTORA:', modifiedData[4][4]);
      }
      
      // Llenar celda E6 (fila 6, columna 5) - UNIDAD ADMINISTRATIVA
      if (modifiedData[5]) {
        if (!modifiedData[5][4]) {
          modifiedData[5][4] = '';
        }
        modifiedData[5][4] = doc.unidad_administrativa || '';
        console.log('E6 - UNIDAD ADMINISTRATIVA:', modifiedData[5][4]);
      }
      
      // Llenar celda E7 (fila 7, columna 5) - OFICINA PRODUCTORA
      if (modifiedData[6]) {
        if (!modifiedData[6][4]) {
          modifiedData[6][4] = '';
        }
        modifiedData[6][4] = doc.oficina_productora || '';
        console.log('E7 - OFICINA PRODUCTORA:', modifiedData[6][4]);
      }
      
      // Llenar celda E8 (fila 8, columna 5) - OBJETO
      if (modifiedData[7]) {
        if (!modifiedData[7][4]) {
          modifiedData[7][4] = '';
        }
        modifiedData[7][4] = doc.objeto || '';
        console.log('E8 - OBJETO:', modifiedData[7][4]);
      }
    }
    
    console.log('=== ARCHIVO ORIGINAL CON CELDAS LLENAS ===');
    console.log('Estructura después de llenar celdas (primeras 15 filas):');
    modifiedData.slice(0, 15).forEach((row, index) => {
      console.log(`Fila ${index + 1}:`, row);
    });
    
    // Crear nueva hoja con los datos modificados
    const newWorksheet = XLSX.utils.aoa_to_sheet(modifiedData);
    
    // Mantener el mismo formato que el archivo original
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
    
    // Abrir el archivo en nueva ventana
    const url = window.URL.createObjectURL(blob);
    const printWindow = window.open(url, '_blank');
    
    // Esperar a que se cargue
    printWindow.onload = () => {
      console.log('Archivo FUID.xlsx con celdas E4-E8 llenas abierto exitosamente');
      setTimeout(() => {
        alert('Archivo FUID.xlsx con celdas E4-E8 llenas abierto.\n\nCeldas llenadas:\n- E4: ENTIDAD REMITENTE\n- E5: ENTIDAD PRODUCTORA\n- E6: UNIDAD ADMINISTRATIVA\n- E7: OFICINA PRODUCTORA\n- E8: OBJETO\n\nPuedes imprimirlo directamente desde Excel.');
      }, 1000);
    };
    
    return true;
  } catch (error) {
    console.error('Error al abrir archivo FUID.xlsx con celdas llenas:', error);
    throw error;
  }
}
