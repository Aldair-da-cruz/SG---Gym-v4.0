import { User } from "lucide-react";
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { formatDate } from "@/util/formater"
import { FileText } from "lucide-react";
import { TypeMembroApiResponse } from "@/util/types";
import { defaultAvatarUserPhoto } from "@/util/constants";

interface MemberDetailModalProps {
  member: TypeMembroApiResponse;
  onDownloadPDF: (id: number) => Promise<void>;
}

export function MemberDetailModal({
  member,
  onDownloadPDF,
}: MemberDetailModalProps) {
  return (
    <DialogContent className="max-w-3xl">
      <DialogHeader>
        <DialogTitle>Detalhes do Membro</DialogTitle>
      </DialogHeader>
      <ScrollArea className="max-h-[80vh] overflow-y-auto">
        <div className="space-y-6 p-4">
          <div className="flex items-start space-x-6">
            <Avatar className="h-20 w-20">
              <AvatarImage
                src={
                  member.usuario.foto_perfil || defaultAvatarUserPhoto
                }
              />
              <AvatarFallback>
                <User className="h-12 w-12 text-gray-500" />
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="text-xl font-semibold">
                {member.usuario.primeiro_nome} {member.usuario.ultimo_nome}
              </h3>
              <p className="text-gray-500">
                Membro desde {new Date(member.data_inicio).toLocaleString()}
              </p>
              <div className="mt-2 flex items-center space-x-2">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    member.usuario.estadoAtivo.valor === 1
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {member.usuario.estadoAtivo.valor === 1 ? "Ativo" : "Inativo"}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-medium text-gray-500">
                Informações Pessoais
              </h4>
              <div className="mt-2 space-y-2">
                <p>
                  <span className="font-medium">Email:</span>{" "}
                  {member.usuario.email}
                </p>
                <p>
                  <span className="font-medium">Telefone:</span>{" "}
                  {member.usuario.Telefones[0]?.telefone}
                </p>
                <p>
                  <span className="font-medium">Gênero:</span>{" "}
                  {member.usuario.genero.descricao}
                </p>
                <p>
                  <span className="font-medium">Data de Nascimento:</span>{" "}
                  {new Date(member.data_nascimento).toLocaleString()}
                </p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-500">
                Informações Físicas
              </h4>
              <div className="mt-2 space-y-2">
                <p>
                  <span className="font-medium">Altura:</span> {member.altura}{" "}
                  cm
                </p>
                <p>
                  <span className="font-medium">Peso:</span> {member.peso} kg
                </p>
                <p>
                  <span className="font-medium">IMC:</span>{" "}
                  {(
                    (member.peso / (member.altura * member.altura)) *
                    10000
                  ).toFixed(1)}
                </p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-500">
              Contato de Emergência
            </h4>
            <div className="mt-2 space-y-2">
              <p>
                <span className="font-medium">Nome:</span>{" "}
                {member.nome_contato_emergencia}
              </p>
              <p>
                <span className="font-medium">Telefone:</span>{" "}
                {member.telefone_contato_emergencia}
              </p>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-500">
              Objetivos e Condições
            </h4>
            <div className="mt-2 space-y-2">
              <div>
                <span className="font-medium">Objetivos Fitness:</span>
                <p className="mt-1 text-gray-600">
                  {member.objetivos_fitness || "Não informado"}
                </p>
              </div>
              <div>
                <span className="font-medium">Condições de Saúde:</span>
                <p className="mt-1 text-gray-600">
                  {member.condicoes_saude || "Nenhuma condição reportada"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>
      <div className="flex justify-end space-x-2 p-4 border-t">
        <Button variant="outline" onClick={() => onDownloadPDF(member.id)}>
          <FileText className="h-4 w-4 mr-2" />
          Baixar Ficha
        </Button>
      </div>
    </DialogContent>
  );
}
