# Marcacao e Encaixe

## Objetivo
Organizar pecas no tecido para otimizar aproveitamento, mantendo requisitos tecnicos de corte e rastreabilidade de lote.

### Escopo
Este modulo cobre cadastro/importacao de pecas, configuracao de tecido/mesa, calculo de encaixe, preview tecnico e exportacoes de apoio.

### Resultado esperado
Layout de encaixe calculado com percentual de aproveitamento, comprimento usado e arquivos de saida para operacao.

## Fluxo recomendado

### 1. Montar lista de pecas
Adicione pecas manualmente ou importe do CAD/arquivo graduado.

### 2. Configurar parametros
Defina largura do tecido, espacamento, dimensoes de mesa e dados operacionais (lote, enfesto, OP, cliente).

### 3. Escolher modo
Selecione modo de calculo (`Misto`, `Geometrico`, `Grafico do Molde` ou `Por Tamanho`, conforme contexto).

### 4. Calcular
Execute `Calcular Encaixe` e acompanhe status, progresso e pecas nao posicionadas.

### 5. Revisar resultado
Analise preview, comprimento usado, aproveitamento e resumo de composicao por familia de peca.

### 6. Exportar artefatos
Gere `PNG`, `PDF`, `CSV de layout` e `Resumo de blocos CSV` conforme necessidade da equipe.

## Entradas de pecas

### Entrada manual
Informe nome, largura, comprimento, quantidade, tamanho e permissao de rotacao.

### Importacao do CAD ativo
Use `Importar Selecao CAD` para trazer pecas selecionadas no editor aberto.

### Importacao de graduacao
Use `Importar Arquivo Graduado` para consumir `SGVC` e demais formatos suportados.

## Saidas operacionais

### Preview visual
Canvas com posicionamento das pecas e indicadores de uso do tecido.

### PDF tecnico
Exporta grafico do molde para comunicacao e registro formal.

### CSV de corte
Exporta sequencia e dados de corte com campos operacionais.

### CSV de resumo
Exporta agregados por bloco para controle de producao.

## Boas praticas

### Validar pecas incluidas
Antes de calcular, confirme se somente pecas corretas estao marcadas para inclusao.

### Controlar nomenclatura
Padronize nomes e tamanhos para melhorar leitura de CSV e rastreabilidade.

### Recalcular apos mudanca
Qualquer alteracao de lote, dimensao de mesa ou conjunto de pecas exige novo calculo.
