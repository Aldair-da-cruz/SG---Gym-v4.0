interface TypeTreinadorApiResponse {
  id: number;
  especialidade: string;
  biografia: string;
  certificacao_imagem_url: string;
  data_nascimento: string;
  salario: number;
  ultimo_login: null;
  criado_em: string;
  atualizado_em: string;
  usuarioId: number;
  usuario: Usuario;
  PlanoTreino: any[];
}

interface Usuario {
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
  generoId: number;
  estadoAtivoId: number;
  Telefones: Telefone[];
  estadoAtivo: EstadoAtivo;
  genero: Genero;
}

interface Genero {
  id: number;
  descricao: string;
  criado_em: string;
  atualizado_em: string;
}

interface EstadoAtivo {
  id: number;
  descricao: string;
  valor: number;
  criado_em: string;
  atualizado_em: string;
}

interface Telefone {
  id: number;
  telefone: string;
  criado_em: string;
  atualizado_em: string;
  usuarioId: number;
}