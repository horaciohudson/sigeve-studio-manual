# Passo 03 Formulas Parametricas

## Objetivo
Converter variaveis capturadas em regras de calculo confiaveis para gerar saidas geometricas do molde.

## Procedimento
1. Declare entradas `in_` obrigatorias e opcionais.
2. Modele derivacoes `calc_` em blocos curtos.
3. Exponha saidas `out_` para segmentos da peca.
4. Aplique limites de seguranca antes do retorno final.
5. Rode testes com perfis minimo, nominal e maximo.

## Checkpoint de validacao
- Formulas respondem sem erro nos tres perfis.
- Nao existe dependencia circular entre regras.
- Saidas criticas permanecem dentro dos limites definidos.

## Evidencia recomendada
- Registro de homologacao por perfil de medida.
- Lista de regras ajustadas durante o treinamento.

## Erros comuns
- Criar regra longa sem variavel intermediaria.
- Misturar unidades sem normalizacao explicita.
- Homologar somente com caso nominal.

## Proximos passos
- Finalizar em [Passo 04 Criacao e Publicacao do Template](passo-04-criacao-e-publicacao-do-template.md).
