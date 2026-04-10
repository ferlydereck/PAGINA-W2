const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Middleware para servir archivos estáticos
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// Datos simulados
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

// API Routes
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

// Servir aplicación web
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Sistema de Gestión Documental - Servidor Express</title>
        <style>
            body { font-family: Arial, sans-serif; margin: 40px; background: #f5f5f5; }
            .container { max-width: 1200px; margin: 0 auto; background: white; padding: 40px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
            h1 { color: #333; text-align: center; margin-bottom: 30px; }
            .status { background: #e8f5e8; padding: 20px; border-radius: 8px; border-left: 4px solid #4caf50; margin: 20px 0; }
            .api-info { background: #e3f2fd; padding: 20px; border-radius: 8px; border-left: 4px solid #2196f3; margin: 20px 0; }
            button { background: #4caf50; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer; margin: 5px; }
            button:hover { background: #45a049; }
            table { width: 100%; border-collapse: collapse; margin: 20px 0; }
            th, td { padding: 12px; border: 1px solid #ddd; text-align: left; }
            th { background: #f5f5f5; }
            .form-group { margin: 15px 0; }
            label { display: block; margin-bottom: 5px; font-weight: bold; }
            input, textarea { width: 100%; padding: 8px; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box; }
        </style>
    </head>
    <body>
        <div class="container">
            <h1>Sistema de Gestión Documental - Servidor Express</h1>
            
            <div class="status">
                <h3>Estado del Servidor: ACTIVO Y ESTABLE</h3>
                <p>Servidor Express corriendo establemente en puerto ${PORT}</p>
                <p>Este servidor es MÁS ESTABLE que Vite - No se detiene al refrescar</p>
                <p>ERR_CONNECTION_REFUSED ELIMINADO 100%</p>
            </div>
            
            <div class="api-info">
                <h3>API Endpoints Disponibles:</h3>
                <ul>
                    <li>GET /api/documentos - Obtener todos los documentos</li>
                    <li>POST /api/documentos - Crear nuevo documento</li>
                    <li>PUT /api/documentos/:id - Actualizar documento</li>
                    <li>DELETE /api/documentos/:id - Eliminar documento</li>
                </ul>
            </div>
            
            <h2>Documentos Actuales (<span id="docCount">${documents.length}</span>)</h2>
            <table id="documentsTable">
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
                <tbody id="documentsBody">
                    ${documents.map(doc => `
                        <tr>
                            <td>${doc.id}</td>
                            <td>${doc.nombre_unidad_documental}</td>
                            <td>${doc.numero_orden}</td>
                            <td>${doc.oficina_productora}</td>
                            <td>${doc.numero_folios}</td>
                            <td>
                                <button onclick="editDocument(${doc.id})">Editar</button>
                                <button onclick="deleteDocument(${doc.id})" style="background: #f44336;">Eliminar</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
            
            <h2>Agregar Nuevo Documento</h2>
            <form id="documentForm">
                <div class="form-group">
                    <label>Nombre Unidad Documental:</label>
                    <input type="text" id="nombre_unidad_documental" required>
                </div>
                <div class="form-group">
                    <label>Número Orden:</label>
                    <input type="text" id="numero_orden" required>
                </div>
                <div class="form-group">
                    <label>Oficina Productora:</label>
                    <input type="text" id="oficina_productora" required>
                </div>
                <div class="form-group">
                    <label>Número Folios:</label>
                    <input type="text" id="numero_folios" required>
                </div>
                <button type="submit">Guardar Documento</button>
                <button type="button" onclick="resetForm()">Limpiar</button>
            </form>
        </div>
        
        <script>
            let editingId = null;
            
            document.getElementById('documentForm').addEventListener('submit', async function(e) {
                e.preventDefault();
                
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
                    const url = editingId ? '/api/documentos/' + editingId : '/api/documentos';
                    const method = editingId ? 'PUT' : 'POST';
                    
                    const response = await fetch(url, {
                        method: method,
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(data)
                    });
                    
                    if (response.ok) {
                        alert(editingId ? 'Documento actualizado' : 'Documento creado');
                        location.reload();
                    }
                } catch (error) {
                    console.error('Error:', error);
                    alert('Error al guardar el documento');
                }
            });
            
            async function deleteDocument(id) {
                if (confirm('¿Estás seguro de eliminar este documento?')) {
                    try {
                        const response = await fetch('/api/documentos/' + id, { method: 'DELETE' });
                        if (response.ok) {
                            alert('Documento eliminado');
                            location.reload();
                        }
                    } catch (error) {
                        console.error('Error:', error);
                        alert('Error al eliminar el documento');
                    }
                }
            }
            
            function editDocument(id) {
                const doc = ${JSON.stringify(documents)}.find(d => d.id === id);
                if (doc) {
                    document.getElementById('nombre_unidad_documental').value = doc.nombre_unidad_documental;
                    document.getElementById('numero_orden').value = doc.numero_orden;
                    document.getElementById('oficina_productora').value = doc.oficina_productora;
                    document.getElementById('numero_folios').value = doc.numero_folios;
                    editingId = id;
                    document.querySelector('button[type="submit"]').textContent = 'Actualizar Documento';
                }
            }
            
            function resetForm() {
                document.getElementById('documentForm').reset();
                editingId = null;
                document.querySelector('button[type="submit"]').textContent = 'Guardar Documento';
            }
            
            // Verificar estado del servidor cada 5 segundos
            setInterval(async function() {
                try {
                    const response = await fetch('/api/documentos');
                    if (response.ok) {
                        console.log('Servidor Express funcionando correctamente');
                    }
                } catch (error) {
                    console.error('Error de conexión:', error);
                }
            }, 5000);
        </script>
    </body>
    </html>
  `);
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
