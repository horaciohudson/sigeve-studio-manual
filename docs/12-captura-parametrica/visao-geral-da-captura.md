# Visao Geral da Captura

## Objetivo
Definir e organizar a captura parametrica do modelo criado no Editor CAD para preparar a fase de formulas e criacao de template.

## Quando entra no fluxo
- O molde base ja esta criado e revisado no `Editor CAD`.
- A geometria principal esta estavel (sem ajustes estruturais pendentes).
- As medidas obrigatorias do processo estao validadas.

## Resultado esperado
- Pontos e segmentos criticos mapeados.
- Variaveis de captura nomeadas com padrao consistente.
- Base pronta para vinculo com formulas no proximo manual.

## Fluxo operacional recomendado

### 1. Preparar a peca para captura
1. Abra a peca no Editor CAD.
2. Valide orientacao, escala e unidades.
3. Congele alteracoes estruturais antes de mapear parametros.

### 2. Definir escopo parametrico
1. Liste quais partes variam por tamanho ou tipo de corpo.
2. Marque pontos de referencia tecnicos (cintura, quadril, gancho, cava, barra).
3. Separe variacoes lineares, angulares e de curvatura.

### 3. Nomear variaveis de captura
1. Use nomes claros e estaveis (`largura_cintura_frente`, `altura_gancho_costas`).
2. Evite abreviacoes ambiguas.
3. Padronize unidade no proprio nome quando houver risco de conflito.

### 4. Registrar contexto da peca
1. Informe tipo da peca e familia de modelagem.
2. Anote restricoes tecnicas que nao podem ser violadas.
3. Salve a versao da captura para rastreabilidade.

## Erros comuns
- Iniciar captura com geometria ainda em ajuste.
- Misturar variaveis de frente e costas sem prefixo.
- Criar parametros redundantes para o mesmo segmento.
- Nomear variavel sem indicar contexto tecnico.

## Proximos passos
- Continuar em [Mapeamento de Pontos e Medidas](mapeamento-de-pontos-e-medidas.md).
- Em seguida, validar consistencia em [Validacao da Captura](validacao-da-captura.md).
- Depois desta etapa, avancar para o manual de formulas e criacao de template.
