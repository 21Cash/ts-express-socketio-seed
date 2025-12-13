import { Socket, Server as IOServer } from "socket.io";
import { logger } from "../managers/logger";

async function socketConnectHandler(socket: Socket, io: IOServer) {
  logger.debugLog(`Client connected: ${socket.id}`);
  logger.debugLog(`Total connected clients: ${io.engine.clientsCount}`);
}

export default socketConnectHandler;
