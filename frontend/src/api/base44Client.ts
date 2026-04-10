const API_BASE_URL = 'http://localhost:5150/api';

export const base44 = {
  auth: {
    logout: async () => {
      console.log("base44 auth.logout called");
    },
  },
  entities: {
    Document: {
      getAll: async () => {
        const response = await fetch(`${API_BASE_URL}/documents`);
        if (!response.ok) {
          throw new Error('Failed to fetch documents');
        }
        return response.json();
      },
      create: async (data: Record<string, unknown>) => {
        const response = await fetch(`${API_BASE_URL}/documents`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        });
        if (!response.ok) {
          throw new Error('Failed to create document');
        }
        return response.json();
      },
      update: async (id: string | number, data: Record<string, unknown>) => {
        const response = await fetch(`${API_BASE_URL}/documents/${id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(data),
        });
        if (!response.ok) {
          throw new Error('Failed to update document');
        }
        return data; // PUT returns no content
      },
      delete: async (id: string | number) => {
        const response = await fetch(`${API_BASE_URL}/documents/${id}`, {
          method: 'DELETE',
        });
        if (!response.ok) {
          throw new Error('Failed to delete document');
        }
      },
    },
  },
};
