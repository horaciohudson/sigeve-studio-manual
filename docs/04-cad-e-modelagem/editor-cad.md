# Editor CAD

## Objetivo do modulo
O Editor CAD e o ambiente central para criar, ajustar e validar moldes tecnicos antes de graduacao, marcacao e exportacao.

### Quando usar
Use este modulo sempre que precisar desenhar do zero, refinar geometria gerada por template, importar arquivos externos ou preparar saida tecnica.

### O que e possivel fazer
Criar entidades, editar formas, organizar camadas, medir, importar/exportar e controlar visualizacao com zoom, grade e snap.

## Estrutura da tela
A tela do CAD segue um layout padrao: menu superior, barra de ferramentas, canvas central, painel lateral de propriedades/camadas e barra de status.

### Menu superior
- Arquivo: novo, abrir, salvar, importar e exportar.
- Editar: desfazer/refazer, copiar/colar, duplicar, excluir, alinhar, rotacionar e espelhar.
- Visualizar: zoom, grade, snap, regua, informacoes e restauracao de layout.
- Ferramentas: medicao de distancia, angulo e area.

### Barra de ferramentas
A toolbar concentra comandos rapidos de zoom, rotacao, espelhamento, escala 10x e /10, e exibicao de medidas.

### Barra de status
Exibe estado atual da sessao, escala, coordenadas e nivel de zoom.

## Fluxo operacional recomendado

### 1. Abrir e preparar desenho
1. Acesse o Editor CAD pelo Dashboard.
2. Crie um desenho novo ou abra arquivo existente.
3. Configure grade e snap para o nivel de precisao do trabalho.

### 2. Construir ou ajustar o molde
1. Use ferramentas de desenho para criar contorno base.
2. Refine curvas e pontos criticos da modelagem.
3. Organize entidades em camadas para manter leitura tecnica.

### 3. Validar antes de sair
1. Use zoom-to-fit para revisar a peca completa.
2. Verifique medidas e elementos obrigatorios de producao.
3. Salve o arquivo e exporte apenas quando a revisao estiver concluida.

## Importacao e exportacao

### Importacao
O Editor oferece importacao de `DXF`, `SVG` e template dinamico JSON.

### Exportacao
A saida suporta `DXF`, `CAD`, `SVG`, `PNG` e `PDF`, alem de `Exportar Como` para cenarios especificos.

## Boas praticas

### Controle de versao de arquivo
Salve marcos relevantes com nomes claros antes de transformacoes grandes (espelhar, rotacionar, escala).

### Validacao visual e metrica
Sempre combine inspecao visual com medicao para reduzir erro acumulado em producao.

### Evitar retrabalho
Nao avance para graduacao, marcacao ou impressao sem estabilizar a geometria no CAD.
