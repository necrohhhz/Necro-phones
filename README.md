# NECRO PHONES

Site estático de smartphones para GitHub Pages. Não usa servidor, banco de dados ou build.

## Publicar no GitHub Pages
1. Crie um repositório público chamado `necro-phones` (ou outro nome).
2. Envie `index.html`, `style.css`, `app.js` e a pasta `data/` para a raiz do repositório.
3. Abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione `main` e `/ (root)` e clique em **Save**.
6. Aguarde a publicação. O endereço será `https://SEU-USUARIO.github.io/necro-phones/`.

## Atualizar o catálogo
Edite `data/phones.json`. Cada aparelho é um objeto. Exemplo:

```json
{
  "id": "exemplo-modelo",
  "brand": "Marca",
  "name": "Modelo",
  "chipset": "Processador",
  "category": "gaming",
  "price": 399,
  "currency": "USD",
  "ram": 12,
  "storage": "256 GB",
  "display": "6.7-inch AMOLED",
  "refreshRate": 120,
  "battery": "5000 mAh",
  "os": "Android",
  "gaming": {
    "freeFire": 90,
    "pubg": 60,
    "codMobile": 120,
    "genshin": 45,
    "fortnite": null
  },
  "score": 8.7,
  "priceUpdated": "2026-11-29",
  "notes": "Observações e limitações.",
  "source": "Link ou referência do teste"
}
```

## Categorias aceitas
`gaming`, `flagship`, `premium`, `midrange`, `budget`.

## Importante sobre os dados
O catálogo inicial contém mais de 100 modelos para servir de base, mas muitos campos estão intencionalmente vazios. Preencha preços e FPS apenas depois de confirmar país, variante, versão do jogo, configuração gráfica e fonte. O campo de preço é tratado como USD. O projeto não coleta preços automaticamente.

## Recursos
- Busca por marca, nome e chipset.
- Filtros por categoria, marca, processador e preço.
- Ordenação.
- Cards responsivos e ficha individual.
- Comparação de até três aparelhos.
- Tema claro/escuro.
- Atalho `/` para busca.
- Catálogo editável em JSON.
