# Testes e Homologacao

## Objetivo
Garantir que formulas parametricas respondem corretamente a variacoes de entrada antes da publicacao para templates.

## Matriz minima de testes

### Teste de faixa
- Entrada minima valida.
- Entrada nominal.
- Entrada maxima valida.

### Teste de combinacao
- Variacao simultanea de cintura e quadril.
- Mudanca de folga por categoria de peca.
- Cenario com restricao geometrica ativa.

### Teste de resiliencia
- Entrada faltante.
- Entrada fora da faixa.
- Unidade divergente da esperada.

## Procedimento de homologacao

### 1. Preparar cenario
1. Carregue captura validada e versao atual da formula.
2. Selecione conjunto de medidas representativo.
3. Registre versao de teste e responsavel.

### 2. Executar testes
1. Rode matriz minima completa.
2. Compare saida com expectativa tecnica.
3. Marque desvio com severidade e impacto.

### 3. Tratar desvios
1. Corrija regra ou limite da formula.
2. Reexecute somente testes impactados.
3. Feche homologacao quando todos os itens passarem.

## Criterios de aprovacao
- Nenhum erro bloqueante em faixa nominal.
- Sem distorcao critica no CAD em casos limite.
- Saidas `out_` rastreaveis e documentadas.
- Registro de homologacao anexado ao pacote.

## Erros comuns
- Homologar apenas com medidas nominais.
- Ignorar teste de entrada faltante.
- Publicar com desvio conhecido sem bloqueio formal.
- Perder rastreabilidade entre versao de formula e versao de captura.

## Proximos passos
- Com homologacao aprovada, seguir para [Publicacao para Templates](publicacao-para-templates.md).
