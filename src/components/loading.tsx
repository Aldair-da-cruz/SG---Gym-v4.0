import { LoaderIcon } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex items-center justify-center gap-x-1">
      <LoaderIcon className="animate-spin" />
      <span className="sr-only">Carregando...</span>
    </div>
  );
}
