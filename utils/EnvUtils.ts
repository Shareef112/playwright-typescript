import dotenv from 'dotenv';
import path from 'path';

// TEST_ENV selects env/.env.<name>; QA is the default environment.
const envName = (process.env.TEST_ENV ?? 'qa').trim().toLowerCase();

if (envName !== 'qa' && envName !== 'lab') {
    throw new Error(`Unsupported TEST_ENV "${envName}". Use "qa" or "lab".`);
}

const envFilePath = path.resolve(__dirname, '..', 'env', `.env.${envName}`);
const result = dotenv.config({ path: envFilePath });

if (result.error) {
    throw new Error(`Could not load environment file "${envFilePath}": ${result.error.message}`);
}

export function requiredEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`${name} environment variable is required`);
    }
    return value;
}

export const apiConfig = {
  envName,
  baseURL: requiredEnv('API_BASE_URL'),
  username: requiredEnv('API_USERNAME'),
  password: requiredEnv('API_PASSWORD'),
  timeout: Number(process.env.API_TIMEOUT ?? 30_000),
} as const;