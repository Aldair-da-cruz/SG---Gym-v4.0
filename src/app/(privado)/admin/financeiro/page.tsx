"use client";

import { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "react-hot-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { _formatarPrecoComMoeda } from "@/util/formater";
import { 
  Hash, 
  User, 
  Mail, 
  Calendar, 
  DollarSign, 
  CheckCircle2, 
  XCircle, 
  Clock 
} from "lucide-react";

interface InscricaoPlanoTreino {
  id: number;
  nome: string;
  email: string;
  estado_pedido_compra: "pendente" | "concluido" | "cancelado";
  plano_treino_id: number;
  created_at: string;
  membroId: number;
  total_pagamento: number;
  usuarioMembroId: number;
}

const estadoColors = {
  pendente: "bg-yellow-100 text-yellow-800",
  concluido: "bg-green-100 text-green-800",
  cancelado: "bg-red-100 text-red-800",
};

export default function FinanceiroPage() {
  const [inscricoes, setInscricoes] = useState<InscricaoPlanoTreino[]>([]);
  const [loading, setLoading] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedInscricao, setSelectedInscricao] =
    useState<InscricaoPlanoTreino | null>(null);
//   const [paymentAmount, setPaymentAmount] = useState("");
//   const [paymentMethod, setPaymentMethod] = useState("");

  useEffect(() => {
    fetchInscricoes();
  }, []);

  const fetchInscricoes = async () => {
    try {
      const response = await fetch("/api/inscricoes-plano-treino");
      const data = await response.json();

      if (!Array.isArray(data)) {
        console.error("Expected array but got:", data);
        setInscricoes([]);
        return;
      }

      setInscricoes(data);
    } catch (error) {
      console.error("Erro ao carregar inscrições:", error);
      toast.error("Erro ao carregar inscrições");
      setInscricoes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: number, newStatus: string) => {
    try {
      if (newStatus === "concluido") {
        setSelectedInscricao(inscricoes.find((insc) => insc.id === id) || null);
        setShowPaymentModal(true);
        return;
      }

      const response = await fetch(`/api/inscricoes-plano-treino/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ estado_pedido_compra: newStatus }),
      });

      
      if (response.ok) {
        toast.success("Estado atualizado com sucesso");
        fetchInscricoes();
      } else {
        toast.error("Erro ao atualizar estado");
      }
    } catch (error) {
      toast.error("Erro ao atualizar estado");
    }
  };

  const handlePaymentSubmit = async () => {
    if (!selectedInscricao) return;

    try {
      const response = await fetch(
        `/api/inscricoes-plano-treino/${selectedInscricao.usuarioMembroId}/concluir`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id_inscricao: selectedInscricao.id,
          }),
        }
      );

      const data = await response.json();
      console.log(data);

      if (data.error) {
        toast.error(data.error);
        window.location.reload();
        return;
      }

      toast.success("Pagamento registrado com sucesso");
      setShowPaymentModal(false);
      fetchInscricoes();
    } catch (error) {
      toast.error("Erro ao registrar pagamento");
    }
  };

  const handleViewDetails = (inscricao: InscricaoPlanoTreino) => {
    setSelectedInscricao(inscricao);
    setShowDetailsModal(true);
  };

  return (
    <div className="container mx-auto py-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          Gerenciamento de Inscrições - Plano de Treino
        </h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={fetchInscricoes}>
            Atualizar
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Inscrições</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-semibold">ID</TableHead>
                  <TableHead className="font-semibold">Membro</TableHead>
                  <TableHead className="font-semibold">Email</TableHead>
                  <TableHead className="font-semibold">
                    Data de Inscrição
                  </TableHead>
                  <TableHead className="font-semibold">Estado</TableHead>
                  <TableHead className="font-semibold text-right">
                    Ações
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inscricoes.map((inscricao) => (
                  <TableRow key={inscricao.id}>
                    <TableCell className="font-medium">
                      {inscricao.id}
                    </TableCell>
                    <TableCell className="font-medium">
                      {inscricao.nome}
                    </TableCell>
                    <TableCell>{inscricao.email}</TableCell>
                    <TableCell>
                      {new Date(inscricao.created_at).toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge
                          className={
                            estadoColors[inscricao.estado_pedido_compra]
                          }
                        >
                          {inscricao.estado_pedido_compra}
                        </Badge>
                        {inscricao.estado_pedido_compra === "pendente" && (
                          <Select
                            defaultValue={inscricao.estado_pedido_compra}
                            onValueChange={(value) =>
                              handleStatusChange(inscricao.id, value)
                            }
                          >
                            <SelectTrigger className="w-[130px]">
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="pendente">Pendente</SelectItem>
                              <SelectItem value="concluido">
                                Concluído
                              </SelectItem>
                              <SelectItem value="cancelado">
                                Cancelado
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      {inscricao.estado_pedido_compra === "concluido" && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => handleViewDetails(inscricao)}
                        >
                          Ver Detalhes
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
                {inscricoes.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      className="text-center py-4 text-muted-foreground"
                    >
                      Nenhuma inscrição encontrada
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={showPaymentModal} onOpenChange={setShowPaymentModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Registrar Pagamento</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="mb-4">
              <Label htmlFor="method">Deseja proceguir com o pagamento?</Label>
              {selectedInscricao && (
                <div className="mt-2 p-4 bg-muted rounded-lg">
                  <p className="text-sm text-muted-foreground">Valor total a pagar:</p>
                  <p className="text-2xl font-bold text-primary">
                    {_formatarPrecoComMoeda({
                      value: selectedInscricao.total_pagamento,
                      simbol: "Kz",
                      setCurrencyOnRight: true,
                    })}
                  </p>
                </div>
              )}
            </div>
            <div className="flex gap-2 w-full justify-end">
              <Button
                variant="outline"
                onClick={() => window.location.reload()}
              >
                Não Pagar
              </Button>
              <Button onClick={handlePaymentSubmit} className="bg-blue-500">
                Confirmar Pagamento
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={showDetailsModal} onOpenChange={setShowDetailsModal}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Detalhes da Inscrição</DialogTitle>
          </DialogHeader>
          {selectedInscricao && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-2">
                  <Hash className="w-5 h-5 text-muted-foreground mt-1" />
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">ID da Inscrição</h3>
                    <p className="mt-1">{selectedInscricao.id}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  {selectedInscricao.estado_pedido_compra === "concluido" ? (
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-1" />
                  ) : selectedInscricao.estado_pedido_compra === "cancelado" ? (
                    <XCircle className="w-5 h-5 text-red-600 mt-1" />
                  ) : (
                    <Clock className="w-5 h-5 text-yellow-600 mt-1" />
                  )}
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Estado</h3>
                    <p className="mt-1">
                      <Badge className={estadoColors[selectedInscricao.estado_pedido_compra]}>
                        {selectedInscricao.estado_pedido_compra}
                      </Badge>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <User className="w-5 h-5 text-muted-foreground mt-1" />
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Membro</h3>
                    <p className="mt-1">{selectedInscricao.nome}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Mail className="w-5 h-5 text-muted-foreground mt-1" />
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Email</h3>
                    <p className="mt-1">{selectedInscricao.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Calendar className="w-5 h-5 text-muted-foreground mt-1" />
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Data de Inscrição</h3>
                    <p className="mt-1">{new Date(selectedInscricao.created_at).toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <DollarSign className="w-5 h-5 text-muted-foreground mt-1" />
                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground">Valor Total</h3>
                    <p className="mt-1 font-semibold">
                      {_formatarPrecoComMoeda({
                        value: selectedInscricao.total_pagamento,
                        simbol: "Kz",
                        setCurrencyOnRight: true,
                      })}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <Button
                  variant="outline"
                  onClick={() => setShowDetailsModal(false)}
                >
                  Fechar
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
