import { NextResponse } from "next/server";
import prisma from "@/lib/prisma/prismaConnect";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    // Create the training plan
    const plano = await prisma.planoTreino.create({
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
        registado_por_usuario: {
          connect: {
            id: parseInt(data.administrador_id),
          },
        },
        // Create exercises
        PlanosTreinosExercicios: {
          create: data.exercicios.map((ex: any) => ({
            exercicio: {
              connect: {
                id: ex.exercicio_id,
              },
            },
          })),
        },
        // Create schedules
        HorariosPlanoTreino: {
          create: data.horarios.map((h: any) => ({
            hora_inicio: new Date(`1970-01-01T${h.hora_inicio}`),
            hora_fim: new Date(`1970-01-01T${h.hora_fim}`),
            HorariosPlanoTreinoDiaSemana: {
              create: {
                dia_semana: h.dia_semana,
              },
            },
          })),
        },
      },
      include: {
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

    return NextResponse.json(plano);
  } catch (error: any) {
    console.error("Error creating training plan:", error);
    return NextResponse.json(
      { error: "Erro ao criar plano de treino" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const planos = await prisma.planoTreino.findMany({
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

    return NextResponse.json(planos);
  } catch (error: any) {
    console.error("Error fetching training plans:", error);
    return NextResponse.json(
      { error: "Erro ao buscar planos de treino" },
      { status: 500 }
    );
  }
} 