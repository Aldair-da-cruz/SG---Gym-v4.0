import { NextResponse } from "next/server";
import { z } from "zod";
// import { getServerSession } from "next-auth";
// import { authOptions } from "@/lib/auth";
import prisma  from "@/lib/prisma/prismaConnect";
import * as argon2 from "argon2";
import { ParamsType } from "@/app/api/api-response-type";

const passwordSchema = z.object({
  senha_atual: z.string().min(1, "Senha atual é obrigatória"),
  nova_senha: z.string().min(6, "A nova senha deve ter no mínimo 6 caracteres"),
  confirmar_senha: z.string().min(1, "Confirmação de senha é obrigatória"),
}).refine((data) => data.nova_senha === data.confirmar_senha, {
  message: "As senhas não coincidem",
  path: ["confirmar_senha"],
});

export async function PUT(request: Request, context: ParamsType) {
    try {
      const params = await context.params;
      const id = Number((await params).id);
      
      if (isNaN(id)) {
        return NextResponse.json({ error: "ID inválido" }, { status: 400 });
      }
    // const session = await getServerSession(authOptions);
    
    // if (!session) {
    //   return NextResponse.json(
    //     { message: "Não autorizado" },
    //     { status: 401 }
    //   );
    // }

    // Verifica se o usuário está tentando alterar sua própria senha
    // if (session.user.id !== params.id) {
    //   return NextResponse.json(
    //     { message: "Não autorizado a alterar senha de outro usuário" },
    //     { status: 403 }
    //   );
    // }

    const body = await request.json();
    
    // Valida os dados da senha
    const validationResult = passwordSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { message: "Dados inválidos", errors: validationResult.error.format() },
        { status: 400 }
      );
    }

    const { senha_atual, nova_senha } = validationResult.data;

    // Busca o usuário no banco de dados
    const usuario = await prisma.usuario.findUnique({
      where: { id: id },
      select: { senha: true },
    });

    if (!usuario) {
      return NextResponse.json(
        { message: "Usuário não encontrado" },
        { status: 404 }
      );
    }

    // Verifica se a senha atual está correta
    const senhaCorreta = await argon2.verify(usuario.senha, senha_atual);
    if (!senhaCorreta) {
      return NextResponse.json(
        { message: "Senha atual incorreta" },
        { status: 400 }
      );
    }

    // Hash da nova senha usando Argon2
    const novaSenhaHash = await argon2.hash(nova_senha)

    // Atualiza a senha no banco de dados
    await prisma.usuario.update({
      where: { id: id },
      data: { senha: novaSenhaHash },
    });

    return NextResponse.json(
      { message: "Senha alterada com sucesso" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Erro ao alterar senha:", error);
    return NextResponse.json(
      { message: "Erro interno do servidor" },
      { status: 500 }
    );
  }
}
