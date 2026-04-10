import * as XLSX from 'xlsx';

// Crear una plantilla FUID.xlsx de ejemplo
export function createSampleFUIDTemplate() {
  const templateData = [
    ['FORMATO ÚNICO DE IDENTIFICACIÓN DOCUMENTAL (FUID)'],
    ['Alcaldía Municipal de Ovejas - Sucre'],
    ['Conforme a la Resolución 0502 de 2004 del AGN'],
    [],
    ['FUID No: {{NUMERO_FUID}}'],
    [],
    ['1. INFORMACIÓN DE LA DEPENDENCIA'],
    ['Entidad Remitente:', '{{ENTIDAD_REMITENTE}}'],
    ['Entidad Productora:', '{{ENTIDAD_PRODUCTORA}}'],
    ['Unidad Administrativa:', '{{UNIDAD_ADMINISTRATIVA}}'],
    ['Oficina Productora:', '{{OFICINA_PRODUCTORA}}'],
    ['Código Dependencia:', '{{CODIGO_DEPENDENCIA}}'],
    ['Objeto:', '{{OBJETO}}'],
    [],
    ['2. REGISTRO DE ENTRADA'],
    ['Año:', '{{REGISTRO_ANIO}}', 'Mes:', '{{REGISTRO_MES}}', 'Día:', '{{REGISTRO_DIA}}'],
    ['Nº Transferencia:', '{{NUMERO_TRANSFERENCIA}}'],
    [],
    ['3. INFORMACIÓN DE LOS EXPEDIENTES'],
    ['Número de Orden:', '{{NUMERO_ORDEN}}'],
    ['Código Expediente:', '{{CODIGO_EXPEDIENTE}}'],
    ['Nombre de la Serie/Subserie:', '{{NOMBRE_SERIE}}'],
    ['Nombre Unidad Documental:', '{{NOMBRE_UNIDAD_DOCUMENTAL}}'],
    [],
    ['4. FECHAS EXTREMAS'],
    ['Fecha Inicial:', '{{FECHA_INICIAL}}'],
    ['Fecha Final:', '{{FECHA_FINAL}}'],
    [],
    ['5. SOPORTE O FORMATO'],
    ['Físico:', '{{SOPORTE_FISICO}}', 'Electrónico:', '{{SOPORTE_ELECTRONICO}}'],
    [],
    ['6. UNIDAD DE CONSERVACIÓN'],
    ['Caja:', '{{PAPEL_CAJA}}'],
    ['Carpeta:', '{{PAPEL_CARPETA}}'],
    ['Tomo/Legajo:', '{{PAPEL_TOMO}}'],
    ['Número de Folios:', '{{NUMERO_FOLIOS}}'],
    [],
    ['7. UBICACIÓN TOPOGRÁFICA'],
    ['Bodega:', '{{BODEGA}}'],
    ['Estante:', '{{ESTANTE}}'],
    ['Entrepaño:', '{{ENTREPANO}}'],
    ['Consecutivo:', '{{NUMERO_CONSECUTIVO}}'],
    [],
    ['FIRMAS'],
    ['Elaborado por:', '_________________________', 'Revisado por:', '_________________________', 'Aprobado por:', '_________________________'],
  ];

  const workbook = XLSX.utils.book_new();
  const worksheet = XLSX.utils.aoa_to_sheet(templateData);
  
  // Ajustar anchos de columna
  worksheet['!cols'] = [
    { wch: 30 }, // Columna A
    { wch: 20 }, // Columna B
    { wch: 10 }, // Columna C
    { wch: 20 }, // Columna D
    { wch: 10 }, // Columna E
    { wch: 20 }, // Columna F
  ];

  XLSX.utils.book_append_sheet(workbook, worksheet, 'FUID');
  
  // Generar el archivo
  const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
  const blob = new Blob([excelBuffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  
  // Descargar la plantilla
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'FUID_Plantilla_Ejemplo.xlsx';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}
