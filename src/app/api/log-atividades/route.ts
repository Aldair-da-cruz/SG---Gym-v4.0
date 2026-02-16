import prisma from "@/lib/prisma/prismaConnect";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const data = await prisma.logAtividades.findMany({
      include: {
        usuario: {
          select: {
            id: true,
            primeiro_nome: true,
            ultimo_nome: true,
          },
        },
      },
    });
    return NextResponse.json(data);
  } catch (error) {
    console.error(error);
    return NextResponse.json({
      error: "Erro ao buscar Log Atividades" + error,
    });
  }
}
