# Passo 03 Formulas Parametricas (Blusa)

## Objetivo
Modelar formulas da blusa para controlar proporcoes de frente, costas e manga sem perder estabilidade geometrica.

## Procedimento
1. Declare entradas `in_` para busto, cintura, ombro e comprimento.
2. Defina derivacoes `calc_` para folga, altura de cava e cabeca de manga.
3. Gere saidas `out_` para largura frente/costas e curva de encaixe da manga.
4. Aplique clamp de seguranca em pontos sensiveis.
5. Execute testes com perfis minimo, nominal e maximo.

## Checkpoint de validacao
- Sem erro bloqueante nos tres perfis.
- Cava e manga mantem compatibilidade de encaixe.
- Ombro e decote respeitam limites definidos.

## Evidencia recomendada
- Relatorio de homologacao por perfil.
- Registro de regras ajustadas no caso 02.

## Erros comuns
- Tratar cava sem considerar cabeca de manga.
- Aplicar fator unico para frente e costas quando comportamento difere.
- Liberar formula sem validar perfil extremo.

## Proximos passos
- Finalizar em [Passo 04 Criacao e Publicacao (Blusa)](passo-04-criacao-e-publicacao-template-blusa.md).
