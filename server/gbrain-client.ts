import { execSync } from "child_process";
import { readFileSync } from "fs";
import { join } from "path";

const GBRAIN_HOME = "/Users/subrahmanyam/Documents/personal/memory-mesh/ai-pm/.gbrain-data";

function getEnvString(): string {
  const envFile = join(import.meta.dir, "..", ".env");
  let zeKey = "";
  try {
    const raw = readFileSync(envFile, "utf-8");
    for (const line of raw.split("\n")) {
      if (line.startsWith("ZEROENTROPY_API_KEY=")) {
        zeKey = line.split("=")[1].trim();
      }
    }
  } catch {}
  return `GBRAIN_HOME=${GBRAIN_HOME} ZEROENTROPY_API_KEY=${zeKey} PATH=${process.env.HOME}/.bun/bin:${process.env.PATH}`;
}

export interface GBrainSearchResult {
  score: number;
  slug: string;
  excerpt: string;
}

export function gbrainSearch(query: string, limit: number = 10): GBrainSearchResult[] {
  try {
    const env = getEnvString();
    const raw = execSync(
      `${env} gbrain search "${query.replace(/"/g, '\\"')}" 2>/dev/null`,
      { encoding: "utf-8", timeout: 10000 }
    );

    const results: GBrainSearchResult[] = [];
    const lines = raw.split("\n").filter(Boolean);
    for (const line of lines.slice(0, limit)) {
      const match = line.match(/^\[([0-9.]+)\]\s+(\S+)\s+--\s+(.*)$/);
      if (match) {
        results.push({
          score: parseFloat(match[1]),
          slug: match[2],
          excerpt: match[3].slice(0, 200),
        });
      }
    }
    return results;
  } catch {
    return [];
  }
}

export function gbrainQuery(question: string, limit: number = 10): GBrainSearchResult[] {
  try {
    const env = getEnvString();
    const raw = execSync(
      `${env} gbrain query "${question.replace(/"/g, '\\"')}" --no-expand 2>/dev/null`,
      { encoding: "utf-8", timeout: 30000 }
    );

    const results: GBrainSearchResult[] = [];
    const lines = raw.split("\n").filter(Boolean);
    for (const line of lines.slice(0, limit)) {
      const match = line.match(/^\[([0-9.]+)\]\s+(\S+)\s+--\s+(.*)$/);
      if (match) {
        results.push({
          score: parseFloat(match[1]),
          slug: match[2],
          excerpt: match[3].slice(0, 200),
        });
      }
    }
    return results;
  } catch {
    return [];
  }
}

export function gbrainGetPage(slug: string): string | null {
  try {
    const env = getEnvString();
    const raw = execSync(
      `${env} gbrain get ${slug} 2>/dev/null`,
      { encoding: "utf-8", timeout: 10000 }
    );
    return raw;
  } catch {
    return null;
  }
}

export function gbrainStats(): Record<string, number> {
  try {
    const env = getEnvString();
    const raw = execSync(
      `${env} gbrain stats 2>/dev/null`,
      { encoding: "utf-8", timeout: 10000 }
    );
    const stats: Record<string, number> = {};
    for (const line of raw.split("\n")) {
      const match = line.match(/^\s+(\w+):\s+(\d+)/);
      if (match) stats[match[1]] = parseInt(match[2]);
    }
    return stats;
  } catch {
    return {};
  }
}
