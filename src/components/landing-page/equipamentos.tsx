import { CheckCircle2, Dumbbell } from "lucide-react";

interface EquipmentProps {
  equipamentos: string[];
}
export default function Equipamentos({ equipamentos }: EquipmentProps) {
  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-xl mb-4">
            <Dumbbell className="text-blue-700 h-6 w-6" />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Equipamentos de Ponta
          </h2>
          <p className="mt-4 max-w-3xl mx-auto text-xl text-gray-500">
            Contamos com os melhores e mais modernos equipamentos para otimizar
            seus treinos.
          </p>
        </div>

        <div className="mt-16">
          <div className="bg-blue-50 rounded-2xl p-8 shadow-lg backdrop-blur-sm">
            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {equipamentos.map((equipamento, index) => (
                <li
                  key={index}
                  className="flex items-center gap-4 bg-white p-5 rounded-xl shadow-sm"
                >
                  <div className="bg-blue-600 text-white p-3 rounded-xl">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <span className="text-gray-700 font-medium">{equipamento}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full opacity-20 transform translate-x-1/3 -translate-y-1/3 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-100 rounded-full opacity-20 transform -translate-x-1/3 translate-y-1/3 blur-3xl"></div>
    </section>
  );
}
