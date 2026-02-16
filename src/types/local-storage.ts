export interface TypeLocalStorage {
  id: number;
  foto_perfil: string;
  primeiro_nome: string;
  ultimo_nome: string;
  email: string;
  bi: string;
  criado_em: string;
  atualizado_em: string;
  tipoUsuarioId: number;
  generoId: number;
  estadoAtivoId: number;
  tipo_usuario: Tipousuario;
  estadoAtivo: EstadoAtivo;
}

interface EstadoAtivo {
  id: number;
  descricao: string;
  valor: number;
  criado_em: string;
  atualizado_em: string;
}

interface Tipousuario {
  id: number;
  descricao: string;
  criado_em: string;
  atualizado_em: string;
}