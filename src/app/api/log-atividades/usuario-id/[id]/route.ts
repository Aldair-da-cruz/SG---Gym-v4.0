import { NextResponse } from "next/server";
import { ParamsType } from "../../../api-response-type";
import prisma from "@/lib/prisma/prismaConnect";

export async function GET(request: Request, context: ParamsType) {
  try {
    // Aguarda os parâmetros da rota
    const params = await context.params;
    const id = Number((await params).id);

    // console.log(id);
    
    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    const usuario = await prisma.logAtividades.findMany({
      where: {
        usuarioId: id,
      },
      
       include:{
        usuario:{
          select: {
            id: true,
            primeiro_nome: true,
            ultimo_nome:true,
            
          }
        }
      },
      omit:{
        usuarioId: true
      }
    });

    if (!usuario) {
      return NextResponse.json({ error: "Usuário não encontrado" }, { status: 404 });
    }

    return NextResponse.json(usuario);
  } catch (error) {
    console.error("Erro ao buscar usuário:", error);
    return NextResponse.json({ error: "Erro ao buscar usuário" }, { status: 500 });
  }
}

// export async function PUT(request: Request, context: ParamsType) {
//   try {
//     const params = await context.params;
//     const id = Number((await params).id);

//     if (isNaN(id)) {
//       return NextResponse.json({ error: "ID inválido" }, { status: 400 });
//     }

//     const body = await request.json();
//     const usuario = await prisma.usuarios.update({
//       where: {
//         id: id,
//       },
//       data: {
//         nome: body.nome,
//         email: body.email,
//         telefone: body.telefone,
//         dataNascimento: new Date(body.dataNascimento),
//         moradaBairro: body.moradaBairro,
//         moradaRua: body.moradaRua,
//       },
//     });

//     return NextResponse.json(usuario);
//   } catch (error) {
//     console.error("Erro ao atualizar usuário:", error);
//     return NextResponse.json({ error: "Erro ao atualizar usuário" }, { status: 500 });
//   }
// }
