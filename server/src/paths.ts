import fs from "node:fs";
import path from "node:path";
import { resolveDefaultConfigPath } from "./home-paths.js";

const AICOMPANY_CONFIG_BASENAME = "config.json";
const AICOMPANY_ENV_FILENAME = ".env";

function findConfigFileFromAncestors(startDir: string): string | null {
  const absoluteStartDir = path.resolve(startDir);
  let currentDir = absoluteStartDir;

  while (true) {
    const candidate = path.resolve(currentDir, ".aicompany", AICOMPANY_CONFIG_BASENAME);
    if (fs.existsSync(candidate)) {
      return candidate;
    }

    const nextDir = path.resolve(currentDir, "..");
    if (nextDir === currentDir) break;
    currentDir = nextDir;
  }

  return null;
}

export function resolveAi CompanyConfigPath(overridePath?: string): string {
  if (overridePath) return path.resolve(overridePath);
  if (process.env.AICOMPANY_CONFIG) return path.resolve(process.env.AICOMPANY_CONFIG);
  return findConfigFileFromAncestors(process.cwd()) ?? resolveDefaultConfigPath();
}

export function resolveAi CompanyEnvPath(overrideConfigPath?: string): string {
  return path.resolve(path.dirname(resolveAi CompanyConfigPath(overrideConfigPath)), AICOMPANY_ENV_FILENAME);
}
