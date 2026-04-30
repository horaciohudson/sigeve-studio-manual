# Catalogo de Materia-Prima

## Objetivo
Centralizar consulta de materia-prima para apoiar calculo de custos com dados padronizados de codigo, unidade, preco e status.

### Escopo
Este modulo cobre sincronizacao com fonte externa, busca, filtro por status e exportacao de dados em CSV.

### Resultado esperado
Catalogo atualizado e filtravel, pronto para uso direto na calculadora de custos.

## Fluxo recomendado

### 1. Sincronizar catalogo
Use `Atualizar` para carregar dados locais e, quando configurado, sincronizar com a origem de producao.

### 2. Buscar itens
Use campo de busca por codigo, nome ou unidade para localizar insumos rapidamente.

### 3. Filtrar status
Aplique filtro `Todos`, `Ativo` ou `Inativo` para restringir resultado.

### 4. Exportar
Use `Exportar CSV` para compartilhar base filtrada com outras areas.

## Campos principais da tabela

### Identificacao
Codigo e nome do item para referencia operacional.

### Unidade e custo
Unidade de medida, custo medio e ultimo preco para apoio de compra e custo.

### Fornecedor e status
Fornecedor vinculado e situacao de ativacao do item no catalogo.

## Integracao com custos

### Reuso no modulo de custos
Itens do catalogo podem ser aplicados diretamente no calculo com quantidade e custo unitario.

### Consistencia de dados
Padrao unico de cadastro reduz divergencia entre compra, engenharia e formacao de preco.

## Boas praticas

### Sincronizacao frequente
Atualize catalogo antes de rodadas de precificacao para evitar custo defasado.

### Higiene de status
Marque itens obsoletos como inativos para evitar uso indevido.

### Exportacao com filtro adequado
Exporte apenas recorte necessario para cada publico (compras, engenharia, comercial).
