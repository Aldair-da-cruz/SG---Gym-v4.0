import prisma from "@/lib/prisma/prismaConnect";
import { NextResponse } from "next/server";
import { ParamsType } from "../../api-response-type";

export async function PUT(request: Request, context: ParamsType) {
  try {
    const params = await context.params;
    const id = Number((await params).id);
    
    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    // Get current equipment state
    const currentEquipment = await prisma.equipamento.findUnique({
      where: { id },
      include: {
        estado: true
      }
    });

    if (!currentEquipment) {
      return NextResponse.json({ error: "Equipamento não encontrado" }, { status: 404 });
    }

    const body = await request.json();
    const {
      nome,
      modeloEquipamentoId,
      fabricanteEquipamentoId,
      observacoes,
      descricao,
      custo,
      numero_serie,
      estadoEquipamentoId,
    } = body;

    if (
      !nome ||
      !modeloEquipamentoId ||
      !fabricanteEquipamentoId ||
      !custo ||
      !numero_serie ||
      !estadoEquipamentoId
    ) {
      return NextResponse.json(
        { error: "Dados obrigatórios ausentes" },
        { status: 400 }
      );
    }    // Start a transaction to update equipment and create maintenance record if needed
    const updatedEquipamento = await prisma.$transaction(async (prisma) => {
      const updated = await prisma.equipamento.update({
        where: { id },
        data: {
          nome,
          modeloEquipamentoId: Number(modeloEquipamentoId),
          fabricanteEquipamentoId: Number(fabricanteEquipamentoId),
          observacoes,
          descricao,
          custo: parseFloat(custo.toString()),
          numero_serie,
          estadoEquipamentoId: Number(estadoEquipamentoId),
        },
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

      // If equipment state has changed, create a maintenance record
      if (currentEquipment.estadoEquipamentoId !== Number(estadoEquipamentoId)) {
        const newState = await prisma.estadoEquipamento.findUnique({
          where: { id: Number(estadoEquipamentoId) }
        });

        await prisma.registroManutencao.create({
          data: {
            equipamentoId: id,
            data_manutencao: new Date(),
            realizado_por: `${updated.registado_por_usuario.usuario.primeiro_nome} ${updated.registado_por_usuario.usuario.ultimo_nome}`,
            tipo: "corretiva",
            descricao: `Estado do equipamento alterado de "${currentEquipment.estado.descricao}" para "${newState?.descricao}"`,
            tempo_inativo: 0, // You may want to calculate this based on your business logic
            administradorId: updated.registado_por_usuario.usuario.id,
          }
        });
      }

      return updated;
    });

    // Create activity log
    await prisma.logAtividades.create({
      data: {
        tipo_acao: "atualizar",
        entidade_afetada: "Equipamento",
        entidade: id,
        detalhe_acao: `Equipamento atualizado: ${nome}`,
        usuarioId: updatedEquipamento.administradorId,
      },
    });

    return NextResponse.json(updatedEquipamento);
  } catch (error) {
    console.error("Erro ao atualizar equipamento:", error);
    return NextResponse.json(
      { error: "Erro ao atualizar equipamento" },
      { status: 500 }
    );
  }
}
