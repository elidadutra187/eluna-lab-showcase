# Mega Menu

[Página oficial](https://elunalab.com.br/apps/mega-menu) · Consulta em 18/12/2026.

## Problema e solução
Catálogos grandes precisam de uma navegação mais clara.

Explorar hierarquias de categorias e navegação responsiva.

## Funcionalidades
- Hierarquia de navegação
- Categorias e descoberta
- Interface responsiva

## Stack e desafio
Node.js · Express · JavaScript · NubeSDK. Famílias tecnológicas conferidas nos manifests; versões e
topologia de produção não são publicadas neste showcase.

Trabalhar com os limites de slots e isolamento do SDK da plataforma. A [issue pública #725 do NubeSDK](https://github.com/TiendaNube/nube-sdk/issues/725) documenta uma proposta de requisito para preservar uma única navegação primária e a restauração do menu nativo. A proposta continua aberta em 18/12/2026; não é código aceito.

## Plataformas e estado consultado
- Nuvemshop: **Homologado; publicação pendente** (instalação pública ainda não disponível).
- Yampi: **Em desenvolvimento**.
- Shopify: **Em desenvolvimento**.

O estado acima foi conferido na página oficial da ELUNA Lab na data indicada.
Não representa uma auditoria independente do marketplace nem prova instalação
real em cada plataforma. Piloto online e aprovação no marketplace são estados
distintos. Consulte a página oficial para mudanças posteriores.

## Arquitetura conceitual

```mermaid
flowchart LR
  A[Interface do lojista] --> B[Serviço da aplicação]
  B --> C[Adaptador da plataforma]
  C --> D[Catálogo e APIs autorizadas]
  D --> E[Eventos autenticados]
  E --> B
  B --> F[Estado isolado por loja]
```

Este diagrama comunica responsabilidades, não expõe a infraestrutura real.
Identidade, autorização, consistência e limites da plataforma são preocupações
transversais. Nenhuma regra de preço, assinatura, cliente ou endpoint interno
faz parte desta demonstração pública.

## Material visual
![Material oficial do produto](https://elunalab.com.br/assets/app-mega-menu.webp)

A imagem vem da página pública oficial e é material de apresentação; não é uma captura nova de conta de lojista. Não foi localizado vídeo específico na fonte consultada; nenhum vídeo foi inventado.

[Issue #725 no NubeSDK](https://github.com/TiendaNube/nube-sdk/issues/725): proposta de substituição da navegação nativa, aberta por elidadutra187 e ainda aberta na consulta de 30/11/2026. Trata-se de contribuição de discussão/requisito, não de alteração aceita no SDK.
