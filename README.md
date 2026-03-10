# FlightScope - Protótipo de comparador de passagens

Protótipo em React + Vite com dados mockados para validar a ideia de um agregador de voos que compara múltiplas fontes e destaca melhor oportunidade.

## O que já vem pronto

- pesquisa por origem, destino, classe e quantidade de escalas
- cards com ofertas ranqueadas por menor preço
- dashboard com métricas principais
- gráfico de tendência de preço
- gráfico de preço médio por companhia
- visual moderno para apresentar MVP

## Como rodar

```bash
npm install
npm run dev
```

## Próximas integrações sugeridas

1. Adaptar cada provedor para um formato comum (`FlightOffer`)
2. Criar camada `sources/` com clients separados por API
3. Adicionar cache para evitar excesso de consultas
4. Persistir histórico por rota para análises reais de oscilação
5. Criar alertas de preço e score de melhor compra
