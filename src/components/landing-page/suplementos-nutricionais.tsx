import { CupSoda } from "lucide-react";

export default function SuplementosNutricionais() {
  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-gray-100 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:flex lg:items-center gap-x-4 lg:justify-between">
          <div className="lg:w-1/2">
            <div className="inline-flex items-center justify-center p-2 bg-blue-100 rounded-xl mb-4">
              <CupSoda className="text-blue-700 h-6 w-6" />
            </div>
            <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
              Suplementos Nutricionais
            </h2>
            <p className="mt-4 max-w-3xl text-xl text-gray-500">
              Complemente seus treinos com nossa linha de suplementos de alta
              qualidade. Oferecemos uma variedade de produtos para ajudar você a
              atingir seus objetivos.
            </p>
          </div>

          <div className="mt-10 lg:mt-0 lg:w-1/2">
            <div className="bg-white backdrop-blur-sm p-8 rounded-2xl shadow-xl">
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Categorias Populares
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-gray-200 rounded-xl p-6 text-center hover:bg-blue-50 transition-colors duration-300 bg-white shadow-sm hover:shadow-md">
                  <div className="bg-blue-100 h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CupSoda className="h-6 w-6 text-blue-600" />
                  </div>
                  <p className="font-medium text-gray-900">Proteínas</p>
                </div>
                <div className="border border-gray-200 rounded-xl p-6 text-center hover:bg-blue-50 transition-colors duration-300 bg-white shadow-sm hover:shadow-md">
                  <div className="bg-blue-100 h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CupSoda className="h-6 w-6 text-blue-600" />
                  </div>
                  <p className="font-medium text-gray-900">Aminoácidos</p>
                </div>
                <div className="border border-gray-200 rounded-xl p-6 text-center hover:bg-blue-50 transition-colors duration-300 bg-white shadow-sm hover:shadow-md">
                  <div className="bg-blue-100 h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CupSoda className="h-6 w-6 text-blue-600" />
                  </div>
                  <p className="font-medium text-gray-900">Pré-treinos</p>
                </div>
                <div className="border border-gray-200 rounded-xl p-6 text-center hover:bg-blue-50 transition-colors duration-300 bg-white shadow-sm hover:shadow-md">
                  <div className="bg-blue-100 h-12 w-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CupSoda className="h-6 w-6 text-blue-600" />
                  </div>
                  <p className="font-medium text-gray-900">Vitaminas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute top-1/4 left-0 w-72 h-72 bg-blue-200 rounded-full opacity-30 transform -translate-x-1/2 blur-3xl"></div>
      <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-blue-200 rounded-full opacity-30 transform translate-x-1/2 blur-3xl"></div>
    </section>
  );
}
