# Configuración de Base de Datos SQL

## Pasos para configurar la base de datos:

### 1. Instalar SQL Server
- Asegúrate de tener SQL Server instalado (puede ser SQL Server Express)
- Descárgalo desde: https://www.microsoft.com/sql-server/sql-server-downloads

### 2. Crear la base de datos
Ejecuta el script `CreateDatabase.sql` en SQL Server Management Studio:

```sql
-- Puedes ejecutarlo directamente en SSMS o usando sqlcmd
sqlcmd -S localhost -E -i CreateDatabase.sql
```

### 3. Verificar la conexión
La aplicación usará la siguiente cadena de conexión:
```
Server=LOCALHOST;Database=GestionDocumental;Trusted_Connection=true;TrustServerCertificate=true;
```

### 4. Probar la aplicación
- Ejecuta la aplicación Windows Forms
- El sistema debería conectar automáticamente a la base de datos SQL
- Prueba crear un nuevo documento para verificar que se guarde en SQL

## Estructura de la Base de Datos

La tabla `Documentos` contiene todos los campos del formulario:
- **ID**: Identificador único (auto-incremental)
- **EntidadRemitente**: Entidad que remite el documento
- **EntidadProductora**: Entidad que produce el documento
- **UnidadAdministrativa**: Unidad administrativa
- **OficinaProductora**: Oficina productora
- **NombreUnidadDocumental**: Nombre de la unidad documental
- **Estado**: Estado del documento (Borrador, Aprobado, Archivado)
- **Fechas**: Fecha inicial, fecha final, fecha de creación, etc.
- **Soportes**: Soporte físico y electrónico
- **Ubicación**: Caja, carpeta, tomo, bodega, estante, entrepaño
- **Usuarios**: Usuario que crea y actualiza

## Funcionalidades Implementadas

### 1. Botón "Base de Datos"
- Ubicado en el menú principal
- Exporta toda la base de datos a formato Excel
- Incluye hoja de resumen con estadísticas
- Nombre de archivo: `BaseDeDatos_GestionDocumental_YYYYMMDD_HHMMSS.xlsx`

### 2. Conexión SQL
- Todos los formularios ahora se conectan a SQL Server
- Creación, edición y eliminación de documentos
- Búsqueda y filtrado de documentos
- Dashboard con estadísticas en tiempo real

### 3. Exportación Completa
- Exporta todos los campos de la base de datos
- Incluye hoja de resumen con:
  - Total de documentos
  - Documentos por estado
  - Fecha y usuario de exportación

## Solución de Problemas

### Error de conexión
- Verifica que SQL Server esté corriendo
- Confirma el nombre del servidor (localhost, SQLEXPRESS, etc.)
- Revisa que Windows Authentication esté habilitado

### Base de datos no existe
- Ejecuta el script CreateDatabase.sql
- Verifica que la base de datos "GestionDocumental" exista

### Permisos
- Asegúrate de tener permisos de lectura/escritura en la base de datos
- El usuario de Windows debe tener acceso a SQL Server
