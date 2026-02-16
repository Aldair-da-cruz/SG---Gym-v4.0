import { _formatarPrecoComMoeda } from "@/util/formater";
import { ArrowRight, Calendar, Clock, DollarSign, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface IPlanosDeTreino {
  planosDeAulas?: {
    id: number;
    name: string;
    description: string;
    image: string;
    difficulty: string;
    trainer: string;
    capacity: number;
    availableSpots: number;
    price: number;
    schedule: {
      day: string;
      time: string;
    }[];
  }[];
}

export default function PlanosDeTreino({ planosDeAulas: planosDeTreino }: IPlanosDeTreino) {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-gray-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-xl mb-4">
            <Calendar className="text-blue-700 h-6 w-6" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Planos de Treino Disponíveis
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-xl text-gray-500">
            Confira nossos planos de treino mais populares e encontre o melhor
            para você.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {planosDeTreino?.map((classItem) => (
            <div
              key={classItem.id}
              className="bg-white bg-opacity-80 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="relative h-56 w-full">
                <Image
                  src={classItem.image}
                  alt={classItem.name}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-t-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-800/30 to-purple-600/30"></div>
                <div className="absolute inset-0 flex items-center justify-center text-white font-bold text-2xl">
                  {classItem.name}
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-center mb-5">
                  <span className="text-sm font-medium bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
                    {classItem.difficulty}
                  </span>
                  {/* <span className="text-sm bg-green-100 text-green-800 px-3 py-1 rounded-full"> */}
                    {/* Vagas: {classItem.availableSpots}/{classItem.capacity} */}
                  {/* </span> */}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {classItem.name}
                </h3>
                <p className="text-gray-600 mb-6">{classItem.description}</p>
                <div className="space-y-4">
                  {/* <div className="flex items-center gap-3">
                    <Users className="text-blue-500 h-5 w-5" />
                    <span className="text-gray-700">{classItem.trainer}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <DollarSign className="text-green-500 h-5 w-5" />
                    <span className="text-gray-700">
                      {_formatarPrecoComMoeda({
                        value: classItem.price,
                        setCurrencyOnRight: true,
                        simbol: "Kz",
                      })}{" "}
                    </span>
                  </div>
                  <div className="border-t border-gray-100 pt-4">
                    <div className="flex items-center gap-3 mb-2">
                      <Clock className="text-blue-500 h-5 w-5" />
                      <span className="text-gray-700 font-medium">
                        Horários:
                      </span>
                    </div>
                    <ul className="ml-8 space-y-1">
                      {classItem.schedule.map((slot, index) => (
                        <li
                          key={index}
                          className="flex items-center gap-2 text-sm text-gray-600"
                        >
                          <span className="font-medium">{slot.day}:</span>
                          <span>{slot.time}</span>
                        </li>
                      ))}
                    </ul>
                  </div> */}
                </div>
                {/* <div className="mt-6">
                  <Link
                    href={`/planos/${classItem.id}`}
                    className="flex items-center justify-center gap-2 w-full text-center bg-blue-600 text-white py-3 px-4 rounded-xl hover:bg-blue-700 transition-colors duration-300"
                  >
                    <span>Ver Detalhes</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div> */}
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          {/* <Link
            href="/planos"
            className="inline-flex items-center px-6 py-3 border border-blue-600 text-base font-medium rounded-full text-blue-600 bg-white hover:bg-blue-50 transition-colors duration-300 gap-2"
          >
            <span>Ver Todos os Planos</span>
            <ArrowRight className="h-4 w-4" />
          </Link> */}
        </div>
      </div>
    </section>
  );
}
