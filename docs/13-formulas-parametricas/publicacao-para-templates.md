# Publicacao para Templates

## Objetivo
Publicar formulas homologadas para uso seguro na biblioteca de templates, com rastreabilidade de versao.

## Checklist de publicacao
- Captura parametrica aprovada.
- Formulas homologadas sem bloqueio aberto.
- Limites e regras documentados.
- Versao identificada para rollback.

## Procedimento operacional

### 1. Empacotar artefatos
1. Reuna captura, formulas e metadados de versao.
2. Inclua resumo de entradas, derivadas e saidas.
3. Anexe registro de homologacao.

### 2. Publicar no repositorio de templates
1. Envie pacote para o ambiente de templates.
2. Atualize descricao tecnica e categoria.
3. Defina status de disponibilidade (`Ativo`, `Piloto` ou `Restrito`).

### 3. Validar pos-publicacao
1. Atualize lista na biblioteca.
2. Execute geracao com medidas de referencia.
3. Confirme consistencia entre resultado esperado e molde gerado.

## Rollback
- Mantenha pelo menos uma versao estavel anterior.
- Em caso de desvio critico, retorne para ultima versao aprovada.
- Registre causa raiz e acao corretiva antes de republicar.

## Erros comuns
- Publicar sem metadados de versao.
- Liberar sem teste de pos-publicacao.
- Trocar regra tecnica sem atualizar descricao.
- Nao informar equipe de modelagem sobre mudanca de comportamento.

## Proximos passos
- Consolidar processo no [Manual de Templates](../14-manual-de-templates/estrategia-de-template.md).
- Operar normalmente em [Biblioteca de Templates](../05-medidas-cadastros-e-templates/biblioteca-de-templates.md).
- Monitorar feedback inicial e abrir ciclo de melhoria da formula.
