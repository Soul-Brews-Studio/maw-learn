/**
 * maw learn — explore a codebase with parallel Haiku agents.
 *
 * This is the scaffold. Argument parsing and the stub response shape are
 * wired up; the real clone / symlink / agent-spawn logic lands in follow-up
 * PRs (see https://github.com/Soul-Brews-Studio/maw-js/issues/520).
 */
import { definePlugin } from "maw/sdk";
import type { LearnRequest, LearnResult, LearnMode } from "./types";
import { agentsForMode } from "./types";

const VERSION = "0.1.0";
const NOT_IMPL = "learn not-yet-implemented";

export function parseCliArgs(args: string[]): LearnRequest {
  let mode: LearnMode = "default";
  let init = false;
  let target = "";
  for (const a of args) {
    if (a === "--fast") mode = "fast";
    else if (a === "--deep") mode = "deep";
    else if (a === "--init") init = true;
    else if (!a.startsWith("--") && !target) target = a;
  }
  return { target, mode, init };
}

export function stubResult(req: LearnRequest): LearnResult {
  const mode = req.mode ?? "default";
  const n = agentsForMode(mode);
  const hint = req.init
    ? "--init (restore symlinks)"
    : req.target
      ? `target=${req.target}`
      : "no target";
  return {
    ok: true,
    mode,
    output:
      `maw learn v${VERSION} — ${NOT_IMPL}\n` +
      `  mode:    ${mode} (${n} agent${n === 1 ? "" : "s"})\n` +
      `  request: ${hint}\n` +
      `  note:    real impl ships in follow-up PRs (refs Soul-Brews-Studio/maw-js#520)`,
  };
}

export default definePlugin({
  name: "learn",

  async handler(ctx) {
    try {
      let req: LearnRequest;
      if (ctx.source === "cli") {
        req = parseCliArgs((ctx.args as string[]) ?? []);
      } else if (ctx.source === "api" || ctx.source === "peer") {
        const body = (ctx.args ?? {}) as Partial<LearnRequest>;
        req = {
          target: String(body.target ?? ""),
          mode: (body.mode as LearnMode) ?? "default",
          init: Boolean(body.init),
        };
      } else {
        return { ok: false, error: `unsupported source: ${String((ctx as { source: unknown }).source)}` };
      }

      const result = stubResult(req);
      if (ctx.source === "api" || ctx.source === "peer") {
        return { ok: true, output: JSON.stringify(result) };
      }
      return { ok: true, output: result.output };
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      return { ok: false, error: msg };
    }
  },
});
