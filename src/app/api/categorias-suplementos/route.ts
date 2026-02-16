import prisma from "@/lib/prisma/prismaConnect";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const data = await prisma.categoriaSuplemento.findMany();
    return NextResponse.json(data);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erro ao buscar Categoria Suplemento" });
  }
}
