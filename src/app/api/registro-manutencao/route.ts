import prisma  from "@/lib/prisma/prismaConnect";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const registros = await prisma.registroManutencao.findMany({
      include: {
        equipamento: {
          include: {
            fabricante: true,
            modelo: true,
            estado: true,
          },
        },
        registado_por_usuario: {
          include: {
            usuario: true,
          },
        },
      },
      orderBy: {
        data_manutencao: 'desc',
      },
    });

    return NextResponse.json(registros);
  } catch (error) {
    console.error("Error fetching maintenance records:", error);
    return NextResponse.json(
      { error: "Erro ao buscar registros de manutenção" },
      { status: 500 }
    );
  }
}
