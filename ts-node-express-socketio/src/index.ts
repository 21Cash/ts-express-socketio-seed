import express from "express";
import http from "http";
import { DisconnectReason, Server as IOServer, Socket } from "socket.io";
import { logger } from "./managers/logger";
import dotenv from "dotenv";

import routes from "./routes";
import socketDisconnectHandler from "./socket-handlers/socket-disconnect";
import { userManager } from "./managers/user-manager";
import socketConnectHandler from "./socket-handlers/socket-connect";

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;

let app: express.Application;
let httpServer: http.Server;
let io: IOServer;

async function init() {
  // Initialize dotenv
  dotenv.config();

  // Initialize Express app and HTTP server
  app = express();
  app.use(routes);
  httpServer = http.createServer(app);

  // Initialize Socket.io server
  io = new IOServer(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });
}

async function main() {
  await init();

  // Start the HTTP server
  httpServer
    .listen(PORT, () => {
      logger.log(`Server listening on http://localhost:${PORT}`);
    })
    .on("error", (err: NodeJS.ErrnoException) => {
      logger.errorLog(`Failed to start server: ${err.message}`);
      process.exit(1);
    });

  // Handle socket connections
  io.on("connection", async (socket: Socket) => {
    socketConnectHandler(socket, io);

    socket.on("disconnect", (reason: DisconnectReason) => {
      socketDisconnectHandler(socket, reason);
    });
  });
}

try {
  main();
} catch (error) {
  logger.errorLog("Failed to start application:", error as Error);
  process.exit(1);
}
