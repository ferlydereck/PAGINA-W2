import * as XLSX from 'xlsx';

// Función que modifica directamente el archivo FUID.xlsx original
export async function modifyOriginalFUID(documents) {
  try {
    console.log('=== MODIFICANDO ARCHIVO FUID.xlsx ORIGINAL ===');
    console.log('Archivo: C:\\Users\\ferna\\CascadeProjects\\gestion_documental\\programa 1\\ReactApp\\public\\templates\\FUID.xlsx');
    console.log('Documentos a procesar:', documents.length);
    
    // Leer el archivo FUID.xlsx original directamente
    const response = await fetch('/templates/FUID.xlsx');
    console.log('Response status:', response.status);
    
    if (!response.ok) {
      throw new Error('No se pudo cargar el archivo FUID.xlsx original');
    }
    
    const arrayBuffer = await response.arrayBuffer();
    console.log('Tamaño del archivo original:', arrayBuffer.byteLength, 'bytes');
    
    // Leer el workbook original manteniendo toda su estructura
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    console.log('Hojas encontradas en el archivo original:', workbook.SheetNames);
    
    // Obtener la primera hoja (la hoja del FUID)
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    
    // Convertir a array para ver la estructura exacta del archivo original
    const originalData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    console.log('Estructura exacta del archivo original:');
    originalData.forEach((row, index) => {
      console.log(`Fila ${index}:`, row);
    });
    
    // Buscar los encabezados reales en el archivo original
    let headerRow = -1;
    let headers = [];
    
    for (let i = 0; i < originalData.length; i++) {
      const row = originalData[i];
      if (row && row.length > 0 && row[0]) {
        const firstCell = row[0].toString();
        console.log(`Revisando fila ${i}, primera celda:`, firstCell);
        
        // Si es el título "FORMATO ÚNICO DE INVENTARIO DOCUMENTAL", continuar
        if (firstCell.includes('FORMATO')) {
          console.log('Encontrada fila de título en:', i);
          continue;
        }
        
        // Si parece un encabezado de columna real
        if (firstCell.includes('N°') || firstCell.includes('UNIDAD') || firstCell.includes('ENTIDAD') || 
            firstCell.includes('OFICINA') || firstCell.includes('SERIE') || firstCell.includes('FECHA')) {
          console.log('Encontrados encabezados reales en fila:', i);
          headerRow = i;
          headers = row;
          break;
        }
      }
    }
    
    if (headerRow === -1) {
      console.log('No se encontraron encabezados, usando la primera fila como encabezados');
      headerRow = 0;
      headers = originalData[0] || [];
    }
    
    console.log('Encabezados del archivo original:', headers);
    
    // Crear una copia exacta del archivo original pero modificando solo las filas de datos
    let modifiedData = [];
    
    // Mantener todas las filas anteriores a los encabezados (títulos, etc.)
    for (let i = 0; i < headerRow; i++) {
      modifiedData.push(originalData[i] || []);
    }
    
    // Agregar los encabezados originales sin modificar
    modifiedData.push(headers);
    
    // Llenar los datos de los documentos manteniendo la estructura original
    documents.forEach((doc, index) => {
      const rowData = [];
      
      headers.forEach((header, colIndex) => {
        const headerName = header ? header.toString().trim() : '';
        let cellValue = '';
        
        // Mapeo de campos exacto para el archivo original
        if (headerName.includes('N°') || headerName.includes('NUMERO') || headerName.includes('No')) {
          cellValue = index + 1;
        } else if (headerName.includes('UNIDAD DOCUMENTAL')) {
          cellValue = doc.nombre_unidad_documental || '';
        } else if (headerName.includes('ENTIDAD PRODUCTORA')) {
          cellValue = doc.entidad_productora || 'Alcaldia Ovejas';
        } else if (headerName.includes('OFICINA PRODUCTORA')) {
          cellValue = doc.oficina_productora || '';
        } else if (headerName.includes('SERIE') || headerName.includes('SUBSERIE')) {
          cellValue = doc.nombre_serie || '';
        } else if (headerName.includes('FECHA INICIAL')) {
          cellValue = doc.fecha_inicial || '';
        } else if (headerName.includes('FECHA FINAL')) {
          cellValue = doc.fecha_final || '';
        } else if (headerName.includes('SOPORTE') && (headerName.includes('FÍSICO') || headerName.includes('FISICO'))) {
          cellValue = doc.soporte_fisico ? 'X' : '';
        } else if (headerName.includes('SOPORTE') && (headerName.includes('ELECTRÓNICO') || headerName.includes('ELECTRONICO'))) {
          cellValue = doc.soporte_electronico ? 'X' : '';
        } else if (headerName.includes('FOLIOS') || headerName.includes('FOLIO')) {
          cellValue = doc.numero_folios || '';
        } else if (headerName.includes('UBICACIÓN') || headerName.includes('UBICACION')) {
          cellValue = `${doc.bodega || ''}-${doc.estante || ''}-${doc.entrepano || ''}`;
        } else if (headerName.includes('OBSERVACIONES') || headerName.includes('OBSERVACIÓN') || headerName.includes('OBSERVACION')) {
          cellValue = doc.notas || '';
        } else if (headerName.includes('N° ORDEN') || headerName.includes('NUMERO ORDEN')) {
          cellValue = doc.numero_orden || '';
        } else if (headerName.includes('CÓDIGO EXPEDIENTE') || headerName.includes('CODIGO EXPEDIENTE')) {
          cellValue = doc.codigo_expediente || '';
        } else {
          // Para cualquier otro campo, dejar vacío o usar mapeo automático simple
          const lowerHeader = headerName.toLowerCase();
          if (lowerHeader.includes('fecha')) {
            cellValue = doc.fecha_inicial || '';
          } else if (lowerHeader.includes('folio') || lowerHeader.includes('folios')) {
            cellValue = doc.numero_folios || '';
          } else {
            cellValue = '';
          }
        }
        
        rowData.push(cellValue);
      });
      
      modifiedData.push(rowData);
    });
    
    console.log('Archivo original modificado - estructura final:');
    modifiedData.forEach((row, index) => {
      console.log(`Fila ${index}:`, row);
    });
    
    // Crear nueva hoja con los datos modificados pero manteniendo la estructura original
    const newWorksheet = XLSX.utils.aoa_to_sheet(modifiedData);
    
    // Mantener el mismo ancho de columnas y formato del archivo original
    if (worksheet['!cols']) {
      newWorksheet['!cols'] = worksheet['!cols'];
    }
    if (worksheet['!rows']) {
      newWorksheet['!rows'] = worksheet['!rows'];
    }
    if (worksheet['!merges']) {
      newWorksheet['!merges'] = worksheet['!merges'];
    }
    
    // Reemplazar la hoja original en el workbook
    workbook.Sheets[workbook.SheetNames[0]] = newWorksheet;
    
    // Generar el archivo modificado (que es el original pero con datos llenos)
    const newBuffer = XLSX.write(workbook, { type: 'array', bookType: 'xlsx' });
    const blob = new Blob([newBuffer], { 
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
    });
    
    console.log('Archivo FUID.xlsx original modificado correctamente');
    console.log('Tamaño del archivo modificado:', newBuffer.byteLength, 'bytes');
    
    return blob;
    
  } catch (error) {
    console.error('Error al modificar archivo FUID.xlsx original:', error);
    throw error;
  }
}
