import { NextResponse } from "next/server";
import prisma from "@/lib/prisma/prismaConnect";

export async function GET() {
  try {
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    // Get total members count
    const totalMembers = await prisma.membro.count();
    
    // Get active members this month
    const activeMembers = await prisma.membro.count({
      where: {
        ListaDePresenca: {
          some: {
            data_presenca: {
              gte: startOfMonth
            }
          }
        }
      }
    });

    // Get total training plans
    const totalPlans = await prisma.planoTreino.count();
    
    // Get active training plans
    const activePlans = await prisma.planoTreino.count({
      where: {
        data_inicio_plano_treino: {
          lte: new Date()
        },
        data_conclusao_plano_treino: {
          gte: new Date()
        }
      }
    });

    // Get total trainers
    const totalTrainers = await prisma.treinador.count();

    // Get total equipment
    const totalEquipment = await prisma.equipamento.count();

    // Get equipment maintenance status
    const equipmentMaintenance = await prisma.equipamento.findMany({
      include: {
        estado: true,
        RegistroManutencao: {
          orderBy: {
            data_manutencao: 'desc'
          },
          take: 1
        }
      }
    });

    // Get recent activities from LogAtividades
    const recentActivities = await prisma.logAtividades.findMany({
      take: 4,
      orderBy: {
        criado_em: 'desc'
      },
      include: {
        usuario: true
      }
    });

    // Get latest articles
    const latestArticles = await prisma.artigoNutricao.findMany({
      take: 5,
      orderBy: {
        criado_em: 'desc'
      },
      include: {
        autor_usuario: true
      }
    });

    // Calculate equipment status
    const equipmentStatus = equipmentMaintenance.map(equip => ({
      nome: equip.nome,
      estado: equip.estado.descricao,
      ultimaManutencao: equip.RegistroManutencao[0]?.data_manutencao || null,
      proximaManutencao: equip.RegistroManutencao[0]?.proxima_manutencao || null
    }));

    return NextResponse.json({
      metrics: {
        totalMembers,
        activeMembers,
        totalPlans,
        activePlans,
        totalTrainers,
        totalEquipment
      },
      recentActivities: recentActivities.map(activity => ({
        tipo: activity.tipo_acao,
        entidade: activity.entidade_afetada,
        detalhe: activity.detalhe_acao || '',
        data: activity.criado_em,
        usuario: activity.usuario?.primeiro_nome + ' ' + activity.usuario?.ultimo_nome
      })),
      latestArticles: latestArticles.map(article => ({
        titulo: article.titulo,
        resumo: article.conteudo.substring(0, 150) + '...',
        data: article.criado_em,
        autor: article.autor_usuario.primeiro_nome + ' ' + article.autor_usuario.ultimo_nome,
        categoria: 'Nutrição',
        visualizacoes: article.visualizacoes
      })),
      equipmentStatus
    });
  } catch (error) {
    console.error('Error fetching admin summary:', error);
    return NextResponse.json(
      { error: 'Failed to fetch admin summary' },
      { status: 500 }
    );
  }
} 