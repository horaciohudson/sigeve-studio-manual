# Exportacao de Arquivos

## Objetivo
Gerar saidas tecnicas do desenho para intercambio, aprovacao e manufatura, com controle de formato e parametros.

### Escopo da funcionalidade
Este fluxo cobre exportacao direta do Editor CAD e exportacao dedicada de moldes SGVE/SGVC com pre-validacao tecnica.

### Quando usar este modulo
Use ao finalizar ajuste de molde e precisar distribuir arquivo para corte, intercambio CAD ou analise.

## Procedimento principal

### Passo a passo (Editor CAD)
1. Abra o desenho no `Editor CAD`.
2. Use `Exportar Como` e escolha o formato.
3. Defina caminho e nome de arquivo.
4. Execute exportacao e valide mensagem de sucesso.

### Formatos disponiveis no Editor CAD
- `DXF` para intercambio CAD.
- `CAD` para persistencia nativa de trabalho.
- `SVG` para fluxo vetorial leve.
- `PNG` para imagem de referencia.
- `PDF` para distribuicao e conferencia.

### Passo a passo (Exportacao dedicada DXF/Plotter)
1. Abra o modulo de exportacao dedicado.
2. Selecione arquivo origem `.sgve` ou `.sgvc`.
3. Escolha modo: `DXF Generico`, `DXF AAMA/ASTM` ou `PDF Tamanho Real (Plotter)`.
4. Ajuste escala, unidade e versao DXF.
5. Revise o relatorio de pre-exportacao.
6. Exporte somente com bloqueios zerados.

### Validacoes e resultado esperado
- O precheck valida camadas, geometria minima, indicios de tamanho e linha de corte.
- Bloqueios impedem exportacao ate correcao.
- Avisos permitem exportar, mas exigem revisao tecnica.
- No modo DXF, o sistema pode salvar relatorio `_precheck.txt` junto ao arquivo.

## Integridade e rastreabilidade

### Relatorio de pre-exportacao
Gera resumo tecnico com itens OK, avisos e bloqueios por arquivo.

### Verificacao de integridade
O modulo suporta verificacao por `SHA-256` do DXF e do proprio relatorio para auditoria.

### Historico
As verificacoes sao registradas em historico local para consulta e rastreio.

## Boas praticas

### Escolher formato por destino
Defina primeiro o consumidor final (CAD, aprovacao, corte) e so entao o formato.

### Usar precheck como gate
Nao ignore bloqueios; trate o precheck como etapa obrigatoria de liberacao.

### Versionar entrega
Salve arquivo com sufixo de revisao para manter trilha de mudancas.

## Erros comuns

### Exportar sem revisar unidade
Mistura de `cm/mm/inch` gera inconsistencias de escala no destino.

### Publicar DXF sem precheck
Arquivo pode abrir, mas falhar em pipeline legado por nao conformidade minima.

### Confiar apenas no preview
Sempre validar artefato exportado no software de destino.

## Proximos passos

### Plotagem e impressao
Quando a saida for fisica, seguir o capitulo `Impressao e Plotagem`.

### Encadeamento com producao
Para lista operacional, combine com relatorios de custos e ficha tecnica quando fizer sentido para o fluxo.
