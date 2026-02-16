import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dumbbell, Users, Calendar, DollarSign, BarChart2, Clock, CheckCircle2, XCircle, Info } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { DialogFooter } from "@/components/ui/dialog";

interface Exercise {
  id: number;
  nome: string;
  descricao: string | null;
  instrucoes: string | null;
  calorias_gastas: number;
  grupo_muscular: {
    id: number;
    descricao: string;
  };
  equipamento: {
    id: number;
    nome: string;
    fabricante: {
      descricao: string;
    };
    modelo: {
      descricao: string;
    };
  } | null;
}

interface Horario {
  id: number;
  hora_inicio: string;
  hora_fim: string;
  HorariosPlanoTreinoDiaSemana: {
    id: number;
    dia_semana: number;
  }[];
}

interface PlanoTreino {
  id: number;
  nome: string;
  descricao: string | null;
  capacidade_maxima_membro: number;
  vagas_disponiveis_membro: number;
  nivel_dificuldade: {
    id: number;
    descricao: string;
  };
  total_calorias_gastas: number;
  preco: number;
  data_inicio_plano_treino: string;
  data_conclusao_plano_treino: string | null;
  treinador: {
    id: number;
    usuario: {
      primeiro_nome: string;
      ultimo_nome: string;
    };
  };
  estado_ativo: {
    id: number;
    descricao: string;
  };
  PlanosTreinosExercicios: {
    id: number;
    exercicio: Exercise;
  }[];
  HorariosPlanoTreino: Horario[];
}

interface DetalhesPlanoTreinoModalProps {
  isOpen: boolean;
  onClose: () => void;
  plano: PlanoTreino | null;
}

const getDiaSemana = (dia: number): string => {
  const dias = [
    "Domingo",
    "Segunda",
    "Terça",
    "Quarta",
    "Quinta",
    "Sexta",
    "Sábado",
  ];
  return dias[dia];
};

const formatCurrency = (value: number): string => {
  return value.toLocaleString("pt-AO", {
    style: "currency",
    currency: "AOA",
  });
};

const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString("pt-BR");
};

