import * as XLSX from 'xlsx';

// Función para mostrar el archivo FUID.xlsx original
export async function showOriginalFUID() {
  try {
    console.log('Abriendo archivo FUID.xlsx original...');
    
    // Leer el archivo original desde public/templates/FUID.xlsx
    const response = await fetch('/templates/FUID.xlsx');
    if (!response.ok) {
      throw new Error('No se pudo cargar el archivo FUID.xlsx');
    }
    
    console.log('Archivo FUID.xlsx encontrado, abriendo en nueva ventana...');
    
    // Obtener el blob del archivo original
    const arrayBuffer = await response.arrayBuffer();
    const blob = new Blob([arrayBuffer], { 
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
    });
    
    // Crear URL y abrir en nueva ventana
    const url = window.URL.createObjectURL(blob);
    const printWindow = window.open(url, '_blank');
    
    // Esperar a que se cargue y mostrar mensaje
    printWindow.onload = () => {
      console.log('Archivo FUID.xlsx abierto exitosamente');
      setTimeout(() => {
        alert('Archivo FUID.xlsx original abierto.\n\nEste es tu archivo original sin modificaciones.\n\nPuedes imprimirlo directamente desde Excel.');
      }, 1000);
    };
    
    return true;
  } catch (error) {
    console.error('Error al abrir archivo FUID.xlsx:', error);
    throw error;
  }
}

// Función para generar FUID con datos de la base de datos
export async function generateFUIDWithData(documents) {
  try {
    console.log('Generando FUID con datos de la base de datos...');
    
    // Leer el archivo FUID.xlsx original como plantilla
    const response = await fetch('/templates/FUID.xlsx');
    if (!response.ok) {
      throw new Error('No se pudo cargar el archivo FUID.xlsx');
    }
    
    const arrayBuffer = await response.arrayBuffer();
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    
    // Obtener la hoja del FUID (asumimos que es la primera hoja)
    const worksheet = workbook.Sheets[workbook.SheetNames[0]];
    
    // Mapear los datos de los documentos al formato FUID
    const fuidData = documents.map((doc, index) => ({
      'N°': index + 1,
      'UNIDAD DOCUMENTAL': doc.nombre_unidad_documental || '',
      'ENTIDAD PRODUCTORA': doc.entidad_productora || 'Alcaldia Ovejas',
      'OFICINA PRODUCTORA': doc.oficina_productora || '',
      'SERIE/SUBSERIE': doc.nombre_serie || '',
      'FECHA INICIAL': doc.fecha_inicial || '',
      'FECHA FINAL': doc.fecha_final || '',
      'SOPORTE FÍSICO': doc.soporte_fisico ? 'X' : '',
      'SOPORTE ELECTRÓNICO': doc.soporte_electronico ? 'X' : '',
      'N° FOLIOS': doc.numero_folios || '',
      'UBICACIÓN': `${doc.bodega || ''}-${doc.estante || ''}-${doc.entrepano || ''}`,
      'OBSERVACIONES': doc.notas || ''
    }));
    
    // Convertir los datos a formato de hoja
    const newWorksheet = XLSX.utils.json_to_sheet(fuidData);
    
    // Reemplazar la hoja original con los nuevos datos
    workbook.Sheets[workbook.SheetNames[0]] = newWorksheet;
    
    // Generar el archivo modificado
    const newBuffer = XLSX.write(workbook, { type: 'array', bookType: 'xlsx' });
    const blob = new Blob([newBuffer], { 
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
    });
    
    // Crear URL y abrir en nueva ventana
    const url = window.URL.createObjectURL(blob);
    const printWindow = window.open(url, '_blank');
    
    // Esperar a que se cargue
    printWindow.onload = () => {
      console.log('FUID con datos generado exitosamente');
      setTimeout(() => {
        alert('FUID generado con datos de la base de datos.\n\nSe han incluido todos los documentos.\n\nPuedes imprimirlo directamente desde Excel.');
      }, 1000);
    };
    
    return true;
  } catch (error) {
    console.error('Error al generar FUID con datos:', error);
    throw error;
  }
}

