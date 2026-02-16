import { TypeTreinadorApiResponse } from '@/types/treinador';

export const getTreinadores = async (): Promise<TypeTreinadorApiResponse[]> => {
  const response = await fetch('/api/usuarios/treinador');
  if (!response.ok) {
    throw new Error('Failed to fetch trainers');
  }
  return response.json();
};

export const getTreinadorByUserId = async (userId: number): Promise<TypeTreinadorApiResponse | null> => {
  const treinadores = await getTreinadores();
  return treinadores.find(t => t.usuarioId === userId) || null;
};

export const updateTreinador = async (id: number, data: Partial<TypeTreinadorApiResponse>): Promise<TypeTreinadorApiResponse> => {
  const response = await fetch(`/api/usuarios/treinador/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to update trainer');
  return response.json();
};

export const updateUsuario = async (id: number, data: {
  primeiro_nome?: string;
  ultimo_nome?: string;
  email?: string;
  bi?: string;
  telefone?: string;
  genero_id?: number;
  senha?: string;
  foto_perfil?: string;
}): Promise<any> => {
  const response = await fetch(`/api/usuarios/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error('Failed to update user');
  return response.json();
};

export const updateTelefone = async (id: number, telefone: string): Promise<any> => {
  const response = await fetch(`/api/usuarios/telefone/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ telefone }),
  });
  if (!response.ok) throw new Error('Failed to update phone');
  return response.json();
}; 