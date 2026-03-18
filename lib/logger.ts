export type LogPayload = Record<string, unknown>;

type LogLevel = "debug" | "info" | "warn" | "error";

function safeSerialize(payload: unknown): string {
  try {
    return payload === undefined ? "" : JSON.stringify(payload);
  } catch {
    return "[unserializable]";
  }
}

export type Logger = {
  debug: (message: string, payload?: LogPayload) => void;
  info: (message: string, payload?: LogPayload) => void;
  warn: (message: string, payload?: LogPayload) => void;
  error: (message: string, payload?: LogPayload) => void;
};

export function createLogger(scope: string): Logger {
  const log =
    (level: LogLevel) =>
    (message: string, payload?: LogPayload): void => {
      const prefix = `[${scope}]`;
      const body = payload ? ` ${safeSerialize(payload)}` : "";

      // Centralized logging so we can swap implementation later.
      // eslint-disable-next-line no-console
      console[level](`${prefix} ${message}${body}`);
    };

  return {
    debug: log("debug"),
    info: log("info"),
    warn: log("warn"),
    error: log("error"),
  };
}

