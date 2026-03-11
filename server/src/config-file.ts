import fs from "node:fs";
import { aicompanyConfigSchema, type Ai CompanyConfig } from "@aicompany/shared";
import { resolveAi CompanyConfigPath } from "./paths.js";

export function readConfigFile(): Ai CompanyConfig | null {
  const configPath = resolveAi CompanyConfigPath();

  if (!fs.existsSync(configPath)) return null;

  try {
    const raw = JSON.parse(fs.readFileSync(configPath, "utf-8"));
    return aicompanyConfigSchema.parse(raw);
  } catch {
    return null;
  }
}
