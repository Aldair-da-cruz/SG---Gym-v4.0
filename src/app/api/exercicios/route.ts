import { NextResponse } from "next/server";
import prisma from "@/lib/prisma/prismaConnect";

export async function GET() {
  try {
    const exercicios = await prisma.exercicio.findMany({
      include: {
        grupo_muscular: true,
        equipamento: {
          include: {
            fabricante: true,
            modelo: true,
          },
        },
      },
      orderBy: {
        nome: 'asc',
      },
    });

    return NextResponse.json(exercicios);
  } catch (error) {
    console.error("Error fetching exercises:", error);
    return NextResponse.json(
      { error: "Erro ao buscar exercícios" },
      { status: 500 }
    );
  }
} 