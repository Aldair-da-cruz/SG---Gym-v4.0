import { NextResponse } from "next/server";
import prisma from "@/lib/prisma/prismaConnect";
import * as argon2 from "argon2";

export async function GET() {
  try {
    const membros = await prisma.membro.findMany({
      include: {
        usuario: {
          include: {
            Telefones: true,
            estadoAtivo: true,
            genero: true,
          },
        },
      },
      // orderBy: { id: "desc" },
    });
    return NextResponse.json(membros);
  } catch (error) {
    console.error("Erro ao buscar membros:", error);
    return NextResponse.json(
      { error: "Erro ao buscar membros" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      birthDate,
      height,
      weight,
      fitnessGoals,
      contactName,
      contactPhone,
      password,
      phone,
      email,
      firstName,
      lastName,
    } = body;

    if (!birthDate || !height || !weight) {
      return NextResponse.json(
        { error: "Dados obrigatórios ausentes" },
        { status: 400 }
      );
    }

    const hashedPassword = await argon2.hash(password);
    // Verifica se já existe um usuário com esse email
    const usuarioExistente = await prisma.usuario.findUnique({
      where: { email },
    });
    if (usuarioExistente) {
      return NextResponse.json(
      { error: "Já existe um usuário com esse email" },
      { status: 409 }
      );
    }
    const novoUsuario = await prisma.usuario.create({
      data: {
        // Adapte os campos conforme o modelo de usuário
        primeiro_nome: firstName,
        ultimo_nome: lastName,
        email,
        senha: hashedPassword,
        estadoAtivoId: 1,
        tipoUsuarioId: 3,
        generoId: 3,
        Telefones: {
          create: {
            telefone: phone,
          },
        },
        // Adicione outros campos obrigatórios do usuário aqui
      },
    });
    const usuarioId = novoUsuario.id;

    const membro = await prisma.membro.create({
      data: {
        usuarioId,
        data_nascimento: new Date(birthDate),
        altura: Number(height),
        peso: Number(weight),
        nome_contato_emergencia: contactName,
        telefone_contato_emergencia: contactPhone,
        objetivos_fitness: fitnessGoals,
      },
      include: {
        usuario: {
          include: {
            Telefones: true,
            estadoAtivo: true,
            genero: true,
          },
        },
      },
    });
    return NextResponse.json(membro, { status: 201 });
  } catch (error) {
    console.error("Erro ao criar membro: ", error);
    return NextResponse.json(
      { error: "Erro ao criar membro " + error },
      { status: 500 }
    );
  }
}
