"use client";

import { Dumbbell } from "lucide-react";
import ListTreinadorMenu from "./_components/list-menu";
import { motion } from "framer-motion";

export default function TreinadorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-50">
      <motion.nav 
        className="flex items-center justify-between px-6 bg-gradient-to-r from-blue-600 to-blue-700 py-4 shadow-lg"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3">
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Dumbbell size={32} className="text-white" />
          </motion.div>
          <h1 className="text-white text-xl font-semibold">Ideal Fitness</h1>
        </div>
        <ListTreinadorMenu />
      </motion.nav>

      <motion.main 
        className="p-6 max-w-7xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {children}
      </motion.main>
    </div>
  );
}
