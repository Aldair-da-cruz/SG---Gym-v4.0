"use client"

import { useState } from "react"
import {
  Download,
  ChevronDown,
  ChevronUp,
  DollarSign,
  TrendingUp,
  TrendingDown, AlertCircle
} from "lucide-react"
import { _formatarPrecoComMoeda } from "@/util/formater"

export default function RelatoriosFinanceirosPage() {
  const [dateRange, setDateRange] = useState({
    start: "2024-03-01",
    end: "2024-03-31",
  })
  const [showFilters, setShowFilters] = useState(false)

  // Mock data - In a real app, this would come from your API
  const statistics = {
    totalRevenue: 234500,
    totalExpenses: 156800,
    netProfit: 77700,
    profitMargin: 33.13,
    revenueByCategory: [
      {
        category: "Mensalidades",
        amount: 150000,
        percentage: 64,
        growth: 12,
      },
      {
        category: "Suplementos",
        amount: 45000,
        percentage: 19,
        growth: 8,
      },
      {
        category: "Planos de Treino",
        amount: 39500,
        percentage: 17,
        growth: 15,
      },
    ],
    expensesByCategory: [
      {
        category: "Equipamentos",
        amount: 45000,
        percentage: 29,
      },
      {
        category: "Manutenção",
        amount: 25000,
        percentage: 16,
      },
      {
        category: "Suplementos",
        amount: 35000,
        percentage: 22,
      },
      {
        category: "Salários",
        amount: 25000,
        percentage: 16,
      },
      {
        category: "Utilidades",
        amount: 15000,
        percentage: 10,
      },
      {
        category: "Outros",
        amount: 11800,
        percentage: 7,
      },
    ],
    paymentMethods: [
      {
        method: "Transferência Bancária",
        amount: 120000,
        percentage: 51,
      },
      {
        method: "Dinheiro",
        amount: 65000,
        percentage: 28,
      },
      {
        method: "Cartão de Crédito",
        amount: 49500,
        percentage: 21,
      },
    ],
    monthlyTrend: [
      { month: "Jan", revenue: 210000, expenses: 145000 },
      { month: "Fev", revenue: 225000, expenses: 150000 },
      { month: "Mar", revenue: 234500, expenses: 156800 },
    ],
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Relatório Financeiro
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Análise detalhada das finanças do ginásio
          </p>
        </div>
        <button className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700">
          <Download className="h-5 w-5 mr-2" />
          Exportar Relatório
        </button>
      </div>

      {/* Date Range and Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="start-date"
                  className="block text-sm font-medium text-gray-700"
                >
                  Data Inicial
                </label>
                <input
                  type="date"
                  id="start-date"
                  value={dateRange.start}
                  onChange={(e) =>
                    setDateRange({ ...dateRange, start: e.target.value })
                  }
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg"
                />
              </div>
              <div>
                <label
                  htmlFor="end-date"
                  className="block text-sm font-medium text-gray-700"
                >
                  Data Final
                </label>
                <input
                  type="date"
                  id="end-date"
                  value={dateRange.end}
                  onChange={(e) =>
                    setDateRange({ ...dateRange, end: e.target.value })
                  }
                  className="mt-1 block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-lg"
                />
              </div>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              Filtros
              {showFilters ? (
                <ChevronUp className="h-4 w-4 ml-2" />
              ) : (
                <ChevronDown className="h-4 w-4 ml-2" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-green-100 text-green-600">
              <DollarSign className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">
                Receita Total
              </p>
              <p className="text-2xl font-semibold text-gray-900">
                {_formatarPrecoComMoeda({
                  setCurrencyOnRight: true,
                  simbol: "Kz",
                  value: statistics.totalRevenue,
                })}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-red-100 text-red-600">
              <AlertCircle className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">
                Despesas Totais
              </p>
              <p className="text-2xl font-semibold text-gray-900">
                {_formatarPrecoComMoeda({
                  setCurrencyOnRight: true,
                  simbol: "Kz",
                  value: statistics.totalExpenses,
                })}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-blue-100 text-blue-600">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">
                Lucro Líquido
              </p>
              <p className="text-2xl font-semibold text-gray-900">
                {_formatarPrecoComMoeda({
                  setCurrencyOnRight: true,
                  simbol: "Kz",
                  value: statistics.netProfit,
                })}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center">
            <div className="p-3 rounded-full bg-purple-100 text-purple-600">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-500">
                Margem de Lucro
              </p>
              <p className="text-2xl font-semibold text-gray-900">
                {statistics.profitMargin}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Revenue by Category */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Receita por Categoria
          </h2>
          <div className="space-y-4">
            {statistics.revenueByCategory.map((category, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="text-sm font-medium text-gray-900">
                      {category.category}
                    </div>
                    <span className="ml-2 text-sm text-gray-500">
                      ({category.percentage}%)
                    </span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <div className="text-sm text-gray-900">
                      {_formatarPrecoComMoeda({
                        setCurrencyOnRight: true,
                        simbol: "Kz",
                        value: category.amount,
                      })}
                    </div>
                    <div
                      className={`flex items-center text-sm ${
                        category.growth >= 0
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {category.growth >= 0 ? (
                        <TrendingUp className="h-4 w-4 mr-1" />
                      ) : (
                        <TrendingDown className="h-4 w-4 mr-1" />
                      )}
                      {Math.abs(category.growth)}%
                    </div>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${category.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Expenses by Category */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Despesas por Categoria
          </h2>
          <div className="space-y-4">
            {statistics.expensesByCategory.map((category, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="text-sm font-medium text-gray-900">
                      {category.category}
                    </div>
                    <span className="ml-2 text-sm text-gray-500">
                      ({category.percentage}%)
                    </span>
                  </div>
                  <div className="text-sm text-gray-900">
                    {_formatarPrecoComMoeda({
                      setCurrencyOnRight: true,
                      simbol: "Kz",
                      value: category.amount,
                    })}
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-red-600 h-2 rounded-full"
                    style={{ width: `${category.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Métodos de Pagamento
          </h2>
          <div className="space-y-4">
            {statistics.paymentMethods.map((method, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="text-sm font-medium text-gray-900">
                      {method.method}
                    </div>
                    <span className="ml-2 text-sm text-gray-500">
                      ({method.percentage}%)
                    </span>
                  </div>
                  <div className="text-sm text-gray-900">
                    {_formatarPrecoComMoeda({
                      setCurrencyOnRight: true,
                      simbol: "Kz",
                      value: method.amount,
                    })}
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-green-600 h-2 rounded-full"
                    style={{ width: `${method.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly Trend */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6">
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            Tendência Mensal
          </h2>
          <div className="grid grid-cols-3 gap-4">
            {statistics.monthlyTrend.map((month, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-4 bg-gray-50 rounded-lg"
              >
                <div className="text-sm font-medium text-gray-900">
                  {month.month}
                </div>
                <div className="mt-2 space-y-1">
                  <div className="text-sm text-green-600">
                    Receita:{" "}
                    {_formatarPrecoComMoeda({
                      setCurrencyOnRight: true,
                      simbol: "Kz",
                      value: month.revenue,
                    })}
                  </div>
                  <div className="text-sm text-red-600">
                    Despesas:{" "}
                    {_formatarPrecoComMoeda({
                      setCurrencyOnRight: true,
                      simbol: "Kz",
                      value: month.expenses,
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
