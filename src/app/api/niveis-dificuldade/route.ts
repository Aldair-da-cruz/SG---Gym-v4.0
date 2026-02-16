import { NextResponse } from "next/server";
import prisma from "@/lib/prisma/prismaConnect";

export async function GET() {
  try {
    const niveis = await prisma.nivelDificuldade.findMany();
    return NextResponse.json(niveis);
  } catch (error) {
    console.error("Error fetching difficulty levels:", error);
    return NextResponse.json(
      { error: "Erro ao buscar níveis de dificuldade" },
      { status: 500 }
    );
  }
} 