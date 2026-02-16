export interface ApiResponseType<T> {
  data?: Array<T>;
  error?: {
    error: string;
  };
}

export interface ParamsType {
  params: Promise<{ id: string }>;
}

// ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~

export interface GetOnlyDataApiResponse {
  id: number;
  descricao: string;
  criado_em?: string;
  atualizado_em?: string;
}

// ºººººººººººººººººººººººººººººº
export interface ArtigosNutricaoApiResponde {
  id: number;
  titulo: string;
  conteudo: string;
  visualizacoes: number;
  criado_em: string;
  atualizado_em: string;
  autor_usuario: Autorusuario;
  estado_ativo: Estadoativo;
}

interface Estadoativo {
  id: number;
  descricao: string;
  valor: number;
}

interface AutorUsuario {
  id: number;
  primeiro_nome: string;
  ultimo_nome: string;
  foto_perfil: string;
}
// ºººººººººººººººººººººººººººººº


// (privado)/admin/todas-atividades/page.tsx
interface LogAtividade {
  id: number;
  tipo_acao: string;
  detalhe_acao: string;
  entidade_afetada: string;
  entidade: number;
  ip: string;
  user_agent: string;
  criado_em: string;
  atualizado_em: string;
  usuario: Usuario;
}

// interface LogAtividadeUsuario {
//   id: number;
//   primeiro_nome: string;
//   ultimo_nome: string;
// }

interface ProgressoMembros {
  id: number;
  membro: [];
  plano_treino: [];
  data: string;
  peso: number;
  gordura_corporal: number;
  massa_muscular: number;
  imc: number;
  observacoes?: String;
  treinador: [];
  criado_em: string;
  atualizado_em: string;
}

interface Treinador {
  id: number;
  usuario: Usuario;
  especialidade: string;
  biografia?: string;
  certificacao_imagem_url?: string;
  data_nascimento: string;
  salario: number;
  ultimo_login?: string;
  criado_em: string;
  atualizado_em: string;
  usuarioId: number;
  PlanoTreino: PlanoTreino[];
  ProgressoMembros: ProgressoMembros[];
}

interface UsuarioType {
  id: number;
  foto_perfil: string;
  primeiro_nome: string;
  ultimo_nome: string;
  email: string;
  bi: string;
  criado_em: string;
  atualizado_em: string;
  genero: GetOnlyDataApiResponse;
  tipo_usuario: GetOnlyDataApiResponse;
  estadoAtivo: GetOnlyDataApiResponse;
  Telefones: GetOnlyDataApiResponse[];
}

// interface Usuario {
//   id: number;
//   foto_perfil?: string;
//   primeiro_nome: string;
//   ultimo_nome: string;
//   email: string;
//   senha: string;
//   bi?: string;
//   tipo_usuario: TipoUsuario;
//   genero: Genero;
//   estado_ativo: EstadoAtivo;
//   criado_em: Date;
//   atualizado_em: Date;
//   tipoUsuarioId: number;
//   generoId: number;
//   estadoAtivoId: number;
//   // Administrador: Administrador[];
//   // Treinador: Treinador[];
//   // Membro: Membro[];
//   // ArtigoNutricao: ArtigoNutricao[];
//   // Notificacao: Notificacao[];
//   // LogAtividades: LogAtividade[];
//   // Telefones: Telefones[];
// }

interface ArtigoNutricao {
  id: number;
  titulo: string;
  conteudo: string;
  autor_usuario: Usuario;
  visualizacoes: number;
  estado_ativo: EstadoAtivo;
  criado_em: Date;
  atualizado_em: Date;
  usuarioId: number;
  estadoAtivoId: number;
}

interface Notificacao {
  id: number;
  usuario: Usuario;
  titulo: string;
  mensagem: string;
  lida: enum = { sim, nao };
  url_acao?: string;
  criado_em: string;
  atualizado_em: string;
  usuarioId: number;
}

interface Telefones {
  id: number;
  telefone: string;
  usuario: Usuario;
  criado_em: string;
  atualizado_em: string;
  usuarioId: number;
}

interface PlanosTreinosExercicios {
  id: number;
  // plano_treino?: any[];
  exercicio: Exercicio;
  criado_em: string;
  atualizado_em: string;
  planoTreinoId: number;
  exercicioId: number;
}

interface Exercicio {
  id: number;
  nome: string;
  descricao?: string;
  grupo_muscular: GetOnlyDataApiResponse;
  equipamento?: Equipamento;
  instrucoes?: string;
  calorias_gastas: number;
  criado_em: string;
  atualizado_em: string;
  grupoMuscularId: number;
  equipamentoId?: number;
}

interface Equipamento {
  id: int;
  nome: string;
  criado_em: string;
  atualizado_em: string;
}
