class LogManager {
  constructor() {
    console.log("Logger Initialized.");
  }

  public log(message: string): void {
    console.log(`[LOG]: ${message}`);
  }

  /**
   * Logs debug information during development.
   * Use for verbose output, variable inspection, and troubleshooting.
   */
  public debugLog(message: string): void {
    console.log(`[DEBUG_LOG]: ${message}`);
  }

  /**
   * Logs server lifecycle and connection events.
   * Use for client connections, database connections, service initialization, etc.
   */
  public statusLog(message: string): void {
    console.log(`[STATUS]: ${message}`);
  }

  /**
   * Logs error messages with optional stack traces.
   */
  public errorLog(message: string, error?: unknown): void {
    console.error(`[ERROR_LOG]: ${message}`);
    if (error) {
      if (error instanceof Error) {
        console.error(error.stack || error.message);
      } else if (typeof error === "object") {
        console.error(JSON.stringify(error, null, 2));
      } else {
        console.error(error);
      }
    }
  }
}

export const logger = new LogManager();
