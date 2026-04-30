# Estrategia de Template

## Objetivo
Definir quando criar um novo template, quando evoluir um existente e como decidir o escopo tecnico antes da implementacao.

## Quando criar novo template
- Nova familia de peca com comportamento geometrico diferente.
- Regra de negocio que nao cabe no template atual sem aumentar risco.
- Necessidade de separar fluxo por publico ou linha de produto.

## Quando evoluir template existente
- Ajuste incremental de regras ja homologadas.
- Inclusao de campos opcionais sem impacto estrutural.
- Correcao de limite tecnico sem mudanca de conceito da peca.

## Escopo minimo recomendado
1. Definir objetivo do template e tipo de peca.
2. Listar entradas obrigatorias e opcionais.
3. Mapear saidas geometricas esperadas.
4. Registrar limites e excecoes conhecidas.

## Criterios de qualidade
- Leitura simples para modelista e suporte.
- Entradas claras, sem ambiguidade de unidade.
- Saida reproduzivel com mesmas entradas.
- Rastreabilidade de versao e autoria.

## Erros comuns
- Criar template sem delimitar publico de uso.
- Misturar variacoes de peca em um unico artefato.
- Nao registrar dependencias de captura e formulas.
- Publicar sem estrategia de rollback.

## Proximos passos
- Implementar conforme [Criacao do Template do Zero](criacao-do-template-do-zero.md).
- Ou reutilizar base em [Template a Partir de Captura e Formulas](template-a-partir-de-captura-e-formulas.md).
