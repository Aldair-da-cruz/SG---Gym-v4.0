import { AppInfo } from "@/conf/app";
import { ArrowRight, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function EntrarEmContato() {
  return (
    <section className="py-16 relative">
      {/* CTA Section with Glass Morphism */}
      <Image
        src={"/app-imagem/background.jpg"}
        alt={"Bground"}
        layout="fill"
        objectFit="cover"
        className="rounded-t-2xl"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-blue-700/30 to-blue-900/30"></div>
      <div className="absolute inset-0 backdrop-blur-sm"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="bg-white/10 backdrop-blur-md p-10 rounded-3xl border border-white/20 shadow-2xl max-w-4xl mx-auto">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            Pronto para transformar seu corpo?
          </h2>
          <p className="mt-4 text-xl text-white/90">
            Junte-se a nós hoje e comece sua jornada fitness com os melhores
            profissionais.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/auth/criar-conta-membro"
              className="inline-flex items-center px-8 py-4 border border-transparent text-base font-medium rounded-full text-blue-700 bg-white hover:bg-blue-50 transition-colors duration-300 gap-2 shadow-lg"
            >
              <span>Cadastre-se Agora</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              target="_blank"
              rel="noopener noreferrer"
              href={`https://wa.me/${AppInfo.whatsapp}`}
              className="inline-flex items-center px-8 py-4 border border-white text-base font-medium rounded-full text-white bg-transparent hover:bg-white/10 transition-colors duration-300 gap-2"
            >
              <span>Fale Conosco Pelo WhatsApp</span>
              <Phone className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
