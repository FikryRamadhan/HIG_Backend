import dotenv from "dotenv";

function getEnv(key: string, defaultValue?: string): string {
  const value = process.env[key];
  if (value) {
    return value;
  }
  if (defaultValue !== undefined) {
    return defaultValue;
  }
  throw new Error(`Environment variable ${key} is not set.`);
}

export const env = {
  port: getEnv("PORT", "3000"),
  db: {
    name: getEnv("DB_NAME"),
    user: getEnv("DB_USER"),
    pass: '',
    host: getEnv("DB_HOST"),
  },
  jwt: {
    secret: getEnv("JWT_SECRET"),
    expiresIn: getEnv("JWT_EXPIRES_IN", "1h"),
  },
  gemini: {
    apiKey: 'AIzaSyAF02fR2dh7vVS4--dczRMs5WWK3xhvwss'
  },
};
