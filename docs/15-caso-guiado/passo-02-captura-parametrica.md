# Passo 02 Captura Parametrica

## Objetivo
Mapear pontos e medidas da peca para transformar geometria em variaveis reutilizaveis.

## Procedimento
1. Defina pontos-base de referencia para cintura, quadril e barra.
2. Nomeie variaveis de entrada com padrao `in_`.
3. Registre variaveis derivadas previstas com prefixo `calc_`.
4. Associe cada variavel a segmento unico da geometria.
5. Documente limites minimo e maximo de cada medida critica.

## Checkpoint de validacao
- Nenhuma variavel obrigatoria ficou sem mapeamento.
- Nao ha duplicidade funcional de variavel.
- Unidade esta explicita para todas as entradas.

## Evidencia recomendada
- Tabela de variaveis (`nome`, `origem`, `destino`, `unidade`, `limites`).
- Versao da captura parametrica aprovada.

## Erros comuns
- Criar variavel sem contexto tecnico.
- Usar segmentos diferentes para a mesma medida.
- Omitir limites operacionais de variacao.

## Proximos passos
- Continuar em [Passo 03 Formulas Parametricas](passo-03-formulas-parametricas.md).
