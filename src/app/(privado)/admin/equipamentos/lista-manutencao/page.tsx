"use client";

import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  Eye,
  Edit,
  Trash2,
  Calendar,
} from "lucide-react";
import { TypeRegistroManutencaoApiResponse } from "@/app/api/registro-manutencao/types";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { toast } from "react-hot-toast";
import { _formatarPrecoComMoeda } from "@/util/formater";

export default function ManutencaoPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [sortField, setSortField] =
    useState<keyof TypeRegistroManutencaoApiResponse>("data_manutencao");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");
  const [registros, setRegistros] = useState<
    TypeRegistroManutencaoApiResponse[]
  >([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRegistros();
  }, []);

  async function loadRegistros() {
    try {
      const response = await fetch("/api/registro-manutencao");
      const data = await response.json();

      if (data.error) {
        toast.error(data.error);
        return;
      }

      setRegistros(data);
    } catch (err) {
      console.error("Erro ao carregar registros:", err);
      toast.error("Erro ao carregar registros de manutenção");
    } finally {
      setLoading(false);
    }
  }

  const handleSort = (field: keyof TypeRegistroManutencaoApiResponse) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const getMaintenanceTypeText = (type: string) => {
    switch (type) {
      case "preventiva":
        return "Preventiva";
      case "corretiva":
        return "Corretiva";
      case "instalacao":
        return "Instalação";
      default:
        return type;
    }
  };

  const filteredRegistros = registros
    .filter((registro) => {
      const searchFields = [
        registro.equipamento.nome,
        registro.equipamento.modelo.descricao,
        registro.realizado_por,
        registro.descricao,
      ]
        .join(" ")
        .toLowerCase();

      return (
        searchQuery === "" || searchFields.includes(searchQuery.toLowerCase())
      );
    })
    .sort((a, b) => {
      if (sortField === "data_manutencao") {
        return sortDirection === "asc"
          ? new Date(a.data_manutencao).getTime() -
              new Date(b.data_manutencao).getTime()
          : new Date(b.data_manutencao).getTime() -
              new Date(a.data_manutencao).getTime();
      }
      return 0;
    });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Registros de Manutenção
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Gerencie os registros de manutenção dos equipamentos
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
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
                  placeholder="Buscar por equipamento..."
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Maintenance Records Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Carregando registros...</p>
          </div>
        ) : registros.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            Nenhum registro de manutenção encontrado
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead
                  className="cursor-pointer"
                  onClick={() => handleSort("data_manutencao")}
                >
                  Data{" "}
                  {sortField === "data_manutencao" && (
                    <span>{sortDirection === "asc" ? "↑" : "↓"}</span>
                  )}
                </TableHead>
                <TableHead>Equipamento</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Descrição</TableHead>
                {/* <TableHead>Responsável</TableHead> */}
                {/* <TableHead>Custo</TableHead> */}
                {/* <TableHead>Próxima Manutenção</TableHead> */}
                {/* <TableHead className="text-right">Ações</TableHead> */}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRegistros.map((registro) => (
                <TableRow key={registro.id}>
                  <TableCell>
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                        <Calendar className="h-6 w-6" />
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {new Date(
                            registro.data_manutencao
                          ).toLocaleDateString("pt-BR")}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-gray-900">
                      {registro.equipamento.nome}
                    </div>
                    <div className="text-sm text-gray-500">
                      {registro.equipamento.modelo.descricao}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-gray-900">
                      {getMaintenanceTypeText(registro.tipo)}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-gray-900">
                      {registro.descricao}
                    </div>
                  </TableCell>
                  {/* <TableCell>
                    <div className="text-sm text-gray-900">
                      {registro.realizado_por}
                    </div>
                  </TableCell> */}
                  {/* <TableCell>
                    <div className="text-sm text-gray-900">
                      {registro.custo
                        ? _formatarPrecoComMoeda({
                            setCurrencyOnRight: true,
                            value: registro.custo,
                            simbol: "Kz",
                          })
                        : "-"}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-gray-900">
                      {registro.proxima_manutencao
                        ? new Date(
                            registro.proxima_manutencao
                          ).toLocaleDateString("pt-BR")
                        : "-"}
                    </div>
                  </TableCell> */}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}