const formatTime = (dateString: string): string => {
  return new Date(dateString).toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export function DetalhesPlanoTreinoModal({
  isOpen,
  onClose,
  plano,
}: DetalhesPlanoTreinoModalProps) {
  if (!plano) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
      <DialogHeader>
      <DialogTitle className="flex items-center gap-2">
      <BarChart2 className="w-5 h-5 text-primary" />
      Detalhes do Plano de Treino
      </DialogTitle>
      </DialogHeader>
<hr />
      <div className="space-y-6">
      {/* Basic Information */}
      <div className="space-y-4">
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <Info className="w-4 h-4 text-blue-500" />
        Informações Básicas
      </h3>
      <div className="grid grid-cols-2 gap-4">
        <div>
        <Label className="flex items-center gap-1">
        <BarChart2 className="w-4 h-4 text-purple-500" />
        Nome
        </Label>
        <p className="text-gray-600">{plano.nome}</p>
        </div>
        <div>
        <Label className="flex items-center gap-1">
        <CheckCircle2 className="w-4 h-4 text-green-500" />
        Status
        </Label>
        <p className="text-gray-600">{plano.estado_ativo?.descricao}</p>
        </div>
        <div>
        <Label className="flex items-center gap-1">
        <Info className="w-4 h-4 text-blue-500" />
        Descrição
        </Label>
        <p className="text-gray-600">{plano.descricao || "Sem descrição"}</p>
        </div>
        <div>
        <Label className="flex items-center gap-1">
        <BarChart2 className="w-4 h-4 text-purple-500" />
        Nível de Dificuldade
        </Label>
        <p className="text-gray-600">{plano.nivel_dificuldade?.descricao}</p>
        </div>
      </div>
      </div>

      {/* Capacity and Price */}
      <div className="space-y-4">
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <Users className="w-4 h-4 text-pink-500" />
        Capacidade e Preço
      </h3>
      <div className="grid grid-cols-2 gap-4">
        <div>
        <Label className="flex items-center gap-1">
        <Users className="w-4 h-4 text-pink-500" />
        Capacidade Máxima
        </Label>
        <p className="text-gray-600">{plano.capacidade_maxima_membro} membros</p>
        </div>
        <div>
        <Label className="flex items-center gap-1">
        <Users className="w-4 h-4 text-pink-500" />
        Vagas Disponíveis
        </Label>
        <p className="text-gray-600">{plano.vagas_disponiveis_membro} vagas</p>
        </div>
        <div>
        <Label className="flex items-center gap-1">
        <DollarSign className="w-4 h-4 text-yellow-500" />
        Preço
        </Label>
        <p className="text-gray-600">
        {plano.preco.toLocaleString("pt-AO", {
        style: "currency",
        currency: "AOA",
        })}
        </p>
        </div>
        <div>
        <Label className="flex items-center gap-1">
        <BarChart2 className="w-4 h-4 text-purple-500" />
        Calorias
        </Label>
        <p className="text-gray-600">{plano.total_calorias_gastas} kcal</p>
        </div>
      </div>
      </div>

      {/* Dates */}
      <div className="space-y-4">
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <Calendar className="w-4 h-4 text-orange-500" />
        Datas
      </h3>
      <div className="grid grid-cols-2 gap-4">
        <div>
        <Label className="flex items-center gap-1">
        <Calendar className="w-4 h-4 text-orange-500" />
        Data de Início
        </Label>
        <p className="text-gray-600">
        {new Date(plano.data_inicio_plano_treino).toLocaleDateString("pt-BR")}
        </p>
        </div>
        <div>
        <Label className="flex items-center gap-1">
        <Calendar className="w-4 h-4 text-orange-500" />
        Data de Conclusão
        </Label>
        <p className="text-gray-600">
        {plano.data_conclusao_plano_treino
        ? new Date(plano.data_conclusao_plano_treino).toLocaleDateString("pt-BR")
        : "Sem data de conclusão"}
        </p>
        </div>
      </div>
      </div>

      {/* Trainer */}
      <div className="space-y-4">
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <Users className="w-4 h-4 text-pink-500" />
        Treinador
      </h3>
      <div>
        <Label className="flex items-center gap-1">
        <Users className="w-4 h-4 text-pink-500" />
        Nome do Treinador
        </Label>
        <p className="text-gray-600">
        {plano.treinador?.usuario?.primeiro_nome} {plano.treinador?.usuario?.ultimo_nome}
        </p>
      </div>
      </div>

      {/* Exercises */}
      <div className="space-y-4">
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <Dumbbell className="w-4 h-4 text-green-600" />
        Exercícios
      </h3>
      <div className="space-y-4">
        {plano.PlanosTreinosExercicios?.map((pte) => (
        <div key={pte.id} className="p-4 border rounded-lg">
        <div className="flex justify-between items-start">
        <div>
          <h4 className="font-medium flex items-center gap-1">
          <Dumbbell className="w-4 h-4 text-green-600" />
          {pte.exercicio.nome}
          </h4>
          <p className="text-sm text-gray-600">
          {pte.exercicio.grupo_muscular?.descricao}
          {pte.exercicio.equipamento && ` • ${pte.exercicio.equipamento.nome}`}
          </p>
        </div>
        <div className="text-sm text-gray-600 flex items-center gap-1">
          <BarChart2 className="w-4 h-4 text-purple-500" />
          {pte.exercicio.calorias_gastas} kcal
        </div>
        </div>
        {pte.exercicio.descricao && (
        <p className="mt-2 text-sm text-gray-600">{pte.exercicio.descricao}</p>
        )}
        {pte.exercicio.instrucoes && (
        <p className="mt-2 text-sm text-gray-600">
          <strong>Instruções:</strong> {pte.exercicio.instrucoes}
        </p>
        )}
        </div>
        ))}
      </div>
      </div>

      {/* Schedules */}
      <div className="space-y-4">
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <Clock className="w-4 h-4 text-cyan-500" />
        Horários
      </h3>
      <div className="space-y-4">
        {plano.HorariosPlanoTreino?.map((horario) => (
        <div key={horario.id} className="p-4 border rounded-lg">
        <div className="flex justify-between items-center">
        <div>
          <p className="font-medium flex items-center gap-1">
          <Clock className="w-4 h-4 text-cyan-500" />
          {new Date(horario.hora_inicio).toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
          })}{" "}
          -{" "}
          {new Date(horario.hora_fim).toLocaleTimeString("pt-BR", {
          hour: "2-digit",
          minute: "2-digit",
          })}
          </p>
          <p className="text-sm text-gray-600">
          {horario.HorariosPlanoTreinoDiaSemana?.map((dia) => {
          const dias = [
          "Domingo",
          "Segunda",
          "Terça",
          "Quarta",
          "Quinta",
          "Sexta",
          "Sábado",
          ];
          return dias[dia.dia_semana];
          }).join(", ")}
          </p>
        </div>
        </div>
        </div>
        ))}
      </div>
      </div>
      </div>

      <DialogFooter>
      <Button onClick={onClose}>Fechar</Button>
      </DialogFooter>
      </DialogContent>
    </Dialog>
  );
} 