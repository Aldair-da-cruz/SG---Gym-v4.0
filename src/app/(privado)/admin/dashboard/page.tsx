"use client";

import { motion } from "framer-motion";
import {
  Users,
  Calendar,
  TrendingUp,
  ArrowUp,
  ArrowDown,
  Dumbbell,
  Clock,
  UserPlus,
  FileText,
  CheckCircle2,
  XCircle,
  AlertCircle,
  UserCog,
  Wrench,
  BookOpen,
  Eye,
  Tag,
} from "lucide-react";
import { useEffect, useState } from "react";

interface DashboardData {
  metrics: {
    totalMembers: number;
    activeMembers: number;
    totalPlans: number;
    activePlans: number;
    totalTrainers: number;
    totalEquipment: number;
  };
  recentActivities: Array<{
    tipo: string;
    entidade: string;
    detalhe: string;
    data: string;
    usuario: string;
  }>;
  latestArticles: Array<{
    titulo: string;
    resumo: string;
    data: string;
    autor: string;
    categoria: string;
    visualizacoes: number;
  }>;
  equipmentStatus: Array<{
    nome: string;
    estado: string;
    ultimaManutencao: string | null;
    proximaManutencao: string | null;
  }>;
}

export default function DashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await fetch('/api/admin/summary');
        if (!response.ok) {
          throw new Error('Failed to fetch dashboard data');
        }
        const dashboardData = await response.json();
        setData(dashboardData);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-red-500">Error: {error}</div>
      </div>
    );
  }

  if (!data) return null;

  const metrics = [
    {
      name: "Total de Membros",
      value: data.metrics.totalMembers.toLocaleString(),
      subValue: `${data.metrics.activeMembers} ativos este mês`,
      change: "+12.5%",
      trend: "up",
      icon: Users,
      color: "bg-blue-500",
    },
    {
      name: "Planos de Treino",
      value: data.metrics.totalPlans.toString(),
      subValue: `${data.metrics.activePlans} ativos`,
      change: "+8.2%",
      trend: "up",
      icon: Calendar,
      color: "bg-green-500",
    },
    {
      name: "Treinadores",
      value: data.metrics.totalTrainers.toString(),
      subValue: "Ativos",
      change: "+5.0%",
      trend: "up",
      icon: UserCog,
      color: "bg-purple-500",
    },
    {
      name: "Equipamentos",
      value: data.metrics.totalEquipment.toString(),
      subValue: "Cadastrados",
      change: "+3.1%",
      trend: "up",
      icon: Wrench,
      color: "bg-yellow-500",
    },
  ];

  const recentActivities = data.recentActivities.map(activity => ({
    tipo: activity.tipo,
    entidade: activity.entidade,
    detalhe: activity.detalhe,
    data: new Date(activity.data).toLocaleString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }),
    usuario: activity.usuario,
    icon: getActivityIcon(activity.tipo)
  }));

  const latestArticles = data.latestArticles.map(article => ({
    titulo: article.titulo,
    resumo: article.resumo,
    data: new Date(article.data).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }),
    autor: article.autor,
    categoria: article.categoria,
    visualizacoes: article.visualizacoes
  }));

  const equipmentStatus = data.equipmentStatus.map(equip => ({
    nome: equip.nome,
    estado: equip.estado,
    ultimaManutencao: equip.ultimaManutencao ? new Date(equip.ultimaManutencao).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }) : 'Nunca',
    proximaManutencao: equip.proximaManutencao ? new Date(equip.proximaManutencao).toLocaleString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }) : 'Não agendada'
  }));

  function getActivityIcon(tipo: string) {
    switch (tipo) {
      case 'CRIAR':
        return UserPlus;
      case 'ATUALIZAR':
        return FileText;
      case 'EXCLUIR':
        return FileText;
      default:
        return FileText;
    }
  }

  function getStatusIcon(status: string) {
    switch (status) {
      case 'regular':
        return CheckCircle2;
      case 'irregular':
        return AlertCircle;
      case 'inativo':
        return XCircle;
      default:
        return AlertCircle;
    }
  }

  function getStatusColor(status: string) {
    switch (status) {
      case 'regular':
        return 'bg-green-100 text-green-800';
      case 'irregular':
        return 'bg-yellow-100 text-yellow-800';
      case 'inativo':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="mt-1 text-sm text-gray-500">Visão geral do seu ginásio</p>
      </motion.div>

      {/* Metrics Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  {metric.name}
                </p>
                <p className="mt-2 text-3xl font-semibold text-gray-900">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  {metric.subValue}
                </p>
              </div>
              <motion.div 
                className={`p-3 rounded-lg ${metric.color}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <metric.icon className="h-6 w-6 text-white" />
              </motion.div>
            </div>
            <div className="mt-4 flex items-center">
              {metric.trend === "up" ? (
                <ArrowUp className="h-4 w-4 text-green-500" />
              ) : (
                <ArrowDown className="h-4 w-4 text-red-500" />
              )}
              <span
                className={`ml-2 text-sm font-medium ${
                  metric.trend === "up" ? "text-green-500" : "text-red-500"
                }`}
              >
                {metric.change}
              </span>
              <span className="ml-2 text-sm text-gray-500">
                vs. mês anterior
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Content Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="grid grid-cols-1 gap-6 lg:grid-cols-2"
      >
        {/* Recent Activities */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
        >
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-medium text-gray-900">
              Atividades Recentes
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-4"
                >
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <activity.icon className="h-5 w-5 text-gray-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {activity.entidade}
                    </p>
                    <p className="text-sm text-gray-500">{activity.detalhe}</p>
                    <div className="mt-1 flex items-center text-xs text-gray-500">
                      <Clock className="h-3 w-3 mr-1" />
                      {activity.data}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Latest Articles */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
        >
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-medium text-gray-900">
              Últimos Artigos
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {latestArticles.map((article, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start space-x-4"
                >
                  <div className="p-2 bg-gray-100 rounded-lg">
                    <BookOpen className="h-5 w-5 text-gray-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">
                      {article.titulo}
                    </p>
                    <p className="text-sm text-gray-500 line-clamp-2">
                      {article.resumo}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="flex items-center text-xs text-gray-500">
                          <Tag className="h-3 w-3 mr-1" />
                          {article.categoria}
                        </div>
                        <div className="flex items-center text-xs text-gray-500">
                          <Eye className="h-3 w-3 mr-1" />
                          {article.visualizacoes} visualizações
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-gray-500">
                          Por {article.autor}
                        </span>
                        <span className="text-xs text-gray-500">
                          {article.data}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Equipment Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
      >
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-medium text-gray-900">
            Status dos Equipamentos
          </h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {equipmentStatus.map((equip, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-4 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-gray-900">{equip.nome}</h3>
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    equip.estado === 'Funcionando' ? 'bg-blue-100 text-blue-800' :
                    equip.estado === 'Em manutenção' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {equip.estado}
                  </span>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-gray-500">
                    Última manutenção: {equip.ultimaManutencao}
                  </p>
                  <p className="text-xs text-gray-500">
                    Próxima manutenção: {equip.proximaManutencao}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
