import { NextResponse } from 'next/server';
// import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma/prismaConnect';
import { EstadoPedidoCompra } from '@prisma/client';
import { ParamsType } from '@/app/api/api-response-type';
// import { authOptions } from '@/lib/auth';

export async function PUT(request: Request, context: ParamsType) {
  try {
    // const session = await getServerSession(authOptions);
    // if (!session?.user) {
    //   return NextResponse.json(
    //     { error: 'Unauthorized' },
    //     { status: 401 }
    //   );
    // }
    const params = await context.params;
    const id = Number((await params).id);
    
    
    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    const { id_inscricao } = await request.json();

    if (!id_inscricao) {
      return NextResponse.json({ error: "ID da inscrição inválido" }, { status: 400 });
    }

    const member = await prisma.membro.findFirst({
        where: { 
          usuarioId: id,
        },
      });
  
      if (!member) {
        return NextResponse.json({ error: "Membro não encontrado" }, { status: 404 });
      }




    //   return NextResponse.json({ message: "teste" }, { status: 200 });

    // Verify if the enrollment belongs to the user
    const inscricao = await prisma.inscricoesPlanoTreino.findFirst({
      where: {
        id: id_inscricao,
        membroId: member.id,
        estado_pedido_compra: EstadoPedidoCompra.pendente,
      },
    });

    if (!inscricao) {
      return NextResponse.json(
        { error: 'Inscrição não encontrada ou não pode ser cancelada' },
        { status: 404 }
      );
    }

    // Update enrollment status to canceled
    const updatedInscricao = await prisma.inscricoesPlanoTreino.update({
      where: {
        id: inscricao.id,
      },
      data: {
        estado_pedido_compra: EstadoPedidoCompra.cancelado,
      },
    });


    const log = await prisma.logAtividades.create({
      data: {
        tipo_acao: "atualizar",
        entidade_afetada: "Membro",
        entidade: 3,
        detalhe_acao: "Cancelamento de inscrição em plano de treino",
        usuarioId: id,
      },
    });

    return NextResponse.json(updatedInscricao);
  } catch (error) {
    console.error('Error canceling enrollment:', error);
    return NextResponse.json(
      { error: 'Failed to cancel enrollment' },
      { status: 500 }
    );
  }
} 