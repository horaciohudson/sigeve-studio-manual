# Mapeamento de Pontos e Medidas

## Objetivo
Mapear pontos de controle e medidas capturadas com criterio tecnico para alimentar regras parametricas sem ambiguidade.

## Estrategia de mapeamento

### Camada de referencia
- Defina pontos-base fixos para origem e direcao.
- Use eixo frontal e eixo lateral de forma consistente.
- Garanta que todos os segmentos mapeados partem de referencia conhecida.

### Camada de variacao
- Mapeie medidas que realmente variam por tamanho.
- Separe o que e parametro de entrada do que e derivacao geometrica.
- Priorize segmentos com impacto direto em vestibilidade.

### Camada de controle
- Defina limites minimos e maximos aceitaveis por variavel.
- Registre dependencia entre variaveis (ex.: largura depende de folga).
- Marque quais variaveis exigem revisao manual em casos especiais.

## Procedimento pratico

### 1. Selecionar pontos
1. Selecione pontos de inicio/fim de cada medida relevante.
2. Nomeie pontos com padrao de posicao e lado.
3. Confirme que os pontos permanecem validos apos pequenas edicoes.

### 2. Associar segmentos
1. Associe cada medida a um segmento unico.
2. Evite medir trajetos diferentes para a mesma variavel.
3. Documente quando a medida e reta ou curva.

### 3. Registrar variaveis
1. Crie tabela simples com `variavel`, `origem`, `destino`, `unidade` e `limite`.
2. Indique se a variavel e obrigatoria ou opcional.
3. Salve versao da tabela junto da peca capturada.

## Checklist rapido
- Pontos de referencia definidos e estaveis.
- Segmentos sem duplicidade funcional.
- Variaveis nomeadas com padrao unico.
- Limites tecnicos documentados.

## Erros comuns
- Medir curva como reta sem registrar a diferenca.
- Reaproveitar variavel com semantica diferente.
- Criar dependencia circular entre medidas.
- Omitir limite operacional de variacao.

## Proximos passos
- Executar validacao final em [Validacao da Captura](validacao-da-captura.md).
- Somente depois da validacao, avancar para formulas e template.
