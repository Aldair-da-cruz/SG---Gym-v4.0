"use client";

import { Calendar, Dumbbell, Package, Activity, User, TrendingUp, Heart, Clock } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function DashboardPage() {
  const menuItems = [
    {
      name: "Planos de Treinos",
      href: "/membro/plano-treino",
      icon: Calendar,
      color: "#3B82F6",
      description: "Gerencie seus planos de treino"
    },
    {
      name: "Equipamentos",
      href: "/membro/equipamento",
      icon: Dumbbell,
      color: "#10B981",
      description: "Verifique equipamentos disponíveis"
    },
    {
      name: "Suplementos",
      href: "/membro/suplemento",
      icon: Package,
      color: "#F59E0B",
      description: "Explore nossa loja de suplementos"
    },
    {
      name: "Minhas Atividades",
      href: "/membro/minha-atividade",
      icon: Activity,
      color: "#8B5CF6",
      description: "Acompanhe seu progresso"
    }
  ];

  const stats = [
    {
      name: "Aulas Realizadas",
      value: "12",
      icon: Clock,
      color: "#3B82F6"
    },
    {
      name: "Calorias Queimadas",
      value: "2,450",
      icon: TrendingUp,
      color: "#10B981"
    },
    {
      name: "Frequência",
      value: "85%",
      icon: Heart,
      color: "#EF4444"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white rounded-xl p-6 shadow-sm"
      >
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-100 rounded-full">
            <User className="text-blue-600" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Bem-vindo(a) de volta!</h1>
            <p className="text-gray-600">Continue sua jornada fitness hoje</p>
          </div>
        </div>
      </motion.div>

 

      {/* Menu Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {menuItems.map((item, index) => (
          <motion.div
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.1 }}
          >
            <Link
              href={item.href}
              className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-300 block h-full"
            >
              <div className="flex flex-col items-center text-center gap-3">
                <div 
                  className="p-4 rounded-full group-hover:scale-110 transition-all duration-300"
                  style={{ backgroundColor: `${item.color}20` }}
                >
                  <item.icon size={32} style={{ color: item.color }} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-gray-900 group-hover:text-blue-600 transition-colors duration-200">
                    {item.name}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
