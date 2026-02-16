import { AppInfo } from "@/conf/app";
import { PrismaClient } from "@prisma/client";
// prisma/seed.ts
// const prisma = new PrismaClient({ log: ["query", "info", "warn", "error"] });
const prisma = new PrismaClient({ log: ["warn", "error"] });

async function main() {
  console.log(`Começando o seed na base de dados...`);

  // Genero
  const generos = [{ descricao: "Masculino" }, { descricao: "Feminino" }, { descricao: "Outro" }];
  for (const genero of generos) {
    await prisma.genero.upsert({
      where: { id: generos.indexOf(genero) + 1 },
      update: genero,
      create: genero,
    });
  }

  console.log(`✅ ${generos.length} Generos`);

  // EstadoAtivo
  const estadosAtivos = [
    { descricao: "Ativo", valor: 1 },
    { descricao: "Inativo", valor: 0 },
  ];

  for (const estado of estadosAtivos) {
    await prisma.estadoAtivo.upsert({
      where: { id: estadosAtivos.indexOf(estado) + 1 },
      update: estado,
      create: estado,
    });
  }
  console.log(`✅ ${estadosAtivos.length} EstadosAtivos`);

  // TipoUsuario
  const tiposUsuario = [
    { descricao: "Administrador" },
    { descricao: "Treinador" },
    { descricao: "Membro" },
  ];

  for (const tipo of tiposUsuario) {
    await prisma.tipoUsuario.upsert({
      where: { id: tiposUsuario.indexOf(tipo) + 1 },
      update: tipo,
      create: tipo,
    });
  }
  console.log(`✅ ${tiposUsuario.length} TiposUsuario`);

  // EstadoEquipamento
  const estadosEquipamento = [
    { descricao: "Funcionando" },
    { descricao: "Em manutenção" },
    { descricao: "Quebrado" },
    { descricao: "Obsoleto" },
  ];

  for (const estado of estadosEquipamento) {
    await prisma.estadoEquipamento.upsert({
      where: { id: estadosEquipamento.indexOf(estado) + 1 },
      update: estado,
      create: estado,
    });
  }
  console.log(`✅ ${estadosEquipamento.length} EstadosEquipamento`);

  // FabricanteEquipamento
  const fabricantesEquipamento = [
    { descricao: "Life Fitness" },
    { descricao: "Technogym" },
    { descricao: "Precor" },
    { descricao: "Hammer Strength" },
    { descricao: "Nautilus" },
    { descricao: "Cybex" },
    { descricao: "Matrix Fitness" },
    { descricao: "Rogue Fitness" },
    { descricao: "Body-Solid" },
    { descricao: "Spirit Fitness" },
    { descricao: "Schwinn" },
    { descricao: "Bowflex" },
    { descricao: "Star Trac" },
    { descricao: "Octane Fitness" },
    { descricao: "Woodway" },
    { descricao: "TRUE Fitness" },
    { descricao: "Keiser" },
    { descricao: "XMark Fitness" },
    { descricao: "ProForm" },
    { descricao: "NordicTrack" },
  ];

  for (const fabricante of fabricantesEquipamento) {
    await prisma.fabricanteEquipamento.upsert({
      where: { id: fabricantesEquipamento.indexOf(fabricante) + 1 },
      update: fabricante,
      create: fabricante,
    });
  }
  console.log(`✅ ${fabricantesEquipamento.length} FabricantesEquipamento`);

  // ModeloEquipamento
  const modelosEquipamento = [
    { descricao: "Esteira Profissional" },
    { descricao: "Bicicleta Ergométrica" },
    { descricao: "Elíptico" },
    { descricao: "Leg Press" },
    { descricao: "Smith Machine" },
    { descricao: "Banco Ajustável" },
    { descricao: "Máquina Pec Deck" },
    { descricao: "Pulley" },
    { descricao: "Máquina de Remo" },
    { descricao: "Crossover" },
    { descricao: "Bicicleta de Spinning" },
    { descricao: "Máquina de Abdômen" },
    { descricao: "Máquina de Costas" },
    { descricao: "Dumbbells" },
    { descricao: "Kettlebells" },
    { descricao: "Barra Olímpica" },
    { descricao: "Máquina de Glúteos" },
    { descricao: "Trampolim" },
    { descricao: "Bola Suíça" },
    { descricao: "Roda Abdominal" },
    { descricao: "Banco de Supino" },
    { descricao: "Máquina de Ombros" },
    { descricao: "Máquina de Tríceps" },
    { descricao: "Máquina de Bíceps" },
    { descricao: "Máquina de Panturrilha" },
    { descricao: "Bicicleta Reclined" },
    { descricao: "Máquina de Flexão de Pernas" },
    { descricao: "Máquina de Extensão de Pernas" },
    { descricao: "Plataforma Vibratória" },
    { descricao: "Corda de Pular" },
    { descricao: "Bola Medicinal" },
    { descricao: "Máquina de Abdução" },
  ];
  for (const modelo of modelosEquipamento) {
    await prisma.modeloEquipamento.upsert({
      where: { id: modelosEquipamento.indexOf(modelo) + 1 },
      update: modelo,
      create: modelo,
    });
  }
  console.log(`✅ ${modelosEquipamento.length} ModelosEquipamento`);

  // GrupoMuscular
  const gruposMusculares = [
    { descricao: "Peito" },
    { descricao: "Costas" },
    { descricao: "Pernas" },
    { descricao: "Ombros" },
    { descricao: "Bíceps" },
    { descricao: "Tríceps" },
    { descricao: "Abdominais" },
    { descricao: "Glúteos" },
    { descricao: "Panturrilha" },
    { descricao: "Cardio" },
    { descricao: "Core" },
  ];

  for (const grupo of gruposMusculares) {
    await prisma.grupoMuscular.upsert({
      where: { id: gruposMusculares.indexOf(grupo) + 1 },
      update: grupo,
      create: grupo,
    });
  }
  console.log(`✅ ${gruposMusculares.length} GruposMusculares`);

  // NivelDificuldade
  const niveisDificuldade = [
    { descricao: "Iniciante" },
    { descricao: "Intermediário" },
    { descricao: "Avançado" },
    { descricao: "Elite" },
  ];

  for (const nivel of niveisDificuldade) {
    await prisma.nivelDificuldade.upsert({
      where: { id: niveisDificuldade.indexOf(nivel) + 1 },
      update: nivel,
      create: nivel,
    });
  }
  console.log(`✅ ${niveisDificuldade.length} NiveisDificuldade`);

  // MarcaSuplemento
  const marcasSuplemento = [
    { descricao: "Optimum Nutrition" },
    { descricao: "MuscleTech" },
    { descricao: "Universal Nutrition" },
    { descricao: "BSN" },
    { descricao: "Dymatize" },
    { descricao: "MusclePharm" },
    { descricao: "Rule 1" },
    { descricao: "Integral Médica" },
    { descricao: "Max Titanium" },
    { descricao: "Growth Supplements" },
    { descricao: "BodyAction" },
    { descricao: "Black Skull" },
    { descricao: "Athletic Alliance" },
    { descricao: "ProMix Nutrition" },
    { descricao: "Cellucor" },
    { descricao: "Evolv" },
    { descricao: "Nutrabolics" },
    { descricao: "Scitec Nutrition" },
    { descricao: "MyProtein" },
    { descricao: "Gains In Bulk" },
    { descricao: "Nature's Best" },
    { descricao: "Kaged Muscle" },
    { descricao: "JYM Supplement Science" },
    { descricao: "BPI Sports" },
    { descricao: "NutraBio" },
    { descricao: "EAS" },
    { descricao: "MHP" },
    { descricao: "RSP Nutrition" },
    { descricao: "FitMiss" },
    { descricao: "PEScience" },
    { descricao: "GNC" },
    { descricao: "Vega" },
  ];

  for (const marca of marcasSuplemento) {
    await prisma.marcaSuplemento.upsert({
      where: { id: marcasSuplemento.indexOf(marca) + 1 },
      update: marca,
      create: marca,
    });
  }
  console.log(`✅ ${marcasSuplemento.length} MarcasSuplemento`);

  // CategoriaSuplemento
  const categoriasSuplemento = [
    { descricao: "Proteína" },
    { descricao: "Creatina" },
    { descricao: "Pré-treino" },
    { descricao: "BCAA" },
    { descricao: "Multivitamínico" },
    { descricao: "Ganho de Massa" },
    { descricao: "Termogênico" },
    { descricao: "Recuperação Muscular" },
  ];

  for (const categoria of categoriasSuplemento) {
    await prisma.categoriaSuplemento.upsert({
      where: { id: categoriasSuplemento.indexOf(categoria) + 1 },
      update: categoria,
      create: categoria,
    });
  }
  console.log(`✅ ${categoriasSuplemento.length} CategoriasSuplemento`);

  // SaborSuplemento
  const saboresSuplemento = [
    { descricao: "Sem Sabor" },
    { descricao: "Chocolate" },
    { descricao: "Baunilha" },
    { descricao: "Morango" },
    { descricao: "Banana" },
    { descricao: "Cookies & Cream" },
    { descricao: "Frutas Vermelhas" },
    { descricao: "Limão" },
    { descricao: "Maracujá" },
    { descricao: "Caramelo" },
    { descricao: "Café" },
    { descricao: "Coco" },
    { descricao: "Pêssego" },
    { descricao: "Menta" },
    { descricao: "Chocolate Branco" },
    { descricao: "Outro" },
  ];
  for (const sabor of saboresSuplemento) {
    await prisma.saborSuplemento.upsert({
      where: { id: saboresSuplemento.indexOf(sabor) + 1 },
      update: sabor,
      create: sabor,
    });
  }
  console.log(`✅ ${saboresSuplemento.length} SaboresSuplemento`);

  // MetodoPagamento
  // const metodosPagamento = [
  //   { descricao: "Cash" },
  //   { descricao: "TPA" },
  //   { descricao: "Cash + TPA" },
  // ];

  // for (const metodo of metodosPagamento) {
  //   await prisma.metodoPagamento.upsert({
  //     where: { id: metodosPagamento.indexOf(metodo) + 1 },
  //     update: metodo,
  //     create: metodo,
  //   });
  // }
  // console.log(`✅ ${metodosPagamento.length} MetodosPagamento`);

  // === SEED PARA USUARIO ADM ===
  // Buscar IDs necessários para criar usuários
  const estadoAtivo = await prisma.estadoAtivo.findFirst({
    where: { id: 1 },
  });

  const tipoUsuarioAdmin = await prisma.tipoUsuario.findFirst({
    where: { id: 1 },
  });

  const generoMasculino = await prisma.genero.findFirst({
    where: { id: 1 },
  });

  if (estadoAtivo && tipoUsuarioAdmin && generoMasculino) {
    console.log("Criando Usuario ADM...");

    // Criar um usuário admin se não existir
    let adminUser = await prisma.usuario.findFirst({
      where: { email: AppInfo.admin.email },
    });

    if (!adminUser && estadoAtivo && tipoUsuarioAdmin && generoMasculino) {
      console.log("Criando usuário admin...");
      adminUser = await prisma.usuario.create({
        data: {
          primeiro_nome: AppInfo.admin.firstName,
          ultimo_nome: AppInfo.admin.lastName,
          email: AppInfo.admin.email,
          bi: AppInfo.admin.bi,
          foto_perfil: AppInfo.admin.foto_url,
          senha:
            "$argon2id$v=19$m=65536,t=3,p=4$T/RfPoLFnvTZjUC2ar2RKw$JwteFhK9IAAkzJ4fIDiinXQau3O94EH7m9NsT6kQWn8",
          tipoUsuarioId: tipoUsuarioAdmin.id,
          generoId: generoMasculino.id,
          estadoAtivoId: estadoAtivo.id,
        },
      });

      await prisma.telefones.create({
        data: { telefone: AppInfo.admin.phone, usuarioId: adminUser.id},
      });
    console.log(`✅ Telefone do admin criado`);
      // Criar registro de administrador
      await prisma.administrador.create({
        data: {
          usuarioId: adminUser.id,
          cargo: "Administrador Principal",
        },
      });
    }
    console.log(`✅ Usuário admin criado`);
  }

  // === SEED PARA SUPLEMENTOS ===
  // Buscar IDs para criar suplementos
  const marcaON = await prisma.marcaSuplemento.findFirst({
    where: { descricao: "Optimum Nutrition" },
  });

  const marcaMuscleTech = await prisma.marcaSuplemento.findFirst({
    where: { descricao: "MuscleTech" },
  });

  const categoriaProteina = await prisma.categoriaSuplemento.findFirst({
    where: { descricao: "Proteína" },
  });

  const categoriaCreatina = await prisma.categoriaSuplemento.findFirst({
    where: { descricao: "Creatina" },
  });

  const categoriaPre = await prisma.categoriaSuplemento.findFirst({
    where: { descricao: "Pré-treino" },
  });

  const saborChocolate = await prisma.saborSuplemento.findFirst({
    where: { descricao: "Chocolate" },
  });

  const saborBaunilha = await prisma.saborSuplemento.findFirst({
    where: { descricao: "Baunilha" },
  });

  const saborSemSabor = await prisma.saborSuplemento.findFirst({
    where: { descricao: "Sem sabor" },
  });

  const saborFrutasVermelhas = await prisma.saborSuplemento.findFirst({
    where: { descricao: "Frutas Vermelhas" },
  });

  // Verificar suplementos
  const suplementosCount = await prisma.suplemento.count();

  if (
    suplementosCount === 0 &&
    estadoAtivo &&
    marcaON &&
    marcaMuscleTech &&
    categoriaProteina &&
    categoriaCreatina &&
    categoriaPre &&
    saborChocolate &&
    saborBaunilha &&
    saborSemSabor &&
    saborFrutasVermelhas
  ) {
    console.log("Criando suplementos...");

    await prisma.suplemento.createMany({
      data: [
        {
          nome: "Gold Standard 100% Whey",
          descricao:
            "Proteína de soro de leite de alta qualidade para construção muscular",
          marcaSuplementoId: marcaON.id,
          categoriaSuplementoId: categoriaProteina.id,
          preco: 12000.0,
          quantidade_entrada_estoque: 50,
          quantidade_restante_estoque: 42,
          foto_suplemento: "/products/gold_standard_whey.png",
          informacao_nutricional:
            "Cada porção (30g) contém: 24g de proteína, 1g de gordura, 3g de carboidratos, 120 calorias",
          modo_uso:
            "Adicionar 1 scoop (30g) em 200-300ml de água fria e misturar bem. Consumir após o treino ou conforme necessidade proteica.",
          beneficios:
            "Ajuda na recuperação muscular, suporta crescimento muscular, fórmula de rápida absorção",
          ingredientes:
            "Proteína isolada do soro do leite (whey protein isolate), proteína concentrada do soro do leite (whey protein concentrate), saborizantes naturais e artificiais, lecitina de soja",
          peso: 900.0,
          saborSuplementoId: saborChocolate.id,
          estadoAtivoId: estadoAtivo.id,
        },
        {
          nome: "Creatina Monohidratada",
          descricao: "Creatina pura para aumento de força e desempenho",
          marcaSuplementoId: marcaON.id,
          categoriaSuplementoId: categoriaCreatina.id,
          preco: 6000.0,
          quantidade_entrada_estoque: 80,
          quantidade_restante_estoque: 65,
          foto_suplemento: "/products/creatina_on.png",
          informacao_nutricional:
            "Cada porção (5g) contém: 5g de creatina monohidratada",
          modo_uso:
            "Consumir 5g por dia, dissolvida em água ou suco. Pode ser tomada antes ou após o treino.",
          beneficios:
            "Aumento da força muscular, melhora no desempenho em exercícios de alta intensidade, aceleração da recuperação entre séries",
          ingredientes: "100% creatina monohidratada micronizada",
          peso: 300.0,
          saborSuplementoId: saborSemSabor.id,
          estadoAtivoId: estadoAtivo.id,
        },
        {
          nome: "Vapor X5 Pré-treino",
          descricao: "Pré-treino avançado para energia e bomba muscular",
          marcaSuplementoId: marcaMuscleTech.id,
          categoriaSuplementoId: categoriaPre.id,
          preco: 8600.0,
          quantidade_entrada_estoque: 40,
          quantidade_restante_estoque: 28,
          foto_suplemento: "/products/vapor_x5.png",
          informacao_nutricional:
            "Cada porção (9g) contém: 150mg de cafeína, 3g de beta-alanina, 1.5g de L-citrulina, vitaminas do complexo B",
          modo_uso:
            "Misturar 1 scoop (9g) em 250ml de água e consumir 20-30 minutos antes do treino",
          beneficios:
            "Aumento de energia, foco mental, bomba muscular, resistência e intensidade nos treinos",
          ingredientes:
            "Beta-alanina, L-citrulina, cafeína anidra, extrato de chá verde, taurina, niacina, vitamina B6, vitamina B12",
          peso: 270.0,
          saborSuplementoId: saborFrutasVermelhas.id,
          estadoAtivoId: estadoAtivo.id,
        },
        {
          nome: "Combat 100% Whey",
          descricao: "Proteína de alta qualidade para atletas exigentes",
          marcaSuplementoId: marcaMuscleTech.id,
          categoriaSuplementoId: categoriaProteina.id,
          preco: 14000.0,
          quantidade_entrada_estoque: 35,
          quantidade_restante_estoque: 28,
          foto_suplemento: "/products/combat_whey.png",
          informacao_nutricional:
            "Cada porção (33g) contém: 25g de proteína, 1.5g de gordura, 4g de carboidratos, 130 calorias",
          modo_uso:
            "Adicionar 1 scoop (33g) em 200-300ml de água ou leite e misturar. Consumir de 1-3 vezes ao dia.",
          beneficios:
            "Rápida digestão e absorção, suporta recuperação muscular, contém enzimas digestivas",
          ingredientes:
            "Proteína concentrada do soro do leite, proteína isolada do soro do leite, caseína micelar, saborizantes, edulcorantes, enzimas digestivas",
          peso: 900.0,
          saborSuplementoId: saborBaunilha.id,
          estadoAtivoId: estadoAtivo.id,
        },
      ],
    });
  }
  console.log(`✅ Suplementos criados`);

  // Verificar artigos de nutrição existentes
  const artigosCount = await prisma.artigoNutricao.count();

  let adminUser = await prisma.usuario.findFirst({
    where: { email: AppInfo.admin.email },
  });

  if (artigosCount === 0 && adminUser && estadoAtivo) {
    console.log("Criando artigos de nutrição...");

    await prisma.artigoNutricao.createMany({
      data: [
        {
          titulo: "A Importância da Proteína na Dieta",
          conteudo:
            "A proteína é essencial para a construção e reparação dos tecidos do corpo...",
          usuarioId: adminUser.id,
          visualizacoes: 12,
          estadoAtivoId: estadoAtivo.id,
        },
        {
          titulo: "Os Benefícios da Creatina para Atletas",
          conteudo:
            "A creatina é um dos suplementos mais estudados e eficazes para aumentar a força e o desempenho...",
          usuarioId: adminUser.id,
          visualizacoes: 30,
          estadoAtivoId: estadoAtivo.id,
        },
        {
          titulo: "Como Escolher o Melhor Pré-treino",
          conteudo:
            "Os pré-treinos podem ajudar a aumentar a energia e o foco durante os treinos...",
          usuarioId: adminUser.id,
          visualizacoes: 10,
          estadoAtivoId: estadoAtivo.id,
        },
      ],
    });
  }
  console.log(`✅ Artigos de nutrição criados`);

  // === SEED PARA NOTIFICAÇÕES ===


  // === SEED PARA LOG DE ATIVIDADES ADMINISTRATIVAS ===

  // Verificar logs de atividades existentes
  const logsCount = await prisma.logAtividades.count();

  if (logsCount === 0 && adminUser) {
    console.log("Criando logs de atividades administrativas...");

    // Data de base para os logs (30 dias atrás)
    const dataBase = new Date();
    dataBase.setDate(dataBase.getDate() - 30);

    // Função para criar data aleatória nos últimos 30 dias
    const randomDate = () => {
      const randomDays = Math.floor(Math.random() * 30);
      const date = new Date(dataBase);
      date.setDate(date.getDate() + randomDays);
      return date;
    };

    // Criar logs variados que um administrador realizaria
    await prisma.logAtividades.createMany({
      data: [
        // Atividades relacionadas a usuários
        {
          usuarioId: adminUser.id,
          tipo_acao: "criar",
          detalhe_acao: "Criação de novo treinador no sistema",
          entidade_afetada: "Treinador",
          entidade: 1, // ID fictício
          ip: "192.168.1.100",
          user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/96.0.4664.110",
          criado_em: randomDate(),
          atualizado_em: randomDate(),
        },
        {
          usuarioId: adminUser.id,
          tipo_acao: "atualizar",
          detalhe_acao: "Atualização de informações de perfil de membro",
          entidade_afetada: "Membro",
          entidade: 3, // ID fictício
          ip: "192.168.1.100",
          user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/96.0.4664.110",
          criado_em: randomDate(),
          atualizado_em: randomDate(),
        },
        {
          usuarioId: adminUser.id,
          tipo_acao: "visualizar",
          detalhe_acao: "Visualização de relatório de membros ativos",
          entidade_afetada: "Membro",
          entidade: 0,
          ip: "192.168.1.100",
          user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/96.0.4664.110",
          criado_em: randomDate(),
          atualizado_em: randomDate(),
        },

        // Atividades relacionadas a equipamentos
        {
          usuarioId: adminUser.id,
          tipo_acao: "criar",
          detalhe_acao: "Adição de novo equipamento: Esteira Profissional",
          entidade_afetada: "Equipamento",
          entidade: 1, // ID fictício
          ip: "192.168.1.100",
          user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/96.0.4664.110",
          criado_em: randomDate(),
          atualizado_em: randomDate(),
        },
        {
          usuarioId: adminUser.id,
          tipo_acao: "atualizar",
          detalhe_acao: "Atualização de estado de equipamento para manutenção",
          entidade_afetada: "Equipamento",
          entidade: 2, // ID fictício
          ip: "192.168.1.100",
          user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/96.0.4664.110",
          criado_em: randomDate(),
          atualizado_em: randomDate(),
        },
        {
          usuarioId: adminUser.id,
          tipo_acao: "criar",
          detalhe_acao: "Registro de manutenção para equipamento",
          entidade_afetada: "RegistroManutencao",
          entidade: 1, // ID fictício
          ip: "192.168.1.100",
          user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/96.0.4664.110",
          criado_em: randomDate(),
          atualizado_em: randomDate(),
        },

        // Atividades relacionadas a suplementos
        {
          usuarioId: adminUser.id,
          tipo_acao: "criar",
          detalhe_acao: "Adição de novo suplemento ao estoque",
          entidade_afetada: "Suplemento",
          entidade: 5, // ID fictício
          ip: "192.168.1.100",
          user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/96.0.4664.110",
          criado_em: randomDate(),
          atualizado_em: randomDate(),
        },
        {
          usuarioId: adminUser.id,
          tipo_acao: "atualizar",
          detalhe_acao: "Atualização de estoque de suplemento",
          entidade_afetada: "Suplemento",
          entidade: 2, // ID fictício
          ip: "192.168.1.100",
          user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/96.0.4664.110",
          criado_em: randomDate(),
          atualizado_em: randomDate(),
        },

        // Atividades relacionadas a finanças
        {
          usuarioId: adminUser.id,
          tipo_acao: "criar",
          detalhe_acao: "Registro de novo pagamento de mensalidade",
          entidade_afetada: "Pagamento",
          entidade: 45, // ID fictício
          ip: "192.168.1.100",
          user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/96.0.4664.110",
          criado_em: randomDate(),
          atualizado_em: randomDate(),
        },
        {
          usuarioId: adminUser.id,
          tipo_acao: "criar",
          detalhe_acao: "Registro de despesa com manutenção de equipamentos",
          entidade_afetada: "Despesa",
          entidade: 12, // ID fictício
          ip: "192.168.1.100",
          user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/96.0.4664.110",
          criado_em: randomDate(),
          atualizado_em: randomDate(),
        },
        {
          usuarioId: adminUser.id,
          tipo_acao: "visualizar",
          detalhe_acao: "Visualização de relatório financeiro mensal",
          entidade_afetada: "Outro",
          entidade: 0,
          ip: "192.168.1.100",
          user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/96.0.4664.110",
          criado_em: randomDate(),
          atualizado_em: randomDate(),
        },

        // Atividades relacionadas a planos de treino
        {
          usuarioId: adminUser.id,
          tipo_acao: "criar",
          detalhe_acao: "Criação de novo plano de treino para iniciantes",
          entidade_afetada: "PlanoTreino",
          entidade: 1, // ID fictício
          ip: "192.168.1.100",
          user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/96.0.4664.110",
          criado_em: randomDate(),
          atualizado_em: randomDate(),
        },
        {
          usuarioId: adminUser.id,
          tipo_acao: "atualizar",
          detalhe_acao: "Atualização de horários de plano de treino",
          entidade_afetada: "PlanoTreino",
          entidade: 2, // ID fictício
          ip: "192.168.1.100",
          user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/96.0.4664.110",
          criado_em: randomDate(),
          atualizado_em: randomDate(),
        },

        // Atividades de login/logout
        {
          usuarioId: adminUser.id,
          tipo_acao: "login",
          detalhe_acao: "Login no sistema administrativo",
          entidade_afetada: "Usuario",
          entidade: adminUser.id,
          ip: "192.168.1.100",
          user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/96.0.4664.110",
          criado_em: randomDate(),
          atualizado_em: randomDate(),
        },
        {
          usuarioId: adminUser.id,
          tipo_acao: "logout",
          detalhe_acao: "Logout do sistema administrativo",
          entidade_afetada: "Usuario",
          entidade: adminUser.id,
          ip: "192.168.1.100",
          user_agent:
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/96.0.4664.110",
          criado_em: randomDate(),
          atualizado_em: randomDate(),
        },
      ],
    });
  }
  console.log(`✅ Logs de atividades administrativas criados`);

  // === SEED PARA EQUIPAMENTO ===

  const fabricanteCybex = await prisma.fabricanteEquipamento.findFirst({
    where: { descricao: "Cybex" },
  });

  const modeloEquipamentoMA = await prisma.modeloEquipamento.findFirst({
    where: { descricao: "Máquina de Abdômen" },
  });

  const modeloEquipamentoBR = await prisma.modeloEquipamento.findFirst({
    where: { descricao: "Barra Olímpica" },
  });

  const estadoEquipamentoFN = await prisma.estadoEquipamento.findFirst({
    where: { descricao: "Funcionando" },
  });

  if (
    fabricanteCybex &&
    modeloEquipamentoMA &&
    modeloEquipamentoBR &&
    estadoEquipamentoFN &&
    adminUser
  ) {
    console.log("Criando artigos de nutrição...");

    // Criar Equipamentos
    await prisma.equipamento.createMany({
      data: [
        {
          nome: "Esteira Elétrica",
          observacoes: "Equipamento de cardio de alta qualidade",
          foto_equipamento: "/public/equipments/esteira-eletrica.png",
          descricao:
            "Esteira elétrica com velocidade ajustável e inclinação motorizada",
          data_compra: new Date("2022-03-15"),
          custo: 1500.0,
          fabricanteEquipamentoId: fabricanteCybex.id,
          modeloEquipamentoId: modeloEquipamentoMA.id,
          numero_serie: "SN12345",
          estadoEquipamentoId: estadoEquipamentoFN.id,
          administradorId: adminUser.id,
        },
        {
          nome: "Barra Olímpica",
          observacoes: "Barra de levantamento de peso de 20kg",
          foto_equipamento: "/public/equipments/barra-olimpica.png",
          descricao: "Barra olímpica de aço reforçado",
          data_compra: new Date("2021-09-01"),
          custo: 250.0,
          fabricanteEquipamentoId: fabricanteCybex.id,
          modeloEquipamentoId: modeloEquipamentoBR.id,
          numero_serie: "SN54321",
          estadoEquipamentoId: estadoEquipamentoFN.id,
          administradorId: adminUser.id,
        },
      ],
    });

    console.log(`✅ Equipamentos criados`);
  }

  // === SEED PARA EXERCICIOS ===

  // Buscar grupos musculares e equipamentos necessários
  const grupoPeito = await prisma.grupoMuscular.findFirst({ where: { descricao: "Peito" } });
  const grupoCostas = await prisma.grupoMuscular.findFirst({ where: { descricao: "Costas" } });
  const grupoPernas = await prisma.grupoMuscular.findFirst({ where: { descricao: "Pernas" } });
  const grupoOmbros = await prisma.grupoMuscular.findFirst({ where: { descricao: "Ombros" } });
  const grupoBiceps = await prisma.grupoMuscular.findFirst({ where: { descricao: "Bíceps" } });
  const grupoTriceps = await prisma.grupoMuscular.findFirst({ where: { descricao: "Tríceps" } });
  const grupoAbd = await prisma.grupoMuscular.findFirst({ where: { descricao: "Abdominais" } });
  const grupoGluteos = await prisma.grupoMuscular.findFirst({ where: { descricao: "Glúteos" } });
  const grupoPanturrilha = await prisma.grupoMuscular.findFirst({ where: { descricao: "Panturrilha" } });
  const grupoCardio = await prisma.grupoMuscular.findFirst({ where: { descricao: "Cardio" } });

  const equipamentoEsteira = await prisma.equipamento.findFirst({ where: { nome: "Esteira Elétrica" } });
  const equipamentoBarra = await prisma.equipamento.findFirst({ where: { nome: "Barra Olímpica" } });

  const exerciciosCount = await prisma.exercicio.count();

  if (
    exerciciosCount === 0 &&
    grupoPeito && grupoCostas && grupoPernas && grupoOmbros && grupoBiceps &&
    grupoTriceps && grupoAbd && grupoGluteos && grupoPanturrilha && grupoCardio
  ) {
    await prisma.exercicio.createMany({
      data: [
        {
          nome: "Supino Reto",
          descricao: "Exercício para desenvolvimento do peitoral maior.",
          grupoMuscularId: grupoPeito.id,
          equipamentoId: equipamentoBarra?.id,
          instrucoes: "Deite-se no banco, segure a barra com as mãos afastadas e empurre para cima.",
          calorias_gastas: 80,
        },
        {
          nome: "Puxada na Barra Fixa",
          descricao: "Exercício para costas e bíceps.",
          grupoMuscularId: grupoCostas.id,
          equipamentoId: null,
          instrucoes: "Segure a barra fixa com as palmas para frente e puxe o corpo para cima.",
          calorias_gastas: 70,
        },
        {
          nome: "Agachamento Livre",
          descricao: "Exercício para pernas e glúteos.",
          grupoMuscularId: grupoPernas.id,
          equipamentoId: equipamentoBarra?.id,
          instrucoes: "Com a barra apoiada nos ombros, agache mantendo a coluna reta.",
          calorias_gastas: 100,
        },
        {
          nome: "Desenvolvimento com Halteres",
          descricao: "Trabalha ombros e tríceps.",
          grupoMuscularId: grupoOmbros.id,
          equipamentoId: null,
          instrucoes: "Sentado, eleve os halteres acima da cabeça.",
          calorias_gastas: 60,
        },
        {
          nome: "Rosca Direta",
          descricao: "Exercício para bíceps.",
          grupoMuscularId: grupoBiceps.id,
          equipamentoId: equipamentoBarra?.id,
          instrucoes: "Em pé, segure a barra e flexione os cotovelos.",
          calorias_gastas: 50,
        },
        {
          nome: "Tríceps Testa",
          descricao: "Exercício para tríceps.",
          grupoMuscularId: grupoTriceps.id,
          equipamentoId: equipamentoBarra?.id,
          instrucoes: "Deitado, segure a barra e flexione os cotovelos levando a barra à testa.",
          calorias_gastas: 45,
        },
        {
          nome: "Abdominal Supra",
          descricao: "Exercício para região abdominal.",
          grupoMuscularId: grupoAbd.id,
          equipamentoId: null,
          instrucoes: "Deite-se de costas e eleve o tronco em direção aos joelhos.",
          calorias_gastas: 30,
        },
        {
          nome: "Glúteo no Cabo",
          descricao: "Exercício para glúteos.",
          grupoMuscularId: grupoGluteos.id,
          equipamentoId: null,
          instrucoes: "Em pé, prenda o cabo no tornozelo e estenda a perna para trás.",
          calorias_gastas: 40,
        },
        {
          nome: "Panturrilha em Pé",
          descricao: "Exercício para panturrilhas.",
          grupoMuscularId: grupoPanturrilha.id,
          equipamentoId: null,
          instrucoes: "Fique em pé e eleve os calcanhares.",
          calorias_gastas: 35,
        },
        {
          nome: "Corrida na Esteira",
          descricao: "Exercício aeróbico para condicionamento cardiovascular.",
          grupoMuscularId: grupoCardio.id,
          equipamentoId: equipamentoEsteira?.id,
          instrucoes: "Corra na esteira por 20 minutos.",
          calorias_gastas: 200,
        },
        {
          nome: "Remada Curvada",
          descricao: "Trabalha costas e bíceps.",
          grupoMuscularId: grupoCostas.id,
          equipamentoId: equipamentoBarra?.id,
          instrucoes: "Incline o tronco e puxe a barra em direção ao abdômen.",
          calorias_gastas: 75,
        },
        {
          nome: "Flexão de Braço",
          descricao: "Exercício para peito, ombros e tríceps.",
          grupoMuscularId: grupoPeito.id,
          equipamentoId: null,
          instrucoes: "Deitado de barriga para baixo, empurre o corpo para cima com os braços.",
          calorias_gastas: 55,
        },
        {
          nome: "Afundo",
          descricao: "Exercício para pernas e glúteos.",
          grupoMuscularId: grupoPernas.id,
          equipamentoId: null,
          instrucoes: "Dê um passo à frente e flexione os joelhos.",
          calorias_gastas: 65,
        },
        {
          nome: "Elevação Lateral",
          descricao: "Trabalha ombros.",
          grupoMuscularId: grupoOmbros.id,
          equipamentoId: null,
          instrucoes: "Em pé, eleve os braços lateralmente até a altura dos ombros.",
          calorias_gastas: 40,
        },
        {
          nome: "Prancha Abdominal",
          descricao: "Exercício isométrico para core.",
          grupoMuscularId: grupoAbd.id,
          equipamentoId: null,
          instrucoes: "Apoie antebraços e pontas dos pés no chão, mantendo o corpo reto.",
          calorias_gastas: 25,
        },
      ],
    });
    console.log(`✅ Exercícios criados`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
