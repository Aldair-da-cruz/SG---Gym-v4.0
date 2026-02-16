"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  Plus,
  Eye,
  Edit,
  FileText,
  MoreVertical,
  Package,
  BicepsFlexed,
  CupSoda,
  Save,
  X,
} from "lucide-react";
import { _formatarPrecoComMoeda } from "@/util/formater";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import Image from "next/image";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

interface Supplement {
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
  marca: {
    id: number;
    descricao: string;
  };
  categoria: {
    id: number;
    descricao: string;
  };
  estado_ativo: {
    id: number;
    descricao: string;
    valor: number;
  };
  sabor: {
    id: number;
    descricao: string;
  };
}

type SortableField = keyof Supplement;

interface FilterOption {
  id: number;
  descricao: string;
}

interface EditFormData {
  id?: number;
  nome?: string;
  descricao?: string;
  preco?: number;
  quantidade_entrada_estoque?: number;
  quantidade_restante_estoque?: number;
  peso?: number;
  informacao_nutricional?: string;
  modo_uso?: string;
  beneficios?: string;
  ingredientes?: string;
  marcaSuplementoId?: number;
  categoriaSuplementoId?: number;
  saborSuplementoId?: number;
  estadoAtivoId?: number;
  foto_suplemento?: File | string;
}

