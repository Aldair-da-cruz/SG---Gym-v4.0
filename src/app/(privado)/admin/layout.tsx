"use client";

import { useState } from "react";
import Link from "next/link";

import {
  Dumbbell, LogOut,
  Menu,
  X, Bell, User
} from "lucide-react";
import { AppInfo } from "@/conf/app";
import AsideAdminMenu from "./_components/aside-menu";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);

  const toggleMenu = (menu: string) => {
    setExpandedMenu(expandedMenu === menu ? null : menu);
  };

  return (
    <div className="min-h-screen bg-gray-100 ">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-gray-900/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-white shadow-lg transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between px-4 border-b">
          <Link href="#" className="flex items-center space-x-2">
            <Dumbbell className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">
              {AppInfo.name}
            </span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden">
            <X className="h-6 w-6 text-gray-500" />
          </button>
        </div>

        <AsideAdminMenu
          expandedMenu={expandedMenu}
          setExpandedMenu={setExpandedMenu}
          toggleMenu={toggleMenu}
        />

        <div className="absolute bottom-0 w-full border-t p-4 bg-gray-100 rounded-t-2xl">
          <Link
            href="/logout"
            className="flex items-center w-full px-3 py-2 text-sm font-medium text-red-600 rounded-lg hover:bg-red-100"
          >
            <LogOut className="h-5 w-5 mr-3" />
            Sair
          </Link>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-64">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-white shadow-sm">
          <div className="flex h-16 items-center justify-between px-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden">
              <Menu className="h-6 w-6 text-gray-500" />
            </button>

            <div className="flex flex-1 items-center justify-end space-x-4">
              {/* <div className="relative">
                <input
                  type="text"
                  placeholder="Pesquisar..."
                  className="w-64 rounded-lg border border-gray-300 py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div> */}

              {/* <button className="relative rounded-full p-1 text-gray-500 hover:bg-gray-100">
                <Bell className="h-6 w-6" />
                <span className="absolute right-0 top-0 h-2 w-2 rounded-full bg-red-500" />
              </button> */}

              <div className="flex items-center space-x-3">
                <div className="h-8 w-8 rounded-full bg-gray-200">
                  <User className="h-8 w-8 p-1 text-gray-500" />
                </div>
                <span className="text-sm font-medium text-gray-700">Administrador</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page content */}
        <main className="p-6 ">{children}</main>
      </div>
    </div>
  );
}
