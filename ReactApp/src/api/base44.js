// Mock API para simular base44
export const base44 = {
  entities: {
    Document: {
      async create(document) {
        console.log('Creando documento:', document);
        // Simular delay de red
        await new Promise(resolve => setTimeout(resolve, 1000));
        return { id: Date.now(), ...document };
      },
      async update(id, document) {
        console.log('Actualizando documento:', id, document);
        await new Promise(resolve => setTimeout(resolve, 1000));
        return { id, ...document };
      },
      async delete(id) {
        console.log('Eliminando documento:', id);
        await new Promise(resolve => setTimeout(resolve, 1000));
        return true;
      },
      async getAll() {
        console.log('Obteniendo todos los documentos');
        await new Promise(resolve => setTimeout(resolve, 500));
        return [];
      }
    }
  }
};
