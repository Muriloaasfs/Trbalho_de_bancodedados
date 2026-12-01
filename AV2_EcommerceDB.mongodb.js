//Aluno: Murilo Gonzaga Da Silva 2ºATI

// ==========================================================================
// AV2 PRÁTICA - PROJETO FINAL (MongoDB / NoSQL)
// Cenário escolhido: Opção C - E-Commerce de Tecnologia e Hardware
// Banco de dados: ProjetoAV2_EcommerceDB
// Coleções: Produtos e Pedidos
// Execução: VS Code (Playground .mongodb.js) ou MongoDB Compass/Shell.
// O script foi pensado para rodar do início ao fim, sem erros, e pode ser
// executado várias vezes (as coleções são recriadas no início).
// ==========================================================================


// ==========================================================================
// ETAPA 1 - ARQUITETURA, MODELAGEM E POVOAMENTO
// (use, insertOne, insertMany, documentos incorporados {} e arrays [])
// ==========================================================================

// Seleciona (ou cria) o banco de dados dedicado ao projeto
use('ProjetoAV2_EcommerceDB');

// Remove as coleções antigas para o script começar sempre do zero
db.Produtos.drop();
db.Pedidos.drop();

// --- 1.1 Coleção Produtos: insertMany com 5 documentos ---------------------
// Modelagem: "especificacoes" é um documento incorporado {} e "tags" é um
// array []. Cada produto tem atributos diferentes (schema-less): o SSD, por
// exemplo, tem campos de armazenamento que os outros não têm.
db.Produtos.insertMany([
  {
    nome: "Teclado Mecânico RGB",
    categoria: "Periféricos",
    preco: 250.00,
    estoque: 40,
    ativo: true,
    especificacoes: { tipo_switch: "Blue", conexao: "USB", iluminacao: "RGB" },
    tags: ["gamer", "mecanico"]
  },
  {
    nome: "Mouse Gamer 12000 DPI",
    categoria: "Periféricos",
    preco: 120.00,
    estoque: 0,
    ativo: true,
    especificacoes: { dpi: 12000, sensor: "Óptico", peso_g: 85 },
    tags: ["gamer"]
  },
  {
    nome: "Monitor UltraWide 29 pol.",
    categoria: "Monitores",
    preco: 1200.00,
    estoque: 8,
    ativo: true,
    especificacoes: { polegadas: 29, resolucao: "2560x1080", taxa_hz: 75 },
    tags: ["escritorio", "wide"]
  },
  {
    nome: "Headset 7.1 Surround",
    categoria: "Áudio",
    preco: 300.00,
    estoque: 15,
    ativo: true,
    especificacoes: { canais: "7.1", conexao: "USB", microfone: true },
    tags: ["gamer", "audio"]
  },
  {
    nome: "Cadeira Ergonômica",
    categoria: "Mobiliário",
    preco: 950.00,
    estoque: 5,
    ativo: true,
    especificacoes: { material: "Tela mesh", ajuste_altura: true },
    tags: ["escritorio"]
  }
]);

// --- 1.2 Produto adicionado com insertOne -----------------------------------
// Produto descontinuado (ativo: false), usado depois para mostrar o filtro
db.Produtos.insertOne({
  nome: "SSD NVMe 1TB",
  categoria: "Armazenamento",
  preco: 480.00,
  estoque: 25,
  ativo: false,
  especificacoes: { capacidade_gb: 1000, interface: "NVMe", leitura_mb_s: 3500 },
  tags: ["armazenamento"]
});

