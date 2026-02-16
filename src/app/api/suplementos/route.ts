import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET(request: Request) {
  try {
    const supplements = await prisma.suplemento.findMany({
      include: {
        marca: true,
        categoria: true,
        estado_ativo: true,
        sabor: true,
      },
    });

    if (!supplements) {
      return NextResponse.json(
        { error: "Nenhum suplemento encontrado" },
        { status: 404 }
      );
    }

    // // Transform the data to match the expected format
    // const formattedSupplements = supplements.map((supplement) => ({
    //   id: supplement.id,
    //   name: supplement.nome,
    //   brand: supplement.marca.descricao,
    //   category: supplement.categoria.descricao,
    //   price: supplement.preco,
    //   stock: supplement.quantidade_restante_estoque,
    //   weight: `${supplement.peso}kg`,
    //   flavor: supplement.sabor.descricao,
    //   status: supplement.estado_ativo.descricao,
    //   sales: 0, // These fields would need to be calculated from orders
    //   growth: 0, // These fields would need to be calculated from orders
    // }));

    return NextResponse.json(supplements);
  } catch (error) {
    console.error("Error fetching supplements:", error);
    return NextResponse.json(
      { error: "Erro ao buscar suplementos" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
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
    const [marca, categoria, sabor] = await Promise.all([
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
      // prisma.estadoAtivo.findFirst({
      //   where: {
      //     descricao: body.stock > 0 ? "Ativo" : "Inativo"
      //   },
      // }),
    ]);

    
    // if (!estadoAtivo) {
    //   return NextResponse.json(
    //     { error: "Estado ativo não encontrado" },
    //     { status: 400 }
    //   );
    // }

    
    // Create new supplement
    const newSupplement = await prisma.suplemento.create({
      data: {
        nome: body.name,
        preco: body.price,
        quantidade_entrada_estoque: body.stock,
        quantidade_restante_estoque: body.stock,
        peso: parseFloat(body.weight),
        marcaSuplementoId: marca.id,
        foto_suplemento: body.image,
        categoriaSuplementoId: categoria.id,
        saborSuplementoId: sabor.id,
        estadoAtivoId: 1,
      },
      include: {
        marca: true,
        categoria: true,
        estado_ativo: true,
        sabor: true,
      },
    });

   

    return NextResponse.json(newSupplement, { status: 201 });
  } catch (error) {
    console.error("Error creating supplement:", error);
    return NextResponse.json(
      { error: "Erro ao criar suplemento" },
      { status: 500 }
    );
  }
}
