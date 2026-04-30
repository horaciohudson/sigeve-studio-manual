# Passo 02 Captura Parametrica (Blusa)

## Objetivo
Mapear parametros da blusa base com enfase em tronco superior e manga para suportar variacoes de modelagem.

## Procedimento
1. Defina pontos-base de decote, ombro, cava, busto e barra.
2. Nomeie entradas principais com prefixo `in_` (ex.: `in_busto`, `in_ombro`).
3. Crie variaveis para equilibrio frente/costas e cabeca de manga.
4. Associe cada variavel a segmento unico e unidade explicita.
5. Registre limites para proteger cava e manga em extremos.

## Checkpoint de validacao
- Variaveis de busto, ombro, cava e manga estao mapeadas.
- Nao existe ambiguidade entre frente e costas.
- Limites de seguranca estao definidos.

## Evidencia recomendada
- Tabela de variaveis do caso 02.
- Registro da versao da captura aprovada.

## Erros comuns
- Capturar manga sem referencia da cava.
- Duplicar variavel para o mesmo efeito geometrico.
- Ignorar limite de decote em perfis maximos.

## Proximos passos
- Continuar em [Passo 03 Formulas Parametricas (Blusa)](passo-03-formulas-parametricas-blusa.md).
