# Checklist Final de Publicacao

## Objetivo
Executar o congelamento editorial e tecnico antes de liberar uma versao do manual para uso interno.

## Escopo do checklist
- Validacao de navegacao e links.
- Consistencia editorial e terminologica.
- Integridade de trilhas de leitura.
- Evidencias de build e status de publicacao.

## Checklist de liberacao
- [ ] `mkdocs build` executado sem erros.
- [ ] `mkdocs.yml` atualizado com todas as paginas novas.
- [ ] Pagina inicial (`index.md`) com trilhas coerentes e numeracao correta.
- [ ] Menus de apoio sem itens quebrados.
- [ ] Termos criticos padronizados (ex.: classificacoes e codigos de falha).
- [ ] Referencias cruzadas aplicadas nas paginas-chave.
- [ ] Conteudo sem secoes vazias ou placeholders pendentes.
- [ ] Diagnosticos sem erros nos arquivos alterados.

## Evidencias minimas
- Registro do comando de build com `exit code 0`.
- Lista final de arquivos alterados na versao.
- Data de congelamento da publicacao.
- Responsavel pela revisao final.

## Decisao de publicacao
- [ ] Publicar para uso interno.
- [ ] Reter para ajustes adicionais.

Motivo (se retido):
______________________________________________________________

## Registro de fechamento
- Versao alvo: ____________________
- Data: ____/____/______
- Responsavel: ____________________
- Status final: [ ] Publicado  [ ] Retido

## Referencias de apoio
- [Notas de Versao v1.0](notas-de-versao-v1-0.md)
- [Solucao de Problemas](solucao-de-problemas.md)
- [FAQ](faq.md)
