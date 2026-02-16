import { _formatarPrecoComMoeda } from "./../../../../../util/formater";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma/prismaConnect";
import {
  TipoAcaoLogAtividades,
  EntidadeAfetadaLogAtividades,
  EstadoPedidoCompra,
} from "@prisma/client";
import { ParamsType } from "@/app/api/api-response-type";

export async function GET(request: Request, context: ParamsType) {
  try {
    // Aguarda os parâmetros da rota
    const params = await context.params;
    const id = Number((await params).id);

    // console.log(id);

    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    const member = await prisma.membro.findFirst({
      where: {
        usuarioId: id,
      },
    });

    if (!member) {
      return NextResponse.json(
        { error: "Membro não encontrado" },
        { status: 404 }
      );
    }

    const inscricoes = await prisma.inscricoesPlanoTreino.findMany({
      where: {
        membroId: member.id,
      },
      include: {
        ItemInscricoesPlanoTreino: {
          include: {
            plano_treino: {
              include: {
                nivel_dificuldade: {
                  select: {
                    descricao: true,
                  },
                },
                treinador: {
                  select: {
                    usuario: true,
                  },
                },
              },
            },
          },
        },
      },
    });

    return NextResponse.json(inscricoes);
  } catch (error) {
    console.error("Error fetching enrollments:", error);
    return NextResponse.json(
      { error: "Failed to fetch enrollments" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request, context: ParamsType) {
  try {
    const params = await context.params;
    const id = Number((await params).id);

    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    // Verify if the member exists
    const member = await prisma.membro.findFirst({
      where: {
        usuarioId: id,
      },
    });

    if (!member) {
      return NextResponse.json(
        { error: "Membro não encontrado" },
        { status: 404 }
      );
    }

    const { planos } = await request.json();

    const planosData = planos.map((plano: any) => ({
      planoTreinoId: plano.planoTreinoId,
      preco_unitario_plano_treino: plano.preco_unitario_plano_treino,
    }));

    // Calculate total payment
    const totalPagamento = planos.reduce(
      (acc: number, plano: any) => acc + plano.preco_unitario_plano_treino,
      0
    );

    // console.log("Pagamento.----------:"+);
    // return NextResponse.json({ message: "teste" }, { status: 200 });

    // Create enrollment with pending status
    // const inscricao = await prisma.inscricoesPlanoTreino.create({
    //   data: {
    //     membroId: id,
    //     total_pagamento: totalPagamento,
    //     estado_pedido_compra: EstadoPedidoCompra.pendente,
    //     // ItemInscricoesPlanoTreino: {
    //     //   create: planos,
    //     // },
    //   },
    //   // include: {
    //   //   ItemInscricoesPlanoTreino: {
    //   //     include: {
    //   //       plano_treino: true,
    //   //     },
    //   //   },
    //   //   membro: true,
    //   // },
    // });

    const inscricao = await prisma.inscricoesPlanoTreino.create({
      data: {
        membroId: member.id,
        total_pagamento: totalPagamento,
        estado_pedido_compra: EstadoPedidoCompra.pendente,
        ItemInscricoesPlanoTreino: {
          create: planosData,
        },
      },
    });

    // Create activity log for the enrollment
    const log = await prisma.logAtividades.create({
      data: {
        tipo_acao: "criar",
        entidade_afetada: "Membro",
        entidade: 3,
        detalhe_acao: `Nova inscrição em plano de treino criada - Total: ${_formatarPrecoComMoeda(
          {
            value: totalPagamento,
            simbol: "Kz",
            setCurrencyOnRight: true,
          }
        )}`,
        usuarioId: id,
      },
    });

    console.log(log);

    return NextResponse.json(inscricao);
  } catch (error) {
    console.error("Error creating enrollment:", error);
    return NextResponse.json(
      {
        error:
          "Não foi possível realizar a inscrição, falha com comunicação com a base de dados",
      },
      { status: 500 }
    );
  }
}
