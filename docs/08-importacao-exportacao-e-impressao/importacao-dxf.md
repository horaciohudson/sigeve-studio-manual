# Importacao DXF

## Objetivo
Importar desenhos de outros CADs para o Editor CAD do Studio, mantendo o fluxo de ajuste e finalizacao no ambiente interno.

### Escopo
A importacao cobre abertura direta de arquivo DXF, conversao para formas CAD do Studio, ajuste de visualizacao e continuidade de edicao.

### Quando usar este modulo
Use quando o molde ou referencia vier de software externo e precisar ser tratado no Studio.

## Procedimento principal

### Passo a passo
1. Abra o `Editor CAD`.
2. Acesse `Arquivo -> Importar CAD` ou abra um `.dxf` em `Arquivo -> Abrir`.
3. Selecione o arquivo DXF.
4. Aguarde a conversao das formas para o canvas.
5. Use `Zoom -> Ajustar a Tela` para centralizar o desenho importado.

### Validacoes e resultado esperado
- O sistema informa status de importacao e quantidade de formas inseridas.
- Em caso de escala inconsistente, o import aplica correcao automatica quando detecta proporcao anomala.
- Se o arquivo nao tiver entidades compativeis, o Studio exibe aviso sem quebrar a sessao.

## Formas suportadas e limites

### Formas suportadas na conversao
- `LINE` -> linha CAD.
- `CIRCLE` -> circulo CAD.
- `LWPOLYLINE/POLYLINE` -> poligono CAD.
- Retangulos detectados -> retangulo CAD.
- Arcos simples sao tratados no fluxo de circulo/conversao geometrica.

### Limites atuais
- Nem todos os elementos avancados do DXF sao carregados com semantica completa.
- Camadas e estilos podem ser normalizados para o modelo interno.
- Importacao DXF carrega para edicao; o arquivo de trabalho passa a ser salvo no formato nativo do Studio.

## Boas praticas

### Preparar arquivo externo
Antes de importar, limpe entidades desnecessarias no CAD de origem para reduzir ruido.

### Revisar geometria apos carga
Sempre confira escala, orientacao e fechamento de contornos antes de seguir para exportacao/plotagem.

### Padronizar unidade
Mantenha unidade tecnica consistente no projeto para evitar retrabalho de escala.

## Erros comuns

### DXF sem entidades validas
Arquivo abre, mas sem formas importadas por conter elementos nao convertiveis.

### Escala aparente incorreta
Importado em proporcao inesperada quando origem foi salva em unidade diferente da esperada.

### Visualizacao vazia
Formas foram importadas, mas estao fora da area visivel; aplicar `Ajustar a Tela` resolve na maioria dos casos.

## Proximos passos

### Continuar no CAD
Ajuste formas, camadas e anotacoes no Editor CAD.

### Exportar para entrega
Siga para `Exportacao de Arquivos` para gerar DXF/PDF/SVG/PNG conforme destino.
