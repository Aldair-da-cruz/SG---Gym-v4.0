import {
    LayoutDashboard,
    Users,
    Calendar,
    Dumbbell,
    FileText,
    Settings,
    UserPlus, Wallet,
    Package,
    Dumbbell as DumbbellIcon,
    ChevronDown,
    ChevronRight,
    Rss
} from "lucide-react";
import Link from "next/link";

import { usePathname } from "next/navigation";

interface AsideAdminMenuProps {
  expandedMenu: string | null;
  setExpandedMenu: (menu: string | null) => void;
  toggleMenu: (menu: string) => void;
}

export default function AsideAdminMenu({
  expandedMenu,
  setExpandedMenu,
  toggleMenu,
}: AsideAdminMenuProps) {
  const pathname = usePathname();

  const navigation = [
    {
      name: "Dashboard",
      href: "/admin/dashboard",
      icon: LayoutDashboard,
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
    {
      name: "Gestão de Funcionários",
      href: "/admin/funcionarios",
      icon: Users,
    
    },
    {
      name: "Gestão de Membros",
      href: "/admin/membros",
      icon: UserPlus,
      // submenu: [
      //   { name: "Membros", href: "/admin/membros" },
      //   { name: "Relatórios", href: "/admin/membros/relatorios" },
      // ],
    },
    // {
    //   name: "Inscrições",
    //   href: "/admin/inscricoes",
    //   icon: ClipboardList,
    //   submenu: [
    //     { name: "Lista de Inscrições", href: "/admin/inscricoes" },
    //     { name: "Relatórios", href: "/admin/inscricoes/relatorios" },
    //   ],
    // },
    {
      name: "Gestão de Equipamentos",
      href: "/admin/equipamentos",
      icon: Dumbbell,
      submenu: [
        { name: "Inventário", href: "/admin/equipamentos" },
        {
          name: "Lista de Manutenções",
          href: "/admin/equipamentos/lista-manutencao",
        },
        // { name: "Relatórios", href: "/admin/equipamentos/relatorios" },
      ],
    },
    {
      name: "Inscrições",
      href: "/admin/financeiro",
      icon: Wallet,
      // submenu: [
      //   {
      //     name: "Pagamentos Pendentes",
      //     href: "/admin/financeiro/pagamento-pendente",
      //   },
      //   {
      //     name: "Histórico de Pagamentos",
      //     href: "/admin/financeiro/historico-pagamento",
      //   },
      //   {
      //     name: "Registar Despesa",
      //     href: "/admin/financeiro/registar-despesa",
      //   },
      //   // { name: "Relatórios", href: "/admin/financeiro/relatorios" },
      // ],
    },
    {
      name: "Gestão de Suplementos",
      href: "/admin/suplementos",
      icon: Package,
      // submenu: [
      //   { name: "Inventário", href: "/admin/suplementos" },
      //   { name: "Relatórios", href: "/admin/suplementos/relatorios" },
      // ],
    },
    {
      name: "Gestão de Planos de Treinos",
      href: "/admin/planos-treinos",
      icon: DumbbellIcon,
      // submenu: [
      //   { name: "Planos de Treino", href: "/admin/planos-treinos" },
      //   { name: "Relatórios", href: "/admin/planos-treinos/relatorios" },
      // ],
    },
    {
      name: "Todas Atividades",
      href: "/admin/todas-atividades",
      icon: FileText,
    },
    {
      name: "Artigos",
      href: "/admin/artigos",
      icon: Rss,
    },
    {
      name: "Perfil",
      href: "/admin/perfil",
      icon: Settings,
    },
  ];

  return (
    <nav className="mt-5 px-2 space-y-1">
      {navigation.map((item) => (
        <div key={item.name}>
          {item.submenu ? (
            <div>
              <button
                onClick={() => toggleMenu(item.name)}
                className={`w-full flex items-center justify-between px-3 py-2 text-sm font-medium rounded-lg  ${
                  pathname.startsWith(item.href)
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <div className="flex items-center ">
                  <item.icon className="h-5 w-5 mr-3 " />
                  <span className="text-start ">{item.name}</span>
                </div>
                {expandedMenu === item.name ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </button>

              {expandedMenu === item.name && (
                <div className="ml-4 mt-1 space-y-1">
                  {item.submenu.map((subItem) => (
                    <Link
                      key={subItem.name}
                      href={subItem.href}
                      className={`block px-3 py-2 text-sm font-medium rounded-lg ${
                        pathname === subItem.href
                          ? "bg-blue-50 text-blue-600"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {subItem.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <Link
              href={item.href}
              className={`flex items-center px-3 py-2 text-sm font-medium rounded-lg ${
                pathname === item.href
                  ? "bg-blue-50 text-blue-600"
                  : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <item.icon className="h-5 w-5 mr-3" />
              {item.name}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
}
