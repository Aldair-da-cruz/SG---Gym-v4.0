import { NextResponse } from "next/server";
import prisma from "@/lib/prisma/prismaConnect";
import { ParamsType } from "@/app/api/api-response-type";

export async function GET(
  request: Request,
   context: ParamsType
) {
  try {
            // Aguarda os parâmetros da rota
    const params = await context.params;
    const id = Number((await params).id);

    // console.log(id);
    
    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    // Get current plan to check its status
    const currentPlan = await prisma.planoTreino.findUnique({
      where: { id },
      select: { estadoAtivoId: true },
    });

    if (!currentPlan) {
      return NextResponse.json(
        { error: "Plano de treino não encontrado" },
        { status: 404 }
      );
    }

    // Toggle status (1 to 2 or 2 to 1)
    const newStatusId = currentPlan.estadoAtivoId === 1 ? 2 : 1;

    // Update the plan's status
    const updatedPlan = await prisma.planoTreino.update({
      where: { id },
      data: {
        estado_ativo: {
          connect: {
            id: newStatusId,
          },
        },
      },
      include: {
        estado_ativo: true,
      },
    });

    return NextResponse.json(updatedPlan);
  } catch (error: any) {
    console.error("Error toggling plan status:", error);
    return NextResponse.json(
      { error: "Erro ao alterar status do plano" },
      { status: 500 }
    );
  }
} 