export interface SingleUser {
  id: number;
  foto_perfil: string;
  primeiro_nome: string;
  ultimo_nome: string;
  email: string;
  senha: string;
  bi: string;
  criado_em: string;
  atualizado_em: string;
  tipoUsuarioId: number;
  generoId: string;
  estadoAtivoId: number;
  Telefones: Telefone[];
  estadoAtivo: EstadoAtivo;
  genero: Genero;
  LogAtividades?: RecentActivity[];
  joinDate?: string;
  lastLogin?: string;
}

export interface Genero {
  id: number;
  descricao: string;
  criado_em: string;
  atualizado_em: string;
}

export interface EstadoAtivo {
  id: number;
  descricao: string;
  criado_em: string;
  atualizado_em: string;
}

export interface Telefone {
  id: number;
  telefone: string;
  criado_em: string;
  atualizado_em: string;
  usuarioId: number;
}

export interface RecentActivity {
  tipo_acao: string;
  detalhe_acao: string;
  criado_em: string;
}