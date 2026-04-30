# Variaveis, Regras e Expressoes

## Objetivo
Padronizar como definir variaveis, escrever expressoes e organizar regras para manter previsibilidade na geracao de molde.

## Padrao de nomenclatura
- Entradas: prefixo `in_` (ex.: `in_cintura`, `in_quadril`).
- Derivadas: prefixo `calc_` (ex.: `calc_folga_quadril`).
- Saidas de geometria: prefixo `out_` (ex.: `out_largura_frente`).

## Hierarquia de regras

### 1. Regras de integridade
Validam entrada obrigatoria, tipo numerico e faixa minima.

### 2. Regras de negocio tecnico
Aplicam folga, proporcao e restricoes por familia de molde.

### 3. Regras de protecao geometrica
Impedem resultado que viole limite operacional do CAD.

## Procedimento de modelagem

### 1. Definir entradas
1. Liste todas as variaveis `in_` com unidade.
2. Declare valor padrao quando permitido.
3. Registre faixa operacional valida.

### 2. Construir derivacoes
1. Calcule primeiro valores base.
2. Encadeie dependencias em blocos pequenos.
3. Isole regras de excecao em trecho separado.

### 3. Expor saidas
1. Escreva variaveis `out_` para cada segmento parametrico.
2. Aplique clamp de seguranca antes da saida.
3. Gere resumo de saidas para auditoria.

## Exemplo de fluxo logico
1. `in_quadril` + `in_folga` -> `calc_quadril_final`
2. `calc_quadril_final` * fator_frente -> `out_largura_frente`
3. `calc_quadril_final` * fator_costas -> `out_largura_costas`

## Erros comuns
- Escrever regra longa demais sem blocos intermediarios.
- Repetir calculo em multiplos pontos sem variavel derivada.
- Usar saida `out_` como entrada de nova derivacao.
- Nao registrar limites de clamp.

## Proximos passos
- Validar robustez com cenarios reais em [Testes e Homologacao](testes-e-homologacao.md).
