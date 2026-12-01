# AV2 Prática - Projeto Final (MongoDB / NoSQL)

## Cenário escolhido

**Opção C - E-Commerce de Tecnologia e Hardware.**

O sistema gerencia:

- **Produtos (catálogo):** itens de hardware com especificações técnicas diferentes entre si. Um teclado tem tipo de switch, um monitor tem resolução e taxa de atualização, um SSD tem capacidade e interface. Cada produto guarda essas características em `especificacoes`, um documento incorporado, e em `tags`, um array.
- **Pedidos:** cada pedido guarda os dados do cliente, a lista de itens comprados e a forma de pagamento. Os itens e o cliente ficam dentro do próprio pedido.
- **Status dos pedidos:** Concluído, Pendente e Cancelado, usados nas consultas e nas análises.

## Por que NoSQL (MongoDB) e não um banco relacional

1. **Flexibilidade de esquema (schema-less):** produtos de categorias diferentes têm atributos diferentes. Em um banco relacional, seria preciso criar muitas colunas vazias ou tabelas auxiliares para cada tipo de atributo. No MongoDB, cada documento de `Produtos` tem só os campos que faz sentido ter, e novas categorias não exigem mudança de estrutura.
2. **Documentos incorporados:** o cliente e os itens ficam dentro de `Pedidos`. Para mostrar um pedido completo, basta ler um documento, sem fazer junções (JOIN) entre várias tabelas. Isso deixa a leitura mais rápida, que é o caso mais comum em lojas online.
3. **Escalabilidade horizontal:** à medida que o volume de acessos cresce, o MongoDB distribui os dados entre vários servidores (sharding). Um e-commerce em crescimento acelerado se beneficia disso.
4. **Ponto de atenção:** para operações financeiras que exigem transações entre várias tabelas com garantia total de consistência, um banco relacional ainda seria a escolha mais segura. O MongoDB suporta transações, mas elas são mais custosas do que em bancos relacionais.

## Estrutura do banco

Banco: `ProjetoAV2_EcommerceDB`

| Coleção | Documentos | Modelagem |
|---|---|---|
| `Produtos` | 6 (5 com `insertMany`, 1 com `insertOne`) | `especificacoes` (documento incorporado), `tags` (array) |
| `Pedidos` | 7 (6 com `insertMany`, 1 com `insertOne`) | `cliente` (documento incorporado), `itens` (array de documentos), `pagamento` (campos variáveis) |

## Como executar

1. Abra o arquivo `AV2_EcommerceDB.mongodb.js` no VS Code com a extensão MongoDB (Playground) ou copie o conteúdo para o MongoDB Compass/Shell.
2. Execute o script inteiro, do início ao fim.
3. O resultado de cada consulta e agregação aparece no console. Os resultados esperados estão comentados no próprio script.

Como o script começa apagando as coleções `Produtos` e `Pedidos`, ele pode ser executado várias vezes sem duplicar dados.
