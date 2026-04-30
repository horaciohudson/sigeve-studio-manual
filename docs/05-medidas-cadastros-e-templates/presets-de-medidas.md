# Presets de Medidas

## Objetivo
Permitir reuso rapido de conjuntos de medidas, com busca, filtro, edicao e carga direta nos campos da tela principal.

### Fontes de preset
A biblioteca trabalha com dados persistidos no banco e oferece importacao/exportacao em XML.

### Resultado esperado
Preset selecionado e carregado integralmente no tipo correto, pronto para validacao e geracao de molde.

## Biblioteca de medidas base

### Abertura
Use `Gerenciar Medidas Base` para abrir a biblioteca de presets.

### Filtros e ordenacao
Filtre por tipo de cliente e categoria, pesquise por nome/cliente/descricao/tags e ordene por nome, data ou favoritos.

### Detalhes
Ao selecionar um preset, revise descricao, notas, metadados e lista de medidas antes de carregar.

## Operacoes principais

### Carregar preset
`Carregar` aplica as medidas no formulario principal e ajusta tipo (feminino/masculino/infantil) quando necessario.

### Criar novo preset
Informe nome e salve a partir das medidas atuais validas da tela.

### Editar preset
Ative modo de edicao para alterar descricao, notas e medidas na tabela; depois salve alteracoes.

### Duplicar, exportar e excluir
Use duplicacao para variantes, exporte XML para intercambio e exclua presets obsoletos com confirmacao.

## Integracao com graduacao

### Metadados de tabela e tamanho
O preset pode armazenar referencia de `graduationTable` e `graduationSize` para manter contexto de escala.

### Mapeamento para preset
Na gravacao, o sistema usa mapeamentos de exportacao para decidir quais medidas entram no preset final.

## Boas praticas

### Nomeacao
Adote padrao claro (exemplo: `Base Fem 42 V1`, `Cliente Maria Blusa`).

### Edicao controlada
Altere um bloco de medidas por vez e revalide o conjunto apos salvar.

### Favoritos e filtros
Use favoritos para presets de uso diario e filtros para reduzir erros de selecao.