// Función para descargar el archivo original
export function downloadOriginalFUID() {
  try {
    console.log('Descargando archivo FUID.xlsx original...');
    
    // Leer el archivo original
    const response = fetch('/templates/FUID.xlsx');
    if (!response.ok) {
      throw new Error('No se pudo cargar el archivo FUID.xlsx');
    }
    
    const arrayBuffer = response.arrayBuffer();
    const blob = new Blob([arrayBuffer], { 
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
    });
    
    // Crear enlace de descarga
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'FUID_Original.xlsx';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
    
    console.log('Archivo FUID.xlsx original descargado');
    return true;
  } catch (error) {
    console.error('Error al descargar archivo FUID.xlsx:', error);
    throw error;
  }
}

// Función mejorada para llenar la plantilla con datos
function fillTemplateWithData(templateData, documents) {
  console.log('Template data rows:', templateData.length);
  console.log('Documents to fill:', documents.length);
  
  const result = [];
  
  // Si no hay marcadores, simplemente agregar los documentos al final
  const hasMarkers = templateData.some(row => 
    row.some(cell => cell && cell.toString().includes('{{'))
  );
  
  console.log('Template has markers:', hasMarkers);
  
  if (!hasMarkers) {
    // Si no hay marcadores, simplemente agregar los datos al final de la plantilla
    console.log('No se encontraron marcadores, agregando datos al final...');
    
    // Copiar la plantilla original
    templateData.forEach(row => result.push(row));
    
    // Agregar una fila vacía
    result.push([]);
    
    // Agregar encabezado para los documentos
    result.push(['DOCUMENTOS CARGADOS DESDE EL SISTEMA']);
    result.push(['Unidad Documental', 'Entidad Productora', 'Oficina Productora', 'Serie', 'Fecha Inicial', 'Soporte']);
    
    // Agregar cada documento como una fila
    documents.forEach((doc, index) => {
      result.push([
        doc.nombre_unidad_documental || 'N/A',
        doc.entidad_productora || 'N/A',
        doc.oficina_productora || 'N/A',
        doc.nombre_serie || 'N/A',
        doc.fecha_inicial || 'N/A',
        (doc.soporte_fisico ? 'Físico' : '') + (doc.soporte_electronico ? ' Electrónico' : '')
      ]);
    });
    
  } else {
    // Si hay marcadores, usar la lógica original
    console.log('Se encontraron marcadores, procesando con reemplazo...');
    
    documents.forEach((doc, index) => {
      // Buscar filas de marcadores de posición en la plantilla
      const markerRows = templateData.map((row, rowIndex) => ({
        row,
        rowIndex,
        hasMarkers: row.some(cell => cell && cell.toString().includes('{{'))
      })).filter(item => item.hasMarkers);
      
      // Para cada documento, crear una nueva sección en el Excel
      markerRows.forEach(markerRow => {
        const newRow = markerRow.row.map(cell => {
          if (!cell) return cell;
          
          // Reemplazar marcadores de posición con datos del documento
          return cell.toString()
            .replace(/\{\{NUMERO_FUID\}\}/g, String(index + 1).padStart(6, '0'))
            .replace(/\{\{ENTIDAD_REMITENTE\}\}/g, doc.entidad_remitente || 'Alcaldia Ovejas')
            .replace(/\{\{ENTIDAD_PRODUCTORA\}\}/g, doc.entidad_productora || 'N/A')
            .replace(/\{\{UNIDAD_ADMINISTRATIVA\}\}/g, doc.unidad_administrativa || 'N/A')
            .replace(/\{\{OFICINA_PRODUCTORA\}\}/g, doc.oficina_productora || 'N/A')
            .replace(/\{\{CODIGO_DEPENDENCIA\}\}/g, doc.codigo_dependencia || 'N/A')
            .replace(/\{\{OBJETO\}\}/g, doc.objeto || 'N/A')
            .replace(/\{\{REGISTRO_ANIO\}\}/g, doc.registro_anio || new Date().getFullYear())
            .replace(/\{\{REGISTRO_MES\}\}/g, doc.registro_mes || String(new Date().getMonth() + 1).padStart(2, '0'))
            .replace(/\{\{REGISTRO_DIA\}\}/g, doc.registro_dia || String(new Date().getDate()).padStart(2, '0'))
            .replace(/\{\{NUMERO_TRANSFERENCIA\}\}/g, doc.numero_transferencia_entrada || 'N/A')
            .replace(/\{\{NUMERO_ORDEN\}\}/g, doc.numero_orden || 'N/A')
            .replace(/\{\{CODIGO_EXPEDIENTE\}\}/g, doc.codigo_expediente || 'N/A')
            .replace(/\{\{NOMBRE_SERIE\}\}/g, doc.nombre_serie || 'N/A')
            .replace(/\{\{NOMBRE_UNIDAD_DOCUMENTAL\}\}/g, doc.nombre_unidad_documental || 'N/A')
            .replace(/\{\{FECHA_INICIAL\}\}/g, doc.fecha_inicial ? new Date(doc.fecha_inicial).toLocaleDateString('es-CO') : 'N/A')
            .replace(/\{\{FECHA_FINAL\}\}/g, doc.fecha_final ? new Date(doc.fecha_final).toLocaleDateString('es-CO') : 'N/A')
            .replace(/\{\{SOPORTE_FISICO\}\}/g, doc.soporte_fisico ? 'X' : '')
            .replace(/\{\{SOPORTE_ELECTRONICO\}\}/g, doc.soporte_electronico ? 'X' : '')
            .replace(/\{\{PAPEL_CAJA\}\}/g, doc.papel_caja || 'N/A')
            .replace(/\{\{PAPEL_CARPETA\}\}/g, doc.papel_carpeta || 'N/A')
            .replace(/\{\{PAPEL_TOMO\}\}/g, doc.papel_tomo || 'N/A')
            .replace(/\{\{NUMERO_FOLIOS\}\}/g, doc.numero_folios || 'N/A')
            .replace(/\{\{OTRO_TIPO\}\}/g, doc.otro_tipo || 'N/A')
            .replace(/\{\{OTRO_CANTIDAD\}\}/g, doc.otro_cantidad || 'N/A')
            .replace(/\{\{ELECTRONICO_UBICACION\}\}/g, doc.electronico_ubicacion || 'N/A')
            .replace(/\{\{ELECTRONICO_CANTIDAD\}\}/g, doc.electronico_cantidad || 'N/A')
            .replace(/\{\{ELECTRONICO_TAMANO\}\}/g, doc.electronico_tamano || 'N/A')
            .replace(/\{\{NOTAS\}\}/g, doc.notas || 'N/A')
            .replace(/\{\{CONTRATISTA\}\}/g, doc.contratista || 'N/A')
            .replace(/\{\{BODEGA\}\}/g, doc.bodega || 'N/A')
            .replace(/\{\{ESTANTE\}\}/g, doc.estante || 'N/A')
            .replace(/\{\{ENTREPANO\}\}/g, doc.entrepano || 'N/A')
            .replace(/\{\{NUMERO_CONSECUTIVO\}\}/g, doc.numero_consecutivo || 'N/A');
        });
        
        // Agregar la nueva fila al resultado
        result.push(newRow);
      });
    });
  }
  
  console.log('Final filled data rows:', result.length);
  return result;
}

// Función para descargar el archivo Excel generado
export function downloadExcelFile(blob, filename = 'FUID_Lleno.xlsx') {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}

// Función para mostrar el Excel en una nueva ventana (para impresión)
export function showExcelForPrinting(blob) {
  const url = window.URL.createObjectURL(blob);
  const printWindow = window.open(url, '_blank');
  
  // Esperar a que se cargue y luego intentar imprimir
  printWindow.onload = () => {
    setTimeout(() => {
      printWindow.print();
    }, 1000);
  };
}
