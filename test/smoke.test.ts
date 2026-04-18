import { describe, test, expect } from "bun:test";
import { parseCliArgs, stubResult } from "../src/index";
import { agentsForMode } from "../src/types";

describe("maw learn — scaffold", () => {
  test("parseCliArgs: default mode, positional target", () => {
    const r = parseCliArgs(["owner/repo"]);
    expect(r.mode).toBe("default");
    expect(r.target).toBe("owner/repo");
    expect(r.init).toBe(false);
  });

  test("parseCliArgs: --fast", () => {
    const r = parseCliArgs(["--fast", "https://github.com/o/r"]);
    expect(r.mode).toBe("fast");
    expect(r.target).toBe("https://github.com/o/r");
  });

  test("parseCliArgs: --deep", () => {
    const r = parseCliArgs(["--deep", "some-slug"]);
    expect(r.mode).toBe("deep");
    expect(r.target).toBe("some-slug");
  });

  test("parseCliArgs: --init (no target required)", () => {
    const r = parseCliArgs(["--init"]);
    expect(r.init).toBe(true);
    expect(r.target).toBe("");
  });

  test("agentsForMode: fast=1, default=3, deep=5", () => {
    expect(agentsForMode("fast")).toBe(1);
    expect(agentsForMode("default")).toBe(3);
    expect(agentsForMode("deep")).toBe(5);
  });

  test("stubResult: returns ok with not-yet-implemented notice", () => {
    const r = stubResult({ target: "owner/repo", mode: "default" });
    expect(r.ok).toBe(true);
    expect(r.mode).toBe("default");
    expect(r.output).toContain("not-yet-implemented");
    expect(r.output).toContain("3 agents");
    expect(r.output).toContain("owner/repo");
  });

  test("stubResult: --fast advertises 1 agent", () => {
    const r = stubResult({ target: "x", mode: "fast" });
    expect(r.output).toContain("1 agent");
    expect(r.output).not.toContain("1 agents");
  });
});
