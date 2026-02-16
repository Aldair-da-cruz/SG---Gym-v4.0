"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "react-hot-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { z } from "zod";
import { _uploadFn } from "@/util/upload/action-upload-image";
import { LucideRotateCcw, LucideUserPlus, LucideX, User, Mail, Lock, Phone, BadgePercent, BadgeCheck, Calendar, DollarSign, FileText } from "lucide-react";
import { minYearAllowed } from "@/util/constants";



const schema = z.object({
  primeiro_nome: z
    .string()
    .min(2, "Informe o primeiro nome")
    .regex(/^[a-zA-ZÀ-ú\s]+$/, "Apenas é permitido letras"),
  ultimo_nome: z
    .string()
    .min(2, "Informe o último nome")
    .regex(/^[a-zA-ZÀ-ú\s]+$/, "Apenas é permitido letras"),
  email: z.string().email("Email inválido"),
  senha: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
  telefone: z
    .string()
    .regex(/^[0-9]*$/, "Só é permitido números")
    .length(9, "Você precisa ter nove (9) digitos no Nº de Telemóvel"),
  especialidade: z
    .string()
    .min(2, "Informe a especialidade")
    .regex(/^[a-zA-ZÀ-ú\s]+$/, "Apenas é permitido letras"),
  biografia: z.string().optional(),
  certificacao_imagem_url: z.instanceof(File).or(z.string()).optional(),
  data_nascimento: z
    .date()
    .max(
      minYearAllowed,
      "Só é permitido funcionario com a idade igual ou superior a 18"
    ),
  salario: z.string().min(3, "Informe o salário"),
  genero_id: z.string().min(1, "Selecione o gênero"),
  bi: z
    .string()
    .length(14, "O BI deve ter 14 dígitos")
    .regex(
      /^\d{9}[A-Z]{2}\d{3}$/,
      "O BI deve ter o formato: 9 números, 2 letras e 3 números."
    ),
});

interface NovoFuncionarioModalProps {
  isOpen: boolean;
  onClose: () => void;
  // genero: GetOnlyDataApiResponse[]
}

interface ModalFuncionario {
  primeiro_nome: string;
  ultimo_nome: string;
  email: string;
  senha: string;
  telefone: string;
  especialidade: string;
  bi: string;
  biografia: string;
  certificacao_imagem_url: string | File;
  data_nascimento: string;
  salario: string;
  genero_id: string;
}

