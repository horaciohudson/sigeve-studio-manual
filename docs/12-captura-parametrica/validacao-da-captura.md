# Validacao da Captura

## Objetivo
Confirmar que a captura parametrica esta consistente, rastreavel e pronta para receber formulas sem gerar retrabalho no template.

## Criterios de aceite
- Todos os parametros obrigatorios estao mapeados.
- Nomes de variaveis seguem padrao definido.
- Limites tecnicos foram registrados.
- Nao ha conflito entre pontos, segmentos e unidades.

## Roteiro de validacao

### 1. Validacao estrutural
1. Verifique se os pontos de referencia existem e estao bloqueados.
2. Confirme que cada variavel aponta para um unico segmento.
3. Garanta ausencia de parametros duplicados.

### 2. Validacao semantica
1. Revise nome, contexto e unidade de cada variavel.
2. Verifique diferenca entre medidas de frente e costas.
3. Confirme se variaveis derivadas estao identificadas como derivadas.

### 3. Validacao funcional
1. Simule variacao minima e maxima permitida.
2. Observe se a geometria responde sem distorcoes criticas.
3. Registre ajustes necessarios antes de liberar para formulas.

## Registro de aprovacao
Use um resumo curto por peca:
- Versao da peca CAD.
- Versao da captura parametrica.
- Responsavel pela validacao.
- Data e status (`Aprovado` ou `Ajuste pendente`).

## Erros comuns
- Liberar captura sem teste de limite.
- Aprovar variavel sem unidade explicita.
- Misturar nomenclatura de familias de molde.
- Ignorar parametros opcionais com impacto em vestibilidade.

## Proximos passos
- Com status `Aprovado`, iniciar etapa de formulas em [Fundamentos de Formulas](../13-formulas-parametricas/fundamentos-de-formulas.md).
- Na sequencia, criar template com base na captura validada.
