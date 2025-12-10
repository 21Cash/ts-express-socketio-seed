import { Socket } from "socket.io";
import { logger } from "../managers/logger";
import { userManager } from "../managers/user-manager";

async function socketDisconnectHandler(socket: Socket, reason: string) {
  logger.debugLog(
    `User Client disconnected, socket_id: ${socket.id}, Reason: ${reason}`
  );
}

export default socketDisconnectHandler;
