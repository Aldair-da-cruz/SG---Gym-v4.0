import {
  Activity,
  BookOpen,
  Dumbbell,
  LayoutDashboard,
  LogOut,
  Package,
  User,
} from "lucide-react";

export const MENU = [
  {
    name: "Dashboard",
    href: "/membro/dashboard",
    icon: LayoutDashboard,
  },

  {
    name: "Artigos",
    href: "/membro/artigos",
    icon: BookOpen,
  },

  // {
  //   name: "Planos de Aulas",
  //   href: "/membro/plano-aula",
  //   icon: LayoutDashboard,
  // },
  // {
  //   name: "Equipamentos",
  //   href: "/membro/equipamento",
  //   icon: Dumbbell,
  // },
  // {
  //   name: "Suplementos",
  //   href: "/membro/suplemento",
  //   icon: Package,
  // },
  // {
  //   name: "Notificações",
  //   href: "/membro/notificacoe",
  //   icon: Activity,
  // },
  {
    name: "Perfil",
    href: "/membro/perfil",
    icon: User,
  },
  {
    name: "Sair",
    href: "/logout",
    icon: LogOut,
  },

  // {
  //   name: "Gestão de Aulas",
  //   href: "/admin/plano-aulas",
  //   icon: Calendar,
  //   submenu: [
  //     { name: "Aulas", href: "/admin/aulas" },
  //     { name: "Relatórios", href: "/admin/aulas/relatorios" },
  //   ],
  // },
  // {
  //   name: "Gestão de Funcionários",
  //   href: "/admin/funcionarios",
  //   icon: Users,
  //   submenu: [
  //     { name: "Funcionários", href: "/admin/funcionarios" },
  //     { name: "Relatórios", href: "/admin/funcionarios/relatorios" },
  //   ],
  // },
  // {
  //   name: "Gestão de Membros",
  //   href: "/admin/membros",
  //   icon: UserPlus,
  //   submenu: [
  //     { name: "Membros", href: "/admin/membros" },
  //     { name: "Relatórios", href: "/admin/membros/relatorios" },
  //   ],
  // },
  // {
  //   name: "Inscrições",
  //   href: "/admin/inscricoes",
  //   icon: ClipboardList,
  //   submenu: [
  //     { name: "Lista de Inscrições", href: "/admin/inscricoes" },
  //     { name: "Relatórios", href: "/admin/inscricoes/relatorios" },
  //   ],
  // },
  // {
  //   name: "Gestão de Equipamentos",
  //   href: "/admin/equipamentos",
  //   icon: Dumbbell,
  //   submenu: [
  //     { name: "Inventário", href: "/admin/equipamentos" },
  //     {
  //       name: "Lista de Manutenções",
  //       href: "/admin/equipamentos/lista-manutencao",
  //     },
  //     { name: "Relatórios", href: "/admin/equipamentos/relatorios" },
  //   ],
  // },
  // {
  //   name: "Gestão Financeira",
  //   href: "/admin/financeiro",
  //   icon: Wallet,
  //   submenu: [
  //     {
  //       name: "Pagamentos Pendentes",
  //       href: "/admin/financeiro/pagamento-pendente",
  //     },
  //     {
  //       name: "Histórico de Pagamentos",
  //       href: "/admin/financeiro/historico-pagamento",
  //     },
  //     {
  //       name: "Registar Despesa",
  //       href: "/admin/financeiro/registar-despesa",
  //     },
  //     { name: "Relatórios", href: "/admin/financeiro/relatorios" },
  //   ],
  // },
  // {
  //   name: "Gestão de Suplementos",
  //   href: "/admin/suplementos",
  //   icon: Package,
  //   submenu: [
  //     { name: "Inventário", href: "/admin/suplementos" },
  //     { name: "Relatórios", href: "/admin/suplementos/relatorios" },
  //   ],
  // },
  // {
  //   name: "Gestão de Planos de Treinos",
  //   href: "/admin/planos-treinos",
  //   icon: DumbbellIcon,
  //   submenu: [
  //     { name: "Planos de Treino", href: "/admin/planos-treinos" },
  //     { name: "Relatórios", href: "/admin/planos-treinos/relatorios" },
  //   ],
  // },
  // {
  //   name: "Todas Atividades",
  //   href: "/admin/todas-atividades",
  //   icon: FileText,
  // },
  // {
  //   name: "Artigos",
  //   href: "/admin/artigos",
  //   icon: Rss,
  // },
  // {
  //   name: "Perfil",
  //   href: "/admin/perfil",
  //   icon: Settings,
  // },
];
