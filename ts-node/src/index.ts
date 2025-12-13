import { logger } from "./managers/logger";

async function main() {
  console.log(`Hi from node typescript!`);
}

try {
  main();
} catch (error) {
  logger.errorLog("Failed to start application:", error as Error);
  process.exit(1);
}
