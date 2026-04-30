# Biblioteca de Templates

## Objetivo
Selecionar, filtrar e aplicar templates de molde base conforme medidas validadas no fluxo atual.

### Escopo
A biblioteca cobre busca textual, filtro por categoria, visualizacao de detalhes e acionamento de geracao.

### Resultado esperado
Template correto selecionado e molde base gerado sem quebra de fluxo.

## Como usar a biblioteca

### 1. Atualizar lista
Use `Atualizar` para recarregar templates disponiveis no engine.

### 2. Filtrar
Pesquise por nome/descricao/categoria e aplique filtro de categoria quando necessario.

### 3. Selecionar
Selecione o template na lista para abrir detalhes tecnicos na aba de informacoes.

### 4. Gerar molde
Use `Selecionar Template` para acionar a geracao com as medidas atuais.

## Informacoes tecnicas disponiveis

### Detalhes de template
Nome, descricao, categoria, dificuldade, quantidade de medidas requeridas e blocos associados.

### Feedback de geracao
O botao de acao informa estados como `Gerando Molde`, `Molde Gerado`, `Medidas Necessarias` e erros.

### Dependencia de medidas
Sem medidas validas, o sistema bloqueia geracao e orienta preencher/validar antes de continuar.

## Integracao com o fluxo de modelagem

### Sequencia recomendada
1. Validar medidas.
2. Validar captura parametrica do molde no bloco `12 Captura Parametrica`.
3. Homologar formulas no bloco `13 Formulas Parametricas`.
4. Selecionar template.
5. Gerar molde.
6. Refinar no Editor CAD.

### Ajuste de contexto
Ao carregar preset vinculado, o sistema tenta alinhar tipo de cliente e campos antes da geracao.

## Boas praticas

### Filtro antes de selecionar
Reduza a lista por categoria e busca para evitar template incorreto.

### Revisao de requisitos
Confira medidas necessarias do template antes de gerar para evitar tentativa invalida.

### Atualizacao de biblioteca
Sempre atualizar a lista apos incluir ou alterar templates no repositorio tecnico.
