# Matriz de Decisao da Avaliacao

## Objetivo
Consolidar a regra de classificacao da avaliacao de treinamento em uma referencia unica para instrutor, lider tecnico e suporte.

## Regra oficial de classificacao
- `Autonoma`: 5/5 itens OK e sem falha bloqueante critica.
- `Assistida`: 4/5 itens OK e sem falha bloqueante critica.
- `Reforco`: ate 3/5 itens OK ou qualquer falha bloqueante critica.

## Matriz por pontuacao e criticidade
| Pontuacao (5 itens) | Falha bloqueante critica | Classificacao |
|---|---|---|
| 5/5 | Nao | Autonoma |
| 4/5 | Nao | Assistida |
| 3/5 ou menos | Nao | Reforco |
| Qualquer pontuacao | Sim | Reforco |

## Codigos de falha (F1-F5)
- `F1`: Base CAD inconsistente.
- `F2`: Captura parametrica incompleta.
- `F3`: Formula invalida ou faixa nao tratada.
- `F4`: Template instavel em variacoes.
- `F5`: Publicacao sem evidencia (smoke test ausente).

## Acoes obrigatorias por classificacao
- `Autonoma`: liberar operacao, registrar evidencia e monitorar por amostragem.
- `Assistida`: liberar com acompanhamento, definir pontos de atencao e prazo curto de revisao.
- `Reforco`: nao liberar autonomia, abrir plano de reforco e agendar reavaliacao.

## Cenarios comuns
1. Participante com 5/5, sem bloqueante: classificar como `Autonoma`.
2. Participante com 4/5, sem bloqueante: classificar como `Assistida`.
3. Participante com 4/5 e bloqueante em F3: classificar como `Reforco`.
4. Participante com 3/5, sem bloqueante: classificar como `Reforco`.

## Referencias relacionadas
- [POP da Avaliacao de Treinamento](pop-avaliacao-de-treinamento.md)
- [Checklist Pratico de Aprovacao](checklist-pratico-de-aprovacao.md)
- [FAQ da Avaliacao de Treinamento](faq-da-avaliacao-de-treinamento.md)
