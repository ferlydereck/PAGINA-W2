import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import StatsBar from "./StatsBar";
import DocumentTable, { Document } from "./DocumentTable";
import DocumentForm from "./DocumentForm";
import { base44 } from "@/api/base44Client";

type DocumentEntry = Document & {
  [key: string]: any;
};

export default function Dashboard() {
  const [documents, setDocuments] = useState<DocumentEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showDocumentForm, setShowDocumentForm] = useState(false);
  const [editingDocument, setEditingDocument] = useState<any>(null);

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    setIsLoading(true);
    try {
      const docs = await base44.entities.Document.getAll();
      setDocuments(docs as DocumentEntry[]);
    } catch (error) {
      console.error("Error loading documents:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (document: DocumentEntry) => {
    setEditingDocument(document);
    setShowDocumentForm(true);
  };

  const handleDelete = async (document: DocumentEntry) => {
    if (window.confirm("¿Estás seguro de que quieres eliminar este documento?")) {
      try {
        await base44.entities.Document.delete(document.id);
        setDocuments(documents.filter((doc) => doc.id !== document.id));
      } catch (error) {
        console.error("Error deleting document:", error);
      }
    }
  };

  const handleSaveDocument = async (documentData: Record<string, unknown>) => {
    try {
      if (editingDocument) {
        await base44.entities.Document.update(editingDocument.id as string | number, documentData);
        setDocuments(documents.map((doc) =>
          doc.id === editingDocument.id ? { ...doc, ...documentData } : doc
        ));
      } else {
        const newDoc = await base44.entities.Document.create(documentData);
        setDocuments([...documents, newDoc as DocumentEntry]);
      }
      setShowDocumentForm(false);
      setEditingDocument(null);
    } catch (error) {
      console.error("Error saving document:", error);
    }
  };

  const handlePrintFUID = async () => {
    try {
      const response = await fetch('http://localhost:5150/api/documents/fuid', {
        method: 'GET',
      });
      if (!response.ok) {
        throw new Error('Failed to generate FUID');
      }
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'FUID.csv';
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
      document.body.removeChild(a);
    } catch (error) {
      console.error("Error generating FUID:", error);
      alert("Error al generar el archivo FUID");
    }
  };


  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Sistema de Gestión Documental</h1>
            <p className="text-gray-600 mt-2">
              Gestiona la radicación, transferencia y almacenamiento de correspondencia.
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handlePrintFUID}>Imprimir FUID</Button>
            <Button onClick={() => setShowDocumentForm(true)}>Nuevo Documento</Button>
          </div>
        </div>

        <StatsBar documents={documents} />

        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <DocumentTable
            documents={documents}
            isLoading={isLoading}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </div>

        {showDocumentForm && (
          <DocumentForm
            open={showDocumentForm}
            document={editingDocument ?? undefined}
            onSaved={() => {
              loadDocuments();
              setShowDocumentForm(false);
              setEditingDocument(null);
            }}
            onClose={() => {
              setShowDocumentForm(false);
              setEditingDocument(null);
            }}
          />
        )}
      </div>
    </div>
  );
}