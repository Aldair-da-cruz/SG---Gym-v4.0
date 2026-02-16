import { NextResponse } from "next/server";
import prisma from "@/lib/prisma/prismaConnect";
import { ParamsType } from "../../api-response-type";

export async function PUT(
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


    const data = await request.json();
    const planId = id;

    // First delete all related records
    await prisma.horariosPlanoTreinoDiaSemana.deleteMany({
      where: {
        horarios_plano_treino: {
          planoTreinoId: planId
        }
      }
    });

    await prisma.horariosPlanoTreino.deleteMany({
      where: {
        planoTreinoId: planId
      }
    });

    await prisma.planosTreinosExercicios.deleteMany({
      where: {
        planoTreinoId: planId
      }
    });

    // Update the training plan
    const plano = await prisma.planoTreino.update({
      where: {
        id: planId,
      },
      data: {
        nome: data.nome,
        descricao: data.descricao,
        capacidade_maxima_membro: data.capacidade_maxima_membro,
        vagas_disponiveis_membro: data.capacidade_maxima_membro,
        nivel_dificuldade: {
          connect: {
            id: parseInt(data.nivel_dificuldade_id),
          },
        },
        total_calorias_gastas: data.total_calorias_gastas,
        preco: data.preco,
        data_inicio_plano_treino: data.data_inicio_plano_treino,
        data_conclusao_plano_treino: data.data_conclusao_plano_treino,
        treinador: {
          connect: {
            id: parseInt(data.treinador_id),
          },
        },
        estado_ativo: {
          connect: {
            id: parseInt(data.estado_ativo_id),
          },
        },
      },
    });

    // Add new exercises
    await prisma.planosTreinosExercicios.createMany({
      data: data.exercicios.map((ex: any) => ({
        planoTreinoId: planId,
        exercicioId: ex.exercicio_id,
      })),
    });

    // Add new schedules
    for (const horario of data.horarios) {
      const newHorario = await prisma.horariosPlanoTreino.create({
        data: {
          planoTreinoId: planId,
          hora_inicio: new Date(`1970-01-01T${horario.hora_inicio}`),
          hora_fim: new Date(`1970-01-01T${horario.hora_fim}`),
          HorariosPlanoTreinoDiaSemana: {
            create: {
              dia_semana: horario.dia_semana,
            },
          },
        },
      });
    }

    // Fetch the updated plan with all relations
    const updatedPlano = await prisma.planoTreino.findUnique({
      where: {
        id: planId,
      },
      include: {
        nivel_dificuldade: true,
        treinador: {
          include: {
            usuario: true,
          },
        },
        estado_ativo: true,
        PlanosTreinosExercicios: {
          include: {
            exercicio: true,
          },
        },
        HorariosPlanoTreino: {
          include: {
            HorariosPlanoTreinoDiaSemana: true,
          },
        },
      },
    });

    return NextResponse.json(updatedPlano);
  } catch (error: any) {
    console.error("Error updating training plan:", error);
    return NextResponse.json(
      { error: "Erro ao atualizar plano de treino" },
      { status: 500 }
    );
  }
} 