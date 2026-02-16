import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function FooterLinkRapido() {
  return (
    <div>
      <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
        <ArrowRight className="h-5 w-5 text-blue-400" />
        Links Rápidos
      </h3>
      <ul className="space-y-3">
        <li>
          <Link
            href="/auth/login"
            className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2"
          >
            <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
            Login
          </Link>
        </li>

        <li>
          <Link
            href="/auth/criar-conta-membro"
            className="text-gray-400 hover:text-white transition-colors duration-200 flex items-center gap-2"
          >
            <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
            Seja Membro
          </Link>
        </li>
      </ul>
    </div>
  );
}
