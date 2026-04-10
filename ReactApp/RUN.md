# 🚀 Ejecutar la Aplicación React

## 📋 Pasos para Iniciar la Aplicación

### 1. Navegar al Directorio
```bash
cd "c:\Users\ferna\CascadeProjects\gestion_documental\programa 1\ReactApp"
```

### 2. Instalar Dependencias
```bash
npm install
```

### 3. Iniciar Servidor de Desarrollo
```bash
npm run dev
```

### 4. Abrir en el Navegador
La aplicación estará disponible en: **http://localhost:3000**

## 🎨 Características Actualizadas

### ✅ StatsBar Dinámico
- **Componente StatsBar** actualizado para ser completamente dinámico
- **Filtrado por status:** Total, Borradores, Aprobados, Archivados
- **Actualización en tiempo real** cuando cambian los documentos
- **Iconos modernos** de Lucide React
- **Colores diferenciados** por cada estado

### ✅ Datos de Ejemplo Mejorados
- **Status añadidos** a cada documento
- **1 documento en estado "borrador"** (Informe de actividades)
- **1 documento en estado "aprobado"** (En)
- **Filtrado automático** en el dashboard

### ✅ Diseño Mejorado
- **Secciones bien definidas** con títulos descriptivos
- **Layout profesional** y organizado
- **Espaciado consistente** entre elementos
- **Jerarquía visual** clara

## 📱 Funcionalidades

### Dashboard Dinámico
- **Total:** Muestra el conteo total de documentos
- **Borradores:** Filtra documentos con status "borrador"
- **Aprobados:** Filtra documentos con status "aprobado"  
- **Archivados:** Filtra documentos con status "archivado"

### Tabla de Documentos
- **Muestra todos los documentos** con su información completa
- **Badges de soporte:** Físico (azul) o Electrónico (verde)
- **Botones de acción:** Editar y Eliminar por cada fila
- **Fechas formateadas** en español (dd MMM yyyy)

### Interacciones
- **Editar:** Alerta con información del documento seleccionado
- **Eliminar:** Confirmación antes de eliminar el documento
- **Actualización automática** del dashboard al eliminar

## 🎯 Resultado Esperado

Al ejecutar la aplicación, verás:

1. **Header** con información de usuario y oficina
2. **Dashboard dinámico** con conteos actualizados
3. **Barra de búsqueda** y botones de acción
4. **Tabla completa** con los datos de ejemplo
5. **Interacciones funcionales** para probar el CRUD

## 🔧 Personalización

Para modificar los datos:

```javascript
// En src/App.jsx
const sampleDocuments = [
  {
    id: 1,
    nombre_unidad_documental: "Tu documento",
    status: "borrador", // o "aprobado" o "archivado"
    // ... otras propiedades
  }
];
```

Para conectar con una API real:

```javascript
// Reemplazar los datos de ejemplo con una llamada a API
useEffect(() => {
  fetch('/api/documentos')
    .then(response => response.json())
    .then(data => {
      setDocuments(data);
      setIsLoading(false);
    });
}, []);
```

## 📦 Build y Producción

```bash
# Build para producción
npm run build

# Preview del build
npm run preview
```

**¡La aplicación está completamente funcional y lista para usar!** 🎉
