# ts-express-socketio-seed

Minimal TypeScript + Express + Socket.IO server.

How to run:

1. Install dependencies

```bash
cd backend-playground
pnpm install
```

2. Run in development (auto-restarts on change)

```bash
pnpm dev
```

3. Build and run

```bash
pnpm build
pnpm start
```

The server listens on port 3000 by default (or set PORT environment variable).

Test with curl:

```bash
curl http://localhost:3000/
```

Socket.IO clients can connect to ws://localhost:3000
