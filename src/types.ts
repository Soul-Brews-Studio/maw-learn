/**
 * Contract for the `maw learn` plugin.
 *
 * A LearnRequest points at a codebase (URL, slug, or repo path) and picks a
 * depth mode. A LearnResult reports where docs landed and which agents ran.
 */

export type LearnMode = "fast" | "default" | "deep";

export interface LearnRequest {
  /** URL (https://...), owner/repo, slug from ψ/memory/slugs.yaml, or local path. */
  target: string;
  /** Depth mode. Defaults to "default" (3 agents). */
  mode?: LearnMode;
  /** Restore origin symlinks from .origins manifest (ignores `target`). */
  init?: boolean;
}

export interface LearnDoc {
  /** Absolute path to the generated doc. */
  path: string;
  /** Which agent produced it (e.g. "ARCHITECTURE", "CODE-SNIPPETS"). */
  kind: string;
}

export interface LearnResult {
  ok: boolean;
  /** Error message if ok=false. */
  error?: string;
  /** Mode that was actually used. */
  mode?: LearnMode;
  /** `<owner>/<repo>` slug resolved from the target. */
  slug?: string;
  /** Root under $MAW_VAULT_ROOT/learn/ where this session's docs live. */
  docsDir?: string;
  /** Date folder (YYYY-MM-DD) for this run. */
  today?: string;
  /** Time prefix (HHMM) for this run. */
  timePrefix?: string;
  /** Docs produced by the agents. */
  docs?: LearnDoc[];
  /** Human-readable summary (used by CLI surface). */
  output?: string;
}

export function agentsForMode(mode: LearnMode): number {
  if (mode === "fast") return 1;
  if (mode === "deep") return 5;
  return 3;
}
