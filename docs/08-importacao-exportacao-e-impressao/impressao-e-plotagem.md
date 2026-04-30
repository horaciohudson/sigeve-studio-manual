# Impressao e Plotagem

## Objetivo
Preparar saidas para impressao tecnica e plotter em escala controlada, com previsibilidade de resultado no papel.

### Escopo da funcionalidade
Inclui exportacao para PDF, selecao de escala/unidade, recomendacoes de leitura de tamanho e uso do modo plotter em tamanho real.

### Quando usar este modulo
Use quando o molde precisa ir para prova fisica, conferencia de modelagem ou corte em mesa/plotter.

## Procedimento principal

### Passo a passo (PDF no Editor CAD)
1. Com o desenho aberto, execute `Exportar PDF`.
2. Defina nome e local do arquivo.
3. Gere o PDF e valide conteudo visual.

### Passo a passo (PDF Tamanho Real - Plotter)
1. No modulo de exportacao dedicada, selecione origem `.sgve`/`.sgvc`.
2. Escolha modo `PDF Tamanho Real (Plotter)`.
3. Ajuste escala e unidade conforme padrao da producao.
4. Revise precheck e exporte PDF final.

### Validacoes e resultado esperado
- O arquivo final precisa preservar proporcao esperada da geometria.
- O Studio informa status de exportacao e caminho salvo.
- Em desenhos grandes, recomenda-se conferir limites e leitura antes de enviar ao equipamento.

## Parametros tecnicos recomendados

### Escala
Use `1:1` para plotagem de producao e reducoes apenas para conferencia visual.

### Unidade
Mantenha unidade consistente com o processo de corte e com o CAD de destino.

### Revisao previa
Use analise de desenho para estimar dimensoes e evitar impressao fora de faixa.

## Boas praticas

### Validar em duas etapas
Primeiro revise em tela/PDF, depois realize prova fisica de trecho critico quando necessario.

### Padronizar configuracao de equipe
Documente escala e unidade oficiais por tipo de peca para reduzir divergencia.

### Guardar artefato final
Arquive PDF liberado com identificacao de versao e data de emissao.

## Erros comuns

### Plotar sem conferir escala real
Pode gerar molde inutilizavel no corte mesmo com visual aparentemente correto.

### Misturar perfil de impressora
Configuracao de driver/papel divergente altera margem e leitura final.

### Ignorar avisos de precheck
Avisos recorrentes indicam risco de incompatibilidade de downstream.

## Proximos passos

### Integrar com encaixe
Depois da validacao fisica, retornar ao fluxo de marcacao/encaixe para planejamento de corte.

### Liberar para producao
Anexar PDF validado aos artefatos da ficha tecnica e controle interno.
