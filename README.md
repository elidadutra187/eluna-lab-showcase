# ELUNA Lab Showcase

Portfólio público independente de produtos e engenharia de Élida Dutra.
[Abrir site](https://elidadutra187.github.io/eluna-lab-showcase/) ·
[English](README.en.md) · [ELUNA Lab oficial](https://elunalab.com.br/)

## Produtos e estados consultados

| Produto | Nuvemshop | Yampi | Shopify |
|---|---|---|---|
| [Continuar pelo WhatsApp](case-studies/continuar-whatsapp.md) | Publicado | Publicado | Em desenvolvimento |
| [Catálogo em PDF](case-studies/catalogo-pdf.md) | Publicado | Em desenvolvimento | Em desenvolvimento |
| [Imagem em Lote](case-studies/imagem-em-lote.md) | Publicado | Publicado | Em desenvolvimento |
| [Botão Comprar](case-studies/botao-comprar.md) | Publicado | Publicado | Em desenvolvimento |
| [CSV Importar Produtos](case-studies/csv-importar-produtos.md) | Em homologação | Em desenvolvimento | Em desenvolvimento |
| [Sheets](case-studies/sheets.md) | Publicado | Publicado | Em desenvolvimento |
| [Peça Certa](case-studies/peca-certa.md) | Publicado | Em desenvolvimento | Em desenvolvimento |
| [Etiquetas](case-studies/etiquetas-produtos.md) | Em análise | Em desenvolvimento | Em desenvolvimento |
| [Organiza Estampa](case-studies/organiza-estampa.md) | Em desenvolvimento | Não informado | Em desenvolvimento |
| [Mega Menu](case-studies/mega-menu.md) | Em desenvolvimento | Em desenvolvimento | Em desenvolvimento |

Fontes: páginas oficiais individuais da ELUNA Lab, consultadas em 30/11/2026,
ligadas nos estudos de caso. São estados declarados na fonte oficial, não uma
homologação independente dos marketplaces. A ausência de informação não foi
substituída por uma publicação presumida. Não há números inventados de lojas,
instalações, receita, avaliações ou resultados comerciais.

Os estudos apresentam problema, solução, funcionalidades, famílias tecnológicas,
desafios, plataformas, estado e arquitetura conceitual. O nome Botão Comprar
segue a página atual; o material anterior usava Personalize. A distinção não
afirma mudança comercial de produto.

## Mídia verificada

As imagens são materiais públicos das páginas oficiais, carregados da origem
com referência explícita. Não são capturas novas de contas de lojistas. Oito
produtos têm links de vídeo específicos encontrados nessas páginas; para
Etiquetas e Mega Menu, vídeo específico não foi localizado. Não foram criados
vídeos fictícios nem screenshots de instalações reais sem contexto autorizado.
Trademarks e mídia de produto mantêm seus direitos; MIT não os relicencia.

## Demonstrações independentes

[Laboratório local](demos/index.html): associação por SKU para imagens fictícias,
validação de plano genérico de campanhas para Loja Aurora e organização de
tarefas fictícias. Foram escritos do zero, com histórico novo. Nenhum código
comercial de SKU Image Sync, Meta Ads Automation ou Supportly foi copiado.

Os exemplos não chamam APIs, não enviam arquivos/imagens, não persistem dados e
não implementam login, cobrança, campanhas reais ou contatos de suporte. A
interface não é a versão comercial do Supportly e não coleta dados de saúde.
Use somente os dados fictícios fornecidos. O navegador processa os formulários
localmente. Materiais visuais do portfólio fazem apenas carregamento de imagens
públicas da ELUNA Lab; não há analytics, iframe ou autoplay de vídeos.

[tenant-contracts 0.1.0](packages/tenant-contracts/README.md) oferece contratos educacionais genéricos de tenant
e evento, independentes do eluna-platform-kit privado. Eles não autorizam uma
requisição HTTP: o contexto deve vir do servidor autenticado. Persistência de
idempotência, autorização real, ordem de versões e revogação continuam sendo
responsabilidades de um adaptador de produção. Nenhuma regra de assinatura
ou decisão proprietária de acesso é distribuída.

## Reproduzir

```bash
node --test tests/*.test.mjs
python -m http.server 8000 --bind 127.0.0.1
```

Abra http://127.0.0.1:8000/ e /demos/. Site estático, sem instalação de pacotes.
Os seis testes cobrem identidade/SKU, CSV, dinheiro em centavos, campos não
previstos, limites e isolamento dos contratos genéricos. Não homologam os
aplicativos comerciais ou integrações de provedores.

## Escopo público

Este repositório não contém código de produção dos aplicativos, credenciais,
dados de lojistas, preços, regras de cobrança, identificadores de infraestrutura
ou topologia real. Diagramas são conceituais. O histórico dos aplicativos
originais não foi importado ou reescrito. MIT cobre o código/texto original
deste showcase; referências externas, marcas e mídia mantêm seus próprios direitos.

[Segurança](SECURITY.md) · [Licença](LICENSE)
