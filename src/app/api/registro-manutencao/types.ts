import { TipoRegistoManutencao } from "@prisma/client";

export interface TypeRegistroManutencaoApiResponse {
  id: number;
  data_manutencao: Date;
  realizado_por: string;
  tipo: TipoRegistoManutencao;
  descricao?: string | null;
  custo?: number | null;
  proxima_manutencao?: Date | null;
  tempo_inativo: number;
  criado_em: Date;
  atualizado_em: Date;
  equipamentoId: number;
  administradorId: number;
  equipamento: {
    id: number;
    nome: string;
    fabricante: {
      id: number;
      descricao: string;
    };
    modelo: {
      id: number;
      descricao: string;
    };
    estado: {
      id: number;
      descricao: string;
    };
  };
  registado_por_usuario: {
    id: number;
    usuario: {
      primeiro_nome: string;
      ultimo_nome: string;
    };
  };
}
