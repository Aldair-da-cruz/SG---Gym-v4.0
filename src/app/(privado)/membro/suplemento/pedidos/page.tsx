"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import {
  Search,
  Filter,
  ChevronDown,
  History,
  CheckCircle2,
  Clock,
  XCircle,
  Download,
  ArrowLeft,
  Package,
  DollarSign,
  Calendar,
  X
} from "lucide-react";
import Link from "next/link";

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: number;
  date: string;
  status: "Concluído" | "Pendente" | "Cancelado";
  total: number;
  items: OrderItem[];
  paymentMethod: string;
  deliveryDate: string | null;
  trackingNumber: string | null;
}

// Mock data - In a real app, this would come from your API
const ORDERS_DATA = {
  orders: [
    {
      id: 1,
      date: "2024-03-15",
      status: "Concluído" as const,
      total: 4300,
      items: [
        { name: "Whey Protein Gold Standard", quantity: 1, price: 2500 },
        { name: "BCAA 2:1:1", quantity: 1, price: 1800 }
      ],
      paymentMethod: "Cartão de Crédito",
      deliveryDate: "2024-03-16",
      trackingNumber: "TRK123456"
    },
    {
      id: 2,
      date: "2024-03-10",
      status: "Pendente" as const,
      total: 1200,
      items: [
        { name: "Creatina Monohidratada", quantity: 1, price: 1200 }
      ],
      paymentMethod: "Transferência Bancária",
      deliveryDate: null,
      trackingNumber: null
    },
    {
      id: 3,
      date: "2024-03-05",
      status: "Cancelado" as const,
      total: 1800,
      items: [
        { name: "BCAA 2:1:1", quantity: 1, price: 1800 }
      ],
      paymentMethod: "Cartão de Débito",
      deliveryDate: null,
      trackingNumber: null
    }
  ],
  statuses: ["Todos", "Concluído", "Pendente", "Cancelado"] as const
};

export default function PedidosPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<typeof ORDERS_DATA.statuses[number]>("Todos");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = ORDERS_DATA.orders.filter(order => {
    const matchesSearch = order.items.some(item => 
      item.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
    const matchesStatus = selectedStatus === "Todos" || order.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "Concluído":
        return "text-green-600 bg-green-50";
      case "Pendente":
        return "text-yellow-600 bg-yellow-50";
      case "Cancelado":
        return "text-red-600 bg-red-50";
      default:
        return "text-gray-600 bg-gray-50";
    }
  };

  const getStatusIcon = (status: Order["status"]) => {
    switch (status) {
      case "Concluído":
        return <CheckCircle2 size={16} />;
      case "Pendente":
        return <Clock size={16} />;
      case "Cancelado":
        return <XCircle size={16} />;
      default:
        return null;
    }
  };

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
          <div className="flex items-center gap-4">
            <Link
              href="/membro/suplementos"
              className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900"
            >
              <ArrowLeft size={20} />
              <span>Voltar</span>
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Meus Pedidos</h1>
              <p className="text-gray-600">Acompanhe o status dos seus pedidos</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
              <Download size={18} />
              Exportar
            </button>
          </div>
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
                placeholder="Buscar por produto..."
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
                {ORDERS_DATA.statuses.map((status) => (
                  <button
                    key={status}
                    onClick={() => {
                      setSelectedStatus(status);
                      setIsFilterOpen(false);
                    }}
                    className={`w-full px-4 py-2 text-left hover:bg-gray-50 ${
                      selectedStatus === status ? 'text-blue-600 bg-blue-50' : 'text-gray-700'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Orders List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="space-y-4"
      >
        {filteredOrders.map((order, index) => (
          <motion.div
            key={order.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Package size={20} className="text-gray-400" />
                    <span className="text-sm text-gray-600">Pedido #{order.id}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={20} className="text-gray-400" />
                    <span className="text-sm text-gray-600">
                      {new Date(order.date).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${getStatusColor(order.status)}`}>
                    {getStatusIcon(order.status)}
                    <span className="text-sm font-medium">{order.status}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  {order.items.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">{item.name} x{item.quantity}</span>
                      <span className="font-medium">
                        {(item.price * item.quantity).toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-end gap-4">
                <div className="text-right">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <DollarSign size={16} />
                    <span>Total</span>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {order.total.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedOrder(order)}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  <History size={16} />
                  Ver Detalhes
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Detalhes do Pedido #{selectedOrder.id}</h2>
                  <p className="text-gray-600">
                    {new Date(selectedOrder.date).toLocaleDateString('pt-BR')}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={24} />
                </button>
              </div>
              <div className="space-y-6">
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Status do Pedido</h3>
                  <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-full ${getStatusColor(selectedOrder.status)}`}>
                    {getStatusIcon(selectedOrder.status)}
                    <span className="font-medium">{selectedOrder.status}</span>
                  </div>
                </div>
                <div>
                  <h3 className="font-medium text-gray-900 mb-3">Itens do Pedido</h3>
                  <div className="space-y-3">
                    {selectedOrder.items.map((item, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-medium text-gray-900">{item.name}</p>
                          <p className="text-sm text-gray-600">Quantidade: {item.quantity}</p>
                        </div>
                        <p className="font-medium text-gray-900">
                          {(item.price * item.quantity).toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-medium text-gray-900 mb-2">Método de Pagamento</h3>
                    <p className="text-gray-600">{selectedOrder.paymentMethod}</p>
                  </div>
                  {selectedOrder.deliveryDate && (
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">Data de Entrega</h3>
                      <p className="text-gray-600">
                        {new Date(selectedOrder.deliveryDate).toLocaleDateString('pt-BR')}
                      </p>
                    </div>
                  )}
                  {selectedOrder.trackingNumber && (
                    <div>
                      <h3 className="font-medium text-gray-900 mb-2">Número de Rastreamento</h3>
                      <p className="text-gray-600">{selectedOrder.trackingNumber}</p>
                    </div>
                  )}
                </div>
                <div className="pt-6 border-t border-gray-200">
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-medium text-gray-900">Total do Pedido</span>
                    <span className="text-2xl font-bold text-gray-900">
                      {selectedOrder.total.toLocaleString('pt-AO', { style: 'currency', currency: 'AOA' })}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
} 