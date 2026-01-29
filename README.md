# Restaurant Manager - Simple Server

This is a minimal Node + Express server that stores data in `db.json` (via [lowdb]).

## Install

1. cd server
2. npm install

## Run

- Development (auto-reload): `npm run dev` (requires `nodemon`)
- Production: `npm start`

Server runs at: http://localhost:3000

## API (JSON)

- GET /api/menu
- POST /api/menu { name, price }
- PUT /api/menu/:id { name?, price? }
- DELETE /api/menu/:id

- GET /api/orders
- POST /api/orders { note, status? }
- PUT /api/orders/:id { status }
- DELETE /api/orders/:id

- GET /api/reservations
- POST /api/reservations { name, people }
- DELETE /api/reservations/:id

- GET /api/db (download full db)

## Example fetch (from frontend)

fetch('http://localhost:3000/api/menu')
.then(r=>r.json()).then(data=>console.log(data))

[lowdb]: https://github.com/typicode/lowdb
