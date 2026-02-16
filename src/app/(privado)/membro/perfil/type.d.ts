interface UserData {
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
    tipo_usuario: Genero;
    LogAtividades: LogAtividade[];
    joinDate: string;
    lastLogin: string;
    recentActivity: RecentActivity[];
  }
  
  interface RecentActivity {
    action: string;
    details: string;
    timestamp: string;
  }
  
  interface LogAtividade {
    tipo_acao: string;
    detalhe_acao: string;
    criado_em: string;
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