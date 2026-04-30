# Cadastros Tecnicos

## Objetivo
Organizar dados tecnicos de apoio para manter consistencia entre medidas, presets, categorias e fluxos de modelagem.

### Escopo
Inclui categorias de preset, tipo de cliente, mapeamentos de exportacao para preset e configuracoes de graduacao.

### Resultado esperado
Dados de apoio padronizados e rastreaveis, com menor variacao entre usuarios e colecoes.

## Entidades de apoio principais

### Tipo de cliente
Classifica o contexto em feminino, masculino e infantil, impactando campos exibidos e mapeamentos.

### Categoria de preset
Define agrupamento funcional (blusas, saias, calcas etc.) para busca, filtro e fluxo de template.

### Mapeamento tabela/preset
Relaciona nome exibido na tabela com chave tecnica usada no preset exportado.

## Rotina de manutencao

### Padronizar nomes tecnicos
Mantenha chaves em camelCase e evite sinonimos para a mesma medida.

### Revisar mapeamentos
Antes de liberar nova tabela de graduacao, valide os campos incluidos e excluidos para preset.

### Auditar dados antigos
Revise presets legados com nomenclatura inconsistente e consolide para padrao unico.

## Erros comuns

### Chave duplicada
Mesmo significado com chaves diferentes gera perda de padrao e retrabalho em template.

### Categoria incorreta
Preset salvo em categoria errada compromete busca e selecao no fluxo operacional.

### Tipo de cliente errado
Aplicar preset de outro tipo causa preenchimento parcial e validacao fraca.

## Boas praticas

### Governanca minima
Defina responsavel por nomenclatura e aprovacao de novos campos tecnicos.

### Mudanca controlada
Ao alterar cadastro tecnico, documente impacto em presets e templates.

### Compatibilidade
Sempre testar carga de preset e geracao de molde apos mudanca estrutural de cadastro.
