# Custos

## Objetivo
Calcular custo unitario e preco sugerido da peca com base em materiais, consumo, mao de obra, custos fixos e parametros percentuais.

### Escopo
Este modulo cobre calculo manual, importacao de ficha tecnica, aplicacao de materia-prima do catalogo, salvamento de calculos e reabertura de origem.

### Resultado esperado
Resultado financeiro confiavel com custo unitario, preco unitario, custo total e receita total.

## Fluxo recomendado

### 1. Iniciar calculo
Use `Novo` para resetar campos e definir contexto da peca.

### 2. Importar ficha tecnica (opcional)
Use `Importar Ficha` para preencher dados de origem e consumo da peca.

### 3. Definir componentes de custo
Preencha material, consumo, custo por metro, largura de tecido, mao de obra e custos fixos.

### 4. Ajustar percentuais
Informe overhead, perdas, margem e impostos conforme politica comercial.

### 5. Calcular
Use `Calcular` para atualizar resumo de resultado.

### 6. Salvar
Use `Salvar` para persistir o calculo e registrar evento de integracao.

## Integracao com catalogo

### Aplicacao de materia-prima
Selecione item do catalogo, informe quantidade e aplique ao custo de material.

### Lista de itens aplicados
O modulo acumula itens de materia-prima e recalcula automaticamente o total de material.

### Remocao de item
Remova item aplicado para recalcular o custo sem retrabalho manual dos demais campos.

## Logica de composicao do resultado

### Custo unitario
Base de material + mao de obra + fixos, acrescida de overhead e perdas.

### Preco unitario
Custo unitario com margem e impostos para formar valor final de venda sugerido.

### Totais
Resultado total considera quantidade informada no calculo.

## Boas praticas

### Conferir origem do consumo
Valide se consumo veio de ficha tecnica ou insercao manual antes de aprovar preco.

### Atualizar percentuais por cenario
Use conjuntos de margem/imposto por canal de venda para comparacao realista.

### Registrar versoes de calculo
Salve variacoes relevantes para historico e tomada de decisao.
