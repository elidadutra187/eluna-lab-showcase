# Peça Certa

[Página oficial](https://elunalab.com.br/apps/peca-certa) · Consulta em 30/11/2026; [listagem Nuvemshop](https://www.nuvemshop.com.br/loja-aplicativos-nuvem/peca-certa) verificada em 18/12/2026.

## Problema e solução
Encontrar uma peça compatível exige navegar por critérios específicos.

Oferecer uma seleção orientada por compatibilidade na vitrine.

## Funcionalidades
- Busca por critérios
- Organização de compatibilidade
- Integração à experiência de produto

## Stack e desafio
Node.js · NubeSDK · Express · PostgreSQL. Famílias tecnológicas conferidas nos manifests; versões e
topologia de produção não são publicadas neste showcase.

Representar aplicações fornecidas pelo lojista sem inferir compatibilidade mecânica. A falta de cadastro não indica incompatibilidade; o app não consulta placa e não oferece base própria de aplicações.

## Plataformas e estado consultado
- Nuvemshop: **Publicado**.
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
![Material oficial do produto](https://elunalab.com.br/assets/app-peca-certa-hd.jpg)

A imagem vem da página pública oficial e é material de apresentação; não é uma captura nova de conta de lojista. [Vídeo demonstrativo oficial](https://www.youtube.com/watch?v=iu3rkoIs9rE).