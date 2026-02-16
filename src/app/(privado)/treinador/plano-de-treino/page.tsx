"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Filter,
  ChevronDown,
  Plus,
  Users,
  Calendar,
  DollarSign,
  Dumbbell,
  FileText,
  Download,
  Edit,
  Trash2,
  CheckCircle2,
  XCircle,
  BarChart2,
  Power,
} from "lucide-react";
import { NovoPlanoTreinoModal } from "@/components/modals/NovoPlanoTreinoModal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "react-hot-toast";
import { DetalhesPlanoTreinoModal } from "@/components/modals/DetalhesPlanoTreinoModal";
import { EditarPlanoTreinoModal } from "@/components/modals/EditarPlanoTreinoModal";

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
      id: number;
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

export default function PlanoDeTreinoPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("Todos");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [planos, setPlanos] = useState<PlanoTreino[]>([]);
  const [treinadores, setTreinadores] = useState([]);
  const [niveisDificuldade, setNiveisDificuldade] = useState([]);
  const [estadosAtivos, setEstadosAtivos] = useState([]);
  const [exercicios, setExercicios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [administradorId, setAdministradorId] = useState<number>(1);
  const [selectedPlano, setSelectedPlano] = useState<PlanoTreino | null>(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedPlanoForEdit, setSelectedPlanoForEdit] = useState<PlanoTreino | null>(null);
  const [currentUserId, setCurrentUserId] = useState<number>(0);

  

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      const userData = JSON.parse(user);
      setCurrentUserId(userData.id);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [planosRes, treinadoresRes, niveisRes, estadosRes, exerciciosRes] =
        await Promise.all([
          fetch("/api/planos-treino"),
          fetch("/api/treinadores"),
          fetch("/api/niveis-dificuldade"),
          fetch("/api/estados-ativos"),
          fetch("/api/exercicios"),
          // fetch("/api/administrador-atual"),
        ]);

      if (
        !planosRes.ok ||
        !treinadoresRes.ok ||
        !niveisRes.ok ||
        !estadosRes.ok ||
        !exerciciosRes.ok
      ) {
        throw new Error("Erro ao carregar dados");
      }

      const [
        planosData,
        treinadoresData,
        niveisData,
        estadosData,
        exerciciosData,
      ] = await Promise.all([
        planosRes.json(),
        treinadoresRes.json(),
        niveisRes.json(),
        estadosRes.json(),
        exerciciosRes.json(),
        // adminRes.json(),
      ]);

      setPlanos(planosData);
      setTreinadores(treinadoresData);
      setNiveisDificuldade(niveisData);
      setEstadosAtivos(estadosData);
      setExercicios(exerciciosData);
      setAdministradorId(1);
    } catch (error) {
      console.error("Error fetching data:", error);
      toast.error("Erro ao carregar dados");
    } finally {
      setLoading(false);
    }
  };

  const filteredPlans = planos.filter((plan) => {
    const matchesSearch =
      plan.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (plan.descricao &&
        plan.descricao.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesStatus =
      selectedStatus === "Todos" ||
      plan.estado_ativo.descricao.toLowerCase() ===
        selectedStatus.toLowerCase();
    return matchesSearch && matchesStatus;
  });

  const myPlans = filteredPlans.filter(plan => plan.treinador.usuario.id === currentUserId);
  const otherPlans = filteredPlans.filter(plan => plan.treinador.usuario.id !== currentUserId);

  const getStatusColor = (status: string): string => {
    switch (status.toLowerCase()) {
      case "ativo":
        return "text-green-600 bg-green-50";
      case "inativo":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getStatusIcon = (status: string): React.ReactNode => {
    switch (status.toLowerCase()) {
      case "ativo":
        return <CheckCircle2 size={16} />;
      case "inativo":
        return <XCircle size={16} />;
      default:
        return null;
    }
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

  const formatTime = (dateString: string): string => {
    return new Date(dateString).toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleToggleStatus = async (planId: number) => {
    try {
      const response = await fetch(
        `/api/planos-treino/${planId}/toggle-status`
      );

      if (!response.ok) {
        throw new Error("Erro ao alterar status do plano");
      }

      const updatedPlan = await response.json();

      // Update the plan in the local state
      setPlanos((currentPlans) =>
        currentPlans.map((plan) =>
          plan.id === planId
            ? { ...plan, estado_ativo: updatedPlan.estado_ativo }
            : plan
        )
      );

      toast.success("Status do plano alterado com sucesso");
    } catch (error) {
      console.error("Error toggling plan status:", error);
      toast.error("Erro ao alterar status do plano");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-2xl p-6 shadow-sm"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Planos de Treino
            </h1>
            <p className="text-gray-600">
              Gerencie seus planos de treino e aulas
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus size={18} />
              Novo Plano
            </Button>
            {/* <Button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
              <Download size={18} />
              Exportar
            </Button> */}
          </div>
        </div>
      </motion.div>

      {/* Search and Filter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="bg-white rounded-xl p-6 shadow-sm"
      >
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                size={20}
              />
              <Input
                type="text"
                placeholder="Buscar plano de treino..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div className="">
            <Select
              value={selectedStatus}
              onValueChange={(value) => {
                setSelectedStatus(value);
                setIsFilterOpen(false);
              }}
            >
              <SelectTrigger>
                <SelectValue placeholder="Selecione o status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Todos">Todos</SelectItem>
                <SelectItem value="Ativo">Ativo</SelectItem>
                <SelectItem value="Inativo">Inativo</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </motion.div>

      {/* My Training Plans */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="space-y-6"
      >
        <h2 className="text-xl font-semibold text-gray-900">Meus Planos de Treino</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-lg">
                      <Dumbbell size={24} className="text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{plan.nome}</h3>
                      <p className="text-sm text-gray-600">{plan.descricao}</p>
                    </div>
                  </div>
                  <div
                    className={`flex items-center gap-1 px-2 py-1 rounded-full ${getStatusColor(
                      plan.estado_ativo.descricao
                    )}`}
                  >
                    {getStatusIcon(plan.estado_ativo.descricao)}
                    <span className="text-sm font-medium">
                      {plan.estado_ativo.descricao}
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Users size={16} />
                    <span>
                      {plan.vagas_disponiveis_membro} vagas disponíveis de{" "}
                      {plan.capacidade_maxima_membro}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar size={16} />
                    <span>
                      {formatDate(plan.data_inicio_plano_treino)} -{" "}
                      {plan.data_conclusao_plano_treino
                        ? formatDate(plan.data_conclusao_plano_treino)
                        : "Sem data de conclusão"}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <DollarSign size={16} />
                    <span>{formatCurrency(plan.preco)}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <BarChart2 size={16} />
                    <span>Nível: {plan.nivel_dificuldade.descricao}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium border border-blue-600 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                    onClick={() => {
                      setSelectedPlano(plan);
                      setIsDetailsModalOpen(true);
                    }}
                  >
                    <FileText size={16} />
                    Ver Detalhes
                  </Button>
                  <Button 
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium border border-gray-600 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                    onClick={() => {
                      setSelectedPlanoForEdit(plan);
                      setIsEditModalOpen(true);
                    }}
                  >
                    <Edit size={16} />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Other Training Plans */}
      {otherPlans.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="space-y-6"
        >
          <hr className="border-gray-200" />
          <h2 className="text-xl font-semibold text-gray-900">Outros Planos de Treino</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherPlans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <Dumbbell size={24} className="text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{plan.nome}</h3>
                        <p className="text-sm text-gray-600">{plan.descricao}</p>
                      </div>
                    </div>
                    <div
                      className={`flex items-center gap-1 px-2 py-1 rounded-full ${getStatusColor(
                        plan.estado_ativo.descricao
                      )}`}
                    >
                      {getStatusIcon(plan.estado_ativo.descricao)}
                      <span className="text-sm font-medium">
                        {plan.estado_ativo.descricao}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Users size={16} />
                      <span>
                        {plan.vagas_disponiveis_membro} vagas disponíveis de{" "}
                        {plan.capacidade_maxima_membro}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar size={16} />
                      <span>
                        {formatDate(plan.data_inicio_plano_treino)} -{" "}
                        {plan.data_conclusao_plano_treino
                          ? formatDate(plan.data_conclusao_plano_treino)
                          : "Sem data de conclusão"}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <DollarSign size={16} />
                      <span>{formatCurrency(plan.preco)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <BarChart2 size={16} />
                      <span>Nível: {plan.nivel_dificuldade.descricao}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium border border-blue-600 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                      onClick={() => {
                        setSelectedPlano(plan);
                        setIsDetailsModalOpen(true);
                      }}
                    >
                      <FileText size={16} />
                      Ver Detalhes
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      <NovoPlanoTreinoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        treinadores={treinadores}
        niveisDificuldade={niveisDificuldade}
        estadosAtivos={estadosAtivos}
        exercicios={exercicios}
        administradorId={administradorId.toString()}
      />

      <DetalhesPlanoTreinoModal
        isOpen={isDetailsModalOpen}
        onClose={() => {
          setIsDetailsModalOpen(false);
          setSelectedPlano(null);
        }}
        plano={selectedPlano}
      />

      <EditarPlanoTreinoModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedPlanoForEdit(null);
        }}
        plano={selectedPlanoForEdit}
        treinadores={treinadores}
        niveisDificuldade={niveisDificuldade}
        estadosAtivos={estadosAtivos}
        exercicios={exercicios}
        administradorId={administradorId.toString()}
      />
    </div>
  );
}
