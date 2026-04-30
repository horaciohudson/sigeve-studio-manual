# Criacao do Template do Zero

## Objetivo
Criar um template novo de forma controlada, desde a definicao de entradas ate a primeira geracao valida no Studio.

## Pre-requisitos
- Modelo base estabilizado no Editor CAD.
- Captura parametrica aprovada.
- Conjunto minimo de formulas homologadas para a peca.

## Procedimento

### 1. Abrir estrutura inicial
1. Crie o template com identificador unico.
2. Defina nome funcional, categoria e descricao curta.
3. Informe status inicial como `Piloto`.

### 2. Definir entradas
1. Cadastre campos obrigatorios e opcionais.
2. Associe unidade e faixa valida para cada campo.
3. Configure mensagens de validacao para erros de preenchimento.

### 3. Vincular formulas e saidas
1. Associe variaveis `in_`, `calc_` e `out_` aprovadas.
2. Mapeie saidas para segmentos do molde.
3. Execute simulacao com medidas de referencia.

### 4. Testar geracao inicial
1. Gere molde com perfil nominal.
2. Valide integridade visual e medidas-chave.
3. Registre resultado e ajuste se necessario.

## Criterios de aceite
- Template gera molde sem erro bloqueante.
- Validacoes de entrada impedem cenarios invalidos.
- Saidas geometricas respeitam limites definidos.
- Documentacao de uso inicial preenchida.

## Erros comuns
- Omitir campos obrigatorios na tela de entrada.
- Reutilizar formula de outra familia sem ajuste.
- Validar apenas com um unico conjunto de medidas.
- Publicar antes da revisao por modelista.

## Proximos passos
- Consolidar fluxo em [Template a Partir de Captura e Formulas](template-a-partir-de-captura-e-formulas.md).
- Fechar ciclo com [Versionamento e Publicacao de Template](versionamento-e-publicacao-de-template.md).