// --- 1.3 Coleção Pedidos: insertMany com 6 documentos -----------------------
// Modelagem: "cliente" é um documento incorporado (dados do cliente ficam
// dentro do pedido, sem precisar de uma coleção separada), "itens" é um
// array de documentos incorporados e "pagamento" tem campos diferentes
// conforme a forma de pagamento (schema-less).
// Os itens guardam o preço da época da compra (preco_unit), por isso uma
// mudança de preço do produto depois não altera o histórico do pedido.
db.Pedidos.insertMany([
  {
    numero: 1001,
    cliente: { nome: "Ana Souza", cidade: "Campinas", email: "ana@email.com" },
    itens: [
      { produto: "Teclado Mecânico RGB", categoria: "Periféricos", qtd: 2, preco_unit: 250.00 },
      { produto: "Mouse Gamer 12000 DPI", categoria: "Periféricos", qtd: 1, preco_unit: 120.00 }
    ],
    total: 620.00,
    status: "Concluido",
    pagamento: { forma: "Cartão de crédito", parcelas: 3 }
  },
  {
    numero: 1002,
    cliente: { nome: "Bruno Lima", cidade: "Limeira", email: "bruno@email.com" },
    itens: [
      { produto: "Monitor UltraWide 29 pol.", categoria: "Monitores", qtd: 1, preco_unit: 1200.00 }
    ],
    total: 1200.00,
    status: "Concluido",
    pagamento: { forma: "Pix" }
  },
  {
    numero: 1003,
    cliente: { nome: "Carla Dias", cidade: "Piracicaba", email: "carla@email.com" },
    itens: [
      { produto: "Headset 7.1 Surround", categoria: "Áudio", qtd: 2, preco_unit: 300.00 }
    ],
    total: 600.00,
    status: "Cancelado",
    pagamento: { forma: "Boleto", vencimento: "2026-11-30" }
  },
  {
    numero: 1004,
    cliente: { nome: "Diego Rocha", cidade: "Campinas", email: "diego@email.com" },
    itens: [
      { produto: "Cadeira Ergonômica", categoria: "Mobiliário", qtd: 1, preco_unit: 950.00 },
      { produto: "SSD NVMe 1TB", categoria: "Armazenamento", qtd: 1, preco_unit: 480.00 }
    ],
    total: 1430.00,
    status: "Concluido",
    pagamento: { forma: "Pix" }
  },
  {
    numero: 1005,
    cliente: { nome: "Eduarda Melo", cidade: "Limeira", email: "eduarda@email.com" },
    itens: [
      { produto: "Mouse Gamer 12000 DPI", categoria: "Periféricos", qtd: 2, preco_unit: 120.00 },
      { produto: "Headset 7.1 Surround", categoria: "Áudio", qtd: 1, preco_unit: 300.00 }
    ],
    total: 540.00,
    status: "Pendente",
    pagamento: { forma: "Cartão de crédito", parcelas: 1 }
  },
  {
    numero: 1006,
    cliente: { nome: "Fábio Nunes", cidade: "Piracicaba", email: "fabio@email.com" },
    itens: [
      { produto: "Teclado Mecânico RGB", categoria: "Periféricos", qtd: 1, preco_unit: 250.00 }
    ],
    total: 250.00,
    status: "Concluido",
    pagamento: { forma: "Boleto", vencimento: "2026-12-10" }
  }
]);

// --- 1.4 Pedido adicionado com insertOne -----------------------------------
db.Pedidos.insertOne({
  numero: 1007,
  cliente: { nome: "Gabriela Costa", cidade: "Campinas", email: "gabriela@email.com" },
  itens: [
    { produto: "Monitor UltraWide 29 pol.", categoria: "Monitores", qtd: 1, preco_unit: 1200.00 }
  ],
  total: 1200.00,
  status: "Cancelado",
  pagamento: { forma: "Cartão de crédito", parcelas: 10 }
});

console.log("ETAPA 1 OK - Produtos:", db.Produtos.countDocuments(), "| Pedidos:", db.Pedidos.countDocuments());


// ==========================================================================
// ETAPA 2 - CONSULTAS DE LEITURA E FILTROS AVANÇADOS (find + operadores)
// ==========================================================================

// --- 2.1 Operador de comparação numérica ($gt) ------------------------------
// Produtos com preço maior que R$ 200,00
console.log("2.1 Produtos com preço acima de R$ 200:");
console.log(db.Produtos.find({ preco: { $gt: 200 } }).toArray());

// --- 2.2 Operador de lista ($in) --------------------------------------------
// Pedidos que precisam de atenção: status "Pendente" ou "Cancelado"
console.log("2.2 Pedidos com status Pendente ou Cancelado:");
console.log(db.Pedidos.find({ status: { $in: ["Pendente", "Cancelado"] } }).toArray());

// --- 2.3 Projeção: campos específicos e _id oculto ---------------------------
// Lista apenas nome, preço e estoque dos produtos ativos, sem o _id
console.log("2.3 Produtos ativos (somente nome, preço e estoque):");
console.log(db.Produtos.find({ ativo: true }, { _id: 0, nome: 1, preco: 1, estoque: 1 }).toArray());


