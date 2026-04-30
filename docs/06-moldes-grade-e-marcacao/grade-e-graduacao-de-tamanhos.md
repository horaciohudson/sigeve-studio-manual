# Grade e Graduacao de Tamanhos

## Objetivo
Gerar grade de tamanhos a partir de molde base, com controle por nos, visualizacao em ninho e exportacao para continuidade de producao.

### Escopo
O modulo cobre carga de base (`SGVE`, `XML`, `CAD`, `SGVC`), configuracao de tamanhos/cores, ajuste por no, transformacoes, separacao por tamanho e exportacao.

### Resultado esperado
Conjunto graduado consistente, identificado por tamanho e pronto para exportacao consolidada ou separada.

## Fluxo de operacao

### 1. Carregar base
Use `Carregar Base (SGVE)` ou `Importar SGVC` para trazer formas de referencia para a tela de graduacao.

### 2. Configurar propriedades
Em `Propriedades`, ajuste tamanhos da grade, cor por tamanho e parametros de trabalho.

### 3. Definir regras por no
Use `No` para selecionar pontos e aplicar ajustes de `dX` e `dY` por tamanho.

### 4. Gerar graduacao
Use `Atualizar` para reconstruir as formas graduadas na camada de `Graduacao`.

### 5. Revisar e transformar
Aplique `Ajustar`, rotacao e espelhamento para inspecao visual e refinamento.

### 6. Exportar
Use `Exportar SGVC` e escolha modo `Consolidado` ou `Separado por tamanho`.

## Recursos importantes

### Modos de interacao
`Select` para mover/ajustar formas e `No` para editar graduacao ponto a ponto.

### Visualizacao por tamanho
Quando necessario, distribua moldes por tamanho para leitura lateral e conferencia.

### Identificacao automatica
No export, o sistema inclui metadados de tamanho e pode gerar rotulos de identificacao.

## Limites e cuidados

### Qualidade da base
Graduacao ruim geralmente comeca em base com geometria inconsistente ou nos mal definidos.

### Coerencia de regras
Ajuste incremental por no deve ser uniforme entre tamanhos para evitar distorcao.

### Conferencia final
Sempre validar resultado visual e dimensional antes de liberar para encaixe ou impressao.

## Boas praticas

### Comecar por tamanhos extremos
Valide primeiro um tamanho menor e um maior para detectar erro cedo.

### Manter padrao por peca
Aplique logica de graduacao equivalente para frentes, costas e mangas correlatas.

### Exportar em dois modos quando critico
Use consolidado para conferencia global e separado por tamanho para downstream operacional.
