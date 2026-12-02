export interface SystemInfo {
  appName: string;
  version: string;
  environment: string;
  nodeVersion: string;
}

export function getSystemInfo(): SystemInfo {
  return {
    appName: "DevPilot",
    version: "1.0.0",
    environment: process.env.NODE_ENV || "development",
    nodeVersion: process.version,
  };
}
