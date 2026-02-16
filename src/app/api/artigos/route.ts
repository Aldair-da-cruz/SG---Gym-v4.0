import { NextResponse } from "next/server";
import prisma from "@/lib/prisma/prismaConnect";

export async function GET(request: Request) {
  try {
    const artigos = await prisma.artigoNutricao.findMany({
      select: {
        id: true,
        titulo: true,
        conteudo: true,
        visualizacoes: true,
        criado_em: true,
        atualizado_em: true,
        autor_usuario: {
          select: {
            id: true,
            primeiro_nome: true,
            ultimo_nome: true,
            foto_perfil: true,
          },
        },
        estado_ativo: {
          select: {
            id: true,
            descricao: true,
            valor: true,
          },
        },
      },
      orderBy: {
        criado_em: 'desc',
      },
    });

    return NextResponse.json(artigos);
  } catch (error) {
    console.error("Erro ao buscar artigos:", error);
    return NextResponse.json(
      { message: "Erro interno do servidor" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ error: "ID do artigo é obrigatório" }, { status: 400 });
    }
    await prisma.artigoNutricao.delete({
      where: { id },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Erro ao eliminar artigo:", error);
    return NextResponse.json(
      { error: "Erro ao eliminar artigo" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      titulo,
      conteudo,
      usuarioId,
      estadoAtivoId,
    } = body;
    if (!titulo || !conteudo || !usuarioId || !estadoAtivoId) {
      return NextResponse.json({ error: "Dados obrigatórios ausentes" }, { status: 400 });
    }
    const artigo = await prisma.artigoNutricao.create({
      data: {
        titulo,
        conteudo,
        usuarioId,
        estadoAtivoId: 1,
      },
      select: {
        id: true,
        titulo: true,
        conteudo: true,
        visualizacoes: true,
        criado_em: true,
        atualizado_em: true,
        autor_usuario: {
          select: {
            id: true,
            primeiro_nome: true,
            ultimo_nome: true,
            foto_perfil: true,
          },
        },
        estado_ativo: {
          select: {
            id: true,
            descricao: true,
            valor: true,
          },
        },
      },
    });
    // LogAtividades
    await prisma.logAtividades.create({
      data: {
        usuarioId,
        tipo_acao: "criar",
        entidade_afetada: "ArtigoNutricao",
        entidade: artigo.id,
        detalhe_acao: `Artigo criado: ${titulo}`,
      },
    });
    return NextResponse.json(artigo, { status: 201 });
  } catch (error) {
    console.error("Erro ao criar artigo:", error);
    return NextResponse.json(
      { error: "Erro ao criar artigo" },
      { status: 500 }
    );
  }
}

