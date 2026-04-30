# Moldes Digitais

## Objetivo
Gerenciar o acervo de moldes digitais, mantendo organizacao, rastreabilidade e acesso rapido ao CAD para edicao.

### Escopo
Este modulo cobre importacao por pasta, busca, filtro, visualizacao de detalhes, duplicacao, renomeacao, exclusao e abertura no Editor CAD.

### Resultado esperado
Molde correto localizado, validado e aberto no CAD para ajuste tecnico ou continuidade do fluxo.

## Fluxo recomendado

### 1. Definir diretorio de moldes
Use `Alterar` para apontar a pasta de trabalho onde os arquivos de molde estao armazenados.

### 2. Atualizar e filtrar
Use `Atualizar`, busca por nome e filtro por tipo para reduzir a lista ao conjunto relevante.

### 3. Revisar detalhes
Selecione o molde para conferir metadados e preview antes de editar, duplicar ou excluir.

### 4. Abrir no CAD
Use `Editar no CAD` para abrir o arquivo selecionado no editor tecnico.

## Operacoes principais

### Importar moldes
`Importar Molde(s)` varre a pasta selecionada e adiciona arquivos validos ao acervo local da tela.

### Duplicar molde
`Duplicar` cria copia com sufixo de seguranca e mantem o original intacto.

### Editar nome
`Editar Nome` renomeia o arquivo com sanitizacao de caracteres invalidos.

### Excluir molde
`Excluir` remove o arquivo mediante confirmacao.

## Tipos e compatibilidade

### Arquivos reconhecidos no acervo
O modulo lista moldes no formato extraido do ecossistema SGVE e permite gestao operacional da biblioteca.

### Abertura no CAD
Arquivos nativos de desenho podem abrir diretamente no editor; arquivos de bloco XML seguem fluxo de importacao no CAD.

## Boas praticas

### Padrao de nomenclatura
Use nomes curtos e consistentes com peca, tamanho e versao.

### Diretorio controlado
Evite dispersar moldes em multiplas pastas sem criterio.

### Revisao antes de excluir
Confirme se existe copia ou versao anterior antes de remover arquivo do acervo.
