import prisma from "@/lib/prisma/prismaConnect";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const data = await prisma.usuario.findMany({
      
      include: {
        genero: {
          select: {
            id: true,
            descricao: true,
          },
        },
        tipo_usuario: {
          select: {
            id: true,
            descricao: true,
          },
        },
        estadoAtivo: {
          select: {
            id: true,
            descricao: true,
          },
        },
        Telefones: {
          select: {
            id: true,
            telefone: true,
          },
        },
        
      },
      omit:{
        senha: true,
        estadoAtivoId: true,
        tipoUsuarioId: true,
        generoId: true
      },
    
    });
    return NextResponse.json(data);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erro ao buscar Log Atividades" });
  }
}
