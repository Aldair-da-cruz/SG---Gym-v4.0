"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import {
  Search,
  Filter,
  Calendar,
  Users,
  Activity, Clock,
  ChevronDown, UserCheck,
  MessageSquare,
  TrendingUp
} from "lucide-react";
import toast from "react-hot-toast";

interface LogAtividade {
  id: number;
  tipo_acao: string;
  detalhe_acao: string;
  entidade_afetada: string;
  entidade: number;
  ip: string;
  user_agent: string;
  criado_em: string;
  atualizado_em: string;
  usuario: {
    id: number;
    primeiro_nome: string;
    ultimo_nome: string;
  };
}

export default function MinhaAtividadePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState("Todos");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [activities, setActivities] = useState<LogAtividade[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const userStr = localStorage.getItem('user');
        if (!userStr) {
          console.error('No user found in localStorage');
          return;
        }

        const user = JSON.parse(userStr);
        const response = await fetch(`/api/log-atividades/usuario-id/${user.id}`);

        
        const data = await response.json();

        console.log(data);

        if(data.error){
          toast.error(data.error);
          return
        }
        
        setActivities(data);
      } catch (error) {
        console.error('Error fetching activities:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.detalhe_acao.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         activity.entidade_afetada.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = selectedType === "Todos" || activity.tipo_acao === selectedType;
    return matchesSearch && matchesType;
  });

  const ACTIVITY_TYPES = [
    "Todos",
    "criar",
    "atualizar",
    "excluir",
    "login",
    "logout"
  ];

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
            <h1 className="text-2xl font-bold text-gray-900">Minhas Atividades</h1>
            <p className="text-gray-600">Acompanhe suas atividades e interações com o sistema</p>
          </div>
          {/* <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
              <Download size={18} />
              Exportar
            </button>
            <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
              <FileText size={18} />
              Relatório
            </button>
          </div> */}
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
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar por detalhes ou entidade..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="relative">
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Filter size={20} />
              <span>Filtrar</span>
              <ChevronDown size={16} className={`transform transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
            </button>
            {isFilterOpen && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10">
                {ACTIVITY_TYPES.map((type) => (
                  <button
                    key={type}
                    onClick={() => {
                      setSelectedType(type);
                      setIsFilterOpen(false);
                    }}
                    className={`w-full px-4 py-2 text-left hover:bg-gray-50 ${
                      selectedType === type ? 'text-blue-600 bg-blue-50' : 'text-gray-700'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Activity List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="space-y-4"
      >
        {loading ? (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Carregando atividades...</p>
          </div>
        ) : filteredActivities.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-600">Nenhuma atividade encontrada</p>
          </div>
        ) : (
          filteredActivities.map((activity, index) => (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-100 rounded-lg">
                    {activity.tipo_acao === "criar" && <Activity className="text-blue-600" size={24} />}
                    {activity.tipo_acao === "atualizar" && <UserCheck className="text-blue-600" size={24} />}
                    {activity.tipo_acao === "excluir" && <MessageSquare className="text-blue-600" size={24} />}
                    {activity.tipo_acao === "login" && <Users className="text-blue-600" size={24} />}
                    {activity.tipo_acao === "logout" && <TrendingUp className="text-blue-600" size={24} />}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{activity.tipo_acao}</h3>
                    <p className="text-sm text-gray-500">Entidade: {activity.entidade_afetada}</p>
                    <p className="text-sm text-gray-500 mt-1">{activity.detalhe_acao}</p>
                  </div>
                </div>
                <div className="flex flex-col md:items-end gap-2">
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Calendar size={16} />
                    <span>{new Date(activity.criado_em).toLocaleDateString('pt-BR')}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock size={16} />
                    <span>{new Date(activity.criado_em).toLocaleTimeString('pt-BR')}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </motion.div>
    </div>
  );
}
