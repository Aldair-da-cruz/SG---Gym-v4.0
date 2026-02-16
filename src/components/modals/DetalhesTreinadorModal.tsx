import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { defaultAvatarUserPhoto } from "@/util/constants";
import { _formatarPrecoComMoeda } from "@/util/formater";
import {
  User,
  Mail,
  Phone,
  BadgePercent,
  Calendar,
  FileText,
  Image as LucideImage,
  FileCheck2,
  Cake,
  BadgeCheck,
} from "lucide-react";
import Image from "next/image";

interface DetalhesTreinadorModalProps {
  open: boolean;
  onClose: () => void;
  trainer: any;
}

export default function DetalhesTreinadorModal({
  open,
  onClose,
  trainer,
}: DetalhesTreinadorModalProps) {
  if (!trainer) return null;
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl p-0 overflow-hidden">
        <DialogHeader className="bg-blue-600 px-6 py-4">
          <DialogTitle className="text-white text-lg">
            Detalhes do Treinador
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="h-[60vh] w-full p-6 bg-white">
          <div className="flex flex-col items-center justify-center space-y-6">
              {/* {trainer.usuario.foto_perfil} */}
            <div className="h-48 w-48 rounded-full overflow-hidden border-2 border-blue-200 bg-blue-50 flex items-center justify-center">
              <Image
                src={
                  trainer.usuario.foto_perfil || defaultAvatarUserPhoto
                }
                alt="Avatar"
                width={200}
                height={200}
                className="object-cover w-full h-full"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div>
                    <div className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                      <User className="h-5 w-5 text-blue-600" />
                      {trainer.usuario.primeiro_nome}{" "}
                      {trainer.usuario.ultimo_nome}
                    </div>
                    <div className="text-gray-500 text-sm flex items-center gap-1">
                      <Mail className="h-4 w-4" />
                      {trainer.usuario.email}
                    </div>
                    <div className="text-gray-500 text-sm flex items-center gap-1">
                      <Phone className="h-4 w-4" />
                      {trainer.usuario.Telefones[0]?.telefone || "N/A"}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <BadgePercent className="h-4 w-4" />
                  Gênero: {trainer.usuario.genero?.descricao}
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <BadgeCheck className="h-4 w-4" />
                  BI: {trainer.usuario.bi}
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Calendar className="h-4 w-4" />
                  Status: {trainer.usuario.estado_ativo?.descricao}
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Cake className="h-4 w-4" />
                  Data de Nascimento:{" "}
                  {trainer.data_nascimento
                    ? new Date(trainer.data_nascimento).toLocaleDateString(
                        "pt-BR"
                      )
                    : ""}
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm">
                  <Cake className="h-4 w-4" />
                  Idade:{" "}
                  {trainer.data_nascimento
                    ? Math.floor(
                        (new Date().getTime() -
                          new Date(trainer.data_nascimento).getTime()) /
                          (365.25 * 24 * 60 * 60 * 1000)
                      )
                    : "-"}{" "}
                  anos
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <BadgePercent className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-gray-700">
                    Especialidade:
                  </span>{" "}
                  {trainer.especialidade}
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-gray-700">
                    Biografia:
                  </span>{" "}
                  {trainer.biografia}
                </div>
                <div className="flex items-center gap-2">
                  <FileCheck2 className="h-4 w-4 text-green-700" />
                  <span className="font-medium text-gray-700">
                    Salário:
                  </span>{" "}
                  <span className="text-green-700 font-semibold">
                    {_formatarPrecoComMoeda({
                      value: trainer.salario,
                      setCurrencyOnRight: true,
                      simbol: "Kz",
                    })}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <LucideImage className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-gray-700">
                    Certificado:
                  </span>{" "}
                  {trainer.certificacao_imagem_url ? (
                    <span className="text-green-700 font-semibold">Possui</span>
                  ) : (
                    <span className="text-red-600 font-semibold">
                      Não possui
                    </span>
                  )}
                </div>
                {trainer.certificacao_imagem_url && (
                  <div className="mt-2 flex flex-col items-start">
                    <Image
                      src={trainer.certificacao_imagem_url}
                      alt="Certificado"
                      width={320}
                      height={180}
                      className="rounded-lg border object-contain max-h-48 bg-white"
                    />
                    <a
                      href={trainer.certificacao_imagem_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-500 underline mt-1"
                    >
                      Ver imagem em nova aba
                    </a>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-blue-600" />
                  <span className="font-medium text-gray-700">
                    Planos de Treino:
                  </span>{" "}
                  {trainer.PlanoTreino?.length || 0}
                </div>
                {trainer.PlanoTreino && trainer.PlanoTreino.length > 0 && (
                  <ul className="list-disc ml-6 text-gray-700 text-sm space-y-1">
                    {trainer.PlanoTreino.map((plano: any, idx: number) => (
                      <li key={plano.id || idx}>
                        <span className="font-medium">
                          {plano.nome || plano.titulo || `Plano #${idx + 1}`}
                        </span>
                        {plano.data_inicio && (
                          <span className="ml-2 text-gray-500">
                            Início:{" "}
                            {new Date(plano.data_inicio).toLocaleDateString(
                              "pt-BR"
                            )}
                          </span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
