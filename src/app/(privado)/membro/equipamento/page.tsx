"use client";

import { useState, useEffect } from "react";
import {
  Plus,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  Eye,
  Edit,
  Package,
  BadgeDollarSign,
  DollarSign,
  User,
  Clock,
  AlignLeft,
  Barcode,
  StickyNote,
  ArrowUpDown,
  Dumbbell,
  CalendarDays,
  Info,
  Factory,
  Download,
} from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import toast from "react-hot-toast";
import { _formatarPrecoComMoeda } from "@/util/formater";
import { Button } from "@/components/ui/button";
import { GetOnlyDataApiResponse } from "@/util/types";
import { motion } from "framer-motion";
// import { Modal } from "@/components/ui/modal";

export default function EquipamentosPage() {
  const [equipments, setEquipments] = useState<TypeEquipamentosApiResponse[]>(
    []
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [sortField, setSortField] = useState("nome");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [selectedStatus, setSelectedStatus] = useState("");
  const [estados, setEstados] = useState<GetOnlyDataApiResponse[]>([]);
  const [modelos, setModelos] = useState<GetOnlyDataApiResponse[]>();
  const [fabricantes, setFabricantes] = useState<GetOnlyDataApiResponse[]>();

  const [selectedEquipment, setSelectedEquipment] =
    useState<TypeEquipamentosApiResponse | null>(null);
  const [editingEquipment, setEditingEquipment] =
    useState<TypeEquipamentosApiResponse | null>(null);
  const [isAddingEquipment, setIsAddingEquipment] = useState(false);
  const [newEquipment, setNewEquipment] = useState({
    nome: "",
    numero_serie: "",
    descricao: "",
    observacoes: "",
    custo: 0,
    fabricanteEquipamentoId: "",
    modeloEquipamentoId: "",
    estadoEquipamentoId: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleDownloadList = async () => {
    // Dynamically import jsPDF and autoTable
    const [{ jsPDF }, autoTable] = await Promise.all([
      import("jspdf"),
      import("jspdf-autotable"),
    ]);

    const doc = new jsPDF({
      orientation: "landscape",
      unit: "pt",
      format: "A4",
    });

    // Title
    doc.setFontSize(18);
    doc.setTextColor("#2563eb"); // blue-600
    doc.text("Lista de Equipamentos", 40, 40);

    // Subtitle
    doc.setFontSize(11);
    doc.setTextColor("#6b7280"); // gray-500
    doc.text(
      `Exportado em ${new Date().toLocaleDateString(
        "pt-BR"
      )} às ${new Date().toLocaleTimeString("pt-BR")}`,
      40,
      60
    );

    // Table columns
    const columns = [
      { header: "Nome", dataKey: "nome" },
      { header: "Fabricante", dataKey: "fabricante" },
      { header: "Modelo", dataKey: "modelo" },
      { header: "Nº Série", dataKey: "numero_serie" },
      { header: "Estado", dataKey: "estado" },
      { header: "Custo", dataKey: "custo" },
      { header: "Descrição", dataKey: "descricao" },
      { header: "Observações", dataKey: "observacoes" },
      { header: "Registro", dataKey: "criado_em" },
      { header: "Atualização", dataKey: "atualizado_em" },
    ];

    // Table rows
    type RowType = {
      nome: string;
      fabricante: string;
      modelo: string;
      numero_serie: string;
      estado: string;
      custo: string;
      descricao: string;
      observacoes: string;
      criado_em: string;
      atualizado_em: string;
    };
    const rows: RowType[] = filteredEquipments.map((equipment) => ({
      nome: equipment.nome,
      fabricante: equipment.fabricante.descricao,
      modelo: equipment.modelo.descricao,
      numero_serie: equipment.numero_serie,
      estado: equipment.estado.descricao,
      custo: _formatarPrecoComMoeda({
        value: equipment.custo,
        setCurrencyOnRight: true,
        simbol: "Kz",
      }),
      descricao: equipment.descricao || "",
      observacoes: equipment.observacoes || "",
      criado_em: new Date(equipment.criado_em).toLocaleDateString("pt-BR"),
      atualizado_em: new Date(equipment.atualizado_em).toLocaleDateString(
        "pt-BR"
      ),
    }));

    // Column widths for better fit
    const columnStyles = {
      nome: { cellWidth: 80 },
      fabricante: { cellWidth: 70 },
      modelo: { cellWidth: 70 },
      numero_serie: { cellWidth: 60 },
      estado: { cellWidth: 60 },
      custo: { cellWidth: 55 },
      descricao: { cellWidth: 120 },
      observacoes: { cellWidth: 120 },
      criado_em: { cellWidth: 60 },
      atualizado_em: { cellWidth: 60 },
    };

    autoTable.default(doc, {
      startY: 80,
      columns,
      body: rows,
      styles: {
        font: "helvetica",
        fontSize: 9,
        cellPadding: 4,
        valign: "middle",
        textColor: "#374151", // gray-700
        overflow: "linebreak",
        minCellHeight: 18,
      },
      headStyles: {
        fillColor: [37, 99, 235], // blue-600
        textColor: "#fff",
        fontStyle: "bold",
        halign: "center",
        fontSize: 10,
        cellPadding: 5,
      },
      bodyStyles: {
        halign: "left",
        fontSize: 9,
      },
      alternateRowStyles: {
        fillColor: [243, 244, 246], // gray-100
      },
      columnStyles,
      rowPageBreak: "avoid",
      theme: "striped",
      margin: { left: 30, right: 30 },
      tableLineColor: [209, 213, 219], // gray-200
      tableLineWidth: 0.5,
      didDrawPage: (data) => {
        // Optional: Add page number at the bottom
        const pageCount = doc.getNumberOfPages();
        doc.setFontSize(9);
        doc.setTextColor("#6b7280");
        doc.text(
          `Página ${doc.getCurrentPageInfo().pageNumber} de ${pageCount}`,
          doc.internal.pageSize.getWidth() - 100,
          doc.internal.pageSize.getHeight() - 10
        );
      },
    });

    doc.save(`equipamentos_${new Date().toISOString().split("T")[0]}.pdf`);
  };

  useEffect(() => {
    loadEquipments();
    loadEstados();
    loadModelos();
    loadFabricantes();
  }, []);

  const handleAddEquipment = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/equipamentos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newEquipment),
      });

      const dataApi = await response.json();
      if (dataApi.error) {
        toast.error("Falha ao criar o equipamento");
        return;
      }

      toast.success("Equipamento criado com sucesso!");
      setIsAddingEquipment(false);
      setNewEquipment({
        nome: "",
        numero_serie: "",
        descricao: "",
        observacoes: "",
        custo: 0,
        fabricanteEquipamentoId: "",
        modeloEquipamentoId: "",
        estadoEquipamentoId: "",
      });
      loadEquipments(); // Refresh the list
    } catch (error) {
      console.error("Error creating equipment:", error);
      toast.error("Erro ao criar o equipamento");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNewEquipmentChange = (field: string, value: any) => {
    setNewEquipment((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEquipment) return;

    setIsSubmitting(true);
    try {
      const response = await fetch(`/api/equipamentos/${editingEquipment.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          nome: editingEquipment.nome,
          numero_serie: editingEquipment.numero_serie,
          descricao: editingEquipment.descricao,
          observacoes: editingEquipment.observacoes,
          custo: editingEquipment.custo,
          estadoEquipamentoId: editingEquipment.estadoEquipamentoId,
          fabricanteEquipamentoId: editingEquipment.fabricanteEquipamentoId,
          modeloEquipamentoId: editingEquipment.modeloEquipamentoId,
        }),
      });

      if (!response.ok) {
        throw new Error("Falha ao atualizar o equipamento");
      }

      toast.success("Equipamento atualizado com sucesso!");
      setEditingEquipment(null);
      loadEquipments(); // Refresh the list
    } catch (error) {
      console.error("Error updating equipment:", error);
      toast.error("Erro ao atualizar o equipamento");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditChange = (
    field: keyof TypeEquipamentosApiResponse,
    value: any
  ) => {
    if (!editingEquipment) return;

    setEditingEquipment((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        [field]: value,
      };
    });
  };

  async function loadModelos() {
    try {
      const response = await fetch("/api/modelos-equipamentos");
      const data = await response.json();
      if (data.error) {
        toast.error(data.error);
        return;
      }
      setModelos(data);
    } catch (err) {
      console.error("Erro ao carregar modelos:", err);
      toast.error("Erro ao carregar modelos de equipamentos");
    }
  }

  async function loadFabricantes() {
    try {
      const response = await fetch("/api/fabricantes-equipamentos");
      const data = await response.json();
      if (data.error) {
        toast.error(data.error);
        return;
      }
      setFabricantes(data);
    } catch (err) {
      console.error("Erro ao carregar fabricantes:", err);
      toast.error("Erro ao carregar fabricantes de equipamentos");
    }
  }

  async function loadEquipments() {
    try {
      const response = await fetch("/api/equipamentos");
      const dataApi = await response.json();

      if (dataApi.error) {
        toast.error(dataApi.error);
        return;
      }
      setEquipments(dataApi);
      setError(null);
    } catch (err) {
      setError("Erro ao carregar equipamentos");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function loadEstados() {
    try {
      const response = await fetch("/api/estados-equipamentos");
      const data = await response.json();

      if (data.error) {
        toast.error(data.error);
        return;
      }
      setEstados(data);
    } catch (err) {
      console.error("Erro ao carregar estados:", err);
      toast.error("Erro ao carregar estados dos equipamentos");
    }
  }

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const filteredEquipments = equipments
    .filter((item) => {
      const matchesSearch =
        item.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.descricao?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.fabricante.descricao
          .toLowerCase()
          .includes(searchQuery.toLowerCase());

      const matchesStatus =
        !selectedStatus || item.estado.descricao === selectedStatus;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let valueA, valueB;

      switch (sortField) {
        case "nome":
          valueA = a.nome;
          valueB = b.nome;
          break;
        case "fabricante":
          valueA = a.fabricante.descricao;
          valueB = b.fabricante.descricao;
          break;
        case "modelo":
          valueA = a.modelo.descricao;
          valueB = b.modelo.descricao;
          break;
        case "estado":
          valueA = a.estado.descricao;
          valueB = b.estado.descricao;
          break;
        default:
          valueA = a[sortField as keyof TypeEquipamentosApiResponse];
          valueB = b[sortField as keyof TypeEquipamentosApiResponse];
      }

      if (sortDirection === "asc") {
        return valueA > valueB ? 1 : -1;
      } else {
        return valueA < valueB ? 1 : -1;
      }
    });

  return (
    <div className="space-y-6 p-10">
      {/* Page Header */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex justify-between items-center"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Equipamentos</h1>
          <p className="mt-1 text-sm text-gray-500">
            Gerencie os equipamentos do ginásio
          </p>
        </div>
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleDownloadList}
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            <Download className="h-5 w-5 mr-2" />
            Baixar Lista
          </motion.button>
        </div>
      </motion.div>

      {/* Search and Filters */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="bg-white rounded-xl shadow-sm border border-gray-100"
      >
        <div className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                  placeholder="Buscar equipamentos..."
                />
              </div>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              <Filter className="h-5 w-5 mr-2" />
              Filtros
              {showFilters ? (
                <ChevronUp className="h-4 w-4 ml-2" />
              ) : (
                <ChevronDown className="h-4 w-4 ml-2" />
              )}
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg"
              >
                <option value="">Todos os Status</option>
                {estados.map((estado) => (
                  <option key={estado.id} value={estado.descricao}>
                    {estado.descricao}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>
      </motion.div>

      {/* Equipment Grid */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
      >
        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Carregando equipamentos...</p>
          </div>
        ) : error ? (
          <div className="p-8 text-center text-red-600">{error}</div>
        ) : filteredEquipments.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            Nenhum equipamento encontrado
          </div>
        ) : (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredEquipments.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white rounded-xl border border-gray-200 shadow-lg hover:shadow-md transition-shadow duration-200"
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center rounded-xl bg-gradient-to-tr from-blue-100 to-blue-200 text-blue-600">
                          <Dumbbell className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900">
                            {item.nome}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {item.fabricante.descricao}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => setSelectedEquipment(item)}
                          className="p-2 text-gray-400 hover:text-gray-500 rounded-lg hover:bg-gray-100 transition-colors"
                          title="Ver detalhes"
                        >
                          <Eye className="h-5 w-5" />
                        </button>
                      </div>
                    </div>

                    <div className="mt-4 space-y-3">
                      <div className="flex items-center text-sm text-gray-600">
                        <Package className="h-4 w-4 mr-2 text-gray-400" />
                        <span>{item.modelo.descricao}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <Barcode className="h-4 w-4 mr-2 text-gray-400" />
                        <span>{item.numero_serie}</span>
                      </div>
                      <div className="flex items-center text-sm">
                        <BadgeDollarSign className="h-4 w-4 mr-2 text-green-500" />
                        <span className="text-green-600 font-medium">
                          {_formatarPrecoComMoeda({
                            value: item.custo,
                            setCurrencyOnRight: true,
                            simbol: "Kz",
                          })}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            item.estado.descricao === "Funcionando" 
                              ? "bg-blue-100 text-blue-800"
                              : item.estado.descricao === "Em manutenção"
                              ? "bg-yellow-100 text-yellow-800"
                              : (item.estado.descricao === "Quebrado" || item.estado.descricao === "Obsoleto")
                              ? "bg-red-100 text-red-800"
                              : "bg-gray-100 text-gray-800"
                          }`}>
                            {item.estado.descricao}
                          </span>
                        </div>
                        <div className="text-xs text-gray-500">
                          <CalendarDays className="inline h-3 w-3 mr-1" />
                          {new Date(item.criado_em).toLocaleDateString("pt-BR")}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </motion.div>

      {/* Equipment Details Modal */}
      <Dialog
        open={!!selectedEquipment}
        onOpenChange={() => setSelectedEquipment(null)}
      >
        <DialogContent className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Dumbbell className="h-5 w-5 text-blue-600" />
                <span className="text-lg font-bold">Detalhes do Equipamento</span>
              </DialogTitle>
            </DialogHeader>
            <div className="mt-6">
              {selectedEquipment && (
                <div className="space-y-8">
                  <div className="flex items-start gap-6">
                    <div className="h-24 w-24 flex items-center justify-center rounded-xl bg-gradient-to-tr from-blue-100 to-blue-200 text-blue-600 shadow-inner border border-blue-200">
                      <Dumbbell className="h-12 w-12" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold text-gray-900 mb-1 flex items-center gap-2">
                        <span>{selectedEquipment.nome}</span>
                        <span className="ml-2 px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-medium text-xs flex items-center gap-1">
                          <ChevronUp className="h-3 w-3" />
                          {selectedEquipment.estado.descricao}
                        </span>
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <CalendarDays className="h-4 w-4" />
                        <span>
                          Registrado em{" "}
                          {new Date(
                            selectedEquipment.criado_em
                          ).toLocaleDateString("pt-BR")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-500 mb-3 flex items-center gap-1">
                        <Info className="h-4 w-4 text-blue-400" />
                        Informações Básicas
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <Factory className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-700">
                            Fabricante:
                          </span>
                          <p className="text-gray-600">
                            {selectedEquipment.fabricante.descricao}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Package className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-700">
                            Modelo:
                          </span>
                          <p className="text-gray-600">
                            {selectedEquipment.modelo.descricao}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Barcode className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-700">
                            Número de Série:
                          </span>
                          <p className="text-gray-600">
                            {selectedEquipment.numero_serie}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-gray-500 mb-3 flex items-center gap-1">
                        <BadgeDollarSign className="h-4 w-4 text-green-400" />
                        Informações Adicionais
                      </h4>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <DollarSign className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-700">
                            Custo:
                          </span>
                          <p className="text-gray-600">
                            {_formatarPrecoComMoeda({
                              value: selectedEquipment.custo,
                              setCurrencyOnRight: true,
                              simbol: "Kz",
                            })}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-700">
                            Registrado por:
                          </span>
                          <p className="text-gray-600">
                            {
                              selectedEquipment.registado_por_usuario.usuario
                                .primeiro_nome
                            }{" "}
                            {
                              selectedEquipment.registado_por_usuario.usuario
                                .ultimo_nome
                            }
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-gray-400" />
                          <span className="text-sm font-medium text-gray-700">
                            Última atualização:
                          </span>
                          <p className="text-gray-600">
                            {new Date(
                              selectedEquipment.atualizado_em
                            ).toLocaleDateString("pt-BR")}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {selectedEquipment.descricao && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-500 mb-3 flex items-center gap-1">
                        <AlignLeft className="h-4 w-4 text-blue-400" />
                        Descrição
                      </h4>
                      <p className="text-gray-600 whitespace-pre-line">
                        {selectedEquipment.descricao}
                      </p>
                    </div>
                  )}

                  {selectedEquipment.observacoes && (
                    <div>
                      <h4 className="text-sm font-semibold text-gray-500 mb-3 flex items-center gap-1">
                        <StickyNote className="h-4 w-4 text-yellow-400" />
                        Observações
                      </h4>
                      <p className="text-gray-600 whitespace-pre-line">
                        {selectedEquipment.observacoes}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog
        open={!!editingEquipment}
        onOpenChange={() => setEditingEquipment(null)}
      >
        <DialogContent className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Edit className="h-5 w-5 text-blue-600" />
                <span className="text-lg font-bold">Editar Equipamento</span>
              </DialogTitle>
            </DialogHeader>
            {editingEquipment && (
              <form onSubmit={handleEditSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="nome"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      <Dumbbell className="inline h-4 w-4 mr-1 text-blue-500" />
                      Nome
                    </label>
                    <div className="relative">
                      <Dumbbell className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-400 pointer-events-none" />
                      <input
                        type="text"
                        id="nome"
                        value={editingEquipment.nome}
                        onChange={(e) => handleEditChange("nome", e.target.value)}
                        className="pl-10 pr-4 py-2 w-full rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white text-gray-900 transition placeholder-gray-400 shadow-sm"
                        required
                        placeholder="Nome do equipamento"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="numero_serie"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      <Barcode className="inline h-4 w-4 mr-1 text-gray-500" />
                      Número de Série
                    </label>
                    <div className="relative">
                      <Barcode className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                      <input
                        type="text"
                        id="numero_serie"
                        value={editingEquipment.numero_serie}
                        onChange={(e) =>
                          handleEditChange("numero_serie", e.target.value)
                        }
                        className="pl-10 pr-4 py-2 w-full rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white text-gray-900 transition placeholder-gray-400 shadow-sm"
                        required
                        placeholder="Número de série"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="fabricanteEquipamentoId"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      <Factory className="inline h-4 w-4 mr-1 text-gray-500" />
                      Fabricante
                    </label>
                    <div className="relative">
                      <Factory className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                      <select
                        id="fabricanteEquipamentoId"
                        value={editingEquipment.fabricanteEquipamentoId}
                        onChange={(e) =>
                          handleEditChange(
                            "fabricanteEquipamentoId",
                            parseInt(e.target.value)
                          )
                        }
                        className="pl-10 pr-8 py-2 w-full rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white text-gray-900 transition shadow-sm"
                        required
                      >
                        <option value="">Selecione</option>
                        {fabricantes?.map((fab) => (
                          <option key={fab.id} value={fab.id}>
                            {fab.descricao}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="modeloEquipamentoId"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      <Package className="inline h-4 w-4 mr-1 text-gray-500" />
                      Modelo
                    </label>
                    <div className="relative">
                      <Package className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                      <select
                        id="modeloEquipamentoId"
                        value={editingEquipment.modeloEquipamentoId}
                        onChange={(e) =>
                          handleEditChange(
                            "modeloEquipamentoId",
                            parseInt(e.target.value)
                          )
                        }
                        className="pl-10 pr-8 py-2 w-full rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white text-gray-900 transition shadow-sm"
                        required
                      >
                        <option value="">Selecione</option>
                        {modelos?.map((mod) => (
                          <option key={mod.id} value={mod.id}>
                            {mod.descricao}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="custo"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      <DollarSign className="inline h-4 w-4 mr-1 text-green-500" />
                      Custo
                    </label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-green-400 pointer-events-none" />
                      <input
                        type="number"
                        id="custo"
                        value={editingEquipment.custo}
                        onChange={(e) =>
                          handleEditChange("custo", parseFloat(e.target.value))
                        }
                        className="pl-10 pr-4 py-2 w-full rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white text-gray-900 transition placeholder-gray-400 shadow-sm"
                        required
                        min="0"
                        step="0.01"
                        placeholder="Custo"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="estadoEquipamentoId"
                      className="block text-sm font-medium text-gray-700 mb-1"
                    >
                      <Info className="inline h-4 w-4 mr-1 text-blue-500" />
                      Estado
                    </label>
                    <div className="relative">
                      <Info className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-400 pointer-events-none" />
                      <select
                        id="estadoEquipamentoId"
                        value={editingEquipment.estadoEquipamentoId}
                        onChange={(e) =>
                          handleEditChange(
                            "estadoEquipamentoId",
                            parseInt(e.target.value)
                          )
                        }
                        className="pl-10 pr-8 py-2 w-full rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white text-gray-900 transition shadow-sm"
                        required
                      >
                        <option value="">Selecione</option>
                        {estados.map((estado) => (
                          <option key={estado.id} value={estado.id}>
                            {estado.descricao}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="descricao"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    <AlignLeft className="inline h-4 w-4 mr-1 text-blue-400" />
                    Descrição
                  </label>
                  <div className="relative">
                    <AlignLeft className="absolute left-3 top-3 h-4 w-4 text-blue-300 pointer-events-none" />
                    <textarea
                      id="descricao"
                      value={editingEquipment.descricao || ""}
                      onChange={(e) =>
                        handleEditChange("descricao", e.target.value)
                      }
                      rows={3}
                      className="pl-10 pr-4 pt-3 pb-2 w-full rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white text-gray-900 transition placeholder-gray-400 resize-none shadow-sm"
                      placeholder="Descrição detalhada do equipamento"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="observacoes"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    <StickyNote className="inline h-4 w-4 mr-1 text-yellow-400" />
                    Observações
                  </label>
                  <div className="relative">
                    <StickyNote className="absolute left-3 top-3 h-4 w-4 text-yellow-300 pointer-events-none" />
                    <textarea
                      id="observacoes"
                      value={editingEquipment.observacoes || ""}
                      onChange={(e) =>
                        handleEditChange("observacoes", e.target.value)
                      }
                      rows={3}
                      className="pl-10 pr-4 pt-3 pb-2 w-full rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white text-gray-900 transition placeholder-gray-400 resize-none shadow-sm"
                      placeholder="Observações adicionais"
                    />
                  </div>
                </div>
                <div className="flex justify-end space-x-3 mt-4">
                  <Button
                    type="button"
                    onClick={() => setEditingEquipment(null)}
                    variant="outline"
                  >
                    Cancelar
                  </Button>
                  <Button
                    type="submit"
                    variant="default"
                    disabled={isSubmitting}
                    className="bg-blue-500 hover:bg-blue-600"
                  >
                    {isSubmitting ? "Salvando..." : "Salvar"}
                  </Button>
                </div>
              </form>
            )}
          </motion.div>
        </DialogContent>
      </Dialog>

      {/* Add Equipment Modal */}
      <Dialog
        open={isAddingEquipment}
        onOpenChange={() => setIsAddingEquipment(false)}
      >
        <DialogContent className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-blue-600" />
                <span className="text-lg font-bold">Adicionar Equipamento</span>
              </DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddEquipment} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="nome"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    <Dumbbell className="inline h-4 w-4 mr-1 text-blue-500" />
                    Nome
                  </label>
                  <div className="relative">
                    <Dumbbell className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-400 pointer-events-none" />
                    <input
                      type="text"
                      id="nome"
                      value={newEquipment.nome}
                      onChange={(e) =>
                        handleNewEquipmentChange("nome", e.target.value)
                      }
                      className="pl-10 pr-4 py-2 w-full rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white text-gray-900 transition placeholder-gray-400 shadow-sm"
                      required
                      placeholder="Nome do equipamento"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="numero_serie"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    <Barcode className="inline h-4 w-4 mr-1 text-gray-500" />
                    Número de Série
                  </label>
                  <div className="relative">
                    <Barcode className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                    <input
                      type="text"
                      id="numero_serie"
                      value={newEquipment.numero_serie}
                      onChange={(e) =>
                        handleNewEquipmentChange("numero_serie", e.target.value)
                      }
                      className="pl-10 pr-4 py-2 w-full rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white text-gray-900 transition placeholder-gray-400 shadow-sm"
                      required
                      placeholder="Número de série"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="fabricanteEquipamentoId"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    <Factory className="inline h-4 w-4 mr-1 text-gray-500" />
                    Fabricante
                  </label>
                  <div className="relative">
                    <Factory className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                    <select
                      id="fabricanteEquipamentoId"
                      value={newEquipment.fabricanteEquipamentoId}
                      onChange={(e) =>
                        handleNewEquipmentChange(
                          "fabricanteEquipamentoId",
                          parseInt(e.target.value)
                        )
                      }
                      className="pl-10 pr-8 py-2 w-full rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white text-gray-900 transition shadow-sm"
                      required
                    >
                      <option value="">Selecione</option>
                      {fabricantes?.map((fab) => (
                        <option key={fab.id} value={fab.id}>
                          {fab.descricao}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="modeloEquipamentoId"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    <Package className="inline h-4 w-4 mr-1 text-gray-500" />
                    Modelo
                  </label>
                  <div className="relative">
                    <Package className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                    <select
                      id="modeloEquipamentoId"
                      value={newEquipment.modeloEquipamentoId}
                      onChange={(e) =>
                        handleNewEquipmentChange(
                          "modeloEquipamentoId",
                          parseInt(e.target.value)
                        )
                      }
                      className="pl-10 pr-8 py-2 w-full rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white text-gray-900 transition shadow-sm"
                      required
                    >
                      <option value="">Selecione</option>
                      {modelos?.map((mod) => (
                        <option key={mod.id} value={mod.id}>
                          {mod.descricao}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="custo"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    <DollarSign className="inline h-4 w-4 mr-1 text-green-500" />
                    Custo
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-green-400 pointer-events-none" />
                    <input
                      type="number"
                      id="custo"
                      value={newEquipment.custo}
                      onChange={(e) =>
                        handleNewEquipmentChange(
                          "custo",
                          parseFloat(e.target.value)
                        )
                      }
                      className="pl-10 pr-4 py-2 w-full rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white text-gray-900 transition placeholder-gray-400 shadow-sm"
                      required
                      min="0"
                      step="0.01"
                      placeholder="Custo"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="estadoEquipamentoId"
                    className="block text-sm font-medium text-gray-700 mb-1"
                  >
                    <Info className="inline h-4 w-4 mr-1 text-blue-500" />
                    Estado
                  </label>
                  <div className="relative">
                    <Info className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-blue-400 pointer-events-none" />
                    <select
                      id="estadoEquipamentoId"
                      value={newEquipment.estadoEquipamentoId}
                      onChange={(e) =>
                        handleNewEquipmentChange(
                          "estadoEquipamentoId",
                          parseInt(e.target.value)
                        )
                      }
                      className="pl-10 pr-8 py-2 w-full rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white text-gray-900 transition shadow-sm"
                      required
                    >
                      <option value="">Selecione</option>
                      {estados.map((estado) => (
                        <option key={estado.id} value={estado.id}>
                          {estado.descricao}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              <div>
                <label
                  htmlFor="descricao"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  <AlignLeft className="inline h-4 w-4 mr-1 text-blue-400" />
                  Descrição
                </label>
                <div className="relative">
                  <AlignLeft className="absolute left-3 top-3 h-4 w-4 text-blue-300 pointer-events-none" />
                  <textarea
                    id="descricao"
                    value={newEquipment.descricao}
                    onChange={(e) =>
                      handleNewEquipmentChange("descricao", e.target.value)
                    }
                    rows={3}
                    className="pl-10 pr-4 pt-3 pb-2 w-full rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white text-gray-900 transition placeholder-gray-400 resize-none shadow-sm"
                    placeholder="Descrição detalhada do equipamento"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="observacoes"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  <StickyNote className="inline h-4 w-4 mr-1 text-yellow-400" />
                  Observações
                </label>
                <div className="relative">
                  <StickyNote className="absolute left-3 top-3 h-4 w-4 text-yellow-300 pointer-events-none" />
                  <textarea
                    id="observacoes"
                    value={newEquipment.observacoes}
                    onChange={(e) =>
                      handleNewEquipmentChange("observacoes", e.target.value)
                    }
                    rows={3}
                    className="pl-10 pr-4 pt-3 pb-2 w-full rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 bg-white text-gray-900 transition placeholder-gray-400 resize-none shadow-sm"
                    placeholder="Observações adicionais"
                  />
                </div>
              </div>
              <div className="flex justify-end space-x-3 mt-4">
                <Button
                  type="button"
                  onClick={() => setIsAddingEquipment(false)}
                  variant="outline"
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  variant="default"
                  disabled={isSubmitting}
                  className="bg-blue-500 hover:bg-blue-600"
                >
                  {isSubmitting ? "Salvando..." : "Salvar"}
                </Button>
              </div>
            </form>
          </motion.div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
