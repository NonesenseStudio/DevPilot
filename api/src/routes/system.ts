export interface SystemInfo {
  appName: string;
  version: string;
  environment: string;
  nodeVersion: string;
}

const systemInfo: SystemInfo = {
  appName: "DevPilot",
  version: "1.0.0",
  environment: process.env.NODE_ENV || "development",
  nodeVersion: process.versions.node,
};

export const getSystemInfo = (): SystemInfo => {
  return systemInfo;
};
