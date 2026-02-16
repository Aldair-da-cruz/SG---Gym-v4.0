import { ArrowRight, Clock, Dumbbell, Link, Trophy } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative h-[80vh] overflow-hidden ">
      <div className="absolute inset-0 bg-black">
        <Image
          src={"/app-imagem/background.jpg"}
          alt={"classItem.name"}
          layout="fill"
          objectFit="cover"
          className="rounded-t-2xl"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/30 to-blue-700/30 "></div>
        <div className="absolute inset-0 backdrop-blur-sm"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-24 sm:px-6 lg:px-8 z-10 h-full flex items-center">
        <div className="text-center md:text-left md:w-1/2">
          <div className="inline-block p-2 bg-white/10 backdrop-blur-md rounded-xl mb-6">
            <Dumbbell className="text-white h-8 w-8" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white">
            Ideal <span className="text-blue-300">Fitness</span>
          </h1>
          <p className="mt-6 text-xl text-white/90 max-w-3xl ">
            Transforme seu corpo, mente e vida com o melhor sistema de treino
            personalizado. Junte-se a nós e alcance seus objetivos fitness.
          </p>
          <div className="mt-10 px-4 flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <Link
              href="/auth/criar-conta-membro"
              className="rounded-full bg-white text-blue-700 px-8 py-3 text-base font-medium hover:bg-blue-50 transition-colors duration-300 flex items-center justify-center gap-2"
            >
              <span>Cadastre-se Agora</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/planos"
              className="rounded-full border border-white bg-white/10 backdrop-blur-md px-8 py-3 text-base font-medium text-white hover:bg-white/20 transition-colors duration-300"
            >
              Ver Planos
            </Link>
          </div>
        </div>

        <div className="hidden md:block absolute right-20 top-1/2 transform -translate-y-1/2 w-[300px] space-y-6">
          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 shadow-xl">
            <Trophy className="text-yellow-300 h-10 w-10 mb-3" />
            <h3 className="text-xl font-bold text-white mb-2">
              Resultados Garantidos
            </h3>
            <p className="text-white/80">
              Treinadores especializados para ajudar você a alcançar seus
              objetivos.
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-white/20 shadow-xl ml-12">
            <Clock className="text-green-300 h-10 w-10 mb-3" />
            <h3 className="text-xl font-bold text-white mb-2">Aberto 24/7</h3>
            <p className="text-white/80">
              Treine no seu horário com acesso total à academia.
            </p>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-10 bg-gray-50 rounded-t-[50px] z-10"></div>
    </section>
  );
}
