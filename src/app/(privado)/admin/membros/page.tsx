"use client";

import { useEffect, useState } from "react";
import {
  Search,
  Filter,
  Plus,
  Mail,
  Phone,
  Download,
  ChevronDown,
  ChevronUp,
  User,
  FileText,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  CheckCircle,
  XCircle,
  Eye,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "react-hot-toast";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import { TypeMembroApiResponse } from "@/util/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { defaultAvatarUserPhoto } from "@/util/constants";

export default function MembrosPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [sortField, setSortField] = useState<string>("nome");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [membros, setMembros] = useState<TypeMembroApiResponse[]>([]);
  const [filteredMembros, setFilteredMembros] = useState<
    TypeMembroApiResponse[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] =
    useState<TypeMembroApiResponse | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  useEffect(() => {
    fetchMembros();
  }, []);

  useEffect(() => {
    const filtered = membros.filter((membro) => {
      const fullName =
        `${membro.usuario.primeiro_nome} ${membro.usuario.ultimo_nome}`.toLowerCase();
      const email = membro.usuario.email.toLowerCase();
      const phone = membro.usuario.Telefones[0]?.telefone || "";
      const searchLower = searchQuery.toLowerCase();

      return (
        fullName.includes(searchLower) ||
        email.includes(searchLower) ||
        phone.includes(searchLower)
      );
    });

    let sorted = [...filtered];
    if (sortField === "nome") {
      sorted.sort((a, b) => {
        const nameA =
          `${a.usuario.primeiro_nome} ${a.usuario.ultimo_nome}`.toLowerCase();
        const nameB =
          `${b.usuario.primeiro_nome} ${b.usuario.ultimo_nome}`.toLowerCase();
        return sortDirection === "asc"
          ? nameA.localeCompare(nameB)
          : nameB.localeCompare(nameA);
      });
    }
    setFilteredMembros(sorted);
  }, [searchQuery, membros, sortField, sortDirection]);

  const fetchMembros = async () => {
    try {
      const response = await fetch("/api/usuarios/membros");
      const dataApi = await response.json();

      if (dataApi.error) {
        toast.error("Erro ao buscar membros");
        return;
      }
      setMembros(dataApi);
      setFilteredMembros(dataApi);
    } catch (error) {
      console.error("Erro ao buscar membros:", error);
      toast.error("Erro ao carregar lista de membros");
    } finally {
      setLoading(false);
    }
  };
  const downloadPDF = async (membroId: number) => {
    try {
      // Encontra o membro pelo ID
      const membro = membros.find((m) => m.id === membroId);
      if (!membro) {
        toast.error("Membro não encontrado");
        return;
      }

      // Cria um novo documento PDF
      const doc = new jsPDF();

      // Adiciona o cabeçalho
      doc.setFontSize(20);
      doc.setTextColor(41, 128, 185); // Azul corporativo
      doc.text("Ficha do Membro", 105, 15, { align: "center" });

      // Informações do membro
      doc.setFontSize(12);
      doc.setTextColor(0, 0, 0);

      // Adiciona foto do perfil se disponível
      if (membro.usuario.foto_perfil) {
        try {
          await doc.addImage(membro.usuario.foto_perfil, "PNG", 15, 25, 30, 30);
        } catch (error) {
          console.error("Erro ao adicionar imagem do perfil:", error);
        }
      }

      // Dados pessoais
      doc.setFontSize(14);
      doc.setTextColor(41, 128, 185);
      doc.text("Dados Pessoais", 50, 30);
      
      doc.setFontSize(10);
      doc.setTextColor(0, 0, 0);
      const personalData = [
        ["Nome Completo", `${membro.usuario.primeiro_nome} ${membro.usuario.ultimo_nome}`],
        ["Email", membro.usuario.email],
        ["Telefone", membro.usuario.Telefones[0]?.telefone || "N/A"],
        ["Gênero", membro.usuario.genero.descricao],
        ["Data de Nascimento", new Date(membro.data_nascimento).toLocaleDateString()],
        ["Status", membro.usuario.estadoAtivo.valor === 1 ? "Ativo" : "Inativo"],
        ["Membro desde", new Date(membro.data_inicio).toLocaleDateString()],
      ];

      const personalTable = autoTable(doc, {
        startY: 40,
        head: [["Campo", "Informação"]],
        body: personalData,
        theme: "striped",
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontSize: 12,
        },
        styles: {
          fontSize: 10,
          cellPadding: 5,
        },
      });

      // Informações físicas
      doc.setFontSize(14);
      doc.setTextColor(41, 128, 185);
      let currentY = (doc as any).lastAutoTable?.finalY
        ? (doc as any).lastAutoTable.finalY + 15
        : 55;
      doc.text("Informações Físicas", 15, currentY);

      const physicalData = [
        ["Altura", `${membro.altura} cm`],
        ["Peso", `${membro.peso} kg`],
        ["IMC", ((membro.peso / (membro.altura * membro.altura)) * 10000).toFixed(1)],
      ];

      const physicalTable = autoTable(doc, {
        startY: currentY + 5,
        head: [["Medida", "Valor"]],
        body: physicalData,
        theme: "striped",
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontSize: 12,
        },
      });

      currentY = (doc as any).lastAutoTable?.finalY
        ? (doc as any).lastAutoTable.finalY + 15
        : currentY + 30;
      doc.text("Contato de Emergência", 15, currentY);
      currentY = (doc as any).lastAutoTable?.finalY
        ? (doc as any).lastAutoTable.finalY + 15
        : currentY + 30;
      doc.text("Contato de Emergência", 15, currentY);

      const emergencyData: [string, string][] = [
        ["Nome", membro.nome_contato_emergencia || "Não informado"],
        ["Telefone", membro.telefone_contato_emergencia || "Não informado"],
      ];

      const emergencyTable = autoTable(doc, {
        startY: currentY + 5,
        head: [["Campo", "Informação"]],
        body: emergencyData,
        theme: "striped",
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontSize: 12,
        },
      });

      currentY = (doc as any).lastAutoTable?.finalY
        ? (doc as any).lastAutoTable.finalY + 15
        : currentY + 30;
      doc.text("Objetivos e Condições de Saúde", 15, currentY);
      // Objetivos e condições
      doc.setFontSize(14);
      currentY = (doc as any).lastAutoTable?.finalY
        ? (doc as any).lastAutoTable.finalY + 15
        : currentY + 30;
      doc.text("Objetivos e Condições de Saúde", 15, currentY);

      const healthData = [
        ["Objetivos Fitness", membro.objetivos_fitness || "Não informado"],
        ["Condições de Saúde", membro.condicoes_saude || "Nenhuma condição reportada"],
      ];

      autoTable(doc, {
        startY: currentY + 5,
        head: [["Campo", "Informação"]],
        body: healthData,
        theme: "striped",
        headStyles: {
          fillColor: [41, 128, 185],
          textColor: 255,
          fontSize: 12,
        },
        styles: {
          overflow: 'linebreak',
          cellWidth: 'wrap',
        },
      });

      // Adiciona rodapé
      const pageCount = doc.getNumberOfPages();
      doc.setFontSize(8);
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setTextColor(128);
        doc.text(
          `Página ${i} de ${pageCount} - Gerado em ${new Date().toLocaleString()}`,
          doc.internal.pageSize.width - 15, 
          doc.internal.pageSize.height - 10,
          { align: "right" }
        );
      }

      // Salva o PDF
      doc.save(`ficha-membro-${membro.usuario.primeiro_nome.toLowerCase()}-${membro.id}.pdf`);
      toast.success("PDF gerado com sucesso");
    } catch (error) {
      console.error("Erro ao gerar PDF:", error);
      toast.error("Erro ao gerar o PDF");
    }
  };

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const MemberDetailModal = ({ member }: { member: TypeMembroApiResponse }) => (
    <DialogContent className="max-w-3xl">
      <DialogHeader>
        <DialogTitle className="flex items-center gap-2">
          <User className="h-5 w-5 text-gray-500" />
          Detalhes do Membro
        </DialogTitle>
      </DialogHeader>
      <ScrollArea className="max-h-[80vh] overflow-y-auto">
        <div className="space-y-6 p-4">
          <div className="flex items-start space-x-6">
            <Avatar className="h-20 w-20">
              <AvatarImage
                src={
                  member.usuario.foto_perfil || defaultAvatarUserPhoto
                }
              />
              <AvatarFallback>
                <User className="h-12 w-12 text-gray-500" />
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <User className="h-5 w-5 text-gray-400" />
                {member.usuario.primeiro_nome} {member.usuario.ultimo_nome}
              </h3>
              <p className="text-gray-500 flex items-center gap-1">
                <ChevronDown className="h-4 w-4" />
                Membro desde {new Date(member.data_inicio).toLocaleString()}
              </p>
              <div className="mt-2 flex items-center space-x-2">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    member.usuario.estadoAtivo.valor === 1
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {member.usuario.estadoAtivo.valor === 1 ? (
                    <>
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Ativo
                    </>
                  ) : (
                    <>
                      <XCircle className="h-3 w-3 mr-1" />
                      Inativo
                    </>
                  )}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-gray-500 flex items-center gap-1">
                <Mail className="h-4 w-4" />
                Informações Pessoais
              </h4>
              <div className="mt-2 space-y-2">
                <p>
                  <span className="font-medium flex items-center gap-1">
                    <Mail className="h-4 w-4" /> Email:
                  </span>{" "}
                  {member.usuario.email}
                </p>
                <p>
                  <span className="font-medium flex items-center gap-1">
                    <Phone className="h-4 w-4" /> Telefone:
                  </span>{" "}
                  {member.usuario.Telefones[0]?.telefone || "N/A"}
                </p>
                <p>
                  <span className="font-medium flex items-center gap-1">
                    <User className="h-4 w-4" /> Gênero:
                  </span>{" "}
                  {member.usuario.genero.descricao}
                </p>
                <p>
                  <span className="font-medium flex items-center gap-1">
                    <ChevronDown className="h-4 w-4" /> Data de Nascimento:
                  </span>{" "}
                  {new Date(member.data_nascimento).toLocaleString()}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-500 flex items-center gap-1">
                <Filter className="h-4 w-4" />
                Informações Físicas
              </h4>
              <div className="mt-2 space-y-2">
                <p>
                  <span className="font-medium flex items-center gap-1">
                    <ArrowUp className="h-4 w-4" /> Altura:
                  </span>{" "}
                  {member.altura} cm
                </p>
                <p>
                  <span className="font-medium flex items-center gap-1">
                    <ArrowDown className="h-4 w-4" /> Peso:
                  </span>{" "}
                  {member.peso} kg
                </p>
                <p>
                  <span className="font-medium flex items-center gap-1">
                    <ChevronUp className="h-4 w-4" /> IMC:
                  </span>{" "}
                  {(
                    (member.peso / (member.altura * member.altura)) *
                    10000
                  ).toFixed(1)}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-500 flex items-center gap-1">
              <Phone className="h-4 w-4" />
              Contato de Emergência
            </h4>
            <div className="mt-2 space-y-2">
              <p>
                <span className="font-medium flex items-center gap-1">
                  <User className="h-4 w-4" /> Nome:
                </span>{" "}
                {member.nome_contato_emergencia || "Não informado"}
              </p>
              <p>
                <span className="font-medium flex items-center gap-1">
                  <Phone className="h-4 w-4" /> Telefone:
                </span>{" "}
                {member.telefone_contato_emergencia || "Não informado"}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-500 flex items-center gap-1">
              <Plus className="h-4 w-4" />
              Objetivos e Condições
            </h4>
            <div className="mt-2 space-y-2">
              <div>
                <span className="font-medium flex items-center gap-1">
                  <ChevronDown className="h-4 w-4" /> Objetivos Fitness:
                </span>
                <p className="mt-1 text-gray-600">
                  {member.objetivos_fitness || "Não informado"}
                </p>
              </div>
              <div>
                <span className="font-medium flex items-center gap-1">
                  <Filter className="h-4 w-4" /> Condições de Saúde:
                </span>
                <p className="mt-1 text-gray-600">
                  {member.condicoes_saude || "Nenhuma condição reportada"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>
      <div className="flex justify-end space-x-2 p-4 border-t">
        <Button variant="outline" onClick={() => downloadPDF(member.id)}>
          <FileText className="h-4 w-4 mr-2" />
          Baixar Ficha
        </Button>
      </div>
    </DialogContent>
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Membros</h1>
          <p className="mt-1 text-sm text-gray-500">
            Gerencie os membros do seu ginásio
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            {" "}
            <div className="flex-1">
              <TooltipProvider>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                  </div>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center gap-2 pointer-events-none text-gray-400">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Mail className="h-4 w-4" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Buscar por email</p>
                      </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Phone className="h-4 w-4" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Buscar por telefone</p>
                      </TooltipContent>
                    </Tooltip>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <User className="h-4 w-4" />
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Buscar por nome</p>
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <Input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-24"
                    placeholder="Buscar membros por nome, email ou telefone..."
                  />
                </div>
              </TooltipProvider>
            </div>
          </div>

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select
                className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg"
                onChange={(e) => {
                  const filtered = membros.filter((m) =>
                    e.target.value
                      ? m.usuario.estadoAtivo.valor === parseInt(e.target.value)
                      : true
                  );
                  setFilteredMembros(filtered);
                }}
              >
                <option value="">Status</option>
                <option value="1">Ativo</option>
                <option value="0">Inativo</option>
              </select>
            </div>
          )}
        </div>
      </div>

      {/* Members List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Carregando membros...</p>
          </div>
        ) : filteredMembros.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            Nenhum membro encontrado
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead
                    className="cursor-pointer hover:bg-gray-100"
                    onClick={() => handleSort("nome")}
                  >
                    {" "}
                    <div className="flex items-center gap-1">
                      Membro
                      {sortField === "nome" ? (
                        <span className="ml-2">
                          {sortDirection === "asc" ? (
                            <ArrowUp className="h-4 w-4" />
                          ) : (
                            <ArrowDown className="h-4 w-4" />
                          )}
                        </span>
                      ) : (
                        <ArrowUpDown className="h-4 w-4 ml-2" />
                      )}
                    </div>
                  </TableHead>
                  <TableHead>Contato</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Info</TableHead>
                  <TableHead className="text-right">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredMembros.map((membro) => (
                  <TableRow key={membro.id}>
                    <TableCell>
                      <div className="flex items-center">
                        <Avatar className="h-10 w-10">
                          <AvatarImage
                            src={
                              membro.usuario.foto_perfil ||
                              defaultAvatarUserPhoto
                            }
                          />
                          <AvatarFallback>
                            <User className="h-6 w-6 text-gray-500" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="ml-4">
                          <div className="font-medium text-gray-900">
                            {membro.usuario.primeiro_nome}{" "}
                            {membro.usuario.ultimo_nome}
                          </div>
                          <div className="text-sm text-gray-500">
                            Membro desde{" "}
                            {new Date(membro.data_inicio).toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center text-sm text-gray-900">
                        <Mail className="h-4 w-4 mr-1.5 text-gray-400" />
                        {membro.usuario.email}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <Phone className="h-4 w-4 mr-1.5 text-gray-400" />
                        {membro.usuario.Telefones[0]?.telefone || "N/A"}
                      </div>
                    </TableCell>
                    <TableCell>
                      {" "}
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          membro.usuario.estadoAtivo.valor === 1
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {membro.usuario.estadoAtivo.valor === 1 ? (
                          <>
                            <CheckCircle className="h-3 w-3" />
                            Ativo
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3 w-3" />
                            Inativo
                          </>
                        )}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm text-gray-900">
                        IMC:{" "}
                        {(
                          (membro.peso / (membro.altura * membro.altura)) *
                          10000
                        ).toFixed(1)}
                      </div>
                      <div className="text-sm text-gray-500">
                        Último acesso:{" "}
                        {membro.ultimo_login
                          ? new Date(membro.ultimo_login).toLocaleString()
                          : "Nunca"}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            setSelectedMember(membro);
                            setShowDetailModal(true);
                          }}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => downloadPDF(membro.id)}
                        >
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <Dialog open={showDetailModal} onOpenChange={setShowDetailModal}>
        {selectedMember && <MemberDetailModal member={selectedMember} />}
      </Dialog>
    </div>
  );
}
