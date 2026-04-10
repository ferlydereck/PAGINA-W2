// Solución de emergencia para limpiar absolutamente todo
export const emergencyClean = () => {
  console.log('🚨 LIMPIEZA DE EMERGENCIA - ELIMINANDO ABSOLUTAMENTE TODO');
  
  try {
    // Paso 1: Limpiar localStorage completamente
    console.log('🗑️ Limpiando localStorage...');
    localStorage.clear();
    
    // Paso 2: Limpiar sessionStorage completamente
    console.log('🗑️ Limpiando sessionStorage...');
    sessionStorage.clear();
    
    // Paso 3: Limpiar caché del navegador
    console.log('🗑️ Limpiando caché...');
    if ('caches' in window) {
      caches.keys().then(names => {
        Promise.all(names.map(name => caches.delete(name))).then(() => {
          console.log('✅ Caché eliminada');
        });
      });
    }
    
    // Paso 4: Limpiar cualquier almacenamiento indexado
    if ('indexedDB' in window) {
      indexedDB.databases().then(databases => {
        databases.forEach(db => {
          indexedDB.deleteDatabase(db.name);
        });
        console.log('✅ IndexedDB limpiado');
      });
    }
    
    // Paso 5: Forzar limpieza de cookies relacionadas
    console.log('🗑️ Limpiando cookies...');
    document.cookie.split(";").forEach(cookie => {
      const eqPos = cookie.indexOf("=");
      const name = eqPos > -1 ? cookie.substr(0, eqPos) : cookie;
      if (name.includes('gestion') || name.includes('document') || name.includes('admin')) {
        document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
      }
    });
    
    console.log('✅ Todos los almacenamientos limpiados');
    
    // Paso 6: Mostrar mensaje de emergencia
    const emergencyMessage = document.createElement('div');
    emergencyMessage.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.9);
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 99999;
      font-family: Arial, sans-serif;
    `;
    emergencyMessage.innerHTML = `
      <div style="text-align: center; padding: 40px;">
        <div style="font-size: 48px; margin-bottom: 20px;">🚨</div>
        <div style="font-size: 24px; font-weight: bold; margin-bottom: 20px;">LIMPIEZA DE EMERGENCIA</div>
        <div style="font-size: 16px; margin-bottom: 30px;">Todos los datos han sido eliminados</div>
        <div style="font-size: 14px; opacity: 0.8;">La aplicación se reiniciará completamente vacía en 3 segundos...</div>
      </div>
    `;
    document.body.appendChild(emergencyMessage);
    
    // Paso 7: Forzar reinicio completo después de 3 segundos
    setTimeout(() => {
      // Forzar redirección a la misma página con timestamp para evitar caché
      window.location.href = window.location.origin + window.location.pathname + '?emergency=' + Date.now() + '&clean=true';
    }, 3000);
    
    return true;
  } catch (error) {
    console.error('❌ Error en limpieza de emergencia:', error);
    alert('Error en limpieza de emergencia: ' + error.message);
    return false;
  }
};

// Función para verificar si hay datos residuales
export const checkResidualData = () => {
  console.log('🔍 Verificando datos residuales...');
  
  const issues = [];
  
  // Verificar localStorage
  if (localStorage.length > 0) {
    issues.push(`LocalStorage tiene ${localStorage.length} elementos`);
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.includes('gestion') || key.includes('document') || key.includes('admin')) {
        issues.push(`  - ${key}: ${localStorage.getItem(key)?.substring(0, 50)}...`);
      }
    }
  }
  
  // Verificar sessionStorage
  if (sessionStorage.length > 0) {
    issues.push(`SessionStorage tiene ${sessionStorage.length} elementos`);
  }
  
  // Verificar caché
  if ('caches' in window) {
    caches.keys().then(names => {
      if (names.length > 0) {
        issues.push(`Caché tiene ${names.length} elementos`);
        names.forEach(name => issues.push(`  - ${name}`));
      }
    });
  }
  
  if (issues.length === 0) {
    console.log('✅ No hay datos residuales detectados');
    return true;
  } else {
    console.warn('⚠️ Datos residuales detectados:');
    issues.forEach(issue => console.warn('  ', issue));
    return false;
  }
};

// Función de reinicio forzado
export const forceRestart = () => {
  console.log('🔄 REINICIO FORZADO DEL SISTEMA');
  
  // Limpiar todo
  emergencyClean();
};

// Agregar funciones globales
if (typeof window !== 'undefined') {
  window.emergencyClean = emergencyClean;
  window.checkResidualData = checkResidualData;
  window.forceRestart = forceRestart;
  
  console.log('🚨 FUNCIONES DE EMERGENCIA DISPONIBLES:');
  console.log('  emergencyClean() - Limpieza de emergencia completa');
  console.log('  checkResidualData() - Verificar datos residuales');
  console.log('  forceRestart() - Reinicio forzado del sistema');
}
