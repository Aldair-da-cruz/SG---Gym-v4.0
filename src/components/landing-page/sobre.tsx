import { AppInfo } from "@/conf/app";
import { Dumbbell, Trophy, Users } from "lucide-react";

export default function Sobre() {
  return (
    <section className="py-20 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-xl mb-4">
            <Users className="text-blue-700 h-6 w-6" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Sobre o {AppInfo.name}
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-xl text-gray-500">
            Somos uma academia moderna focada em oferecer a melhor experiência
            de treino personalizado, com equipamentos de última geração e
            profissionais altamente qualificados.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6">
              <Dumbbell className="h-8 w-8" />
            </div>
            <div className="text-blue-600 text-2xl font-bold mb-4">
              Espaço Premium
            </div>
            <p className="text-gray-600">
              Ambiente espaçoso, limpo e com equipamentos modernos para garantir
              o máximo de conforto e resultados durante seus treinos.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6">
              <Users className="h-8 w-8" />
            </div>
            <div className="text-blue-600 text-2xl font-bold mb-4">
              Profissionais Qualificados
            </div>
            <p className="text-gray-600">
              Nossa equipe de personal trainers é formada por profissionais
              certificados e experientes, prontos para ajudar você a alcançar
              seus objetivos.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
            <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-6">
              <Trophy className="h-8 w-8" />
            </div>
            <div className="text-blue-600 text-2xl font-bold mb-4">
              Planos Personalizados
            </div>
            <p className="text-gray-600">
              Oferecemos planos de treino adaptados para cada perfil, desde
              iniciantes até atletas avançados, sempre acompanhando seu
              progresso.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
