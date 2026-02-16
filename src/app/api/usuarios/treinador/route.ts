import { Treinador } from "./../../../../../node_modules/.pnpm/@prisma+client@6.8.2_prisma_8c2f77f1ecf7950660b6d273c4585538/node_modules/.prisma/client/index.d";
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma/prismaConnect";
import {
  TipoAcaoLogAtividades,
  EntidadeAfetadaLogAtividades,
} from "@prisma/client";
import * as argon2 from "argon2";
import { _uploadFn } from "@/util/upload/action-upload-image";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const primeiro_nome = formData.get("primeiro_nome") as string;
    const ultimo_nome = formData.get("ultimo_nome") as string;
    const email = formData.get("email") as string;
    const senha = formData.get("senha") as string;
    const telefone = formData.get("telefone") as string;
    const especialidade = formData.get("especialidade") as string;
    const biografia = formData.get("biografia") as string;
    const data_nascimento = formData.get("data_nascimento") as string;
    const salario = formData.get("salario") as string;
    const genero_id = formData.get("genero_id") as string;
    const bi = formData.get("bi") as string;

    // Upload do certificado se existir
    let certificadoItemName = "";
    const certificacaoFile = formData.get("certificacao_imagem_url");
    if (certificacaoFile && typeof certificacaoFile !== "string") {
      // Chama a função de upload no servidor
      // @ts-ignore
      const uploadRes = await _uploadFn({
        folderName: "users",
        dataFile: formData,
        uploadItemName: "certificacao_imagem_url",
      });
      if (uploadRes?.uploadSuccess && uploadRes.itemName) {
        certificadoItemName = `/users/${uploadRes.itemName}`;
      }
    }

    // Gera o hash da senha
    const hashedPassword = await argon2.hash(senha);
    const tipoUsuarioTreinador = 2; // Supondo que 2 é o ID para tipo treinador

    // Cria o usuário primeiro
    const user = await prisma.usuario.create({
      data: {
        primeiro_nome: primeiro_nome,
        ultimo_nome: ultimo_nome,
        email: email,
        senha: hashedPassword,
        bi: bi,
        tipo_usuario: {
          connect: {
            id: tipoUsuarioTreinador,
          },
        },
        genero: {
          connect: {
            id: Number(genero_id),
          },
        },
        estadoAtivo: {
          connect: {
            id: 1, // ID de estado ativo
          },
        },
        Telefones: {
          create: {
            telefone: telefone,
          },
        },
      },
    });

    // Cria o treinador
    const trainer = await prisma.treinador.create({
      data: {
        usuario: {
          connect: {
            id: user.id,
          },
        },
        especialidade: especialidade,
        biografia: biografia,
        certificacao_imagem_url: certificadoItemName,
        data_nascimento: new Date(data_nascimento),
        salario: parseFloat(salario),
      },
    });

    // Log de atividade
    await prisma.logAtividades.create({
      data: {
        usuario: {
          connect: {
            id: user.id, // Usando o ID do usuário criado para o log
          },
        },
        tipo_acao: TipoAcaoLogAtividades.criar,
        entidade_afetada: EntidadeAfetadaLogAtividades.Treinador,
        entidade: trainer.id,
        detalhe_acao: `Criado novo treinador: ${primeiro_nome} ${ultimo_nome}`,
      },
    });

    return NextResponse.json({ user, trainer });
  } catch (error) {
    console.error("Error creating trainer:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const trainers = await prisma.treinador.findMany({
      include: {
        usuario: {
          include: {
            Telefones: true,
            estadoAtivo: true,
            genero: true,
          },
        },
        PlanoTreino: true,
      },
    });

    return NextResponse.json(trainers);
  } catch (error) {
    console.error("Error fetching trainers:", error);
    return NextResponse.json(
      { error: "Erro ao buscar treinadores" },
      { status: 500 }
    );
  }
}
