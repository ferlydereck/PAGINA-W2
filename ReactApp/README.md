# Gestión Documental - React App

Aplicación web de gestión documental desarrollada con React, Vite y Tailwind CSS.

## 🎨 Características

- **Dashboard** con tarjetas de conteo (Total, Borradores, Aprobados, Archivados)
- **Tabla de documentos** con diseño moderno y responsivo
- **Búsqueda** funcional con placeholder
- **Acciones** por documento (Editar, Eliminar)
- **Soporte visual** para documentos físicos y electrónicos
- **Diseño profesional** con Tailwind CSS

## 🚀 Tecnologías

- **React 18** - Framework frontend
- **Vite** - Herramienta de construcción
- **Tailwind CSS** - Framework de estilos
- **Lucide React** - Iconos modernos
- **Date FNS** - Manejo de fechas
- **Class Variance Authority** - Componentes variantes

## 📋 Estructura del Proyecto

```
ReactApp/
├── src/
│   ├── components/
│   │   ├── ui/              # Componentes UI reutilizables
│   │   │   ├── table.jsx
│   │   │   ├── badge.jsx
│   │   │   ├── button.jsx
│   │   │   └── skeleton.jsx
│   │   └── DocumentTable.jsx # Componente principal
│   ├── lib/
│   │   └── utils.js         # Utilidades
│   ├── App.jsx                 # Componente principal
│   ├── main.jsx               # Punto de entrada
│   └── index.css              # Estilos globales
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── index.html
```

## 🛠️ Instalación

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar servidor de desarrollo:**
   ```bash
   npm run dev
   ```

3. **Abrir en navegador:**
   Visita `http://localhost:3000`

## 📱 Funcionalidades

### Dashboard
- 4 tarjetas con conteos en tiempo real
- Colores diferenciados por estado
- Diseño responsivo

### Tabla de Documentos
- Columnas: Unidad Documental, Entidad Productora, Oficina Productora, Serie/Subserie, Soporte, Fecha Inicial, Acciones
- Badges para tipo de soporte (Físico/Electrónico)
- Botones de acción por fila
- Estados de carga (skeletons)

### Interacciones
- **Editar:** Alerta con información del documento
- **Eliminar:** Confirmación antes de eliminar
- **Búsqueda:** Filtro en tiempo real
- **Nuevo:** Placeholder para futura implementación

## 🎨 Diseño

- **Esquema de colores** profesional y consistente
- **Tipografía** clara y legible
- **Iconos** modernos de Lucide
- **Animaciones** sutiles y profesionales
- **Layout** limpio y organizado

## 📸 Datos de Ejemplo

La aplicación incluye datos de ejemplo que muestran:

1. **Informe de actividades** - Alcaldía Ovejas - Técnico Administrativo
2. **En** - Líder de Programa - Desarrollo Económico

## 🔧 Personalización

- **Colores:** Modificar en `tailwind.config.js`
- **Componentes:** Extender en `src/components/ui/`
- **Datos:** Conectar a API real en `App.jsx`
- **Estilos:** Personalizar en `src/index.css`

## 📦 Build

```bash
npm run build
```

Genera archivos optimizados en `dist/`.

## 🌐 Despliegue

```bash
npm run preview
```

Inicia servidor de preview en `http://localhost:4173`.
