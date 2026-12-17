// 서버 비밀값 읽기. Cloudflare Worker 에서는 바인딩(env)에서, 로컬 next start 에서는 process.env 에서 읽는다.
let cfEnv: Record<string, unknown> = {};
try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  cfEnv = require("cloudflare:workers").env || {};
} catch {
  cfEnv = {};
}

export function serverEnv(name: string): string | undefined {
  const v = cfEnv[name];
  if (typeof v === "string" && v) return v;
  return process.env[name] || undefined;
}
