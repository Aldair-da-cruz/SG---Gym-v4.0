import { NextResponse } from "next/server";
import PDFDocument from "pdfkit";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export async function POST(request: Request) {
  try {
    const { filteredListaPresenca } = await request.json();

    // Create a PDF document
    const doc = new PDFDocument({ size: "A4", margin: 50 });

    // Create a buffer to store the PDF
    const chunks: Buffer[] = [];
    doc.on("data", (chunk) => chunks.push(chunk));

    // Add content to the PDF
    doc
      .fontSize(20)
      .text("Lista de Presença", { align: "center" })
      .moveDown();

    doc
      .fontSize(12)
      .text(`Data de geração: ${format(new Date(), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}`, { align: "right" })
      .moveDown();

    // Add table headers
    const tableTop = 150;
    const tableLeft = 50;
    const rowHeight = 30;
    const columnWidth = 100;

    // Headers
    doc
      .fontSize(10)
      .text("Membro", tableLeft, tableTop)
      .text("Plano de Treino", tableLeft + columnWidth, tableTop)
      .text("Data", tableLeft + columnWidth * 2, tableTop)
      .text("Nota", tableLeft + columnWidth * 3, tableTop)
      .text("Registrado por", tableLeft + columnWidth * 4, tableTop);

    // Add table rows
    let y = tableTop + rowHeight;
    filteredListaPresenca.forEach((presenca: any) => {
      if (y > 700) {
        // Add new page if we're running out of space
        doc.addPage();
        y = 50;
      }

      const membroNome = `${presenca.membro.usuario.primeiro_nome} ${presenca.membro.usuario.ultimo_nome}`;
      const dataFormatada = format(new Date(presenca.data_presenca), "dd/MM/yyyy", { locale: ptBR });
      const registradoPor = `${presenca.registado_por_usuario.usuario.primeiro_nome} ${presenca.registado_por_usuario.usuario.ultimo_nome}`;

      doc
        .fontSize(10)
        .text(membroNome, tableLeft, y)
        .text(presenca.plano_treino.nome, tableLeft + columnWidth, y)
        .text(dataFormatada, tableLeft + columnWidth * 2, y)
        .text(presenca.nota_avaliacao.toString(), tableLeft + columnWidth * 3, y)
        .text(registradoPor, tableLeft + columnWidth * 4, y);

      y += rowHeight;
    });

    // Finalize the PDF
    doc.end();

    // Wait for the PDF to be generated
    const pdfBuffer = await new Promise<Buffer>((resolve) => {
      doc.on("end", () => {
        resolve(Buffer.concat(chunks));
      });
    });

    // Return the PDF
    return new NextResponse(pdfBuffer, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": 'attachment; filename="lista-presenca.pdf"',
      },
    });
  } catch (error) {
    console.error("Error generating PDF:", error);
    return NextResponse.json(
      { error: "Erro ao gerar PDF" },
      { status: 500 }
    );
  }
} 