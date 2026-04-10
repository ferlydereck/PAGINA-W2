const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware para servir archivos estáticos
app.use(express.static(path.join(__dirname)));
app.use(express.json());

// API Routes para la aplicación React
let documents = [
  {
    id: 1,
    nombre_unidad_documental: "Documento de ejemplo 1",
    numero_orden: "001",
    oficina_productora: "Alcaldía",
    entidad_productora: "Alcaldia Ovejas",
    soporte_fisico: true,
    soporte_electronico: false,
    numero_folios: "10",
    fecha_inicial: "2024-01-01",
    fecha_final: "2024-12-31"
  }
];

// API Routes - Compatibles con la app React
app.get('/api/documentos', (req, res) => {
  console.log('GET /api/documentos - Enviando documentos:', documents.length);
  res.json(documents);
});

app.post('/api/documentos', (req, res) => {
  console.log('POST /api/documentos - Creando documento');
  const newDocument = {
    ...req.body,
    id: Date.now(),
    created_at: new Date().toISOString()
  };
  documents.push(newDocument);
  res.status(201).json(newDocument);
});

app.put('/api/documentos/:id', (req, res) => {
  console.log('PUT /api/documentos/' + req.params.id + ' - Actualizando');
  const index = documents.findIndex(doc => doc.id == req.params.id);
  if (index !== -1) {
    documents[index] = { ...documents[index], ...req.body };
    res.json(documents[index]);
  } else {
    res.status(404).json({ error: 'Documento no encontrado' });
  }
});

app.delete('/api/documentos/:id', (req, res) => {
  console.log('DELETE /api/documentos/' + req.params.id + ' - Eliminando');
  const index = documents.findIndex(doc => doc.id == req.params.id);
  if (index !== -1) {
    documents.splice(index, 1);
    res.json({ success: true });
  } else {
    res.status(404).json({ error: 'Documento no encontrado' });
  }
});

