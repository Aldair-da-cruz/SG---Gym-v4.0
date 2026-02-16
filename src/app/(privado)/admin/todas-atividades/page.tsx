"use client"

import { useState, useEffect } from "react"
import {
  Search,
  Filter,
  ChevronDown,
  ChevronUp,
  Download,
  Clock,
  User,
  FileText, Calendar,
  ArrowUpDown
} from "lucide-react"

interface LogAtividade {
  id: number
  tipo_acao: string
  detalhe_acao: string
  entidade_afetada: string
  entidade: number
  ip: string
  user_agent: string
  criado_em: string
  atualizado_em: string
  usuario: LogAtividadeUsuario
}

interface LogAtividadeUsuario {
  id: number
  primeiro_nome: string
  ultimo_nome: string
}
  
export default function TodasAtividadesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)
  const [sortField, setSortField] = useState("criado_em")
  const [sortDirection, setSortDirection] = useState("desc")
  const [logs, setLogs] = useState<LogAtividade[]>([])
  const [filteredLogs, setFilteredLogs] = useState<LogAtividade[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [selectedType, setSelectedType] = useState("")
  const [selectedEntity, setSelectedEntity] = useState("")
  const [selectedPeriod, setSelectedPeriod] = useState("")

  useEffect(() => {
    fetchLogs()
  }, [])

  const fetchLogs = async () => {
    try {
      const response = await fetch("/api/log-atividades")
      const data = await response.json()
      setLogs(data)
      setFilteredLogs(data)
      setIsLoading(false)
    } catch (error) {
      console.error("Erro ao buscar logs:", error)
      setIsLoading(false)
    }
  }

  useEffect(() => {
    let filtered = Array.isArray(logs) ? [...logs] : []

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (log) =>
          log.detalhe_acao.toLowerCase().includes(searchQuery.toLowerCase()) ||
          log.usuario.primeiro_nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
          log.usuario.ultimo_nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
          log.tipo_acao.toLowerCase().includes(searchQuery.toLowerCase()) ||
          log.entidade_afetada.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Apply type filter
    if (selectedType) {
      filtered = filtered.filter((log) => log.tipo_acao === selectedType)
    }

    // Apply entity filter
    if (selectedEntity) {
      filtered = filtered.filter((log) => log.entidade_afetada === selectedEntity)
    }

    // Apply period filter
    if (selectedPeriod) {
      const now = new Date()
      const period = new Date()
      switch (selectedPeriod) {
        case "today":
          period.setDate(now.getDate() - 1)
          break
        case "week":
          period.setDate(now.getDate() - 7)
          break
        case "month":
          period.setMonth(now.getMonth() - 1)
          break
        case "year":
          period.setFullYear(now.getFullYear() - 1)
          break
      }
      filtered = filtered.filter((log) => new Date(log.criado_em) >= period)
    }

    // Apply sorting
    filtered.sort((a, b) => {
      const aValue = a[sortField as keyof LogAtividade]
      const bValue = b[sortField as keyof LogAtividade]
      if (sortDirection === "asc") {
        return aValue > bValue ? 1 : -1
      }
      return aValue < bValue ? 1 : -1
    })

    setFilteredLogs(filtered)
  }, [logs, searchQuery, selectedType, selectedEntity, selectedPeriod, sortField, sortDirection])

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortDirection("asc")
    }
  }

  const handleExport = () => {
    const csvContent = [
      ["ID", "Tipo Ação", "Detalhe", "Entidade Afetada", "Usuário", "Data/Hora", "IP", "User Agent"],
      ...filteredLogs.map((log) => [
        log.id,
        log.tipo_acao,
        log.detalhe_acao,
        log.entidade_afetada,
        `${log.usuario.primeiro_nome} ${log.usuario.ultimo_nome}`,
        log.criado_em,
        log.ip,
        log.user_agent,
      ]),
    ]
      .map((row) => row.map((cell) => `"${cell}"`).join(","))
      .join("\n")

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" })
    const link = document.createElement("a")
    const url = URL.createObjectURL(blob)
    link.setAttribute("href", url)
    link.setAttribute("download", `log-atividades-${new Date().toISOString()}.csv`)
    link.style.visibility = "hidden"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const getActionIcon = (tipoAcao: string) => {
    switch (tipoAcao.toLowerCase()) {
      case "criar":
        return <FileText className="h-5 w-5 text-green-600" />
      case "atualizar":
        return <Calendar className="h-5 w-5 text-blue-600" />
      case "deletar":
        return <FileText className="h-5 w-5 text-red-600" />
      case "login":
      case "logout":
        return <User className="h-5 w-5 text-purple-600" />
      default:
        return <FileText className="h-5 w-5 text-gray-600" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Todas as Atividades
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Histórico completo de atividades do sistema
          </p>
        </div>
        <button
          onClick={handleExport}
          className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700"
        >
          <Download className="h-5 w-5 mr-2" />
          Exportar Log (CSV)
        </button>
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
                  placeholder="Buscar atividades..."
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
                  Tipo de Ação
                </label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg"
                >
                  <option value="">Todos</option>
                  <option value="criar">Criar</option>
                  <option value="atualizar">Atualizar</option>
                  <option value="deletar">Deletar</option>
                  <option value="login">Login</option>
                  <option value="logout">Logout</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Entidade Afetada
                </label>
                <select
                  value={selectedEntity}
                  onChange={(e) => setSelectedEntity(e.target.value)}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg"
                >
                  <option value="">Todas</option>
                  <option value="Usuario">Usuário</option>
                  <option value="Administrador">Administrador</option>
                  <option value="Treinador">Treinador</option>
                  <option value="Membro">Membro</option>
                  <option value="Equipamento">Equipamento</option>
                  <option value="PlanoTreino">Plano de Treino</option>
                  <option value="Suplemento">Suplemento</option>
                  <option value="Pagamento">Pagamento</option>
                  <option value="Despesa">Despesa</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Período
                </label>
                <select
                  value={selectedPeriod}
                  onChange={(e) => setSelectedPeriod(e.target.value)}
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg"
                >
                  <option value="">Todo período</option>
                  <option value="today">Hoje</option>
                  <option value="week">Última Semana</option>
                  <option value="month">Último Mês</option>
                  <option value="year">Último Ano</option>
                </select>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Activities List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort("criado_em")}
                >
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-2" />
                    Data/Hora
                    <ArrowUpDown className="h-4 w-4 ml-1" />
                  </div>
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort("usuario")}
                >
                  <div className="flex items-center">
                    <User className="h-4 w-4 mr-2" />
                    Usuário
                    <ArrowUpDown className="h-4 w-4 ml-1" />
                  </div>
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort("tipo_acao")}
                >
                  <div className="flex items-center">
                    Ação
                    <ArrowUpDown className="h-4 w-4 ml-1" />
                  </div>
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                  onClick={() => handleSort("entidade_afetada")}
                >
                  <div className="flex items-center">
                    Entidade
                    <ArrowUpDown className="h-4 w-4 ml-1" />
                  </div>
                </th>
                <th
                  scope="col"
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  Detalhes
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center">
                    Carregando...
                  </td>
                </tr>
              ) : filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-4 text-center">
                    Nenhuma atividade encontrada
                  </td>
                </tr>
              ) : (
                Array.isArray(filteredLogs) && filteredLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {new Date(log.criado_em).toLocaleString()}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {`${log.usuario.primeiro_nome} ${log.usuario.ultimo_nome}`}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center">
                          {getActionIcon(log.tipo_acao)}
                        </div>
                        <div className="ml-3">
                          <div className="text-sm font-medium text-gray-900">
                            {log.tipo_acao}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">
                        {log.entidade_afetada}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-500">{log.detalhe_acao}</div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-white px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6">
          <div className="flex-1 flex justify-between sm:hidden">
            <button className="relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
              Anterior
            </button>
            <button className="ml-3 relative inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50">
              Próximo
            </button>
          </div>
          <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-gray-700">
                Mostrando <span className="font-medium">{filteredLogs.length}</span> resultados
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}