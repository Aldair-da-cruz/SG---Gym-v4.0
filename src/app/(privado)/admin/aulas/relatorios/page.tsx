"use client"

import { useState } from "react"
import {
  Download,
  Calendar,
  Users,
  TrendingUp, DollarSign,
  Clock,
  BarChart3,
  PieChart,
  LineChart,
  Star,
  Target
} from "lucide-react"

export default function RelatoriosAulasPage() {
  const [dateRange, setDateRange] = useState({
    startDate: "2024-01-01",
    endDate: "2024-03-31",
  })

  // Mock data - In a real app, this would come from your API
  const stats = {
    totalClasses: 156,
    totalStudents: 245,
    averageAttendance: 78,
    totalRevenue: 2450000,
    averageClassSize: 15,
    completionRate: 92,
    instructorCount: 8,
    classTypes: 6,
  }

  const classTypes = [
    {
      type: "Musculação",
      count: 45,
      students: 120,
      revenue: 1200000,
      percentage: 45,
    },
    {
      type: "Yoga",
      count: 35,
      students: 85,
      revenue: 850000,
      percentage: 35,
    },
    {
      type: "Pilates",
      count: 30,
      students: 60,
      revenue: 600000,
      percentage: 20,
    },
  ]

  const topClasses = [
    {
      name: "Musculação Avançada",
      instructor: "João Silva",
      students: 25,
      attendance: 92,
      revenue: 250000,
      rating: 4.8,
      status: "active",
    },
    {
      name: "Yoga Flow",
      instructor: "Maria Santos",
      students: 20,
      attendance: 88,
      revenue: 200000,
      rating: 4.9,
      status: "active",
    },
    {
      name: "Pilates Mat",
      instructor: "Pedro Costa",
      students: 15,
      attendance: 85,
      revenue: 150000,
      rating: 4.7,
      status: "active",
    },
  ]

  const attendanceTrends = [
    {
      month: "Jan",
      attendance: 75,
      newStudents: 15,
      revenue: 800000,
    },
    {
      month: "Fev",
      attendance: 78,
      newStudents: 18,
      revenue: 850000,
    },
    {
      month: "Mar",
      attendance: 82,
      newStudents: 20,
      revenue: 900000,
    },
  ]

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Relatórios de Aulas
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Análise detalhada das aulas e participação
          </p>
        </div>
        <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
          <Download className="h-5 w-5 mr-2" />
          Exportar Relatório
        </button>
      </div>

      {/* Date Range Picker */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label
              htmlFor="start-date"
              className="block text-sm font-medium text-gray-700"
            >
              Data Inicial
            </label>
            <input
              type="date"
              id="start-date"
              value={dateRange.startDate}
              onChange={(e) =>
                setDateRange({ ...dateRange, startDate: e.target.value })
              }
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            />
          </div>
          <div className="flex-1">
            <label
              htmlFor="end-date"
              className="block text-sm font-medium text-gray-700"
            >
              Data Final
            </label>
            <input
              type="date"
              id="end-date"
              value={dateRange.endDate}
              onChange={(e) =>
                setDateRange({ ...dateRange, endDate: e.target.value })
              }
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
            />
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center rounded-lg bg-blue-100 text-blue-600">
              <Calendar className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">
                Total de Aulas
              </h3>
              <p className="text-2xl font-semibold text-gray-900">
                {stats.totalClasses}
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-green-600 flex items-center">
              <TrendingUp className="h-4 w-4 mr-1" />
              {stats.classTypes} tipos de aula
            </span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center rounded-lg bg-green-100 text-green-600">
              <Users className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">
                Total de Alunos
              </h3>
              <p className="text-2xl font-semibold text-gray-900">
                {stats.totalStudents}
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-gray-600 flex items-center">
              <Clock className="h-4 w-4 mr-1" />
              Média: {stats.averageClassSize} por aula
            </span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center rounded-lg bg-purple-100 text-purple-600">
              <Target className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">
                Taxa de Presença
              </h3>
              <p className="text-2xl font-semibold text-gray-900">
                {stats.averageAttendance}%
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-green-600 flex items-center">
              <TrendingUp className="h-4 w-4 mr-1" />
              {stats.completionRate}% conclusão
            </span>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 h-12 w-12 flex items-center justify-center rounded-lg bg-yellow-100 text-yellow-600">
              <DollarSign className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-500">
                Receita Total
              </h3>
              <p className="text-2xl font-semibold text-gray-900">
                Kz {stats.totalRevenue.toLocaleString()}
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm">
            <span className="text-gray-600 flex items-center">
              <BarChart3 className="h-4 w-4 mr-1" />
              {stats.instructorCount} instrutores
            </span>
          </div>
        </div>
      </div>

      {/* Class Types */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">
          Aulas por Tipo
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            {classTypes.map((item) => (
              <div key={item.type} className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="h-8 w-8 flex items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                    <PieChart className="h-4 w-4" />
                  </div>
                  <div className="ml-3">
                    <p className="text-sm font-medium text-gray-900">
                      {item.type}
                    </p>
                    <p className="text-sm text-gray-500">
                      {item.students} alunos
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-900">
                    {item.percentage}%
                  </p>
                  <p className="text-sm text-gray-500">
                    Kz {item.revenue.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center">
            <div className="h-48 w-48 relative">
              {/* Placeholder for pie chart */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl font-bold text-blue-600">
                    {classTypes[0].percentage}%
                  </div>
                  <div className="text-sm text-gray-500">Musculação</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Top Classes */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">
          Aulas Mais Populares
        </h2>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Aula
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Instrutor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Alunos
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Presença
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Receita
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avaliação
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {topClasses.map((item) => (
                <tr key={item.name}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {item.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{item.instructor}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{item.students}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{item.attendance}%</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      Kz {item.revenue.toLocaleString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-400 mr-1" />
                      <span className="text-sm text-gray-900">{item.rating}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Attendance Trends */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">
          Tendências de Participação
        </h2>
        <div className="h-64 flex items-center justify-center">
          {/* Placeholder for line chart */}
          <div className="text-center">
            <LineChart className="h-12 w-12 text-gray-400 mx-auto" />
            <p className="mt-2 text-sm text-gray-500">
              Gráfico de tendências de participação
            </p>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4">
          {attendanceTrends.map((item) => (
            <div
              key={item.month}
              className="bg-gray-50 rounded-lg p-4 text-center"
            >
              <div className="text-sm font-medium text-gray-900">
                {item.month}
              </div>
              <div className="mt-1 text-sm text-gray-500">
                Presença: {item.attendance}%
              </div>
              <div className="text-sm text-gray-500">
                Novos Alunos: {item.newStudents}
              </div>
              <div className="text-sm text-gray-500">
                Receita: Kz {item.revenue.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}