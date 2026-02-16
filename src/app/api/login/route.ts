import { NextResponse } from "next/server";
import prisma from "@/lib/prisma/prismaConnect";
import * as argon2 from "argon2";
import { cookies } from "next/headers";
import { GetOnlyDataApiResponse } from "../api-response-type";


export interface LoginApiResponse {
  user: User;
  message: string;
}

export interface User {
  id: number;
  foto_perfil: string;
  primeiro_nome: string;
  ultimo_nome: string;
  email: string;
  bi: string;
  criado_em: string;
  atualizado_em: string;
  tipoUsuarioId: number;
  generoId: number;
  estadoAtivoId: number;
  tipo_usuario: GetOnlyDataApiResponse;
  estadoAtivo: GetOnlyDataApiResponse;
}


export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    // Validar campos obrigatórios
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email e senha são obrigatórios" },
        { status: 400 }
      );
    }

    // Buscar usuário pelo email
    const user = await prisma.usuario.findUnique({
      where: { email },
      include: {
        tipo_usuario: true,
        estadoAtivo: true,
      },
    });

    // Verificar se usuário existe
    if (!user) {
      return NextResponse.json(
        { error: "Email ou senha incorretos" },
        { status: 401 }
      );
    }

    // Verificar se usuário está ativo
    if (user.estadoAtivo.valor === 0) {
      return NextResponse.json(
        { error: "Usuário está inativo" },
        { status: 401 }
      );
    }

    // Verificar senha
    const validPassword = await argon2.verify(user.senha, password);
    if (!validPassword) {
      return NextResponse.json(
        { error: "Email ou senha incorretos" },
        { status: 401 }
      );
    }

    // Criar cookie de sessão
    const cookieStore = await cookies();
    const { senha: _, ...userWithoutPassword } = user;
    
    // Store user ID cookie
    cookieStore.set("user_id", user.id.toString(), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7, // 7 dias
    });

    // Store full user object cookie for middleware
    cookieStore.set("user", JSON.stringify(userWithoutPassword), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7, // 7 dias
    });

    // Retornar dados do usuário (sem a senha)
    return NextResponse.json({ 
      user: userWithoutPassword,
      message: "Login realizado com sucesso" 
    });

  } catch (error) {
    console.error("Erro durante login:", error);
    return NextResponse.json(
      { error: "Erro interno do servidor" },
      { status: 500 }
    );
  }
}