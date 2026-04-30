# Medidas Corporais

## Objetivo
Registrar, validar e manter medidas corporais consistentes para gerar moldes com previsibilidade tecnica.

### Escopo
Este modulo cobre entrada de medidas femininas, masculinas e infantis, validacao, limpeza, salvamento e suporte a graduacao.

### Resultado esperado
Conjunto de medidas valido, coerente com o tipo selecionado e pronto para uso em templates.

## Fluxo de preenchimento

### 1. Selecionar tipo de medidas
Use o seletor para escolher `Medidas Femininas`, `Medidas Masculinas` ou `Medidas Infantis`.

### 2. Selecionar graduacao (quando aplicavel)
Escolha a tabela de graduacao para contextualizar salvamento e leitura de valores por tipo.

### 3. Preencher campos principais
Informe medidas base obrigatorias (busto/torax, cintura, quadril, altura, ombro, costas e correlatas por tipo).

### 4. Validar
Use `Validar` para checar consistencia minima antes de seguir para template e geracao.

## Acoes disponiveis

### Limpar
`Limpar` remove os valores atuais da tela e reinicia o estado de validacao.

### Salvar
`Salvar` persiste as medidas na configuracao de graduacao selecionada; sem graduacao, segue fluxo de exportacao.

### Deletar medidas
`Deletar Medidas` remove valores salvos da graduacao atual para o tipo selecionado, mediante confirmacao.

### Adicionar medida
`Adicionar` cria linha personalizada com `Nome Tabela`, `Nome Preset` em camelCase e valor.

## Regras de qualidade de dados

### Nome de preset personalizado
Use formato camelCase sem espaco (exemplo: `hipDepth`, `frontArmhole`).

### Valor numerico
Informe apenas numero valido (ponto ou virgula), sempre maior que zero para medidas efetivas.

### Evitar duplicidade
Nao repetir chave de tabela nem chave de preset no mesmo tipo de medida.

## Boas praticas

### Validar antes de trocar modulo
Sempre execute `Validar` antes de abrir Templates para reduzir erro de geracao.

### Trabalhar por tipo
Evite misturar contexto feminino/masculino/infantil na mesma sessao sem revisar campos.

### Manter historico
Quando fizer ajuste estrutural de medidas, salve em preset com nome versionado.
