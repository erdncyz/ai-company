import os from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  describeLocalInstancePaths,
  expandHomePrefix,
  resolveAi CompanyHomeDir,
  resolveAi CompanyInstanceId,
} from "../config/home.js";

const ORIGINAL_ENV = { ...process.env };

describe("home path resolution", () => {
  afterEach(() => {
    process.env = { ...ORIGINAL_ENV };
  });

  it("defaults to ~/.aicompany and default instance", () => {
    delete process.env.AICOMPANY_HOME;
    delete process.env.AICOMPANY_INSTANCE_ID;

    const paths = describeLocalInstancePaths();
    expect(paths.homeDir).toBe(path.resolve(os.homedir(), ".aicompany"));
    expect(paths.instanceId).toBe("default");
    expect(paths.configPath).toBe(path.resolve(os.homedir(), ".aicompany", "instances", "default", "config.json"));
  });

  it("supports AICOMPANY_HOME and explicit instance ids", () => {
    process.env.AICOMPANY_HOME = "~/aicompany-home";

    const home = resolveAi CompanyHomeDir();
    expect(home).toBe(path.resolve(os.homedir(), "aicompany-home"));
    expect(resolveAi CompanyInstanceId("dev_1")).toBe("dev_1");
  });

  it("rejects invalid instance ids", () => {
    expect(() => resolveAi CompanyInstanceId("bad/id")).toThrow(/Invalid instance id/);
  });

  it("expands ~ prefixes", () => {
    expect(expandHomePrefix("~")).toBe(os.homedir());
    expect(expandHomePrefix("~/x/y")).toBe(path.resolve(os.homedir(), "x/y"));
  });
});
