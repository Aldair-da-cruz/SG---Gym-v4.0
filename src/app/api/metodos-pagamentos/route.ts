import prisma from "@/lib/prisma/prismaConnect";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // const data = await prisma.metodoPagamento.findMany();
    return NextResponse.json({});
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erro ao buscar Metodo Pagamento" });
  }
}
