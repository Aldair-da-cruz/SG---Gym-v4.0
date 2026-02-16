import { NextResponse } from "next/server";
import { _uploadFn } from "@/util/upload/action-upload-image";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    
    // Verifica se há um arquivo no FormData
    const file = formData.get('foto_suplemento');
    if (!file) {
      return NextResponse.json(
        { error: "Nenhum arquivo enviado" },
        { status: 400 }
      );
    }

    // Faz o upload do arquivo
    const uploadResult = await _uploadFn({
      dataFile: formData,
      folderName: "products",
      uploadItemName: "foto_suplemento"
    });

    if (!uploadResult?.uploadSuccess) {
      return NextResponse.json(
        { error: "Erro ao fazer upload do arquivo" },
        { status: 500 }
      );
    }

    return NextResponse.json({
      itemName: uploadResult.itemName,
      message: "Upload realizado com sucesso"
    });

  } catch (error) {
    console.error("Erro ao fazer upload:", error);
    return NextResponse.json(
      { error: "Erro ao processar o upload" },
      { status: 500 }
    );
  }
} 