import React, { useState, useEffect } from 'react';
import DocumentTable from './components/DocumentTable';
import StatsBar from './components/StatsBar';

// Datos de ejemplo con status
const sampleDocuments = [
  {
    id: 1,
    nombre_unidad_documental: "Informe de actividades",
    entidad_productora: "N° Orden: 2",
    oficina_productora: "Alcaldía Ovejas",
    nombre_serie: "Técnico Administrativo",
    soporte_fisico: true,
    soporte_electronico: false,
    fecha_inicial: "2018-06-19",
    status: "borrador"
  },
  {
    id: 2,
    nombre_unidad_documental: "En",
    entidad_productora: "N° Orden: 1",
    oficina_productora: "-",
    nombre_serie: "Líder de Programa (Desarrollo Económico)",
    soporte_fisico: true,
    soporte_electronico: false,
    fecha_inicial: "2016-06-01",
    status: "aprobado"
  }
];

export default function App() {
  const [documents, setDocuments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simular carga de datos
    setTimeout(() => {
      setDocuments(sampleDocuments);
      setIsLoading(false);
    }, 1500);
  }, []);

  const handleEdit = (doc) => {
    alert(`Editar documento: ${doc.nombre_unidad_documental}`);
  };

  const handleDelete = (doc) => {
    if (window.confirm(`¿Está seguro que desea eliminar "${doc.nombre_unidad_documental}"?`)) {
      setDocuments(documents.filter(d => d.id !== doc.id));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Gestión Documental</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500">Usuario: Admin</span>
              <span className="text-sm text-gray-500">Oficina: Principal</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Dashboard */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">DASHBOARD DOCUMENTAL</h2>
          <StatsBar documents={documents} />
        </section>

        {/* Search and Actions */}
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 flex-1">
              <input
                type="text"
                placeholder="Buscar documentos..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                + Nuevo Documento
              </button>
              <button className="bg-yellow-600 text-white px-4 py-2 rounded-md hover:bg-yellow-700">
                ✏️ Editar documento
              </button>
              <button className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700">
                🖨️ Imprimir FUID
              </button>
            </div>
          </div>
        </div>

        {/* Document Table */}
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Lista de Documentos</h2>
          <DocumentTable 
            documents={documents} 
            isLoading={isLoading}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </section>
      </main>
    </div>
  );
}
