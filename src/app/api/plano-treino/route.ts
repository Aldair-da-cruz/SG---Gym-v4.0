import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma/prismaConnect';

export async function GET() {
  try {
    const planosTreino = await prisma.planoTreino.findMany({
      where: {
        estadoAtivoId: 1, // Assuming 1 is the ID for active status
      },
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
    });

    return NextResponse.json(planosTreino);
  } catch (error) {
    console.error('Error fetching training plans:', error);
    return NextResponse.json(
      { error: 'Failed to fetch training plans' },
      { status: 500 }
    );
  }
} 