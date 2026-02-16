import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/prismaConnect';

export async function GET() {
  try {
    const inscricoes = await prisma.inscricoesPlanoTreino.findMany({
      include: {
        membro: {
          include: {
            usuario: true,
          },
        },
        ItemInscricoesPlanoTreino: {
          include: {
            plano_treino: true,
          },
        },
      },
      orderBy: {
        criado_em: 'desc',
      },
    });

    const formattedInscricoes = inscricoes.map(inscricao => ({
      id: inscricao.id,
      nome: inscricao.membro.usuario.primeiro_nome + ' ' + inscricao.membro.usuario.ultimo_nome,
      email: inscricao.membro.usuario.email,
      estado_pedido_compra: inscricao.estado_pedido_compra,
      plano_treino_id: inscricao.ItemInscricoesPlanoTreino[0]?.planoTreinoId,
      created_at: inscricao.criado_em,
      membroId: inscricao.membroId,
      total_pagamento: inscricao.total_pagamento,
      usuarioMembroId: inscricao.membro.usuario.id,
    }));

    return NextResponse.json(formattedInscricoes);
  } catch (error) {
    console.error('Erro ao buscar inscrições:', error);
    return NextResponse.json(
      { error: 'Erro ao buscar inscrições' },
      { status: 500 }
    );
  }
} 