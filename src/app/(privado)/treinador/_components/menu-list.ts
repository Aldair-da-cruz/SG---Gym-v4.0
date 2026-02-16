import { LayoutDashboard, BookOpen, Calendar, Dumbbell, Package, Activity, User, LogOut } from "lucide-react";

export const MENU = [
  {
    name: "Artigos",
    href: "/treinador/artigos",
    icon: BookOpen,
    color: "#3B82F6B3", // azul translúcido
    description: "Gerencie seus artigos de nutrição"
  },
  // {
  //   name: "Aulas",
  //   href: "/treinador/aulas",
  //   icon: Calendar,
  //   color: "#10B981B3", // verde translúcido
  //   description: "Visualize e gerencie suas aulas"
  // },
  {
    name: "Planos de Treino",
    href: "/treinador/plano-de-treino",
    icon: LayoutDashboard,
    color: "#FBBF24B3", // amarelo translúcido
    description: "Gerencie seus planos de treino"
  },
  {
    name: "Equipamentos",
    href: "/treinador/equipamentos",
    icon: Dumbbell,
    color: "#EF4444B3", // vermelho translúcido
    description: "Verifique equipamentos disponíveis"
  },
  {
    name: "Suplementos",
    href: "/treinador/suplementos",
    icon: Package,
    color: "#A855F7B3", // roxo translúcido
    description: "Catálogo de suplementos"
  },
  {
    name: "Minhas Atividades",
    href: "/treinador/minha-atividade",
    icon: Activity,
    color: "#22C55EB3", // verde translúcido
    description: "Histórico de suas atividades"
  },
  {
    name: "Perfil",
    href: "/treinador/perfil",
    icon: User,
    color: "#3B82F6B3", // azul translúcido
    description: "Gerencie suas informações pessoais"
  },
  {
    name: "Sair",
    href: "/logout",
    icon: LogOut,
    color: "#EF4444B3", // cinza translúcido
    description: "Encerrar sua sessão"
  },
];
