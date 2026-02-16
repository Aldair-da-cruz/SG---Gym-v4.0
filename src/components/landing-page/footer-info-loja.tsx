import { AppInfo } from "@/conf/app";
import { Mail, MapPinCheck, Phone } from "lucide-react";

export default function FooterInfoLoja() {
  return (
    <div>
      <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
        <Phone className="h-5 w-5 text-blue-400" />
        Contato
      </h3>
      <ul className="space-y-3 text-gray-400">
        <li className="flex items-center gap-3">
          <MapPinCheck className="h-5 w-5 text-blue-400" />
          {AppInfo.address}
        </li>
        <li className="flex items-center gap-3">
          <MapPinCheck className="h-5 w-5 text-blue-400" />
          {AppInfo.location}
        </li>
        <li className="flex items-center gap-3">
          <Mail className="h-5 w-5 text-blue-400" />
          {AppInfo.email}
        </li>
        <li className="flex items-center gap-3">
          <Phone className="h-5 w-5 text-blue-400" />
          {AppInfo.contact}
        </li>
      </ul>
    </div>
  );
}
