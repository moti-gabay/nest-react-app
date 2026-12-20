# nest-react-app

A todo app with a NestJS REST API and a React (Vite) client.

```
nest-server/   NestJS 12 API: todos CRUD, kept in memory
web/           React 19 + Vite client
```

## Running it locally

Requires Node.js 20 or later.

```bash
# API: http://localhost:3000
cd nest-server
npm install
npm run start:dev

# Client: http://localhost:5173, in a second terminal
cd web
npm install
npm run dev
```

The API allows CORS only from `http://localhost:5173`. Set `PORT` to change the API port.

## API

| Method | Path         | Body                                  |
| ------ | ------------ | ------------------------------------- |
| GET    | `/todos`     | none                                  |
| GET    | `/todos/:id` | none                                  |
| POST   | `/todos`     | `{ "title": string, "done"?: boolean }` |
| PATCH  | `/todos/:id` | any subset of the POST body           |
| DELETE | `/todos/:id` | none                                  |

`title` is required and can be up to 100 characters. The API rejects unknown fields with `400`. Todos are kept in memory, so restarting the server clears them.

## Scripts

| `nest-server`        |                         | `web`           |                     |
| -------------------- | ----------------------- | --------------- | ------------------- |
| `npm run start:dev`  | dev server, watch mode  | `npm run dev`   | dev server          |
| `npm run build`      | compile to `dist/`      | `npm run build` | production build    |
| `npm test`           | unit tests (Vitest)     | `npm run lint`  | ESLint              |
| `npm run test:e2e`   | e2e tests               |                 |                     |
| `npm run lint`       | oxlint                  |                 |                     |
