import { NextResponse } from "next/server";
import prisma from "@/lib/prisma/prismaConnect";

export async function GET() {
  try {
    const listaPresenca = await prisma.listaDePresenca.findMany({
      include: {
        membro: {
          include: {
            usuario: {
              select: {
                primeiro_nome: true,
                ultimo_nome: true,
                email: true,
                Telefones: true,
              },
            },
          },
        },
        plano_treino: {
          select: {
            nome: true,
            descricao: true,
          },
        },
        registado_por_usuario: {
          select: {
            usuario: {
              select: {
                primeiro_nome: true,
                ultimo_nome: true,
              },
            },
          },
        },
      },
      orderBy: {
        data_presenca: 'desc',
      },
    });

    return NextResponse.json(listaPresenca);
  } catch (error) {
    console.error("Error fetching attendance records:", error);
    return NextResponse.json(
      { error: "Erro ao buscar registros de presença" },
      { status: 500 }
    );
  }
} 