export function NovoFuncionarioModal({
  isOpen,
  onClose,
}: NovoFuncionarioModalProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<ModalFuncionario>({
    primeiro_nome: "",
    ultimo_nome: "",
    email: "",
    senha: "",
    telefone: "",
    especialidade: "",
    bi: "",
    biografia: "",
    certificacao_imagem_url: "",
    data_nascimento: "",
    salario: "",
    genero_id: "",
  });
  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

  const handleCleanForm = () => {
    setFormData({
      primeiro_nome: "",
      ultimo_nome: "",
      email: "",
      senha: "",
      telefone: "",
      especialidade: "",
      bi: "",
      biografia: "",
      certificacao_imagem_url: "",
      data_nascimento: "",
      salario: "",
      genero_id: "",
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFormErrors({});

    // Validação: para o zod funcionar, converte file para string temporariamente
    const parsed = schema.safeParse({
      ...formData,
      data_nascimento: new Date(formData.data_nascimento as string),
      // certificacao_imagem_url: formData.certificacao_imagem_url ? (typeof formData.certificacao_imagem_url === 'string' ? formData.certificacao_imagem_url : formData.certificacao_imagem_url) : ""
      certificacao_imagem_url: formData.certificacao_imagem_url
        ? formData.certificacao_imagem_url
        : "",
    });
    if (!parsed.success) {
      const errors: { [key: string]: string } = {};
      parsed.error.errors.forEach((err: any) => {
        if (err.path[0]) errors[err.path[0]] = err.message;
      });
      setFormErrors(errors);
      toast.error("Preencha todos os campos obrigatórios corretamente.");
      setLoading(false);
      return;
    }

    try {
      const form = new FormData();
      Object.entries(formData).forEach(([key, value]) => {
        if (value) form.append(key, value as any);
      }); 

      const response = await fetch("/api/usuarios/treinador", {
        method: "POST",
        body: form,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        toast.error(errorData?.error || "Erro ao registrar funcionário");
        throw new Error("Failed to create trainer");
      }

      toast.success("Funcionário registrado com sucesso");
      onClose();
      handleCleanForm();
      window.location.reload()
      // router.refresh();
    } catch (error) {
      console.error("Error creating trainer:", error);
      toast.error("Erro ao registrar funcionário");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData((prev) => ({ ...prev, certificacao_imagem_url: file }));
    } else {
      setFormData((prev) => ({ ...prev, certificacao_imagem_url: "" }));
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] h-[680px] ">
        <DialogHeader>
          <DialogTitle>Novo Funcionário</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={handleSubmit}
          className="space-y-4 overflow-y-auto"
          style={{
            scrollbarWidth: "none",
            msOverflowStyle: "none",
          }}
        >
          <style jsx>{`
            form::-webkit-scrollbar {
              display: none;
            }
          `}</style>
          <div className="grid grid-cols-2 gap-4 ">
            <div className="space-y-2">
              <Label htmlFor="primeiro_nome"><User className="inline w-4 h-4 mr-1" />Primeiro Nome</Label>
              <Input
                id="primeiro_nome"
                name="primeiro_nome"
                value={formData.primeiro_nome}
                onChange={handleChange}
                required
                aria-invalid={!!formErrors.primeiro_nome}
              />
              {formErrors.primeiro_nome && (
                <span className="text-xs text-red-500">
                  {formErrors.primeiro_nome}
                </span>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="ultimo_nome"><User className="inline w-4 h-4 mr-1" />Último Nome</Label>
              <Input
                id="ultimo_nome"
                name="ultimo_nome"
                value={formData.ultimo_nome}
                onChange={handleChange}
                required
                aria-invalid={!!formErrors.ultimo_nome}
              />
              {formErrors.ultimo_nome && (
                <span className="text-xs text-red-500">
                  {formErrors.ultimo_nome}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email"><Mail className="inline w-4 h-4 mr-1" />Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
                aria-invalid={!!formErrors.email}
              />
              {formErrors.email && (
                <span className="text-xs text-red-500">{formErrors.email}</span>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="senha"><Lock className="inline w-4 h-4 mr-1" />Senha</Label>
              <Input
                id="senha"
                name="senha"
                type="password"
                value={formData.senha}
                onChange={handleChange}
                required
                aria-invalid={!!formErrors.senha}
              />
              {formErrors.senha && (
                <span className="text-xs text-red-500">{formErrors.senha}</span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="telefone"><Phone className="inline w-4 h-4 mr-1" />Telefone</Label>
              <Input
                id="telefone"
                name="telefone"
                maxLength={9}
                value={formData.telefone}
                onChange={handleChange}
                required
                aria-invalid={!!formErrors.telefone}
              />
              {formErrors.telefone && (
                <span className="text-xs text-red-500">
                  {formErrors.telefone}
                </span>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="genero_id"><BadgePercent className="inline w-4 h-4 mr-1" />Gênero</Label>
              <Select
                value={formData.genero_id}
                onValueChange={(value) =>
                  handleSelectChange("genero_id", value)
                }
              >
                <SelectTrigger aria-invalid={!!formErrors.genero_id}>
                  <SelectValue placeholder="Selecione o gênero" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">Masculino</SelectItem>
                  <SelectItem value="2">Feminino</SelectItem>
                </SelectContent>
              </Select>
              {formErrors.genero_id && (
                <span className="text-xs text-red-500">
                  {formErrors.genero_id}
                </span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="especialidade"><BadgePercent className="inline w-4 h-4 mr-1" />Especialidade</Label>
              <Input
                id="especialidade"
                name="especialidade"
                value={formData.especialidade}
                onChange={handleChange}
                required
                aria-invalid={!!formErrors.especialidade}
              />
              {formErrors.especialidade && (
                <span className="text-xs text-red-500">
                  {formErrors.especialidade}
                </span>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="bi"><BadgeCheck className="inline w-4 h-4 mr-1" />Bilhete de Identidade (BI)</Label>
              <Input
                id="bi"
                name="bi"
                value={formData.bi}
                onChange={handleChange}
                required
                aria-invalid={!!formErrors.bi}
              />
              {formErrors.bi && (
                <span className="text-xs text-red-500">{formErrors.bi}</span>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="data_nascimento"><Calendar className="inline w-4 h-4 mr-1" />Data de Nascimento</Label>
              <Input
                id="data_nascimento"
                name="data_nascimento"
                type="date"
                value={formData.data_nascimento}
                onChange={handleChange}
                required
                aria-invalid={!!formErrors.data_nascimento}
              />
              {formErrors.data_nascimento && (
                <span className="text-xs text-red-500">
                  {formErrors.data_nascimento}
                </span>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="salario"><DollarSign className="inline w-4 h-4 mr-1" />Salário</Label>
              <Input
                id="salario"
                name="salario"
                type="number"
                value={formData.salario}
                onChange={handleChange}
                required
                aria-invalid={!!formErrors.salario}
              />
              {formErrors.salario && (
                <span className="text-xs text-red-500">
                  {formErrors.salario}
                </span>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="certificacao_imagem_url"><FileText className="inline w-4 h-4 mr-1" />Certificado (opcional)</Label>
              <Input
                id="certificacao_imagem_url"
                name="certificacao_imagem_url"
                type="file"
                accept="image/*,application/pdf"
                onChange={handleFileChange}
                aria-invalid={!!formErrors.certificacao_imagem_url}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="biografia"><FileText className="inline w-4 h-4 mr-1" />Biografia</Label>
            <Textarea
              id="biografia"
              name="biografia"
              value={formData.biografia}
              onChange={handleChange}
              rows={3}
              aria-invalid={!!formErrors.biografia}
            />
            {formErrors.biografia && (
              <span className="text-xs text-red-500">
                {formErrors.biografia}
              </span>
            )}
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="destructive"
              onClick={onClose}
              disabled={loading}
            >
              <span className="flex items-center gap-2">
              <LucideX className="w-4 h-4" />
              Cancelar
              </span>
            </Button>
            <Button
              type="button"
              className="bg-orange-500 text-white"
              onClick={handleCleanForm}
              disabled={loading}
            >
              <span className="flex items-center gap-2">
              <LucideRotateCcw className="w-4 h-4" />
              Limpar Formulário
              </span>
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-blue-500 text-white"
            >
              <span className="flex items-center gap-2">
              <LucideUserPlus className="w-4 h-4" />
              {loading ? "Registrando..." : "Registrar"}
              </span>
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
