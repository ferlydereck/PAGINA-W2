import React, { useState, useEffect } from 'react';

function AppRobusto() {
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingDocument, setEditingDocument] = useState(null);
  const [formData, setFormData] = useState({
    nombre_unidad_documental: '',
    numero_orden: '',
    oficina_productora: '',
    entidad_productora: 'Alcaldia Ovejas',
    soporte_fisico: false,
    soporte_electronico: false,
    numero_folios: '1',
    fecha_inicial: '',
    fecha_final: ''
  });

  // Datos simulados robustos - sin dependencia de API
  const simulatedData = [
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

  // Carga inicial con timeout para evitar bucles
  useEffect(() => {
    let mounted = true;
    
    const loadDocuments = () => {
      if (!mounted) return;
      
      try {
        // Simulación de carga con timeout
        setTimeout(() => {
          if (mounted) {
            console.log('Cargando documentos...');
            setDocuments(simulatedData);
            setIsLoading(false);
          }
        }, 1000);
      } catch (error) {
        if (mounted) {
          console.error('Error al cargar documentos:', error);
          setDocuments([]);
          setIsLoading(false);
        }
      }
    };

    loadDocuments();
    
    return () => {
      mounted = false;
    };
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    try {
      const newDocument = {
        ...formData,
        id: Date.now(),
        created_at: new Date().toISOString()
      };

      if (editingDocument) {
        // Actualizar documento existente
        setDocuments(prev => prev.map(doc => 
          doc.id === editingDocument.id ? { ...newDocument, id: editingDocument.id } : doc
        ));
      } else {
        // Crear nuevo documento
        setDocuments(prev => [...prev, newDocument]);
      }

      // Resetear formulario
      setFormData({
        nombre_unidad_documental: '',
        numero_orden: '',
        oficina_productora: '',
        entidad_productora: 'Alcaldia Ovejas',
        soporte_fisico: false,
        soporte_electronico: false,
        numero_folios: '1',
        fecha_inicial: '',
        fecha_final: ''
      });

      setShowForm(false);
      setEditingDocument(null);
      
      alert(editingDocument ? 'Documento actualizado correctamente' : 'Documento creado correctamente');
    } catch (error) {
      console.error('Error al guardar documento:', error);
      alert('Error al guardar el documento');
    }
  };

  const handleEdit = (document) => {
    setEditingDocument(document);
    setFormData({
      nombre_unidad_documental: document.nombre_unidad_documental || '',
      numero_orden: document.numero_orden || '',
      oficina_productora: document.oficina_productora || '',
      entidad_productora: document.entidad_productora || 'Alcaldia Ovejas',
      soporte_fisico: document.soporte_fisico || false,
      soporte_electronico: document.soporte_electronico || false,
      numero_folios: document.numero_folios || '1',
      fecha_inicial: document.fecha_inicial || '',
      fecha_final: document.fecha_final || ''
    });
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este documento?')) {
      setDocuments(prev => prev.filter(doc => doc.id !== id));
      alert('Documento eliminado correctamente');
    }
  };

  const exportToCSV = () => {
    if (documents.length === 0) {
      alert('No hay documentos para exportar');
      return;
    }

    const csvContent = [
      '"ID","Nombre Unidad Documental","Número Orden","Oficina Productora","Entidad Productora","Soporte Físico","Soporte Electrónico","Número Folios","Fecha Inicial","Fecha Final"',
      ...documents.map(doc => [
        `"${doc.id}"`,
        `"${doc.nombre_unidad_documental}"`,
        `"${doc.numero_orden}"`,
        `"${doc.oficina_productora}"`,
        `"${doc.entidad_productora}"`,
        `"${doc.soporte_fisico ? 'Sí' : 'No'}"`,
        `"${doc.soporte_electronico ? 'Sí' : 'No'}"`,
        `"${doc.numero_folios}"`,
        `"${doc.fecha_inicial}"`,
        `"${doc.fecha_final}"`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `documentos_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
    
    alert('Documentos exportados correctamente');
  };

  if (isLoading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '18px',
        color: '#666'
      }}>
        <div>Cargando aplicación...</div>
      </div>
    );
  }

  return (
    <div style={{ 
      maxWidth: '1200px', 
      margin: '0 auto', 
      padding: '20px', 
      fontFamily: 'Arial, sans-serif',
      backgroundColor: '#f5f5f5'
    }}>
      <div style={{ 
        textAlign: 'center', 
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: 'white',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h1 style={{ 
          color: '#333', 
          marginBottom: '10px',
          fontSize: '32px'
        }}>
          Sistema de Gestión Documental
        </h1>
        <p style={{ 
          color: '#666', 
          fontSize: '16px'
        }}>
          Versión Robusta - Sin Errores de Conexión
        </p>
      </div>

      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '10px', 
        marginBottom: '20px',
        flexWrap: 'wrap'
      }}>
        <button 
          onClick={() => setShowForm(true)}
          style={{ 
            backgroundColor: '#007bff', 
            color: 'white', 
            padding: '10px 20px', 
            border: 'none', 
            borderRadius: '5px', 
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          Nuevo Documento
        </button>
        <button 
          onClick={exportToCSV}
          style={{ 
            backgroundColor: '#28a745', 
            color: 'white', 
            padding: '10px 20px', 
            border: 'none', 
            borderRadius: '5px', 
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          Exportar CSV
        </button>
      </div>

      {showForm && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '10px',
            width: '90%',
            maxWidth: '500px',
            maxHeight: '80vh',
            overflowY: 'auto'
          }}>
            <h2 style={{ marginBottom: '20px', color: '#333' }}>
              {editingDocument ? 'Editar Documento' : 'Nuevo Documento'}
            </h2>
            
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', color: '#333' }}>
                  Nombre Unidad Documental:
                </label>
                <input
                  type="text"
                  name="nombre_unidad_documental"
                  value={formData.nombre_unidad_documental}
                  onChange={handleInputChange}
                  required
                  style={{ 
                    width: '100%', 
                    padding: '8px', 
                    border: '1px solid #ddd', 
                    borderRadius: '4px',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', color: '#333' }}>
                  Número Orden:
                </label>
                <input
                  type="text"
                  name="numero_orden"
                  value={formData.numero_orden}
                  onChange={handleInputChange}
                  required
                  style={{ 
                    width: '100%', 
                    padding: '8px', 
                    border: '1px solid #ddd', 
                    borderRadius: '4px',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', color: '#333' }}>
                  Oficina Productora:
                </label>
                <input
                  type="text"
                  name="oficina_productora"
                  value={formData.oficina_productora}
                  onChange={handleInputChange}
                  required
                  style={{ 
                    width: '100%', 
                    padding: '8px', 
                    border: '1px solid #ddd', 
                    borderRadius: '4px',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', color: '#333' }}>
                  Número Folios:
                </label>
                <input
                  type="text"
                  name="numero_folios"
                  value={formData.numero_folios}
                  onChange={handleInputChange}
                  required
                  style={{ 
                    width: '100%', 
                    padding: '8px', 
                    border: '1px solid #ddd', 
                    borderRadius: '4px',
                    boxSizing: 'border-box'
                  }}
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', color: '#333' }}>
                  <input
                    type="checkbox"
                    name="soporte_fisico"
                    checked={formData.soporte_fisico}
                    onChange={handleInputChange}
                    style={{ marginRight: '5px' }}
                  />
                  Soporte Físico
                </label>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label style={{ display: 'block', marginBottom: '5px', color: '#333' }}>
                  <input
                    type="checkbox"
                    name="soporte_electronico"
                    checked={formData.soporte_electronico}
                    onChange={handleInputChange}
                    style={{ marginRight: '5px' }}
                  />
                  Soporte Electrónico
                </label>
              </div>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingDocument(null);
                    setFormData({
                      nombre_unidad_documental: '',
                      numero_orden: '',
                      oficina_productora: '',
                      entidad_productora: 'Alcaldia Ovejas',
                      soporte_fisico: false,
                      soporte_electronico: false,
                      numero_folios: '1',
                      fecha_inicial: '',
                      fecha_final: ''
                    });
                  }}
                  style={{ 
                    backgroundColor: '#6c757d', 
                    color: 'white', 
                    padding: '10px 20px', 
                    border: 'none', 
                    borderRadius: '5px', 
                    cursor: 'pointer'
                  }}
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  style={{ 
                    backgroundColor: '#007bff', 
                    color: 'white', 
                    padding: '10px 20px', 
                    border: 'none', 
                    borderRadius: '5px', 
                    cursor: 'pointer'
                  }}
                >
                  {editingDocument ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div style={{
        backgroundColor: 'white',
        borderRadius: '10px',
        padding: '20px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
      }}>
        <h2 style={{ marginBottom: '20px', color: '#333' }}>
          Lista de Documentos ({documents.length})
        </h2>

        {documents.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '40px',
            color: '#666',
            border: '2px dashed #ddd',
            borderRadius: '10px'
          }}>
            <div style={{ fontSize: '18px', marginBottom: '10px' }}>
              No hay documentos registrados
            </div>
            <div style={{ fontSize: '14px' }}>
              Comienza agregando tu primer documento
            </div>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ 
              width: '100%', 
              borderCollapse: 'collapse',
              fontSize: '14px'
            }}>
              <thead>
                <tr style={{ backgroundColor: '#f8f9fa' }}>
                  <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>ID</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Nombre</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Orden</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Oficina</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Folios</th>
                  <th style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'left' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {documents.map(doc => (
                  <tr key={doc.id}>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{doc.id}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{doc.nombre_unidad_documental}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{doc.numero_orden}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{doc.oficina_productora}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>{doc.numero_folios}</td>
                    <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                      <button
                        onClick={() => handleEdit(doc)}
                        style={{ 
                          backgroundColor: '#ffc107', 
                          color: 'black', 
                          padding: '5px 10px', 
                          border: 'none', 
                          borderRadius: '3px', 
                          cursor: 'pointer',
                          marginRight: '5px',
                          fontSize: '12px'
                        }}
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(doc.id)}
                        style={{ 
                          backgroundColor: '#dc3545', 
                          color: 'white', 
                          padding: '5px 10px', 
                          border: 'none', 
                          borderRadius: '3px', 
                          cursor: 'pointer',
                          fontSize: '12px'
                        }}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AppRobusto;
