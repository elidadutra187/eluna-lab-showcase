# Botão Comprar

[Página oficial](https://elunalab.com.br/apps/botao-comprar) · Consulta em 30/11/2026.

## Problema e solução
A interação de compra precisa acompanhar a experiência da loja.

Configurar a apresentação e o comportamento do botão na vitrine.

## Funcionalidades
- Personalização de interface
- Configuração por loja
- Integração de vitrine

## Stack e desafio
Node.js · Express · JavaScript · PostgreSQL. Famílias tecnológicas conferidas nos manifests; versões e
topologia de produção não são publicadas neste showcase.

Compatibilizar personalização com o isolamento e os limites da plataforma.

## Plataformas e estado consultado
- Nuvemshop: **Publicado**.
- Yampi: **Publicado**.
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
![Material oficial do produto](https://elunalab.com.br/assets/app-botao-comprar.png)

A imagem vem da página pública oficial e é material de apresentação; não é uma captura nova de conta de lojista. [Vídeo demonstrativo oficial](https://www.youtube.com/watch?v=kxl5HfYtJ40).

O portfólio anterior usava o rótulo Personalize para esta frente de personalização. Aqui foi adotado o nome da página oficial consultada, Botão Comprar; isso não afirma uma renomeação comercial ou equivalência de versões.
