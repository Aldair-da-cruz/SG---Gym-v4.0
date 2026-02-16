import { NextResponse } from "next/server";
import prisma from "@/lib/prisma/prismaConnect";

export async function GET() {
  try {
    const treinadores = await prisma.treinador.findMany({
      include: {
        usuario: {
          select: {
            primeiro_nome: true,
            ultimo_nome: true,
          },
        },
      },
    });

    return NextResponse.json(treinadores);
  } catch (error) {
    console.error("Error fetching trainers:", error);
    return NextResponse.json(
      { error: "Erro ao buscar treinadores" },
      { status: 500 }
    );
  }
} 