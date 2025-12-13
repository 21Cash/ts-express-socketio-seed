import { RedisUserValue } from "../types/redis-models";
import { logger } from "./logger";
import { redisManager } from "./redis-manager";

class UserManager {
  constructor() {
    logger.statusLog("UserManager initialized");
  }
}

export const userManager = new UserManager();
