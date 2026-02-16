interface RootObject {
  id: number;
  nome: string;
  descricao: string;
  preco: number;
  quantidade_entrada_estoque: number;
  quantidade_restante_estoque: number;
  foto_suplemento: string;
  informacao_nutricional: string;
  modo_uso: string;
  beneficios: string;
  ingredientes: string;
  peso: number;
  criado_em: string;
  atualizado_em: string;
  marcaSuplementoId: number;
  categoriaSuplementoId: number;
  saborSuplementoId: number;
  estadoAtivoId: number;
  marca: Marca;
  categoria: Marca;
  estado_ativo: Estadoativo;
  sabor: Marca;
}

interface Estadoativo {
  id: number;
  descricao: string;
  valor: number;
  criado_em: string;
  atualizado_em: string;
}

