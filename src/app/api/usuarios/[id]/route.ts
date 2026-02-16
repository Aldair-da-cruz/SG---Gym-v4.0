import { NextResponse } from "next/server";
import prisma from "@/lib/prisma/prismaConnect";
import { ParamsType } from "../../api-response-type";
import { TipoAcaoLogAtividades, EntidadeAfetadaLogAtividades } from "@prisma/client";

export async function GET(request: Request, context: ParamsType) {
  try {
    // Aguarda os parâmetros da rota
    const params = await context.params;
    const id = Number((await params).id);

    // console.log(id);
    
    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }


    const usuario = await prisma.usuario.findUnique({
      where: { id: Number(id) },
      include: {
        Telefones: true,
        estadoAtivo: true,
        genero: true,
        tipo_usuario: true,
        LogAtividades: {
          take: 5,
          orderBy: {
            criado_em: 'desc'
          },
          select: {
            tipo_acao: true,
            detalhe_acao: true,
            criado_em: true
          }
        }
      },
    });
    if (!usuario) {
      return NextResponse.json({ error: "Usuário não encontrado." }, { status: 404 });
    }

    // Format the response to match our interface
    const formattedUsuario = {
      ...usuario,
      joinDate: usuario.criado_em.toISOString(),
      lastLogin: usuario.LogAtividades[0]?.criado_em.toISOString() || null,
      recentActivity: usuario.LogAtividades.map(log => ({
        action: log.tipo_acao,
        details: log.detalhe_acao,
        timestamp: log.criado_em.toISOString()
      }))
    };

    return NextResponse.json(formattedUsuario);
  } catch (error) {
    console.error("Erro ao buscar usuário:", error);
    return NextResponse.json({ error: "Erro ao buscar usuário." }, { status: 500 });
  }
}

export async function PUT(request: Request, context: ParamsType) {
  try {
    const params = await context.params;
    const id = Number((await params).id);
    
    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    const body = await request.json();
    const { primeiro_nome, ultimo_nome, email, bi, telefone, genero_id } = body;

    // Update user basic info
    const updatedUsuario = await prisma.usuario.update({
      where: { id },
      data: {
        primeiro_nome,
        ultimo_nome,
        email,
        bi,
        generoId: Number(genero_id),
      },
      include: {
        Telefones: true,
        estadoAtivo: true,
        genero: true,
        tipo_usuario: true,
      },
    });

    // Update or create phone number
    if (telefone) {
      if (updatedUsuario.Telefones.length > 0) {
        // Update existing phone
        await prisma.telefones.update({
          where: { id: updatedUsuario.Telefones[0].id },
          data: { telefone },
        });
      } else {
        // Create new phone
        await prisma.telefones.create({
          data: {
            telefone,
            usuarioId: id,
          },
        });
      }
    }

    // Create activity log
    await prisma.logAtividades.create({
      data: {
        tipo_acao: TipoAcaoLogAtividades.atualizar,
        detalhe_acao: "Perfil atualizado",
        entidade_afetada: EntidadeAfetadaLogAtividades.Usuario,
        entidade: id,
        usuarioId: id,
        ip: request.headers.get("x-forwarded-for") || "unknown",
        user_agent: request.headers.get("user-agent") || "unknown",
      },
    });

    return NextResponse.json(updatedUsuario);
  } catch (error) {
    console.error("Erro ao atualizar usuário:", error);
    return NextResponse.json({ error: "Erro ao atualizar usuário." }, { status: 500 });
  }
}
