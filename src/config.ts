// TODO: Load from environment variables instead of hardcoding
// TODO: Add validation for required config values

export interface AppConfig {
  appName: string;
  version: string;
  environment: "development" | "staging" | "production";
  port: number;
  database: {
    host: string;
    port: number;
    name: string;
  };
  features: {
    enableNotifications: boolean;
    enableDarkMode: boolean;
    maxUsersPerPage: number;
  };
}

export const config: AppConfig = {
  appName: "CC Playground",
  version: "1.0.0",
  environment: "development",
  port: 3000,
  database: {
    host: "localhost",
    port: 5432,
    name: "playground_dev",
  },
  features: {
    enableNotifications: true,
    enableDarkMode: false,
    maxUsersPerPage: 20,
  },
};
