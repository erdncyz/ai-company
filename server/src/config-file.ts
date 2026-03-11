import fs from "node:fs";
import { aicompanyConfigSchema, type AiCompanyConfig } from "@aicompany/shared";
import { resolveAiCompanyConfigPath } from "./paths.js";

export function readConfigFile(): AiCompanyConfig | null {
  const configPath = resolveAiCompanyConfigPath();

  if (!fs.existsSync(configPath)) return null;

  try {
    const raw = JSON.parse(fs.readFileSync(configPath, "utf-8"));
    return aicompanyConfigSchema.parse(raw);
  } catch {
    return null;
  }
}
