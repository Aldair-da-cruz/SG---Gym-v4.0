import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/prismaConnect';
import { ParamsType } from '../../api-response-type';

export async function PATCH(
  request: Request,  context: ParamsType
) {
  try {

           // Aguarda os parâmetros da rota
    const params = await context.params;
    const id = Number((await params).id);

    // console.log(id);
    
    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }


    const { estado_pedido_compra } = await request.json();
    

    const inscricao = await prisma.inscricoesPlanoTreino.update({
      where: { id },
      data: { estado_pedido_compra },
    });

    return NextResponse.json(inscricao);
  } catch (error) {
    console.error('Erro ao atualizar inscrição:', error);
    return NextResponse.json(
      { error: 'Erro ao atualizar inscrição' },
      { status: 500 }
    );
  }
} 