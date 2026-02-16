interface TypeEquipamentosApiResponse {
  id: number;
  nome: string;
  observacoes: string;
  foto_equipamento: string;
  descricao: string;
  data_compra: string;
  custo: number;
  numero_serie: string;
  criado_em: string;
  atualizado_em: string;
  fabricanteEquipamentoId: number;
  modeloEquipamentoId: number;
  estadoEquipamentoId: number;
  administradorId: number;
  modelo: Modelo;
  fabricante: Modelo;
  estado: Modelo;
  registado_por_usuario: Registadoporusuario;
}

interface Registadoporusuario {
  usuario: Usuario;
}

interface Usuario {
  id: number;
  primeiro_nome: string;
  ultimo_nome: string;
}

interface Modelo {
  id: number;
  descricao: string;
  criado_em: string;
  atualizado_em: string;
}