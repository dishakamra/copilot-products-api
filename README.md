# Products API (Node.js + Express)

Simple in-memory Products API built with Express.

## Prerequisites

- Node.js 18+ (LTS recommended)
- npm

## Install

```bash
npm install
```

## Run

Development (auto-reload with nodemon):

```bash
npm run dev
```

Production-style run:

```bash
npm start
```

Server defaults to `http://localhost:3000`.

## Endpoint list

- `GET /health`
- `GET /products`
- `GET /products/:id`
- `POST /products`
- `PUT /products/:id`
- `PATCH /products/:id`
- `DELETE /products/:id`

## curl examples

Health check:

```bash
curl http://localhost:3000/health
```

Create product:

```bash
curl -X POST http://localhost:3000/products \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Mouse\",\"price\":25.5,\"tags\":[\"electronics\"]}"
```

List products:

```bash
curl http://localhost:3000/products
```

Get one product (replace `<id>`):

```bash
curl http://localhost:3000/products/<id>
```

Update product (replace `<id>`):

```bash
curl -X PATCH http://localhost:3000/products/<id> \
  -H "Content-Type: application/json" \
  -d "{\"price\":30}"
```

Replace product (replace `<id>`). The body must contain `name` and `price`,
may contain `tags`, and rejects any other fields:

```bash
curl -X PUT http://localhost:3000/products/<id> \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Keyboard\",\"price\":30}"
```

Delete product (replace `<id>`):

```bash
curl -X DELETE http://localhost:3000/products/<id>
```

Filter list:

```bash
curl "http://localhost:3000/products?name=Mouse&minPrice=10&maxPrice=100"
```

## Tests

There are currently no automated tests or `npm test` script configured in [package.json](C:/Users/disha/copilot-products-api/package.json).

## Project structure

```text
src/
  server.js              # Express app bootstrap + middleware + routes
  routes/
    products.js          # Products endpoints
  services/
    productService.js    # In-memory product business logic
  models/
    product.js           # Validation + product creation helpers
  legacy/
    legacyRoute.js       # Legacy route module (not mounted in server.js)
```