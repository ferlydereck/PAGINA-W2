// Función simple para mostrar el archivo FUID.xlsx original sin modificar
export async function showOriginalFUIDFile() {
  try {
    console.log('=== MOSTRANDO ARCHIVO FUID.xlsx ORIGINAL ===');
    console.log('Archivo: C:\\Users\\ferna\\CascadeProjects\\gestion_documental\\programa 1\\ReactApp\\public\\templates\\FUID.xlsx');
    
    // Leer el archivo FUID.xlsx original
    const response = await fetch('/templates/FUID.xlsx');
    console.log('Response status:', response.status);
    
    if (!response.ok) {
      throw new Error('No se pudo cargar el archivo FUID.xlsx original');
    }
    
    const arrayBuffer = await response.arrayBuffer();
    console.log('Tamaño del archivo original:', arrayBuffer.byteLength, 'bytes');
    
    // Crear blob del archivo original
    const blob = new Blob([arrayBuffer], { 
      type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' 
    });
    
    // Crear URL y abrir en nueva ventana
    const url = window.URL.createObjectURL(blob);
    const printWindow = window.open(url, '_blank');
    
    // Esperar a que se cargue
    printWindow.onload = () => {
      console.log('Archivo FUID.xlsx original abierto exitosamente');
      setTimeout(() => {
        alert('Archivo FUID.xlsx original abierto.\n\nEste es el archivo original sin modificaciones.\n\nPuedes imprimirlo directamente desde Excel.');
      }, 1000);
    };
    
    return true;
  } catch (error) {
    console.error('Error al abrir archivo FUID.xlsx original:', error);
    throw error;
  }
}
