import * as XLSX from 'xlsx';

// Función para analizar la estructura del archivo FUID.xlsx
export async function analyzeFUIDStructure() {
  try {
    console.log('=== DEPURACIÓN: Analizando estructura del archivo FUID.xlsx ===');
    
    // Leer el archivo FUID.xlsx original
    const response = await fetch('/templates/FUID.xlsx');
    console.log('Response status:', response.status);
    console.log('Response headers:', response.headers);
    
    if (!response.ok) {
      throw new Error('No se pudo cargar el archivo FUID.xlsx');
    }
    
    const arrayBuffer = await response.arrayBuffer();
    console.log('ArrayBuffer size:', arrayBuffer.byteLength);
    
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    console.log('Nombres de hojas encontrados:', workbook.SheetNames);
    
    // Obtener la primera hoja
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    
    // Convertir a JSON para ver la estructura
    const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    console.log('Total de filas:', jsonData.length);
    
    // Extraer los encabezados (primera fila)
    const headers = jsonData[0] || [];
    console.log('Encabezados encontrados:', headers);
    console.log('Tipo de encabezados:', headers.map(h => typeof h));
    
    // Extraer algunas filas de ejemplo para ver el formato
    const exampleRows = jsonData.slice(0, 5);
    console.log('Filas de ejemplo:');
    exampleRows.forEach((row, index) => {
      console.log(`Fila ${index}:`, row);
    });
    
    // Verificar si hay un título en la primera celda
    if (jsonData.length > 0 && jsonData[0].length > 0) {
      const firstCell = jsonData[0][0];
      console.log('Primera celda:', firstCell, 'Tipo:', typeof firstCell);
      
      // Si la primera celda contiene "FORMATO ÚNICO DE INVENTARIO DOCUMENTAL"
      // entonces el título está en la primera fila y los datos reales empiezan después
      if (typeof firstCell === 'string' && firstCell.includes('FORMATO')) {
        console.log('¡ENCONTRADO! El archivo tiene un título en la primera fila');
        console.log('Buscando encabezados reales...');
        
        // Buscar la fila que contiene los encabezados reales
        let headerRow = -1;
        for (let i = 1; i < jsonData.length; i++) {
          const row = jsonData[i];
          if (row && row.length > 0 && typeof row[0] === 'string' && 
              (row[0].includes('N°') || row[0].includes('UNIDAD') || row[0].includes('ENTIDAD'))) {
            headerRow = i;
            break;
          }
        }
        
        if (headerRow !== -1) {
          console.log('Encabezados reales encontrados en la fila:', headerRow);
          const realHeaders = jsonData[headerRow] || [];
          console.log('Encabezados reales:', realHeaders);
          
          return {
            headers: realHeaders,
            exampleRows: jsonData.slice(headerRow + 1, headerRow + 6),
            sheetName: workbook.SheetNames[0],
            totalRows: jsonData.length - headerRow - 1,
            hasTitleRow: true,
            titleRow: 0,
            headerRow: headerRow
          };
        }
      }
    }
    
    return {
      headers,
      exampleRows: jsonData.slice(1, 6),
      sheetName: workbook.SheetNames[0],
      totalRows: jsonData.length - 1,
      hasTitleRow: false
    };
    
  } catch (error) {
    console.error('Error al analizar FUID.xlsx:', error);
    throw error;
  }
}