export default function SuplementosPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [sortField, setSortField] = useState<SortableField>("nome");
  const [sortDirection, setSortDirection] = useState("asc");
  const [allSupplements, setAllSupplements] = useState<Supplement[]>([]);
  const [supplements, setSupplements] = useState<Supplement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSupplement, setSelectedSupplement] =
    useState<Supplement | null>(null);
  const [showViewModal, setShowViewModal] = useState(false);
  const [filters, setFilters] = useState({
    category: "",
    status: "",
    brand: "",
  });
  const [filterOptions, setFilterOptions] = useState({
    categories: [] as FilterOption[],
    brands: [] as FilterOption[],
    statuses: [] as FilterOption[],
    sabores: [] as FilterOption[],
  });
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState<EditFormData>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [createForm, setCreateForm] = useState<EditFormData>({});
  const [isCreating, setIsCreating] = useState(false);

  const fetchFilterOptions = async () => {
    try {
      const [categoriesRes, brandsRes, statusesRes, saboresRes] =
        await Promise.all([
          fetch("/api/categorias-suplementos"),
          fetch("/api/marcas-suplementos"),
          fetch("/api/estados-ativos"),
          fetch("/api/sabores-suplementos"),
        ]);

      const [categories, brands, statuses, sabores] = await Promise.all([
        categoriesRes.json(),
        brandsRes.json(),
        statusesRes.json(),
        saboresRes.json(),
      ]);

      console.log("Estados ativos carregados:", statuses);

      setFilterOptions({
        categories,
        brands,
        statuses,
        sabores,
      });
    } catch (err) {
      console.error("Error fetching filter options:", err);
    }
  };

  const fetchSupplements = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/suplementos`);
      if (!response.ok) {
        throw new Error("Erro ao carregar suplementos");
      }
      const data = await response.json();
      setAllSupplements(data);
      setSupplements(data);
      setError(null);
    } catch (err) {
      setError("Erro ao carregar suplementos. Tente novamente mais tarde.");
      console.error("Error fetching supplements:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFilterOptions();
    fetchSupplements();
  }, []);

  useEffect(() => {
    // Apply filters and search on the client side
    let filteredData = [...allSupplements];

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filteredData = filteredData.filter(
        (supplement) =>
          supplement.nome.toLowerCase().includes(query) ||
          supplement.descricao.toLowerCase().includes(query) ||
          supplement.marca.descricao.toLowerCase().includes(query) ||
          supplement.categoria.descricao.toLowerCase().includes(query)
      );
    }

    // Apply category filter
    if (filters.category) {
      filteredData = filteredData.filter(
        (supplement) => supplement.categoria.descricao === filters.category
      );
    }

    // Apply status filter
    if (filters.status) {
      filteredData = filteredData.filter(
        (supplement) => supplement.estado_ativo.descricao === filters.status
      );
    }

    // Apply brand filter
    if (filters.brand) {
      filteredData = filteredData.filter(
        (supplement) => supplement.marca.descricao === filters.brand
      );
    }

    // Apply sorting
    filteredData.sort((a, b) => {
      const aValue = a[sortField];
      const bValue = b[sortField];

      if (typeof aValue === "string" && typeof bValue === "string") {
        return sortDirection === "asc"
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (typeof aValue === "number" && typeof bValue === "number") {
        return sortDirection === "asc" ? aValue - bValue : bValue - aValue;
      }

      return 0;
    });

    setSupplements(filteredData);
  }, [allSupplements, searchQuery, filters, sortField, sortDirection]);

  const handleSort = (field: SortableField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleViewSupplement = (supplement: Supplement) => {
    setSelectedSupplement(supplement);
    setShowViewModal(true);
  };

  const handleEditSupplement = (supplement: Supplement) => {
    setEditForm(supplement);
    setShowEditModal(true);
  };

  const handleEditFormChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Criar FormData para enviar o arquivo
      const formData = new FormData();

      // Adicionar a imagem se existir
      if (editForm.foto_suplemento instanceof File) {
        formData.append("foto_suplemento", editForm.foto_suplemento);
      }

      // Mapear os campos do formulário para o formato esperado pela API
      const formattedData = {
        name: editForm.nome,
        brand:
          filterOptions.brands.find(
            (b) => b.id === Number(editForm.marcaSuplementoId)
          )?.descricao || "",
        category:
          filterOptions.categories.find(
            (c) => c.id === Number(editForm.categoriaSuplementoId)
          )?.descricao || "",
        price: Number(editForm.preco),
        stock: Number(
          editForm.quantidade_restante_estoque ||
            editForm.quantidade_entrada_estoque
        ),
        weight: Number(editForm.peso),
        flavor:
          filterOptions.sabores.find(
            (s) => s.id === Number(editForm.saborSuplementoId)
          )?.descricao || "",
        description: editForm.descricao || "",
        image:
          editForm.foto_suplemento instanceof File
            ? ""
            : editForm.foto_suplemento || "",
        nutritionalInfo: editForm.informacao_nutricional || "",
        usageInstructions: editForm.modo_uso || "",
        benefits: editForm.beneficios || "",
        ingredients: editForm.ingredientes || "",
      };

      // Se houver uma nova imagem, fazer o upload primeiro
      if (editForm.foto_suplemento instanceof File) {
        const uploadResponse = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        if (!uploadResponse.ok) {
          throw new Error("Erro ao fazer upload da imagem");
        }

        const uploadData = await uploadResponse.json();
        formattedData.image = `/products/${uploadData.itemName}`;
      }

      const response = await fetch(`/api/suplementos/${editForm.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formattedData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to update supplement");
      }

      const updatedSupplement = await response.json();
      setAllSupplements((prev) =>
        prev.map((s) => (s.id === updatedSupplement.id ? updatedSupplement : s))
      );
      setShowEditModal(false);
      setEditForm({});
    } catch (error) {
      console.error("Error updating supplement:", error);
      setError(
        error instanceof Error
          ? error.message
          : "Error updating supplement. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setEditForm((prev) => ({ ...prev, foto_suplemento: file }));
    }
  };

  const handleCreateFormChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setCreateForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleCreateFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setCreateForm((prev) => ({ ...prev, foto_suplemento: file }));
    }
  };

  const handleCreateSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);

    try {
      // Criar FormData para enviar o arquivo
      const formData = new FormData();

      // Adicionar a imagem se existir
      if (createForm.foto_suplemento instanceof File) {
        formData.append("foto_suplemento", createForm.foto_suplemento);
      }

      console.log(
        "Quantidade em estoque:",
        createForm.quantidade_entrada_estoque
      );
      console.log("Estados disponíveis:", filterOptions.statuses);

      // Encontrar o estado ativo baseado na quantidade em estoque
      const estadoAtivo = filterOptions.statuses.find(
        (status) =>
          status.descricao ===
          (Number(createForm.quantidade_entrada_estoque) > 0
            ? "Ativo"
            : "Inativo")
      );

      console.log("Estado ativo encontrado:", estadoAtivo);

      if (!estadoAtivo) {
        throw new Error("Estado ativo não encontrado");
      }

      // Mapear os campos do formulário para o formato esperado pela API
      const formattedData = {
        name: createForm.nome,
        brand:
          filterOptions.brands.find(
            (b) => b.id === Number(createForm.marcaSuplementoId)
          )?.descricao || "",
        category:
          filterOptions.categories.find(
            (c) => c.id === Number(createForm.categoriaSuplementoId)
          )?.descricao || "",
        price: Number(createForm.preco),
        stock: Number(createForm.quantidade_entrada_estoque),
        weight: Number(createForm.peso),
        flavor:
          filterOptions.sabores.find(
            (s) => s.id === Number(createForm.saborSuplementoId)
          )?.descricao || "",
        description: createForm.descricao || "",
        image:
          createForm.foto_suplemento instanceof File
            ? ""
            : createForm.foto_suplemento || "",
        nutritionalInfo: createForm.informacao_nutricional || "",
        usageInstructions: createForm.modo_uso || "",
        benefits: createForm.beneficios || "",
        ingredients: createForm.ingredientes || "",
        estadoAtivoId: estadoAtivo.id,
      };

      console.log("Dados formatados:", formattedData);

      // Se houver uma imagem, fazer o upload primeiro
      if (createForm.foto_suplemento instanceof File) {
        const uploadResponse = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        if (!uploadResponse.ok) {
          throw new Error("Erro ao fazer upload da imagem");
        }

        const uploadData = await uploadResponse.json();
        formattedData.image = `/products/${uploadData.itemName}`;
      }

      const response = await fetch("/api/suplementos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formattedData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create supplement");
      }

      const newSupplement = await response.json();
      setAllSupplements((prev) => [...prev, newSupplement]);
      setShowCreateModal(false);
      setCreateForm({});
    } catch (error) {
      console.error("Error creating supplement:", error);
      setError(
        error instanceof Error
          ? error.message
          : "Error creating supplement. Please try again."
      );
    } finally {
      setIsCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-600">{error}</div>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="space-y-6 p-10"
    >
      {/* Page Header */}
      <motion.div 
        initial={{ y: -20 }}
        animate={{ y: 0 }}
        className="flex justify-between items-center"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Suplementos</h1>
          <p className="mt-1 text-sm text-gray-500">
            Gerencie o inventário de suplementos
          </p>
        </div>
        {/* <button
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
        >
          <Plus className="h-5 w-5 mr-2" />
          Novo Suplemento
        </button> */}
      </motion.div>

      {/* Search and Filters */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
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
                  placeholder="Buscar suplementos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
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

          {/* Expanded Filters */}
          {showFilters && (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Categoria
                </label>
                <select
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg"
                  value={filters.category}
                  onChange={(e) =>
                    handleFilterChange("category", e.target.value)
                  }
                >
                  <option value="">Todas</option>
                  {filterOptions.categories.map((category) => (
                    <option key={category.id} value={category.descricao}>
                      {category.descricao}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Status
                </label>
                <select
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg"
                  value={filters.status}
                  onChange={(e) => handleFilterChange("status", e.target.value)}
                >
                  <option value="">Todos</option>
                  {filterOptions.statuses.map((status) => (
                    <option key={status.id} value={status.descricao}>
                      {status.descricao}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Marca
                </label>
                <select
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg"
                  value={filters.brand}
                  onChange={(e) => handleFilterChange("brand", e.target.value)}
                >
                  <option value="">Todas</option>
                  {filterOptions.brands.map((brand) => (
                    <option key={brand.id} value={brand.descricao}>
                      {brand.descricao}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Supplements List */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-xl shadow-sm border border-gray-100 p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <AnimatePresence>
            {supplements.map((supplement, index) => (
              <motion.div
                key={supplement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200"
              >
                <div className="p-4">
                  <div className="relative h-48 w-full mb-4 rounded-lg overflow-hidden bg-gray-50">
                    {supplement.foto_suplemento ? (
                      <Image
                        src={supplement.foto_suplemento}
                        alt={supplement.nome}
                        fill
                        className="object-contain"
                      />
                    ) : (
                      <div className="h-full w-full flex items-center justify-center">
                        <CupSoda className="h-24 w-24 text-blue-400" />
                      </div>
                    )}
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                          <Package className="h-5 w-5 text-blue-500" />
                          {supplement.nome}
                        </h3>
                        <p className="text-sm text-gray-500 mt-1">
                          {supplement.peso}g
                        </p>
                      </div>
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${
                          supplement.estado_ativo.valor === 1
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {supplement.estado_ativo.descricao}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-yellow-500" />
                        <span className="text-gray-600">
                          {supplement.marca.descricao}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <BicepsFlexed className="h-4 w-4 text-purple-500" />
                        <span className="text-gray-600">
                          {supplement.categoria.descricao}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CupSoda className="h-4 w-4 text-pink-400" />
                        <span className="text-gray-600">
                          {supplement.sabor.descricao}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Package className="h-4 w-4 text-blue-400" />
                        <span className="text-gray-600">
                          {supplement.quantidade_restante_estoque} un.
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                      <div className="flex items-center gap-1">
                        <span className="inline-flex items-center">
                          <span className="h-4 w-4 rounded-full bg-green-200 flex items-center justify-center mr-1">
                            <span className="text-green-700 text-xs font-bold">
                              Kz
                            </span>
                          </span>
                        </span>
                        <span className="text-lg font-semibold text-gray-900">
                          {_formatarPrecoComMoeda({
                            setCurrencyOnRight: true,
                            simbol: "Kz",
                            value: supplement.preco,
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleViewSupplement(supplement)}
                          className="p-2 text-blue-600 hover:text-blue-900 hover:bg-blue-50 rounded-lg transition-colors"
                        >
                          <Eye className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* View Supplement Modal */}
      <Dialog open={showViewModal} onOpenChange={setShowViewModal}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <DialogHeader className="px-6 pt-6 pb-2 flex items-center gap-2 border-b">
              <Eye className="h-6 w-6 text-blue-600" />
              <DialogTitle className="text-lg font-bold">
                Detalhes do Suplemento
              </DialogTitle>
              <DialogDescription className="ml-auto text-xs text-gray-400">
                Informações detalhadas sobre o suplemento selecionado
              </DialogDescription>
            </DialogHeader>
            {selectedSupplement && (
              <div className="max-h-[70vh] overflow-y-auto px-6 py-6 bg-gray-50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div className="relative h-64 w-full rounded-lg bg-white shadow flex items-center justify-center">
                      {selectedSupplement.foto_suplemento ? (
                        <Image
                          src={selectedSupplement.foto_suplemento}
                          alt={selectedSupplement.nome}
                          fill
                          className="object-contain rounded-lg"
                        />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center bg-gray-100 rounded-lg">
                          <CupSoda className="h-24 w-24 text-blue-400" />
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl font-semibold flex items-center gap-2">
                        <Package className="h-5 w-5 text-blue-500" />
                        {selectedSupplement.nome}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {selectedSupplement.descricao}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <BicepsFlexed className="h-4 w-4 text-purple-500" />
                        <div>
                          <p className="text-xs font-medium text-gray-500">
                            Categoria
                          </p>
                          <p className="text-sm">
                            {selectedSupplement.categoria.descricao}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-yellow-500" />
                        <div>
                          <p className="text-xs font-medium text-gray-500">
                            Marca
                          </p>
                          <p className="text-sm">
                            {selectedSupplement.marca.descricao}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="inline-flex items-center">
                          <span className="h-4 w-4 rounded-full bg-green-200 flex items-center justify-center mr-1">
                            <span className="text-green-700 text-xs font-bold">
                              Kz
                            </span>
                          </span>
                        </span>
                        <div>
                          <p className="text-xs font-medium text-gray-500">
                            Preço
                          </p>
                          <p className="text-sm">
                            {_formatarPrecoComMoeda({
                              setCurrencyOnRight: true,
                              simbol: "Kz",
                              value: selectedSupplement.preco,
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Package className="h-4 w-4 text-blue-400" />
                        <div>
                          <p className="text-xs font-medium text-gray-500">
                            Estoque
                          </p>
                          <p className="text-sm">
                            {selectedSupplement.quantidade_restante_estoque}{" "}
                            unidades
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span>
                          {selectedSupplement.estado_ativo.valor === 1 ? (
                            <span className="inline-block h-3 w-3 rounded-full bg-green-400" />
                          ) : (
                            <span className="inline-block h-3 w-3 rounded-full bg-red-400" />
                          )}
                        </span>
                        <div>
                          <p className="text-xs font-medium text-gray-500">
                            Status
                          </p>
                          <span
                            className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                              selectedSupplement.estado_ativo.valor === 1
                                ? "bg-green-100 text-green-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {selectedSupplement.estado_ativo.descricao}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <CupSoda className="h-4 w-4 text-pink-400" />
                        <div>
                          <p className="text-xs font-medium text-gray-500">
                            Sabor
                          </p>
                          <p className="text-sm">
                            {selectedSupplement.sabor.descricao}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2 mt-4">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-blue-400" />
                        <p className="text-sm font-medium text-gray-500">
                          Informação Nutricional
                        </p>
                      </div>
                      <p className="text-sm whitespace-pre-wrap bg-white rounded p-2 shadow">
                        {selectedSupplement.informacao_nutricional}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Edit className="h-4 w-4 text-blue-400" />
                        <p className="text-sm font-medium text-gray-500">
                          Modo de Uso
                        </p>
                      </div>
                      <p className="text-sm whitespace-pre-wrap bg-white rounded p-2 shadow">
                        {selectedSupplement.modo_uso}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <BicepsFlexed className="h-4 w-4 text-green-500" />
                        <p className="text-sm font-medium text-gray-500">
                          Benefícios
                        </p>
                      </div>
                      <p className="text-sm whitespace-pre-wrap bg-white rounded p-2 shadow">
                        {selectedSupplement.beneficios}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-orange-400" />
                        <p className="text-sm font-medium text-gray-500">
                          Ingredientes
                        </p>
                      </div>
                      <p className="text-sm whitespace-pre-wrap bg-white rounded p-2 shadow">
                        {selectedSupplement.ingredientes}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </DialogContent>
      </Dialog>

      {/* Edit Supplement Modal */}
      <Dialog open={showEditModal} onOpenChange={setShowEditModal}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <DialogHeader className="px-6 pt-6 pb-2 flex items-center gap-2 border-b">
              <Edit className="h-6 w-6 text-blue-600" />
              <DialogTitle className="text-lg font-bold">
                Editar Suplemento
              </DialogTitle>
              <DialogDescription className="ml-auto text-xs text-gray-400">
                Atualize as informações do suplemento
              </DialogDescription>
            </DialogHeader>
            <form
              onSubmit={handleEditSubmit}
              className="max-h-[70vh] overflow-y-auto px-6 py-6 bg-gray-50"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Nome
                    </label>
                    <input
                      type="text"
                      name="nome"
                      value={editForm.nome || ""}
                      onChange={handleEditFormChange}
                      className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                      required
                    />
                  </div>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Foto do Suplemento
                    </label>
                    <div className="flex items-center justify-center w-full">
                      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <svg
                            className="w-8 h-8 mb-4 text-gray-500"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 20 16"
                          >
                            <path
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                            />
                          </svg>
                          <p className="mb-2 text-sm text-gray-500">
                            <span className="font-semibold">
                              Clique para fazer upload
                            </span>{" "}
                            ou arraste e solte
                          </p>
                          <p className="text-xs text-gray-500">
                            PNG, JPG ou GIF (MAX. 800x400px)
                          </p>
                        </div>
                        <input
                          type="file"
                          name="foto_suplemento"
                          onChange={handleFileChange}
                          accept="image/*"
                          className="hidden"
                        />
                      </label>
                    </div>
                    {editForm.foto_suplemento && (
                      <div className="mt-2">
                        <p className="text-sm text-gray-500">
                          {editForm.foto_suplemento instanceof File
                            ? `Nova imagem selecionada: ${editForm.foto_suplemento.name}`
                            : "Imagem atual mantida"}
                        </p>
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Descrição
                    </label>
                    <textarea
                      name="descricao"
                      value={editForm.descricao || ""}
                      onChange={handleEditFormChange}
                      rows={3}
                      className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Preço
                    </label>
                    <input
                      type="number"
                      name="preco"
                      value={editForm.preco || ""}
                      onChange={handleEditFormChange}
                      step="0.01"
                      className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Peso (g)
                    </label>
                    <input
                      type="number"
                      name="peso"
                      value={editForm.peso || ""}
                      onChange={handleEditFormChange}
                      step="0.01"
                      className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Categoria
                    </label>
                    <select
                      name="categoriaSuplementoId"
                      value={editForm.categoriaSuplementoId || ""}
                      onChange={handleEditFormChange}
                      className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                      required
                    >
                      <option value="">Selecione uma categoria</option>
                      {filterOptions.categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.descricao}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Marca
                    </label>
                    <select
                      name="marcaSuplementoId"
                      value={editForm.marcaSuplementoId || ""}
                      onChange={handleEditFormChange}
                      className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                      required
                    >
                      <option value="">Selecione uma marca</option>
                      {filterOptions.brands.map((brand) => (
                        <option key={brand.id} value={brand.id}>
                          {brand.descricao}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Sabor
                    </label>
                    <select
                      name="saborSuplementoId"
                      value={editForm.saborSuplementoId || ""}
                      onChange={handleEditFormChange}
                      className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                      required
                    >
                      <option value="">Selecione um sabor</option>
                      {filterOptions.sabores?.map((sabor) => (
                        <option key={sabor.id} value={sabor.id}>
                          {sabor.descricao}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Status
                    </label>
                    <select
                      name="estadoAtivoId"
                      value={editForm.estadoAtivoId || ""}
                      onChange={handleEditFormChange}
                      className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                      required
                    >
                      <option value="">Selecione um status</option>
                      {filterOptions.statuses.map((status) => (
                        <option key={status.id} value={status.id}>
                          {status.descricao}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Informação Nutricional
                  </label>
                  <textarea
                    name="informacao_nutricional"
                    value={editForm.informacao_nutricional || ""}
                    onChange={handleEditFormChange}
                    rows={3}
                    className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Modo de Uso
                  </label>
                  <textarea
                    name="modo_uso"
                    value={editForm.modo_uso || ""}
                    onChange={handleEditFormChange}
                    rows={3}
                    className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Benefícios
                  </label>
                  <textarea
                    name="beneficios"
                    value={editForm.beneficios || ""}
                    onChange={handleEditFormChange}
                    rows={3}
                    className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Ingredientes
                  </label>
                  <textarea
                    name="ingredientes"
                    value={editForm.ingredientes || ""}
                    onChange={handleEditFormChange}
                    rows={3}
                    className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {isSubmitting ? "Salvando..." : "Salvar Alterações"}
                </button>
              </div>
            </form>
          </motion.div>
        </DialogContent>
      </Dialog>

      {/* Create Supplement Modal */}
      <Dialog open={showCreateModal} onOpenChange={setShowCreateModal}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <DialogHeader className="px-6 pt-6 pb-2 flex items-center gap-2 border-b">
              <Plus className="h-6 w-6 text-blue-600" />
              <DialogTitle className="text-lg font-bold">
                Novo Suplemento
              </DialogTitle>
              <DialogDescription className="ml-auto text-xs text-gray-400">
                Adicione um novo suplemento ao inventário
              </DialogDescription>
            </DialogHeader>
            <form
              onSubmit={handleCreateSubmit}
              className="max-h-[70vh] overflow-y-auto px-6 py-6 bg-gray-50"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Nome
                    </label>
                    <input
                      type="text"
                      name="nome"
                      value={createForm.nome || ""}
                      onChange={handleCreateFormChange}
                      className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                      required
                    />
                  </div>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Foto do Suplemento
                    </label>
                    <div className="flex items-center justify-center w-full">
                      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <svg
                            className="w-8 h-8 mb-4 text-gray-500"
                            aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 20 16"
                          >
                            <path
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5 5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                            />
                          </svg>
                          <p className="mb-2 text-sm text-gray-500">
                            <span className="font-semibold">
                              Clique para fazer upload
                            </span>{" "}
                            ou arraste e solte
                          </p>
                          <p className="text-xs text-gray-500">
                            PNG, JPG ou GIF (MAX. 800x400px)
                          </p>
                        </div>
                        <input
                          type="file"
                          name="foto_suplemento"
                          onChange={handleCreateFileChange}
                          accept="image/*"
                          className="hidden"
                        />
                      </label>
                    </div>
                    {createForm.foto_suplemento && (
                      <div className="mt-2">
                        <p className="text-sm text-gray-500">
                          {createForm.foto_suplemento instanceof File
                            ? `Nova imagem selecionada: ${createForm.foto_suplemento.name}`
                            : "Imagem atual mantida"}
                        </p>
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Descrição
                    </label>
                    <textarea
                      name="descricao"
                      value={createForm.descricao || ""}
                      onChange={handleCreateFormChange}
                      rows={3}
                      className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Preço
                    </label>
                    <input
                      type="number"
                      name="preco"
                      value={createForm.preco || ""}
                      onChange={handleCreateFormChange}
                      step="0.01"
                      className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Peso (g)
                    </label>
                    <input
                      type="number"
                      name="peso"
                      value={createForm.peso || ""}
                      onChange={handleCreateFormChange}
                      step="0.01"
                      className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Categoria
                    </label>
                    <select
                      name="categoriaSuplementoId"
                      value={createForm.categoriaSuplementoId || ""}
                      onChange={handleCreateFormChange}
                      className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                      required
                    >
                      <option value="">Selecione uma categoria</option>
                      {filterOptions.categories.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.descricao}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Marca
                    </label>
                    <select
                      name="marcaSuplementoId"
                      value={createForm.marcaSuplementoId || ""}
                      onChange={handleCreateFormChange}
                      className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                      required
                    >
                      <option value="">Selecione uma marca</option>
                      {filterOptions.brands.map((brand) => (
                        <option key={brand.id} value={brand.id}>
                          {brand.descricao}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Sabor
                    </label>
                    <select
                      name="saborSuplementoId"
                      value={createForm.saborSuplementoId || ""}
                      onChange={handleCreateFormChange}
                      className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                      required
                    >
                      <option value="">Selecione um sabor</option>
                      {filterOptions.sabores?.map((sabor) => (
                        <option key={sabor.id} value={sabor.id}>
                          {sabor.descricao}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">
                      Quantidade em Estoque
                    </label>
                    <input
                      type="number"
                      name="quantidade_entrada_estoque"
                      value={createForm.quantidade_entrada_estoque || ""}
                      onChange={handleCreateFormChange}
                      min="0"
                      className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Informação Nutricional
                  </label>
                  <textarea
                    name="informacao_nutricional"
                    value={createForm.informacao_nutricional || ""}
                    onChange={handleCreateFormChange}
                    rows={3}
                    className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Modo de Uso
                  </label>
                  <textarea
                    name="modo_uso"
                    value={createForm.modo_uso || ""}
                    onChange={handleCreateFormChange}
                    rows={3}
                    className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Benefícios
                  </label>
                  <textarea
                    name="beneficios"
                    value={createForm.beneficios || ""}
                    onChange={handleCreateFormChange}
                    rows={3}
                    className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Ingredientes
                  </label>
                  <textarea
                    name="ingredientes"
                    value={createForm.ingredientes || ""}
                    onChange={handleCreateFormChange}
                    rows={3}
                    className="mt-1 block w-full rounded-md border border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm p-2"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <X className="h-4 w-4 mr-2" />
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={isCreating}
                  className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
                >
                  <Save className="h-4 w-4 mr-2" />
                  {isCreating ? "Criando..." : "Criar Suplemento"}
                </button>
              </div>
            </form>
          </motion.div>
        </DialogContent>
      </Dialog>
    </motion.div>
  );
}