// ==========================================================================
// ETAPA 3 - MANIPULAÇÃO E MANUTENÇÃO DE DADOS (update e delete)
// ==========================================================================

// --- 3.1 updateOne com $set: muda só um campo de um registro ----------------
// Reduz o preço do mouse. Os outros campos do documento são preservados.
const upd1 = db.Produtos.updateOne(
  { nome: "Mouse Gamer 12000 DPI" },
  { $set: { preco: 110.00 } }
);
console.log("3.1 updateOne ($set) - modificados:", upd1.modifiedCount);

// --- 3.2 updateMany com $set: atualização em lote ---------------------------
// Marca todos os periféricos como "em promoção"
const upd2 = db.Produtos.updateMany(
  { categoria: "Periféricos" },
  { $set: { em_promocao: true } }
);
console.log("3.2 updateMany ($set) - modificados:", upd2.modifiedCount);

// --- 3.3 updateOne com $push: adiciona um item ao array sem apagar os outros
// Adiciona a tag "oferta" ao monitor, mantendo as tags que ele já tinha
const upd3 = db.Produtos.updateOne(
  { nome: "Monitor UltraWide 29 pol." },
  { $push: { tags: "oferta" } }
);
console.log("3.3 updateOne ($push) - modificados:", upd3.modifiedCount);

// --- 3.4 deleteMany com filtro: remove pedidos cancelados -------------------
// O filtro NÃO é vazio ({}), então só apaga os registros que atendem ao critério
const del1 = db.Pedidos.deleteMany({ status: "Cancelado" });
console.log("3.4 deleteMany (status Cancelado) - removidos:", del1.deletedCount);

console.log("ETAPA 3 OK - Pedidos restantes:", db.Pedidos.countDocuments());


// ==========================================================================
// ETAPA 4 - INTELIGÊNCIA ANALÍTICA COM AGGREGATION PIPELINE (aggregate)
// Ambos os pipelines são "funis": começam com $match para filtrar só os
// registros válidos (pedidos Concluídos).
// ==========================================================================

// --- 4.1 Pipeline 1: agrupamento com soma e média por cidade ----------------
// Pergunta gerencial: quanto cada cidade faturou e qual o ticket médio?
console.log("4.1 Faturamento e ticket médio por cidade (pedidos concluídos):");
console.log(
  db.Pedidos.aggregate([
    // Etapa 1 do funil: filtra só pedidos concluídos
    { $match: { status: "Concluido" } },

    // Etapa 2: agrupa por cidade do cliente, somando e calculando média
    {
      $group: {
        _id: "$cliente.cidade",
        faturamento: { $sum: "$total" },
        ticket_medio: { $avg: "$total" },
        quantidade_pedidos: { $sum: 1 }
      }
    },

    // Etapa 3: ordena do maior faturamento para o menor
    { $sort: { faturamento: -1 } }
  ]).toArray()
);
// Resultado esperado: Campinas 2050 (2 pedidos), Limeira 1200, Piracicaba 250

// --- 4.2 Pipeline 2: relatório formatado para o usuário final ---------------
// Pergunta gerencial: quanto cada categoria de produto faturou?
// $unwind abre o array "itens" para analisar cada produto vendido.
console.log("4.2 Relatório de receita por categoria (formatado):");
console.log(
  db.Pedidos.aggregate([
    // Etapa 1 do funil: filtra só pedidos concluídos
    { $match: { status: "Concluido" } },

    // Etapa 2: transforma cada item do pedido em um documento separado
    { $unwind: "$itens" },

    // Etapa 3: agrupa por categoria, somando a receita e as unidades vendidas
    {
      $group: {
        _id: "$itens.categoria",
        receita: { $sum: { $multiply: ["$itens.qtd", "$itens.preco_unit"] } },
        unidades: { $sum: "$itens.qtd" }
      }
    },

    // Etapa 4: formata a saída com nomes amigáveis e oculta o _id
    {
      $project: {
        _id: 0,
        Categoria: "$_id",
        Receita_Total: "$receita",
        Unidades_Vendidas: "$unidades"
      }
    },

    // Etapa 5: ordena da maior receita para a menor (-1)
    { $sort: { Receita_Total: -1 } }
  ]).toArray()
);
// Resultado esperado: Monitores 1200, Mobiliário 950, Periféricos 870,
// Armazenamento 480
