// Script para limpiar localStorage y empezar desde cero
export const clearAllData = () => {
  console.log('🧹 LIMPIANDO TODOS LOS DATOS - EMPEZANDO DESDE CERO');
  
  try {
    // Limpiar todos los datos del localStorage relacionados con la aplicación
    console.log('🗑️ Eliminando datos de localStorage...');
    
    // Lista de todas las claves que podrían existir
    const keysToRemove = [
      'gestion_documental_docs',
      'gestion_documental_users',
      'gestion_documental_config',
      'gestion_documental_series',
      'gestion_documental_transferencias',
      'gestion_documental_historial',
      'react-admin-settings',
      'react-admin-theme',
      'react-admin-locale',
      'react-admin-user',
      'react-admin-permissions',
      'persist:root',
      'persist:admin',
      'persist:auth',
      'persist:config',
      'last_fetch',
      'documents_cache',
      'api_cache',
      'user_session'
    ];
    
    // Eliminar cada clave si existe
    keysToRemove.forEach(key => {
      if (localStorage.getItem(key)) {
        console.log(`🗑️ Eliminando: ${key}`);
        localStorage.removeItem(key);
      }
    });
    
    // Limpiar sessionStorage también
    console.log('🗑️ Limpiando sessionStorage...');
    sessionStorage.clear();
    
    // Limpiar cualquier otro dato que pueda existir
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && (key.includes('gestion') || key.includes('document') || key.includes('admin') || key.includes('react') || key.includes('cache') || key.includes('fetch'))) {
        console.log(`🗑️ Eliminando dato adicional: ${key}`);
        localStorage.removeItem(key);
      }
    }
    
    // Forzar limpieza de caché del navegador
    console.log('🗑️ Limpiando caché del navegador...');
    if ('caches' in window) {
      caches.keys().then(names => {
        names.forEach(name => {
          console.log(`🗑️ Eliminando caché: ${name}`);
          caches.delete(name);
        });
      });
    }
    
    console.log('✅ Todos los datos locales eliminados');
    console.log('🔄 Forzando recarga completa de la aplicación...');
    console.log('📊 La aplicación se recargará y leerá desde la base de datos vacía');
    
    // Mostrar mensaje de confirmación
    const message = document.createElement('div');
    message.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: #10b981;
      color: white;
      padding: 20px;
      border-radius: 8px;
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.3);
      z-index: 9999;
      text-align: center;
      font-size: 16px;
      max-width: 400px;
    `;
    message.innerHTML = `
      <div style="font-size: 24px; margin-bottom: 10px;">✅</div>
      <div style="font-weight: bold; margin-bottom: 10px;">DATOS LIMPIADOS</div>
      <div style="font-size: 14px;">La aplicación se recargará completamente vacía</div>
      <div style="font-size: 12px; margin-top: 10px;">Cargando desde base de datos vacía...</div>
    `;
    document.body.appendChild(message);
    
    // Recargar la página después de un breve retraso para mostrar el mensaje
    setTimeout(() => {
      // Forzar recarga completa (sin caché)
      window.location.reload(true);
    }, 2000);
    
    return true;
  } catch (error) {
    console.error('❌ Error al limpiar datos:', error);
    alert('Error al limpiar datos locales: ' + error.message);
    return false;
  }
};

// Función para limpiar solo datos locales (sin recargar)
export const clearLocalDataOnly = () => {
  console.log('🧹 LIMPIANDO SOLO DATOS LOCALES...');
  
  try {
    // Limpiar localStorage
    const keysToRemove = [
      'gestion_documental_docs',
      'gestion_documental_users',
      'gestion_documental_config',
      'persist:root',
      'persist:admin',
      'last_fetch',
      'documents_cache',
      'api_cache'
    ];
    
    keysToRemove.forEach(key => {
      if (localStorage.getItem(key)) {
        localStorage.removeItem(key);
      }
    });
    
    sessionStorage.clear();
    
    console.log('✅ Datos locales limpiados');
    return true;
  } catch (error) {
    console.error('❌ Error al limpiar datos locales:', error);
    return false;
  }
};

// Función para verificar que no queden datos
export const verifyCleanState = () => {
  console.log('🔍 Verificando estado limpio...');
  
  const remainingData = [];
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key && (key.includes('gestion') || key.includes('document') || key.includes('admin') || key.includes('react'))) {
      remainingData.push(key);
    }
  }
  
  if (remainingData.length === 0) {
    console.log('✅ Estado verificado: completamente limpio');
    return true;
  } else {
    console.log('⚠️ Datos restantes:', remainingData);
    return false;
  }
};

// Función para mostrar estado actual
export const showCurrentState = () => {
  console.log('📊 ESTADO ACTUAL DE DATOS:');
  
  const allData = {};
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    if (key) {
      allData[key] = localStorage.getItem(key);
    }
  }
  
  console.log('LocalStorage:', allData);
  console.log('SessionStorage:', sessionStorage);
  
  return allData;
};

// Función forzada para limpiar y recargar
export const forceCleanAndReload = () => {
  console.log('🔥 LIMPIEZA FORZADA Y RECARGA COMPLETA');
  
  // Limpiar todo
  clearLocalDataOnly();
  
  // Limpiar caché del navegador
  if ('caches' in window) {
    caches.keys().then(names => {
      Promise.all(names.map(name => caches.delete(name))).then(() => {
        console.log('✅ Caché eliminada, recargando...');
        // Recargar con timestamp para evitar caché
        window.location.href = window.location.href + '?clean=' + Date.now();
      });
    });
  } else {
    // Si no hay soporte para caché, recargar directamente
    window.location.href = window.location.href + '?clean=' + Date.now();
  }
};

// Auto-ejecutar si se llama directamente
if (typeof window !== 'undefined') {
  // Agregar funciones globales para acceso desde la consola
  window.clearAllAppData = clearAllData;
  window.clearLocalDataOnly = clearLocalDataOnly;
  window.verifyCleanState = verifyCleanState;
  window.showCurrentState = showCurrentState;
  window.forceCleanAndReload = forceCleanAndReload;
  
  console.log('🔧 Funciones de limpieza disponibles:');
  console.log('  clearAllAppData() - Limpiar todo y recargar');
  console.log('  clearLocalDataOnly() - Limpiar solo datos locales');
  console.log('  verifyCleanState() - Verificar estado limpio');
  console.log('  showCurrentState() - Mostrar estado actual');
  console.log('  forceCleanAndReload() - Limpieza forzada y recarga');
}
