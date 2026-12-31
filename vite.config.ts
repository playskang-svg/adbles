import vinext from "vinext";
import { defineConfig } from "vite";
import hostingConfig from "./.openai/hosting.json";
import { sites } from "./build/sites-vite-plugin";

const SITE_CREATOR_PLACEHOLDER_DATABASE_ID =
  "00000000-0000-4000-8000-000000000000";

const { d1, r2 } = hostingConfig;

// macOS Seatbelt blocks FSEvents, so Codex previews need polling for HMR.
const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === "seatbelt";

const localBindingConfig = {
  main: "./worker/index.ts",
  compatibility_flags: ["nodejs_compat"],
  triggers: { crons: ["*/30 * * * *"] },
  d1_databases: d1
    ? [
        {
          binding: d1,
          database_name: "site-creator-d1",
          database_id: SITE_CREATOR_PLACEHOLDER_DATABASE_ID,
        },
      ]
    : [],
  r2_buckets: r2
    ? [
        {
          binding: r2,
          bucket_name: "site-creator-r2",
        },
      ]
    : [],
};

// adbles.com 운영 배포(Cloudflare Worker "adbles-com", playskang 계정 46e32ce3c5a1842cb57082e1abaf8a05): ADBLES_DEPLOY=1 로 빌드한다.
// D1·예약 작업 없이 띄운다(DB 기능은 바인딩이 없으면 꺼진 상태). 2026-12-17 Vercel 에서 이전 완료.
// 비밀값은 wrangler secret 으로 넣는다: ANTHROPIC_API_KEY, GEMINI_API_KEY, SMTP_USER, SMTP_PASSWORD
// 배포: $env:CLOUDFLARE_ACCOUNT_ID='46e32ce3c5a1842cb57082e1abaf8a05' 후 wrangler deploy -c dist\server\wrangler.json
const adblesDeployConfig = {
  name: "adbles-com",
  main: "./worker/index.ts",
  compatibility_date: "2026-05-01",
  compatibility_flags: ["nodejs_compat"],
  observability: { enabled: true },
  assets: { run_worker_first: ["/robots.txt"] },
  routes: [
    { pattern: "adbles.com", custom_domain: true },
    { pattern: "www.adbles.com", custom_domain: true },
    { pattern: "work.adbles.com", custom_domain: true },
    { pattern: "interior.adbles.com", custom_domain: true },
    { pattern: "move.adbles.com", custom_domain: true },
  ],
};
const isAdblesDeploy = process.env.ADBLES_DEPLOY === "1";

export default defineConfig(async () => {
  // Keep Wrangler and Miniflare state project-local. These are non-secret tool
  // settings; application environment belongs in ignored `.env*` files.
  process.env.WRANGLER_WRITE_LOGS ??= "false";
  process.env.WRANGLER_LOG_PATH ??= ".wrangler/logs";
  process.env.MINIFLARE_REGISTRY_PATH ??= ".wrangler/registry";

  // Wrangler snapshots its log path while the Cloudflare plugin is imported.
  const { cloudflare } = await import("@cloudflare/vite-plugin");

  return {
    server: isCodexSeatbeltSandbox
      ? { watch: { useFsEvents: false, usePolling: true } }
      : undefined,
    plugins: [
      vinext(),
      sites(),
      cloudflare({
        viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] },
        config: isAdblesDeploy ? adblesDeployConfig : localBindingConfig,
      }),
    ],
  };
});
