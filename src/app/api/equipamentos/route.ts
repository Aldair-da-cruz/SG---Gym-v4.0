import prisma from "@/lib/prisma/prismaConnect";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const data = await prisma.equipamento.findMany({
      include: {
        modelo: true,
        fabricante: true,
        estado: true,
        registado_por_usuario: {
          select: {
            usuario: {
              select: {
                id: true,
                primeiro_nome: true,
                ultimo_nome: true,
              },
            },
          },
        },
      },
    });
    return NextResponse.json(data, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Erro ao buscar generos" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      nome,
      modeloEquipamentoId,
      fabricanteEquipamentoId,
      observacoes,
      foto_equipamento,
      descricao,
      custo,
      numero_serie,
    } = body;

    if (
      !nome ||
      !modeloEquipamentoId ||
      !fabricanteEquipamentoId ||
      !custo ||
      !numero_serie
    ) {
      return NextResponse.json(
        { error: "Dados obrigatórios ausentes" },
        { status: 400 }
      );
    }

    const novoEquipamento = await prisma.equipamento.create({
      data: {
        nome,
        estadoEquipamentoId: 1,
        modeloEquipamentoId: Number(modeloEquipamentoId),
        fabricanteEquipamentoId: Number(fabricanteEquipamentoId),
        observacoes,
        foto_equipamento,
        descricao,
        custo,
        numero_serie,
        administradorId: 1 // replace with the correct admin ID or get from body/session
      },
    });

    return NextResponse.json(novoEquipamento, { status: 201 });
  } catch (error) {
    console.error("Erro ao criar equipamento:", error);
    return NextResponse.json(
      { error: "Erro ao criar equipamento " + error },
      { status: 500 }
    );
  }
}
