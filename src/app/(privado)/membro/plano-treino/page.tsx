"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import toast from "react-hot-toast";
// import { useSession } from "next-auth/react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { EstadoPedidoCompra } from "@prisma/client";
import {
  Info,
  Calendar,
  Users,
  Flame,
  DollarSign,
  User,
  Dumbbell,
  ShoppingCart,
  ClipboardList,
  Plus,
  Trash2,
  X,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { Usuario } from "@/util/types";
import { _formatarPrecoComMoeda } from "@/util/formater";
import { TypeLocalStorage } from "@/types/local-storage";

interface PlanoTreino {
  id: number;
  nome: string;
  descricao: string;
  capacidade_maxima_membro: number;
  vagas_disponiveis_membro: number;
  nivel_dificuldade: {
    descricao: string;
  };
  total_calorias_gastas: number;
  foto_plano_treino: string;
  preco: number;
  data_inicio_plano_treino: string;
  data_conclusao_plano_treino: string;
  treinador: {
    usuario: Usuario;
  };
}

interface InscricaoPlanoTreino {
  id: number;
  total_pagamento: number;
  data_inscricao: string;
  estado_pedido_compra: EstadoPedidoCompra;
  ItemInscricoesPlanoTreino: {
    plano_treino: PlanoTreino;
    preco_unitario_plano_treino: number;
  }[];
}

export default function PlanoTreinoPage() {
  //   const { data: session } = useSession();
  //   const { toast } = useToast();
  const [planosTreino, setPlanosTreino] = useState<PlanoTreino[]>([]);
  const [minhasInscricoes, setMinhasInscricoes] = useState<
    InscricaoPlanoTreino[]
  >([]);
  const [carrinho, setCarrinho] = useState<PlanoTreino[]>([]);
  const [currentUserId, setCurrentUserId] = useState<number>(0);
  const [selectedPlano, setSelectedPlano] = useState<PlanoTreino | null>(null);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      const userData: TypeLocalStorage = JSON.parse(user);
      const memberId = userData.id;
      if (memberId) {
        setCurrentUserId(memberId);
      } else {
        toast.error("Você precisa ser um membro para acessar esta página");
      }
    }
  }, []);

  useEffect(() => {
    if (currentUserId) {
      carregarMinhasInscricoes();
    }
  }, [currentUserId]);

  useEffect(() => {
    carregarPlanosTreino();
  }, []);

  const carregarPlanosTreino = async () => {
    try {
      const response = await fetch("/api/plano-treino");
      const data = await response.json();
      setPlanosTreino(data);
    } catch (error) {
      toast.error("Não foi possível carregar os planos de treino");
    }
  };

  const carregarMinhasInscricoes = async () => {
    try {
      const response = await fetch(
        `/api/inscricoes-plano-treino/${currentUserId}/meus-planos`
      );
      const data = await response.json();
      setMinhasInscricoes(Array.isArray(data) ? data : []);
    } catch (error) {
      toast.error("Não foi possível carregar suas inscrições");
      setMinhasInscricoes([]);
    }
  };

  const adicionarAoCarrinho = (plano: PlanoTreino) => {
    if (carrinho.some((item) => item.id === plano.id)) {
      toast.error("Este plano já está no carrinho");
      return;
    }
    setCarrinho([...carrinho, plano]);
    toast.success("Plano adicionado ao carrinho");
  };

  const removerDoCarrinho = (planoId: number) => {
    setCarrinho(carrinho.filter((plano) => plano.id !== planoId));
  };

  const realizarInscricao = async () => {
    try {
      const response = await fetch(
        `/api/inscricoes-plano-treino/${currentUserId}/meus-planos`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            planos: carrinho.map((plano) => ({
              planoTreinoId: plano.id,
              preco_unitario_plano_treino: plano.preco,
            })),
          }),
        }
      );

      const data = await response.json();

      if (data.error) {
        toast.error(data.error);
        return;
      }

      toast.success("Inscrição realizada com sucesso");
      setCarrinho([]);
      carregarMinhasInscricoes();

      // throw new Error("Erro ao realizar inscrição");
    } catch (error) {
      toast.error("Não foi possível realizar a inscrição");
    }
  };

  const cancelarInscricao = async (inscricaoId: number) => {
    const confirm = await toast.promise(
      new Promise((resolve) => {
        toast.custom(
          (t) => (
            <div className="bg-white rounded-lg shadow-lg p-4 max-w-sm mx-auto">
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle className="w-6 h-6 text-red-500" />
                <h3 className="font-semibold">Confirmar Cancelamento</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Tem certeza que deseja cancelar esta inscrição?
              </p>
              <div className="flex justify-end gap-2">
                <button
                  onClick={() => {
                    toast.dismiss(t.id);
                    resolve(false);
                  }}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
                >
                  Não
                </button>
                <button
                  onClick={() => {
                    toast.dismiss(t.id);
                    resolve(true);
                  }}
                  className="px-4 py-2 text-sm font-medium text-white bg-red-500 rounded-md hover:bg-red-600"
                >
                  Sim, Cancelar
                </button>
              </div>
            </div>
          ),
          { duration: Infinity }
        );
      }),
      {
        loading: "Processando...",
        success: "Inscrição cancelada com sucesso",
        error: "Não foi possível cancelar a inscrição",
      }
    );

    if (!confirm) return;

    try {
      const response = await fetch(
        `/api/inscricoes-plano-treino/${currentUserId}/cancelar`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id_inscricao: inscricaoId,
          }),
        }
      );

      const data = await response.json();
      if (data.error) {
        toast.error(data.error);
        return;
      }

      toast.success("Inscrição cancelada com sucesso");
      carregarMinhasInscricoes();
    } catch (error) {
      toast.error("Não foi possível cancelar a inscrição");
    }
  };

  return (
    <div className="container mx-auto py-8 space-y-6">
      <div className="flex items-center gap-3 mb-8">
        <Dumbbell className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-bold">Planos de Treino</h1>
      </div>

      <Tabs defaultValue="disponiveis" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 lg:w-[400px] ">
          <TabsTrigger value="disponiveis" className="flex items-center gap-2">
            <ClipboardList className="w-4 h-4" />
            Disponíveis
          </TabsTrigger>
          <TabsTrigger value="carrinho" className="flex items-center gap-2">
            <ShoppingCart className="w-4 h-4" />
            Carrinho ({carrinho.length})
          </TabsTrigger>
          <TabsTrigger
            value="minhas-inscricoes"
            className="flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4" />
            Minhas Inscrições
          </TabsTrigger>
        </TabsList>

        <TabsContent value="disponiveis">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {planosTreino.map((plano) => (
              <Card
                key={plano.id}
                className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <CardHeader>
                  <div className="flex justify-between items-start gap-4">
                    <CardTitle className="text-xl line-clamp-1">
                      {plano.nome}
                    </CardTitle>
                    <Badge
                      style={{
                        backgroundColor:
                          plano.nivel_dificuldade.descricao.toLowerCase() ===
                          "iniciante"
                            ? "#3b82f6"
                            : plano.nivel_dificuldade.descricao.toLowerCase() ===
                              "intermediario"
                            ? "#facc15"
                            : plano.nivel_dificuldade.descricao.toLowerCase() ===
                              "avançado"
                            ? "#ef4444"
                            : undefined,
                        color:
                          plano.nivel_dificuldade.descricao.toLowerCase() ===
                          "intermediario"
                            ? "#000"
                            : "#fff",
                      }}
                      className="whitespace-nowrap"
                    >
                      {plano.nivel_dificuldade.descricao}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-gray-100">
                      {plano.foto_plano_treino ? (
                        <img
                          src={plano.foto_plano_treino}
                          alt={plano.nome}
                          className="object-cover w-full h-full"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Dumbbell className="w-16 h-16 text-gray-400" />
                        </div>
                      )}
                    </div>

                    <p className="text-sm text-gray-500 line-clamp-2">
                      {plano.descricao}
                    </p>

                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg">
                        <Users className="w-4 h-4 text-primary" />
                        <span>{plano.vagas_disponiveis_membro} vagas</span>
                      </div>
                      <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg">
                        <Flame className="w-4 h-4 text-orange-500" />
                        <span>{plano.total_calorias_gastas} cal</span>
                      </div>
                      <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg">
                        <DollarSign className="w-4 h-4 text-green-500" />
                        <span>
                          {_formatarPrecoComMoeda({
                            value: plano.preco,
                            simbol: "Kz",
                            setCurrencyOnRight: true,
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg">
                        <Calendar className="w-4 h-4 text-blue-500" />
                        <span>
                          {format(
                            new Date(plano.data_inicio_plano_treino),
                            "dd/MM/yyyy",
                            { locale: ptBR }
                          )}
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        onClick={() => adicionarAoCarrinho(plano)}
                        disabled={plano.vagas_disponiveis_membro === 0}
                        className="flex-1 bg-blue-500 hover:bg-blue-600"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Adicionar
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setSelectedPlano(plano)}
                        className="flex-1"
                      >
                        <Info className="w-4 h-4 mr-2" />
                        Detalhes
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="minhas-inscricoes">
          <div className="space-y-4">
            {minhasInscricoes.length === 0 ? (
              <div className="text-center py-12">
                <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">
                  Você ainda não possui inscrições em planos de treino.
                </p>
              </div>
            ) : (
              minhasInscricoes.map((inscricao) => (
                <Card
                  key={inscricao.id}
                  className="hover:shadow-md transition-shadow"
                >
                  <CardHeader>
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-3">
                        <ClipboardList className="w-5 h-5 text-primary" />
                        <CardTitle>Inscrição #{inscricao.id}</CardTitle>
                      </div>
                      <Badge
                        variant={
                          inscricao.estado_pedido_compra === "pendente"
                            ? "secondary"
                            : "default"
                        }
                        className="flex items-center gap-1"
                      >
                        {inscricao.estado_pedido_compra === "pendente" ? (
                          <AlertCircle className="w-3 h-3 text-orange-300" />
                        ) : (
                          <CheckCircle2 className="w-3 h-3 text-green-300" />
                        )}
                        {inscricao.estado_pedido_compra}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {inscricao.ItemInscricoesPlanoTreino.map((item) => (
                        <div
                          key={item.plano_treino.id}
                          className="border-b pb-4 last:border-0"
                        >
                          <div className="flex items-center gap-3 mb-2">
                            <Dumbbell className="w-5 h-5 text-primary" />
                            <p className="font-medium">
                              {item.plano_treino.nome}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-gray-500">
                            <DollarSign className="w-4 h-4" />
                            <span>
                              {_formatarPrecoComMoeda({
                                value: item.preco_unitario_plano_treino,
                                simbol: "Kz",
                                setCurrencyOnRight: true,
                              })}
                            </span>
                          </div>
                        </div>
                      ))}
                      <div className="flex items-center justify-between pt-4">
                        <div className="flex items-center gap-2">
                          <DollarSign className="w-5 h-5 text-primary" />
                          <p className="font-bold">
                            Total:
                            {_formatarPrecoComMoeda({
                              value: inscricao.total_pagamento,
                              simbol: "Kz",
                              setCurrencyOnRight: true,
                            })}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {format(
                              new Date(inscricao.data_inscricao),
                              "dd/MM/yyyy",
                              { locale: ptBR }
                            )}
                          </span>
                        </div>
                      </div>
                      {inscricao.estado_pedido_compra ===
                        EstadoPedidoCompra.pendente && (
                        <div className="flex justify-end">
                          <Button
                            //   variant="destructive"

                            onClick={() => cancelarInscricao(inscricao.id)}
                            className=" bg-red-400 hover:bg-red-500"
                          >
                            <X className="w-4 h-4 mr-2" />
                            Cancelar Inscrição
                          </Button>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        <TabsContent value="carrinho">
          <div className="space-y-4">
            {carrinho.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Seu carrinho está vazio</p>
              </div>
            ) : (
              <>
                {carrinho.map((plano) => (
                  <Card
                    key={plano.id}
                    className="hover:shadow-md transition-shadow"
                  >
                    <CardHeader>
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <Dumbbell className="w-5 h-5 text-primary" />
                          <CardTitle>{plano.nome}</CardTitle>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removerDoCarrinho(plano.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-2">
                        <DollarSign className="w-4 h-4 text-primary" />
                        <p className="font-medium">
                          {_formatarPrecoComMoeda({
                            value: plano.preco,
                            simbol: "Kz",
                            setCurrencyOnRight: true,
                          })}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
                <Card className="mt-6">
                  <CardContent className="pt-6">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm text-gray-500">Total a pagar</p>
                        <p className="text-2xl font-bold">
                          {_formatarPrecoComMoeda({
                            value: carrinho.reduce(
                              (acc, plano) => acc + plano.preco,
                              0
                            ),
                            simbol: "Kz",
                            setCurrencyOnRight: true,
                          })}
                        </p>
                      </div>
                      <Button
                        onClick={realizarInscricao}
                        size="lg"
                        className="bg-blue-500 hover:bg-blue-600"
                      >
                        <CheckCircle2 className="w-4 h-4 mr-2" />
                        Realizar Inscrição
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </>
            )}
          </div>
        </TabsContent>

        <Dialog
          open={!!selectedPlano}
          onOpenChange={() => setSelectedPlano(null)}
        >
          {selectedPlano && (
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle className="text-2xl">
                  {selectedPlano.nome}
                </DialogTitle>
                <Badge
                  style={{
                    backgroundColor:
                      selectedPlano.nivel_dificuldade.descricao.toLowerCase() ===
                      "iniciante"
                        ? "#3b82f6"
                        : selectedPlano.nivel_dificuldade.descricao.toLowerCase() ===
                          "intermediario"
                        ? "#facc15"
                        : selectedPlano.nivel_dificuldade.descricao.toLowerCase() ===
                          "avançado"
                        ? "#ef4444"
                        : undefined,
                    color:
                      selectedPlano.nivel_dificuldade.descricao.toLowerCase() ===
                      "intermediario"
                        ? "#000"
                        : "#fff",
                  }}
                  className="w-fit"
                >
                  {selectedPlano.nivel_dificuldade.descricao}
                </Badge>
              </DialogHeader>

              <div className="space-y-6">
                <div className="relative aspect-video w-full h-44 overflow-hidden rounded-lg bg-gray-100">
                  {selectedPlano.foto_plano_treino ? (
                    <img
                      src={selectedPlano.foto_plano_treino}
                      alt={selectedPlano.nome}
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Dumbbell className="w-24 h-24 text-gray-400" />
                    </div>
                  )}
                </div>

                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold mb-2">Descrição</h3>
                    <p className="text-gray-600">{selectedPlano.descricao}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Users className="w-6 h-6 text-primary" />
                        <div>
                          <p className="text-sm text-gray-500">
                            Vagas Disponíveis
                          </p>
                          <p className="font-medium">
                            {selectedPlano.vagas_disponiveis_membro} de{" "}
                            {selectedPlano.capacidade_maxima_membro}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Flame className="w-6 h-6 text-orange-500" />
                        <div>
                          <p className="text-sm text-gray-500">Calorias</p>
                          <p className="font-medium">
                            {selectedPlano.total_calorias_gastas} cal
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <User className="w-6 h-6 text-blue-500" />
                        <div>
                          <p className="text-sm text-gray-500">
                            Treinador Responsável
                          </p>
                          <p className="font-medium">{`${selectedPlano.treinador.usuario.primeiro_nome} ${selectedPlano.treinador.usuario.ultimo_nome}`}</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <Calendar className="w-6 h-6 text-blue-500" />
                        <div>
                          <p className="text-sm text-gray-500">
                            Data de Início
                          </p>
                          <p className="font-medium">
                            {format(
                              new Date(selectedPlano.data_inicio_plano_treino),
                              "dd/MM/yyyy",
                              { locale: ptBR }
                            )}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Calendar className="w-6 h-6 text-blue-500" />
                        <div>
                          <p className="text-sm text-gray-500">
                            Data de Término
                          </p>
                          <p className="font-medium">
                            {format(
                              new Date(
                                selectedPlano.data_conclusao_plano_treino
                              ),
                              "dd/MM/yyyy",
                              { locale: ptBR }
                            )}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <DollarSign className="w-6 h-6 text-green-500" />
                        <div>
                          <p className="text-sm text-gray-500">Preço</p>
                          <p className="font-medium">
                            {_formatarPrecoComMoeda({
                              value: selectedPlano.preco,
                              simbol: "Kz",
                              setCurrencyOnRight: true,
                            })}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t">
                    <div>
                      <p className="text-sm text-gray-500">Valor Total</p>
                      <p className="text-2xl font-bold">
                        {_formatarPrecoComMoeda({
                          value: selectedPlano.preco,
                          simbol: "Kz",
                          setCurrencyOnRight: true,
                        })}
                      </p>
                    </div>
                    <Button
                      onClick={() => {
                        adicionarAoCarrinho(selectedPlano);
                        setSelectedPlano(null);
                      }}
                      disabled={selectedPlano.vagas_disponiveis_membro === 0}
                      size="lg"
                      className="bg-blue-500 hover:bg-blue-600"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Adicionar ao Carrinho
                    </Button>
                  </div>
                </div>
              </div>
            </DialogContent>
          )}
        </Dialog>
      </Tabs>
    </div>
  );
}
