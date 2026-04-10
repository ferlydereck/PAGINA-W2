// Función que muestra el archivo original 100% sin ninguna modificación
export async function showOriginalOnly() {
  try {
    console.log('=== MOSTRANDO ARCHIVO ORIGINAL 100% SIN MODIFICACIONES ===');
    console.log('Archivo: C:\\Users\\ferna\\CascadeProjects\\gestion_documental\\programa 1\\ReactApp\\public\\templates\\FUID.xlsx');
    console.log('ESTE ES EL ARCHIVO ORIGINAL EXACTAMENTE COMO ESTÁ');
    console.log('NOTA: Las celdas E4-E8 deben ser llenadas manualmente en el archivo físico');
    
    // Leer el archivo original SIN NINGUNA MODIFICACIÓN
    const response = await fetch('/templates/FUID.xlsx');
    console.log('Response status:', response.status);
    
    if (!response.ok) {
      throw new Error('No se pudo cargar el archivo FUID.xlsx original');
    }
    
    const arrayBuffer = await response.arrayBuffer();
    console.log('Tamaño del archivo original:', arrayBuffer.byteLength, 'bytes');
    console.log('ESTE ES EL ARCHIVO ORIGINAL 100% SIN CAMBIOS');
    
    // Crear blob del archivo original SIN NINGUNA MODIFICACIÓN
    const blob = new Blob([arrayBuffer], { 
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
    });
    
    // Abrir el archivo original en nueva ventana
    const url = window.URL.createObjectURL(blob);
    const printWindow = window.open(url, '_blank');
    
    // Esperar a que se cargue
    printWindow.onload = () => {
      console.log('Archivo FUID.xlsx original 100% abierto exitosamente');
      setTimeout(() => {
        alert('Archivo FUID.xlsx original abierto.\n\nEste es el archivo 100% original sin modificaciones.\n\nPara llenar las celdas E4-E8:\n1. Abre el archivo físicamente en Excel\n2. Llena manualmente:\n   - E4: ENTIDAD REMITENTE\n   - E5: ENTIDAD PRODUCTORA\n   - E6: UNIDAD ADMINISTRATIVA\n   - E7: OFICINA PRODUCTORA\n   - E8: OBJETO');
      }, 1000);
    };
    
    return true;
  } catch (error) {
    console.error('Error al abrir archivo FUID.xlsx original 100%:', error);
    throw error;
  }
}
