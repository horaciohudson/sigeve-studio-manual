# Passo 03 Formulas Parametricas (Calca)

## Objetivo
Construir formulas para controlar proporcoes da calca sem perder equilibrio anatomico entre frente e costas.

## Procedimento
1. Declare entradas `in_` para cintura, quadril, gancho e entrepernas.
2. Defina derivacoes `calc_` para folga, ajuste de joelho e abertura de barra.
3. Exponha saidas `out_` para frente, costas e entrepernas.
4. Aplique limites de seguranca em gancho e joelho.
5. Execute testes com perfis minimo, nominal e maximo.

## Checkpoint de validacao
- Formulas sem erro nos tres perfis.
- Gancho frente/costas com comportamento consistente.
- Joelho e barra dentro da faixa operacional definida.

## Evidencia recomendada
- Relatorio de homologacao por perfil de medida.
- Registro das regras alteradas durante o caso 03.

## Erros comuns
- Aplicar fator identico para gancho frente e costas.
- Liberar sem validar entrepernas em perfil extremo.
- Ignorar clamp em variaveis sensiveis.

## Proximos passos
- Finalizar em [Passo 04 Criacao e Publicacao (Calca)](passo-04-criacao-e-publicacao-template-calca.md).
