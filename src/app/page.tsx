"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Dumbbell,
  Trophy,
  Users,
  Clock,
  CheckCircle2,
  Calendar,
  DollarSign,
  ArrowRight,
  ShoppingBag,
  Tablet,
  Phone,
  Mail,
} from "lucide-react";
import { AppInfo } from "@/conf/app";
import { LandingPageComponents } from "@/components/landing-page";

export default function Home() {
  // Mock data for demo purposes
  const planosDeAulas = [
    {
      id: 1,
      name: "Treino de Força",
      description: "Desenvolva músculos e aumente sua força",
      image: "/app-imagem/strength-training.jpg",
      difficulty: "Intermediário",
      trainer: "João Silva",
      capacity: 15,
      availableSpots: 5,
      price: 5600,
      schedule: [
        { day: "Segunda", time: "08:00 - 09:30" },
        { day: "Quarta", time: "08:00 - 09:30" },
        { day: "Sexta", time: "08:00 - 09:30" },
      ],
    },
    {
      id: 2,
      name: "Cardio Intenso",
      description: "Queime calorias e melhore sua resistência",
      image: "/app-imagem/cardio.jpg",
      difficulty: "Avançado",
      trainer: "Ana Martins",
      capacity: 20,
      availableSpots: 8,
      price: 9000,
      schedule: [
        { day: "Terça", time: "18:00 - 19:30" },
        { day: "Quinta", time: "18:00 - 19:30" },
      ],
    },
    {
      id: 3,
      name: "Yoga para Iniciantes",
      description: "Relaxe e melhore sua flexibilidade",
      image: "/app-imagem/yoga.jpg",
      difficulty: "Iniciante",
      trainer: "Maria Costa",
      capacity: 12,
      availableSpots: 3,
      price: 12000,
      schedule: [
        { day: "Segunda", time: "19:00 - 20:00" },
        { day: "Quarta", time: "19:00 - 20:00" },
        { day: "Sexta", time: "19:00 - 20:00" },
      ],
    },
  ];

  const equipments = [
    "Esteiras de Última Geração",
    "Máquinas de Musculação",
    "Área de Peso Livre",
    "Bicicletas Ergométricas",
    "Equipamentos de CrossFit",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="relative h-[80vh] overflow-hidden">
        <div className="absolute inset-0 bg-black">
          <Image
            src={"/app-imagem/background.jpg"}
            alt={"classItem.name"}
            layout="fill"
            objectFit="cover"
            className="rounded-t-2xl"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-blue-700/30"></div>
          <div className="absolute inset-0 backdrop-blur-sm"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8 z-10 h-full flex items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left md:w-1/2"
          >
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block p-2 bg-white/10 backdrop-blur-md rounded-xl mb-6"
            >
              <Dumbbell className="text-white h-8 w-8" />
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white"
            >
              Ideal <span className="text-blue-300">Fitness</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="mt-6 text-xl text-white/90 max-w-3xl"
            >
              Transforme seu corpo, mente e vida com o melhor sistema de treino
              personalizado. Junte-se a nós e alcance seus objetivos fitness.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-10 px-4 flex flex-col sm:flex-row justify-center md:justify-start gap-4"
            >
              <Link
                href="/auth/login"
                className="rounded-full bg-white text-blue-700 px-8 py-3 text-base font-medium hover:bg-blue-50 transition-colors duration-300 flex items-center justify-center gap-2"
              >
                <span>Acessar Sistema</span>
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/auth/criar-conta-membro"
                className="rounded-full border border-white bg-white/10 backdrop-blur-md px-8 py-3 text-base font-medium text-white hover:bg-white/20 transition-colors duration-300"
              >
                Seja Membro
              </Link>
            </motion.div>
          </motion.div>

          {/* Floating cards with blur effect */}
          <div className="hidden md:block absolute right-20 top-1/2 transform -translate-y-1/2 w-[300px] space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 shadow-xl"
            >
              <Trophy className="text-yellow-300 h-10 w-10 mb-3" />
              <h3 className="text-xl font-bold text-white mb-2">
                Resultados Garantidos
              </h3>
              <p className="text-white/80">
                Treinadores especializados para ajudar você a alcançar seus
                objetivos.
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 shadow-xl ml-12"
            >
              <Clock className="text-green-300 h-10 w-10 mb-3" />
              <h3 className="text-xl font-bold text-white mb-2">Aberto 24/7</h3>
              <p className="text-white/80">
                Treine no seu horário com acesso total à academia.
              </p>
            </motion.div>
          </div>
        </div>
        <motion.div 
          initial={{ height: 0 }}
          animate={{ height: 40 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="absolute bottom-0 left-0 w-full bg-gray-50 rounded-t-[50px] z-10"
        ></motion.div>
      </section>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <LandingPageComponents.Sobre />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <LandingPageComponents.PlanosDeAulas planosDeAulas={planosDeAulas} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <LandingPageComponents.Equipamentos equipamentos={equipments} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <LandingPageComponents.SuplementosNutricionais />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <LandingPageComponents.EntrarEmContato />
      </motion.div>

      <motion.footer 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="bg-gray-900 text-white py-16 relative"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-4">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-blue-600 p-2 rounded-lg">
                  <Dumbbell className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">{AppInfo.name}</h3>
              </div>
              <p className="text-gray-400">{AppInfo.slogan}</p>
            </motion.div>

            <LandingPageComponents.FooterLinkRapido />
            <LandingPageComponents.FooterHorario />
            <LandingPageComponents.FooterInfoLoja />
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            viewport={{ once: true }}
            className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400"
          >
            <p>
              &copy; {new Date().getFullYear()} {AppInfo.name}. Todos os
              direitos reservados.
            </p>
          </motion.div>
        </div>
      </motion.footer>
    </div>
  );
}
