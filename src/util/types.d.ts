export interface GetOnlyDataApiResponse {
  id: number
  descricao: string
  criado_em: string
  atualizado_em: string
}

export interface TypeMembroApiResponse {
  id: number;
  data_inicio: string;
  data_fim: null;
  nome_contato_emergencia: string;
  telefone_contato_emergencia: string;
  data_nascimento: string;
  altura: number;
  peso: number;
  condicoes_saude: null;
  objetivos_fitness: string;
  ultimo_login: null;
  criado_em: string;
  atualizado_em: string;
  usuarioId: number;
  usuario: Usuario;
}

export interface Usuario {
  id: number;
  foto_perfil: null;
  primeiro_nome: string;
  ultimo_nome: string;
  email: string;
  senha: string;
  bi: null;
  criado_em: string;
  atualizado_em: string;
  tipoUsuarioId: number;
  generoId: number;
  estadoAtivoId: number;
  Telefones: Telefone[];
  estadoAtivo: EstadoAtivo;
  genero: Genero;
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
  valor: number;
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