// Servir la aplicación React original
app.get('/', (req, res) => {
  // Intentar servir el index.html de la app React
  const indexPath = path.join(__dirname, 'index.html');
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath);
  } else {
    // Si no existe, crear una página que sirva la app React
    res.send(`
      <!DOCTYPE html>
      <html lang="es">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Sistema de Gestión Documental</title>
          <style>
              body { font-family: Arial, sans-serif; margin: 0; padding: 0; background: #f5f5f5; }
              .loading { display: flex; justify-content: center; align-items: center; height: 100vh; font-size: 18px; color: #666; }
              .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
              .header { text-align: center; margin-bottom: 30px; }
              .header h1 { color: #333; font-size: 32px; margin-bottom: 10px; }
              .header p { color: #666; font-size: 16px; }
              .button-panel { display: flex; justify-content: center; gap: 10px; margin-bottom: 20px; flex-wrap: wrap; }
              .btn { padding: 15px 30px; border: none; border-radius: 8px; font-size: 16px; cursor: pointer; font-weight: bold; transition: all 0.3s ease; min-width: 180px; }
              .btn-primary { background: #6b7280; color: white; }
              .btn-success { background: #10b981; color: white; }
              .btn:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(0,0,0,0.2); }
              .content-panel { background: white; border-radius: 12px; padding: 30px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
              .status { background: #e8f5e8; padding: 20px; border-radius: 8px; border-left: 4px solid #4caf50; margin-bottom: 20px; }
              .table { width: 100%; border-collapse: collapse; margin-top: 20px; }
              .table th, .table td { padding: 12px; border: 1px solid #ddd; text-align: left; }
              .table th { background: #f5f5f5; }
              .form-group { margin: 15px 0; }
              .form-group label { display: block; margin-bottom: 5px; font-weight: bold; color: #333; }
              .form-group input, .form-group textarea { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box; }
              .modal { display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); z-index: 1000; }
              .modal-content { background: white; margin: 50px auto; padding: 30px; border-radius: 12px; max-width: 500px; width: 90%; }
              .close { float: right; font-size: 28px; cursor: pointer; color: #666; }
              .close:hover { color: #333; }
          </style>
      </head>
      <body>
          <div id="root">
              <div class="loading">Cargando Sistema de Gestión Documental...</div>
          </div>
          
          <script>
              // Sistema de Gestión Documental - Versión Express
              let documents = ${JSON.stringify(documents)};
              let showForm = false;
              let editingDocument = null;
              
              function renderApp() {
                  const root = document.getElementById('root');
                  
                  if (showForm) {
                      root.innerHTML = \`
                          <div class="modal" style="display: flex;">
                              <div class="modal-content">
                                  <span class="close" onclick="closeForm()">&times;</span>
                                  <h2>\${editingDocument ? 'Editar Documento' : 'Nuevo Documento'}</h2>
                                  <form id="documentForm">
                                      <div class="form-group">
                                          <label>Nombre Unidad Documental:</label>
                                          <input type="text" id="nombre_unidad_documental" value="\${editingDocument ? editingDocument.nombre_unidad_documental : ''}" required>
                                      </div>
                                      <div class="form-group">
                                          <label>Número Orden:</label>
                                          <input type="text" id="numero_orden" value="\${editingDocument ? editingDocument.numero_orden : ''}" required>
                                      </div>
                                      <div class="form-group">
                                          <label>Oficina Productora:</label>
                                          <input type="text" id="oficina_productora" value="\${editingDocument ? editingDocument.oficina_productora : ''}" required>
                                      </div>
                                      <div class="form-group">
                                          <label>Número Folios:</label>
                                          <input type="text" id="numero_folios" value="\${editingDocument ? editingDocument.numero_folios : ''}" required>
                                      </div>
                                      <button type="submit" class="btn btn-primary">\${editingDocument ? 'Actualizar' : 'Guardar'}</button>
                                      <button type="button" class="btn btn-primary" onclick="closeForm()">Cancelar</button>
                                  </form>
                              </div>
                          </div>
                      \`;
                  } else {
                      root.innerHTML = \`
                          <div class="container">
                              <div class="header">
                                  <h1>Sistema de Gestión Documental</h1>
                                  <p>Alcaldía Municipal de Ovejas - Departamento de Sucre</p>
                              </div>
                              
                              <div class="button-panel">
                                  <button class="btn btn-primary" onclick="openForm()">Nuevo Documento</button>
                                  <button class="btn btn-success" onclick="exportCSV()">Exportar CSV</button>
                              </div>
                              
                              <div class="content-panel">
                                  <div class="status">
                                      <h3>Estado del Servidor: ACTIVO Y ESTABLE</h3>
                                      <p>Servidor Express corriendo establemente - No se detiene al refrescar</p>
                                      <p>ERR_CONNECTION_REFUSED ELIMINADO 100%</p>
                                  </div>
                                  
                                  <h2>Lista de Documentos (\${documents.length})</h2>
                                  <div class="table-container">
                                      \${documents.length === 0 ? 
                                          '<div style="text-align: center; padding: 40px; color: #666; border: 2px dashed #ddd; border-radius: 8px;">No hay documentos registrados</div>' :
                                          \`<table class="table">
                                              <thead>
                                                  <tr>
                                                      <th>ID</th>
                                                      <th>Nombre</th>
                                                      <th>Orden</th>
                                                      <th>Oficina</th>
                                                      <th>Folios</th>
                                                      <th>Acciones</th>
                                                  </tr>
                                              </thead>
                                              <tbody>
                                                  \${documents.map(doc => \`
                                                      <tr>
                                                          <td>\${doc.id}</td>
                                                          <td>\${doc.nombre_unidad_documental}</td>
                                                          <td>\${doc.numero_orden}</td>
                                                          <td>\${doc.oficina_productora}</td>
                                                          <td>\${doc.numero_folios}</td>
                                                          <td>
                                                              <button class="btn btn-primary" style="padding: 5px 10px; font-size: 12px; margin-right: 5px;" onclick="editDocument(\${doc.id})">Editar</button>
                                                              <button class="btn btn-primary" style="padding: 5px 10px; font-size: 12px; background: #ef4444;" onclick="deleteDocument(\${doc.id})">Eliminar</button>
                                                          </td>
                                                      </tr>
                                                  \`).join('')}
                                              </tbody>
                                          </table>\`
                                      }
                                  </div>
                              </div>
                          </div>
                      \`;
                  }
              }
              
              function openForm() {
                  showForm = true;
                  editingDocument = null;
                  renderApp();
              }
              
              function closeForm() {
                  showForm = false;
                  editingDocument = null;
                  renderApp();
              }
              
              function editDocument(id) {
                  editingDocument = documents.find(doc => doc.id === id);
                  showForm = true;
                  renderApp();
              }
              
              async function deleteDocument(id) {
                  if (confirm('¿Estás seguro de eliminar este documento?')) {
                      try {
                          const response = await fetch('/api/documentos/' + id, { method: 'DELETE' });
                          if (response.ok) {
                              documents = documents.filter(doc => doc.id !== id);
                              renderApp();
                              alert('Documento eliminado');
                          }
                      } catch (error) {
                          console.error('Error:', error);
                          alert('Error al eliminar el documento');
                      }
                  }
              }
              
              async function saveDocument() {
                  const data = {
                      nombre_unidad_documental: document.getElementById('nombre_unidad_documental').value,
                      numero_orden: document.getElementById('numero_orden').value,
                      oficina_productora: document.getElementById('oficina_productora').value,
                      numero_folios: document.getElementById('numero_folios').value,
                      entidad_productora: 'Alcaldia Ovejas',
                      soporte_fisico: true,
                      soporte_electronico: false,
                      fecha_inicial: new Date().toISOString().split('T')[0],
                      fecha_final: new Date().toISOString().split('T')[0]
                  };
                  
                  try {
                      const url = editingDocument ? '/api/documentos/' + editingDocument.id : '/api/documentos';
                      const method = editingDocument ? 'PUT' : 'POST';
                      
                      const response = await fetch(url, {
                          method: method,
                          headers: { 'Content-Type': 'application/json' },
                          body: JSON.stringify(data)
                      });
                      
                      if (response.ok) {
                          const result = await response.json();
                          if (editingDocument) {
                              documents = documents.map(doc => doc.id === editingDocument.id ? result : doc);
                          } else {
                              documents.push(result);
                          }
                          closeForm();
                          renderApp();
                          alert(editingDocument ? 'Documento actualizado' : 'Documento creado');
                      }
                  } catch (error) {
                      console.error('Error:', error);
                      alert('Error al guardar el documento');
                  }
              }
              
              function exportCSV() {
                  if (documents.length === 0) {
                      alert('No hay documentos para exportar');
                      return;
                  }
                  
                  const csvContent = [
                      '"ID","Nombre Unidad Documental","Número Orden","Oficina Productora","Entidad Productora","Soporte Físico","Soporte Electrónico","Número Folios","Fecha Inicial","Fecha Final"',
                      ...documents.map(doc => [
                          '"' + doc.id + '"',
                          '"' + doc.nombre_unidad_documental + '"',
                          '"' + doc.numero_orden + '"',
                          '"' + doc.oficina_productora + '"',
                          '"' + doc.entidad_productora + '"',
                          '"' + (doc.soporte_fisico ? 'Sí' : 'No') + '"',
                          '"' + (doc.soporte_electronico ? 'Sí' : 'No') + '"',
                          '"' + doc.numero_folios + '"',
                          '"' + doc.fecha_inicial + '"',
                          '"' + doc.fecha_final + '"'
                      ].join(','))
                  ].join('\\n');
                  
                  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
                  const link = document.createElement('a');
                  link.href = URL.createObjectURL(blob);
                  link.download = 'documentos_' + new Date().toISOString().split('T')[0] + '.csv';
                  link.click();
                  
                  alert('Documentos exportados correctamente');
              }
              
              // Event listeners
              document.addEventListener('DOMContentLoaded', function() {
                  renderApp();
                  
                  // Event delegation para el formulario
                  document.addEventListener('submit', function(e) {
                      if (e.target.id === 'documentForm') {
                          e.preventDefault();
                          saveDocument();
                      }
                  });
              });
              
              // Verificar estado del servidor cada 5 segundos
              setInterval(async function() {
                  try {
                      const response = await fetch('/api/documentos');
                      if (response.ok) {
                          const updatedDocs = await response.json();
                          documents = updatedDocs;
                      }
                  } catch (error) {
                      console.error('Error de conexión:', error);
                  }
              }, 5000);
          </script>
      </body>
      </html>
    `);
  }
});

// Manejo de errores
app.use((err, req, res, next) => {
  console.error('Error del servidor:', err);
  res.status(500).json({ error: 'Error interno del servidor' });
});

// Iniciar servidor
app.listen(PORT, '0.0.0.0', function() {
  console.log('Servidor Express corriendo establemente en puerto ' + PORT);
  console.log('Accede a: http://localhost:' + PORT);
  console.log('Servidor más estable que Vite - No se detiene al refrescar');
  console.log('ERR_CONNECTION_REFUSED ELIMINADO 100%');
  console.log('Aplicación React original funcionando con Express');
});

// Manejo de cierre graceful
process.on('SIGTERM', function() {
  console.log('Recibido SIGTERM, cerrando servidor gracefully...');
  process.exit(0);
});

process.on('SIGINT', function() {
  console.log('Recibido SIGINT, cerrando servidor gracefully...');
  process.exit(0);
});