// Función para generar FUID respetando la estructura original
export async function generateFUIDWithOriginalStructure(documents) {
  try {
    console.log('=== DEPURACIÓN: Generando FUID con estructura original ===');
    
    // Primero analizar la estructura
    const structure = await analyzeFUIDStructure();
    console.log('Estructura analizada:', structure);
    
    // Leer el archivo FUID.xlsx original
    const response = await fetch('/templates/FUID.xlsx');
    if (!response.ok) {
      throw new Error('No se pudo cargar el archivo FUID.xlsx');
    }
    
    const arrayBuffer = await response.arrayBuffer();
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    
    // Convertir a array para ver la estructura completa
    const originalData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    console.log('Datos originales:', originalData);
    
    // Crear los datos del FUID manteniendo la estructura original
    let finalData = [];
    
    // Si hay una fila de título, mantenerla
    if (structure.hasTitleRow) {
      console.log('Manteniendo fila de título:', originalData[0]);
      finalData.push(originalData[0]);
      
      // Mantener filas vacías entre título y encabezados si existen
      for (let i = 1; i < structure.headerRow; i++) {
        finalData.push(originalData[i] || []);
      }
      
      // Agregar los encabezados reales
      console.log('Agregando encabezados reales:', structure.headers);
      finalData.push(structure.headers);
    } else {
      // Si no hay título, usar los encabezados directamente
      console.log('Usando encabezados directamente:', structure.headers);
      finalData.push(structure.headers);
    }
    
    // Mapear los datos de los documentos a la estructura exacta del FUID
    documents.forEach((doc, index) => {
      const rowData = [];
      
      // Mapear según los encabezados encontrados
      structure.headers.forEach((header, colIndex) => {
        const headerName = header ? header.toString().trim() : '';
        let cellValue = '';
        
        switch (headerName) {
          case 'N°':
          case 'No':
          case 'NUMERO':
            cellValue = index + 1;
            break;
            
          case 'UNIDAD DOCUMENTAL':
          case 'UNIDAD DOCUMENTAL ':
            cellValue = doc.nombre_unidad_documental || '';
            break;
            
          case 'ENTIDAD PRODUCTORA':
            cellValue = doc.entidad_productora || 'Alcaldia Ovejas';
            break;
            
          case 'OFICINA PRODUCTORA':
            cellValue = doc.oficina_productora || '';
            break;
            
          case 'SERIE/SUBSERIE':
          case 'SERIE/SUBSERIE ':
            cellValue = doc.nombre_serie || '';
            break;
            
          case 'FECHA INICIAL':
            cellValue = doc.fecha_inicial || '';
            break;
            
          case 'FECHA FINAL':
            cellValue = doc.fecha_final || '';
            break;
            
          case 'SOPORTE FÍSICO':
          case 'SOPORTE FISICO':
            cellValue = doc.soporte_fisico ? 'X' : '';
            break;
            
          case 'SOPORTE ELECTRÓNICO':
          case 'SOPORTE ELECTRONICO':
            cellValue = doc.soporte_electronico ? 'X' : '';
            break;
            
          case 'N° FOLIOS':
          case 'No FOLIOS':
            cellValue = doc.numero_folios || '';
            break;
            
          case 'UBICACIÓN':
          case 'UBICACION':
            cellValue = `${doc.bodega || ''}-${doc.estante || ''}-${doc.entrepano || ''}`;
            break;
            
          case 'OBSERVACIONES':
            cellValue = doc.notas || '';
            break;
            
          case 'N° ORDEN':
          case 'NUMERO ORDEN':
            cellValue = doc.numero_orden || '';
            break;
            
          case 'CÓDIGO EXPEDIENTE':
          case 'CODIGO EXPEDIENTE':
            cellValue = doc.codigo_expediente || '';
            break;
            
          case 'FECHA':
            cellValue = doc.fecha_inicial || '';
            break;
            
          default:
            // Para cualquier otro campo, intentar mapeo automático
            const lowerHeader = headerName.toLowerCase();
            if (lowerHeader.includes('unidad') && lowerHeader.includes('documental')) {
              cellValue = doc.nombre_unidad_documental || '';
            } else if (lowerHeader.includes('entidad') && lowerHeader.includes('productora')) {
              cellValue = doc.entidad_productora || 'Alcaldia Ovejas';
            } else if (lowerHeader.includes('oficina') && lowerHeader.includes('productora')) {
              cellValue = doc.oficina_productora || '';
            } else if (lowerHeader.includes('serie') || lowerHeader.includes('subserie')) {
              cellValue = doc.nombre_serie || '';
            } else if (lowerHeader.includes('fecha')) {
              cellValue = doc.fecha_inicial || '';
            } else if (lowerHeader.includes('folio') || lowerHeader.includes('folios')) {
              cellValue = doc.numero_folios || '';
            } else if (lowerHeader.includes('ubicacion') || lowerHeader.includes('ubicación')) {
              cellValue = `${doc.bodega || ''}-${doc.estante || ''}-${doc.entrepano || ''}`;
            } else if (lowerHeader.includes('observacion') || lowerHeader.includes('observación')) {
              cellValue = doc.notas || '';
            } else {
              cellValue = '';
            }
            break;
        }
        
        rowData.push(cellValue);
      });
      
      finalData.push(rowData);
    });
    
    console.log('Datos finales generados:', finalData);
    
    // Crear nueva hoja con los datos mapeados manteniendo la estructura
    const newWorksheet = XLSX.utils.aoa_to_sheet(finalData);
    
    // Mantener el mismo ancho de columnas si existe
    if (worksheet['!cols']) {
      newWorksheet['!cols'] = worksheet['!cols'];
    }
    
    // Reemplazar la hoja original
    workbook.Sheets[workbook.SheetNames[0]] = newWorksheet;
    
    // Generar el archivo modificado
    const newBuffer = XLSX.write(workbook, { type: 'array', bookType: 'xlsx' });
    const blob = new Blob([newBuffer], { 
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
    });
    
    console.log('FUID generado con estructura original completa');
    return blob;
    
  } catch (error) {
    console.error('Error al generar FUID con estructura original:', error);
    throw error;
  }
}
