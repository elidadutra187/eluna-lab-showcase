# Organiza Estampa

[Página oficial](https://elunalab.com.br/apps/organiza-estampa) · Consulta em 18/12/2026.

## Problema e solução
Produtos com uma mesma estampa precisam de navegação consistente.

Organizar relações de estampa e tipo de produto na experiência de compra.

## Funcionalidades
- Relações entre produtos
- Seleção na vitrine
- Organização por identidade

## Stack e desafio
TypeScript · JavaScript · NubeSDK · PostgreSQL. Famílias tecnológicas conferidas nos manifests; versões e
topologia de produção não são publicadas neste showcase.

Representar relações exatas e tratar conflitos sem correspondência aproximada.

## Plataformas e estado consultado
- Nuvemshop: **Homologado; publicação pendente** (instalação pública ainda não disponível).
- Yampi: **Não informado**.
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
![Material oficial do produto](https://elunalab.com.br/assets/app-organiza-estampa-hd.jpg)

A imagem vem da página pública oficial e é material de apresentação; não é uma captura nova de conta de lojista. [Vídeo demonstrativo oficial](https://www.youtube.com/watch?v=-8sKr4Cef6I).