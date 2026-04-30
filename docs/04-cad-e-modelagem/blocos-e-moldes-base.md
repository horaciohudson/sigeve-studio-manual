# Blocos e Moldes Base

## Objetivo
Descrever como sair de medidas e templates para um molde base editavel, pronto para ajustes no CAD e continuidade do fluxo tecnico.

### Contexto atual do Studio
Existe um modulo de blocos, mas o fluxo recomendado da base atual prioriza: `CAD Tools > Templates > Detalhes > Salvar Moldes`.

### Resultado esperado
Molde base consistente, com medidas validadas e pronto para refinamento geometrico.

## Fluxo recomendado para gerar molde base

### 1. Preparar medidas
Preencha medidas no modulo apropriado e valide consistencia antes de selecionar template.

### 2. Selecionar template
No fluxo de Templates, escolha o modelo base compativel com tipo de peca e categoria.

### 3. Gerar e salvar molde
Acione geracao e salve o molde para abrir no Editor CAD e realizar ajustes tecnicos.

## Uso do modulo de blocos

### O que o modulo oferece
Visualizacao de bloco, leitura de pontos de construcao, salvamento em XML e abertura de blocos ja gerados.

### Limite importante
A propria tela informa que o fluxo legado de geracao esta desativado para o caminho principal atual.

### Quando ainda pode ajudar
Serve como apoio de consulta e historico de blocos em cenarios de migracao e validacao interna.

## Refinamento do molde no CAD

### Ajustes de geometria
Apos gerar o molde base, refine curvas de cava/decote, alinhamentos e detalhes de recorte no Editor CAD.

### Inclusao de elementos tecnicos
Adicione piques, fio, margens e anotacoes relevantes para etapas de graduacao e producao.

### Validacao final da base
Confirme medidas-chave e coerencia de contorno antes de mover para grade de tamanhos.

## Boas praticas

### Padrao de reproducao
Padronize ordem de operacao (medidas -> template -> CAD) para manter previsibilidade entre colecoes.

### Rastreabilidade
Registre versoes do molde base antes de alteracoes estruturais para facilitar comparacao e rollback manual.

### Qualidade de entrada
Quanto melhor a qualidade das medidas e regras de template, menor o retrabalho de geometria no CAD.
