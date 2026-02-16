import { z } from "zod";
// TODO falta fazer schema no perfifl
export const profileSchema = z.object({
  primeiro_nome: z
    .string()
    .min(2, "Informe o primeiro nome")
    .regex(/^[a-zA-ZÀ-ú\s]+$/, "Apenas é permitido letras"),
  ultimo_nome: z
    .string()
    .min(2, "Informe o último nome")
    .regex(/^[a-zA-ZÀ-ú\s]+$/, "Apenas é permitido letras"),
  email: z.string().email("Email inválido"),

  bi: z
    .string()
    .length(14, "O BI deve ter 14 dígitos")
    .regex(
      /^\d{9}[A-Z]{2}\d{3}$/,
      "O BI deve ter o formato: 9 números, 2 letras e 3 números."
    ),
  telefone: z
    .string()
    .regex(/^[0-9]*$/, "Só é permitido números")
    .length(9, "Você precisa ter nove (9) digitos no Nº de Telemóvel"),
  genero_id: z.number().min(1, "Gênero é obrigatório"),
});

export const passwordSchema = z
  .object({
    senha_atual: z.string().min(1, "Senha atual é obrigatória"),
    nova_senha: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
    confirmar_senha: z.string().min(1, "Confirmação de senha é obrigatória"),
  })
  .refine((data) => data.nova_senha === data.confirmar_senha, {
    message: "As senhas não coincidem",
    path: ["confirmar_senha"],
  });

export type ProfileFormData = z.infer<typeof profileSchema>;
export type PasswordFormData = z.infer<typeof passwordSchema>;
