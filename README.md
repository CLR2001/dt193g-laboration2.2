# ◈ Games API

Detta repository innehåller ett REST API byggt med Fastify och MongoDB för att hantera spel.

API:et hanterar spelposter med typade gränssnitt, JSON-schemavalidering, unikhetskontroll på titel samt tidsstämplar (`createdAt` och `updatedAt`). CRUD (Create, Read, Update, Delete) funktionalitet är implementerat.

## ⬀ Länk till API

API:et finns tillgängligt på följande URL: [[Ange din API-URL här](https://dt193g-laboration2.clr-server.com)](https://dt193g-laboration2.clr-server.com)

## ✦ Databas och Scheman

Detta API använder NoSQL-databassystemet MongoDB med ett unikt index på `title`.

### 1. Game:

| Attribut             | Data                                          |
| :------------------- | :-------------------------------------------- |
| `_id`                | `ObjectId` (genereras automatiskt av MongoDB) |
| `title`              | `string` (obligatorisk, unik)                 |
| `developer`          | `string` (obligatorisk)                       |
| `release_year`       | `number` (obligatorisk)                       |
| `available_pc`       | `boolean` (obligatorisk)                      |
| `available_xbox`     | `boolean` (obligatorisk)                      |
| `available_ps`       | `boolean` (obligatorisk)                      |
| `available_nintendo` | `boolean` (obligatorisk)                      |
| `createdAt`          | `Date` (sätts på servern vid skapande)        |
| `updatedAt`          | `Date` (uppdateras på servern vid ändring)    |

## ⚙ Användning

| Metod  | Ändpunkt     | Beskrivning                                                                            |
| :----- | :----------- | :------------------------------------------------------------------------------------- |
| GET    | `/games`     | Hämtar alla spel.                                                                      |
| GET    | `/games/:id` | Hämtar ett specifikt spel med angivet ID.                                              |
| POST   | `/games`     | Lagrar ett nytt spel i databasen. Ett objekt med speldata måste skickas med i anropet. |
| PUT    | `/games/:id` | Uppdaterar ett existerande spel i databasen. Uppdateringsdata skickas med i anropet.   |
| DELETE | `/games/:id` | Raderar ett spel med angivet ID.                                                       |

Följande exempel-objekt returneras vid lyckat GET-anrop i JSON-format.

```json
{
  "success": true,
  "code": "OK",
  "message": "Games fetched",
  "data": [
    {
      "_id": "674d1234567890abcdef1234",
      "title": "Hades II",
      "developer": "Supergiant Games",
      "release_year": 2024,
      "available_pc": true,
      "available_xbox": false,
      "available_ps": false,
      "available_nintendo": true,
      "createdAt": "2026-12-02T10:00:00.000Z",
      "updatedAt": "2026-12-02T10:00:00.000Z"
    }
  ]
}
```
