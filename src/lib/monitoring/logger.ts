
type LogLevel = "info" | "warn" | "error";

type LogData = {
  method?: string;
  path?: string;
  status?: number;
  duration?: number;
  message?: string;
  [key: string]: unknown;
};

export function log(
  level: LogLevel,
  event: string,
  data: LogData = {}
) {
  const entry = {
    level,
    event,
    timestamp: new Date().toISOString(),
    ...data,
  };

  const output = JSON.stringify(entry);

  if (level === "error") {
    console.error(output);
  } else if (level === "warn") {
    console.warn(output);
  } else {
    console.info(output);
  }
}
