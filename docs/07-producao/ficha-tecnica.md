# Ficha Tecnica

## Objetivo
Consolidar dados tecnicos da peca em um documento unico para engenharia de produto, costura e controle de aprovacao.

### Escopo
Este modulo cobre cadastro de ficha, importacao de geometria, lista de pecas, instrucoes, observacoes, assinaturas de aprovacao e exportacao em PDF.

### Resultado esperado
Ficha tecnica completa, com dados consistentes e pronta para compartilhamento interno ou envio formal.

## Fluxo recomendado

### 1. Criar nova ficha
Use `Nova Ficha` para iniciar preenchimento com formulario limpo.

### 2. Preencher metadados
Informe nome, codigo do molde, categoria, tecido principal, acabamento e consumo estimado.

### 3. Importar geometria
Use `Importar Geometria` para trazer arquivos de molde e preencher resumo geometrico (area, perimetro, versao e vinculacoes).

### 4. Completar conteudo tecnico
Preencha lista de pecas, instrucoes de costura e observacoes operacionais.

### 5. Registrar aprovacao
Preencha elaborado, revisado e aprovado, com opcao de incluir assinaturas por arquivo.

### 6. Salvar e exportar
Salve a ficha e gere `PDF` quando o documento estiver validado.

## Recursos principais

### Importacao de geometria com consolidacao
O modulo calcula e atualiza resumo tecnico da geometria importada, inclusive em modo de adicao de arquivos.

### Vinculo com modulo de custos
Use `Gerar Custo` para abrir a calculadora e enviar dados da ficha.

### Gestao de assinaturas
Cada bloco de aprovacao permite adicionar, trocar e limpar assinatura individual.

## Boas praticas

### Nome e codigo padronizados
Mantenha nomenclatura de ficha e codigo de molde alinhados ao padrao da equipe.

### Revisao antes do PDF
Confirme consumo, lista de pecas e bloco de aprovacao antes de exportar.

### Rastreabilidade de origem
Sempre vincule geometria e mantenha caminhos atualizados para auditoria tecnica.
