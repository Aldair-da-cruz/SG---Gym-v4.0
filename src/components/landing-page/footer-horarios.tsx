import { Clock } from "lucide-react";

export default function FooterHorario() {
  return (
    <div>
      <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
        <Clock className="h-5 w-5 text-blue-400" />
        Horário de Funcionamento
      </h3>
      <ul className="space-y-3 text-gray-400">
        <li className="flex items-center gap-2">
          <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
          Segunda a Sexta: 06:00 - 22:00
        </li>
        <li className="flex items-center gap-2">
          <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
          Sábado: 08:00 - 18:00
        </li>
        <li className="flex items-center gap-2">
          <span className="w-1 h-1 bg-blue-400 rounded-full"></span>
          Domingo: 08:00 - 14:00
        </li>
      </ul>
    </div>
  );
}
