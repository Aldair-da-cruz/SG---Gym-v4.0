import prisma from "@/lib/prisma/prismaConnect";
import { NextResponse } from "next/server";
import { ParamsType } from "../../api-response-type";


export async function PUT(
  request: Request,
  context: ParamsType
) {
  try {
            // Aguarda os parâmetros da rota
    const params = await context.params;
    const id = Number((await params).id);

    // console.log(id);
    
    if (isNaN(id)) {
      return NextResponse.json({ error: "ID inválido" }, { status: 400 });
    }

    const body = await request.json();

    // Validate required fields
    const requiredFields = [
      "name",
      "brand",
      "category",
      "price",
      "stock",
      "weight",
      "flavor",
    ];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Campo ${field} é obrigatório` },
          { status: 400 }
        );
      }
    }

    // Get or create related records
    const [marca, categoria, sabor, estadoAtivo] = await Promise.all([
      prisma.marcaSuplemento
        .findFirst({
          where: { descricao: body.brand },
        })
        .then(
          (existing) =>
            existing ||
            prisma.marcaSuplemento.create({
              data: { descricao: body.brand },
            })
        ),
      prisma.categoriaSuplemento
        .findFirst({
          where: { descricao: body.category },
        })
        .then(
          (existing) =>
            existing ||
            prisma.categoriaSuplemento.create({
              data: { descricao: body.category },
            })
        ),
      prisma.saborSuplemento
        .findFirst({
          where: { descricao: body.flavor },
        })
        .then(
          (existing) =>
            existing ||
            prisma.saborSuplemento.create({
              data: { descricao: body.flavor },
            })
        ),
      prisma.estadoAtivo.findFirst({
        where: {
          descricao: body.stock > 0 ? "Ativo" : "Inativo"
        },
      }),
    ]);

    if (!estadoAtivo) {
      return NextResponse.json(
        { error: "Estado ativo não encontrado" },
        { status: 400 }
      );
    }

    // Check if supplement exists
    const existingSupplement = await prisma.suplemento.findUnique({
      where: { id },
    });

    if (!existingSupplement) {
      return NextResponse.json(
        { error: "Suplemento não encontrado" },
        { status: 404 }
      );
    }

    // Update supplement
    const updatedSupplement = await prisma.suplemento.update({
      where: { id },
      data: {
        nome: body.name,
        preco: body.price,
        quantidade_entrada_estoque: body.stock,
        quantidade_restante_estoque: body.stock,
        peso: parseFloat(body.weight),
        marcaSuplementoId: marca.id,
        categoriaSuplementoId: categoria.id,
        saborSuplementoId: sabor.id,
        estadoAtivoId: estadoAtivo.id,
        descricao: body.description || existingSupplement.descricao,
        foto_suplemento: body.image || existingSupplement.foto_suplemento,
        informacao_nutricional: body.nutritionalInfo || existingSupplement.informacao_nutricional,
        modo_uso: body.usageInstructions || existingSupplement.modo_uso,
        beneficios: body.benefits || existingSupplement.beneficios,
        ingredientes: body.ingredients || existingSupplement.ingredientes,
      },
      include: {
        marca: true,
        categoria: true,
        estado_ativo: true,
        sabor: true,
      },
    });

    // // Format response
    // const formattedSupplement = {
    //   id: updatedSupplement.id,
    //   name: updatedSupplement.nome,
    //   brand: updatedSupplement.marca.descricao,
    //   category: updatedSupplement.categoria.descricao,
    //   price: updatedSupplement.preco,
    //   stock: updatedSupplement.quantidade_restante_estoque,
    //   weight: `${updatedSupplement.peso}kg`,
    //   flavor: updatedSupplement.sabor.descricao,
    //   status: updatedSupplement.estado_ativo.descricao,
    //   description: updatedSupplement.descricao,
    //   image: updatedSupplement.foto_suplemento,
    //   nutritionalInfo: updatedSupplement.informacao_nutricional,
    //   usageInstructions: updatedSupplement.modo_uso,
    //   benefits: updatedSupplement.beneficios,
    //   ingredients: updatedSupplement.ingredientes,
    // };

    return NextResponse.json(updatedSupplement);
  } catch (error) {
    console.error("Error updating supplement:", error);
    return NextResponse.json(
      { error: "Erro ao atualizar suplemento" },
      { status: 500 }
    );
  }
} 