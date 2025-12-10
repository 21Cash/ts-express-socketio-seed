import { debug } from "console";
import { logger } from "../managers/logger";
import { userManager } from "../managers/user-manager";

async function verifyAuthToken(
  userId: string,
  authToken: string
): Promise<void> {
  try {
    await userManager.verifyUserAuthToken(userId, authToken);
  } catch (error) {
    throw new Error("User Token Authentication failed.");
  }
}

export { verifyAuthToken };
