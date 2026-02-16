import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma/prismaConnect";
import { ParamsType } from "@/app/api/api-response-type";

export async function GET(request: NextRequest, context: ParamsType) {
  try {

    // Aguarda os parâmetros da rota
    const params = await context.params;
    const id = Number((await params).id);

      console.log(id);

    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    // Busca o usuário e seu estado atual

    const usuario = await prisma.usuario.findUnique({
      where: { id: id },
    });

    if (!usuario) {
      return NextResponse.json(
        { error: "Usuário não encontrado." },
        { status: 404 }
      );
    }

    // Alterna o estado: se 1 vira 0, se 0 vira 1
    const novoEstado = usuario.estadoAtivoId === 1 ? "Inativo" : "Ativo";

    await prisma.usuario.update({
      where: { id: usuario.id },
      data: {
        estadoAtivo:{
            connect:{
                descricao: novoEstado
            }
        },
      },
    });
    console.log(usuario);

    return NextResponse.json({ success: true, novoEstado });
  } catch (error) {
    return NextResponse.json(
      { error: "Erro ao atualizar estado." },
      { status: 500 }
    );
  }
}
