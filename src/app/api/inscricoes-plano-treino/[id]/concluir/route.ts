import { NextResponse } from 'next/server';
// import { getServerSession } from 'next-auth';
import prisma from '@/lib/prisma/prismaConnect';
import { EstadoPedidoCompra } from '@prisma/client';
import { ParamsType } from '@/app/api/api-response-type';
// import { authOptions } from '@/lib/auth';

export async function PUT(request: Request, context: ParamsType) {
  try {
   
    const params = await context.params;
    const id = Number((await params).id);
    // 
    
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
        { error: 'Inscrição não encontrada ou não pode ser concluido' },
        { status: 404 }
      );
    }

    // Update enrollment status to canceled
    const updatedInscricao = await prisma.inscricoesPlanoTreino.update({
      where: {
        id: inscricao.id,
      },
      data: {
        estado_pedido_compra: EstadoPedidoCompra.concluido,
      },
    });


    const log = await prisma.logAtividades.create({
      data: {
        tipo_acao: "atualizar",
        entidade_afetada: "Membro",
        entidade: 1,
        detalhe_acao: "Conclusão de inscrição em plano de treino",
        usuarioId: id,
      },
    });

    return NextResponse.json(updatedInscricao);
  } catch (error) {
    console.error('Error concluindo inscrição:', error);
    return NextResponse.json(
      { error: 'Falha ao concluir inscrição' },
      { status: 500 }
    );
  }
} 