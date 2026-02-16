"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { z } from "zod";
import { LucideRotateCcw, LucidePlus, LucideX, Dumbbell, Calendar, DollarSign, Users, FileText } from "lucide-react";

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
  id?: number;
  dia_semana: number;
  hora_inicio: string;
  hora_fim: string;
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
  HorariosPlanoTreino: {
    id: number;
    hora_inicio: string;
    hora_fim: string;
    HorariosPlanoTreinoDiaSemana: {
      id: number;
      dia_semana: number;
    }[];
  }[];
}

interface EditarPlanoTreinoModalProps {
  isOpen: boolean;
  onClose: () => void;
  plano: PlanoTreino | null;
  treinadores: any[];
  niveisDificuldade: any[];
  estadosAtivos: any[];
  exercicios: any[];
  administradorId: string;
}

interface FormData {
  nome: string;
  descricao: string;
  capacidade_maxima_membro: string;
  nivel_dificuldade_id: string;
  total_calorias_gastas: string;
  preco: string;
  data_inicio_plano_treino: string;
  data_conclusao_plano_treino: string;
  treinador_id: string;
  estado_ativo_id: string;
  administrador_id: string;
  exercicios: {
    exercicio_id: number;
  }[];
  horarios: Horario[];
}

export function EditarPlanoTreinoModal({
  isOpen,
  onClose,
  plano,
  treinadores,
  niveisDificuldade,
  estadosAtivos,
  exercicios,
  administradorId,
}: EditarPlanoTreinoModalProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    nome: "",
    descricao: "",
    capacidade_maxima_membro: "",
    nivel_dificuldade_id: "",
    total_calorias_gastas: "0",
    preco: "",
    data_inicio_plano_treino: "",
    data_conclusao_plano_treino: "",
    treinador_id: "",
    estado_ativo_id: "",
    administrador_id: administradorId,
    exercicios: [],
    horarios: [],
  });
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [selectedExercicios, setSelectedExercicios] = useState<Exercise[]>([]);

  useEffect(() => {
    if (plano) {
      setFormData({
        nome: plano.nome,
        descricao: plano.descricao || "",
        capacidade_maxima_membro: plano.capacidade_maxima_membro.toString(),
        nivel_dificuldade_id: plano.nivel_dificuldade.id.toString(),
        total_calorias_gastas: plano.total_calorias_gastas.toString(),
        preco: plano.preco.toString(),
        data_inicio_plano_treino: new Date(plano.data_inicio_plano_treino).toISOString().split("T")[0],
        data_conclusao_plano_treino: plano.data_conclusao_plano_treino 
          ? new Date(plano.data_conclusao_plano_treino).toISOString().split("T")[0]
          : "",
        treinador_id: plano.treinador.id.toString(),
        estado_ativo_id: plano.estado_ativo.id.toString(),
        administrador_id: administradorId,
        exercicios: plano.PlanosTreinosExercicios.map(pte => ({
          exercicio_id: pte.exercicio.id
        })),
        horarios: plano.HorariosPlanoTreino.map(h => ({
          id: h.id,
          dia_semana: h.HorariosPlanoTreinoDiaSemana[0].dia_semana,
          hora_inicio: new Date(h.hora_inicio).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
          hora_fim: new Date(h.hora_fim).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })
        }))
      });

      setSelectedExercicios(plano.PlanosTreinosExercicios.map(pte => pte.exercicio));
    }
  }, [plano, administradorId]);

  useEffect(() => {
    const totalCalories = selectedExercicios.reduce((sum, ex) => sum + ex.calorias_gastas, 0);
    setFormData(prev => ({
      ...prev,
      total_calorias_gastas: totalCalories.toString()
    }));
  }, [selectedExercicios]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFormErrors({});

    if (formData.exercicios.length === 0) {
      toast.error("Adicione pelo menos um exercício antes de atualizar");
      setLoading(false);
      return;
    }

    if (formData.horarios.length === 0) {
      toast.error("Adicione pelo menos um horário antes de atualizar");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`/api/planos-treino/${plano?.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          capacidade_maxima_membro: Number(formData.capacidade_maxima_membro),
          total_calorias_gastas: Number(formData.total_calorias_gastas),
          preco: Number(formData.preco),
          data_inicio_plano_treino: new Date(formData.data_inicio_plano_treino),
          data_conclusao_plano_treino: formData.data_conclusao_plano_treino 
            ? new Date(formData.data_conclusao_plano_treino) 
            : null,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        toast.error(errorData?.error || "Erro ao atualizar plano de treino");
        throw new Error("Failed to update training plan");
      }

      toast.success("Plano de treino atualizado com sucesso");
      onClose();
      window.location.reload();
    } catch (error) {
      console.error("Error updating training plan:", error);
      toast.error("Erro ao atualizar plano de treino");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const addExercicio = () => {
    setFormData((prev) => ({
      ...prev,
      exercicios: [
        ...prev.exercicios,
        { exercicio_id: 0 },
      ],
    }));
  };

  const removeExercicio = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      exercicios: prev.exercicios.filter((_, i) => i !== index),
    }));
    setSelectedExercicios(prev => prev.filter((_, i) => i !== index));
  };

  const updateExercicio = (index: number, field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      exercicios: prev.exercicios.map((ex, i) =>
        i === index ? { ...ex, [field]: value } : ex
      ),
    }));
  };

  const addHorario = () => {
    setFormData((prev) => ({
      ...prev,
      horarios: [
        ...prev.horarios,
        { dia_semana: 0, hora_inicio: "08:00", hora_fim: "09:00" },
      ],
    }));
  };

  const removeHorario = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      horarios: prev.horarios.filter((_, i) => i !== index),
    }));
  };

  const updateHorario = (index: number, field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      horarios: prev.horarios.map((h, i) =>
        i === index ? { ...h, [field]: value } : h
      ),
    }));
  };

  if (!plano) {
    return null;
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[800px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Editar Plano de Treino</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="nome">
                <Dumbbell className="inline w-4 h-4 mr-1" />
                Nome do Plano
              </Label>
              <Input
                id="nome"
                name="nome"
                value={formData.nome}
                onChange={handleChange}
                required
                aria-invalid={!!formErrors.nome}
              />
              {formErrors.nome && (
                <span className="text-xs text-red-500">{formErrors.nome}</span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="nivel_dificuldade_id">
                <Dumbbell className="inline w-4 h-4 mr-1" />
                Nível de Dificuldade
              </Label>
              <Select
                value={formData.nivel_dificuldade_id}
                onValueChange={(value) =>
                  handleSelectChange("nivel_dificuldade_id", value)
                }
              >
                <SelectTrigger aria-invalid={!!formErrors.nivel_dificuldade_id}>
                  <SelectValue placeholder="Selecione o nível" />
                </SelectTrigger>
                <SelectContent>
                  {niveisDificuldade.map((nivel) => (
                    <SelectItem key={nivel.id} value={nivel.id.toString()}>
                      {nivel.descricao}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {formErrors.nivel_dificuldade_id && (
                <span className="text-xs text-red-500">
                  {formErrors.nivel_dificuldade_id}
                </span>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="descricao">
              <FileText className="inline w-4 h-4 mr-1" />
              Descrição
            </Label>
            <Textarea
              id="descricao"
              name="descricao"
              value={formData.descricao}
              onChange={handleChange}
              rows={3}
              aria-invalid={!!formErrors.descricao}
            />
            {formErrors.descricao && (
              <span className="text-xs text-red-500">{formErrors.descricao}</span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="capacidade_maxima_membro">
                <Users className="inline w-4 h-4 mr-1" />
                Capacidade Máxima
              </Label>
              <Input
                id="capacidade_maxima_membro"
                name="capacidade_maxima_membro"
                type="number"
                value={formData.capacidade_maxima_membro}
                onChange={handleChange}
                required
                aria-invalid={!!formErrors.capacidade_maxima_membro}
              />
              {formErrors.capacidade_maxima_membro && (
                <span className="text-xs text-red-500">
                  {formErrors.capacidade_maxima_membro}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="total_calorias_gastas">
                <Dumbbell className="inline w-4 h-4 mr-1" />
                Total de Calorias
              </Label>
              <Input
                id="total_calorias_gastas"
                name="total_calorias_gastas"
                type="number"
                value={formData.total_calorias_gastas}
                readOnly
                className="bg-gray-50"
                aria-invalid={!!formErrors.total_calorias_gastas}
              />
              {formErrors.total_calorias_gastas && (
                <span className="text-xs text-red-500">
                  {formErrors.total_calorias_gastas}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="preco">
                <DollarSign className="inline w-4 h-4 mr-1" />
                Preço
              </Label>
              <Input
                id="preco"
                name="preco"
                type="number"
                value={formData.preco}
                onChange={handleChange}
                required
                aria-invalid={!!formErrors.preco}
              />
              {formErrors.preco && (
                <span className="text-xs text-red-500">{formErrors.preco}</span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="treinador_id">
                <Users className="inline w-4 h-4 mr-1" />
                Treinador
              </Label>
              <Select
                value={formData.treinador_id}
                onValueChange={(value) =>
                  handleSelectChange("treinador_id", value)
                }
              >
                <SelectTrigger aria-invalid={!!formErrors.treinador_id}>
                  <SelectValue placeholder="Selecione o treinador" />
                </SelectTrigger>
                <SelectContent>
                  {treinadores.map((treinador) => (
                    <SelectItem key={treinador.id} value={treinador.id.toString()}>
                      {treinador.usuario.primeiro_nome} {treinador.usuario.ultimo_nome}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {formErrors.treinador_id && (
                <span className="text-xs text-red-500">
                  {formErrors.treinador_id}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="data_inicio_plano_treino">
                <Calendar className="inline w-4 h-4 mr-1" />
                Data de Início
              </Label>
              <Input
                id="data_inicio_plano_treino"
                name="data_inicio_plano_treino"
                type="date"
                value={formData.data_inicio_plano_treino}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    data_inicio_plano_treino: e.target.value,
                  })
                }
                min={new Date().toISOString().split("T")[0]}
                required
                aria-invalid={!!formErrors.data_inicio_plano_treino}
              />
              {formErrors.data_inicio_plano_treino && (
                <span className="text-xs text-red-500">
                  {formErrors.data_inicio_plano_treino}
                </span>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="data_conclusao_plano_treino">
                <Calendar className="inline w-4 h-4 mr-1" />
                Data de Conclusão (opcional)
              </Label>
              <Input
                id="data_conclusao_plano_treino"
                name="data_conclusao_plano_treino"
                type="date"
                value={formData.data_conclusao_plano_treino}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    data_conclusao_plano_treino: e.target.value,
                  })
                }
                min={formData.data_inicio_plano_treino || new Date().toISOString().split("T")[0]}
                aria-invalid={!!formErrors.data_conclusao_plano_treino}
              />
              {formErrors.data_conclusao_plano_treino && (
                <span className="text-xs text-red-500">
                  {formErrors.data_conclusao_plano_treino}
                </span>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="estado_ativo_id">
              <Dumbbell className="inline w-4 h-4 mr-1" />
              Estado
            </Label>
            <Select
              value={formData.estado_ativo_id}
              onValueChange={(value) =>
                handleSelectChange("estado_ativo_id", value)
              }
            >
              <SelectTrigger aria-invalid={!!formErrors.estado_ativo_id}>
                <SelectValue placeholder="Selecione o estado" />
              </SelectTrigger>
              <SelectContent>
                {estadosAtivos.map((estado) => (
                  <SelectItem key={estado.id} value={estado.id.toString()}>
                    {estado.descricao}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {formErrors.estado_ativo_id && (
              <span className="text-xs text-red-500">
                {formErrors.estado_ativo_id}
              </span>
            )}
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Exercícios</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addExercicio}
              >
                <LucidePlus className="w-4 h-4 mr-2" />
                Adicionar Exercício
              </Button>
            </div>
            {formData.exercicios.map((exercicio, index) => (
              <div key={index} className="grid grid-cols-1 gap-4 p-4 border rounded-lg">
                <div className="space-y-2">
                  <Label>Exercício</Label>
                  <Select
                    value={exercicio.exercicio_id.toString()}
                    onValueChange={(value) => {
                      const selectedEx = exercicios.find(ex => ex.id === parseInt(value));
                      if (selectedEx) {
                        setSelectedExercicios(prev => {
                          const newSelected = [...prev];
                          newSelected[index] = selectedEx;
                          return newSelected;
                        });
                      }
                      updateExercicio(index, "exercicio_id", parseInt(value));
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o exercício" />
                    </SelectTrigger>
                    <SelectContent>
                      {exercicios.map((ex) => (
                        <SelectItem key={ex.id} value={ex.id.toString()}>
                          <div className="flex flex-col">
                            <span>{ex.nome}</span>
                            <span className="text-xs text-gray-500">
                              {ex.grupo_muscular.descricao}
                              {ex.equipamento && ` • ${ex.equipamento.nome}`}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                {selectedExercicios[index] && (
                  <div className="text-sm text-gray-600 space-y-1">
                    <p><strong>Calorias:</strong> {selectedExercicios[index].calorias_gastas}</p>
                    {selectedExercicios[index].descricao && (
                      <p><strong>Descrição:</strong> {selectedExercicios[index].descricao}</p>
                    )}
                    {selectedExercicios[index].instrucoes && (
                      <p><strong>Instruções:</strong> {selectedExercicios[index].instrucoes}</p>
                    )}
                  </div>
                )}
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  onClick={() => {
                    removeExercicio(index);
                  }}
                >
                  <LucideX className="w-4 h-4 mr-2" />
                  Remover Exercício
                </Button>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Horários</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addHorario}
              >
                <LucidePlus className="w-4 h-4 mr-2" />
                Adicionar Horário
              </Button>
            </div>
            {formData.horarios.map((horario, index) => (
              <div key={index} className="grid grid-cols-3 gap-4 p-4 border rounded-lg">
                <div className="space-y-2">
                  <Label>Dia da Semana</Label>
                  <Select
                    value={horario.dia_semana.toString()}
                    onValueChange={(value) =>
                      updateHorario(index, "dia_semana", parseInt(value))
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione o dia" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0">Domingo</SelectItem>
                      <SelectItem value="1">Segunda</SelectItem>
                      <SelectItem value="2">Terça</SelectItem>
                      <SelectItem value="3">Quarta</SelectItem>
                      <SelectItem value="4">Quinta</SelectItem>
                      <SelectItem value="5">Sexta</SelectItem>
                      <SelectItem value="6">Sábado</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Hora de Início</Label>
                  <Input
                    type="time"
                    value={horario.hora_inicio}
                    onChange={(e) =>
                      updateHorario(index, "hora_inicio", e.target.value)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label>Hora de Fim</Label>
                  <Input
                    type="time"
                    value={horario.hora_fim}
                    onChange={(e) =>
                      updateHorario(index, "hora_fim", e.target.value)
                    }
                  />
                </div>
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  className="col-span-3"
                  onClick={() => removeHorario(index)}
                >
                  <LucideX className="w-4 h-4 mr-2" />
                  Remover Horário
                </Button>
              </div>
            ))}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="destructive"
              onClick={onClose}
              disabled={loading}
            >
              <span className="flex items-center gap-2">
                <LucideX className="w-4 h-4" />
                Cancelar
              </span>
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-blue-500 text-white"
            >
              <span className="flex items-center gap-2">
                <LucidePlus className="w-4 h-4" />
                {loading ? "Atualizando..." : "Atualizar"}
              </span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
} 