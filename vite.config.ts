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

// adbles.com 운영 배포(Cloudflare Worker "adbles-com", psaksg 계정): ADBLES_DEPLOY=1 로 빌드한다.
// 예약 작업 없이 띄운다. 챗봇 답변 D1(CHATBOT_DB)은 아래 database_id를 실제 값으로 채운 뒤에만 붙는다
// (자리표시자 그대로 배포하면 실패하므로, D1 생성·표 적용(db/chatbot-d1.sql)은 안티코가 배포 전에 한다).
// 비밀값은 wrangler secret 으로 넣는다: ANTHROPIC_API_KEY, GEMINI_API_KEY, SMTP_USER, SMTP_PASSWORD
// 배포: $env:XDG_CONFIG_HOME='C:\Users\sgk76\.cf-adbles' 후 wrangler deploy -c dist\server\wrangler.json
const adblesDeployConfig = {
  name: "adbles-com",
  main: "./worker/index.ts",
  compatibility_date: "2026-05-01",
  compatibility_flags: ["nodejs_compat"],
  observability: { enabled: true },
  // TODO(안티코): D1 생성 후 database_id를 실제 값으로 교체. 그 전에는 이 블록을 빼고 배포하면
  // 챗봇은 코드 기본값으로 답한다(라이브 답변 무변경).
  d1_databases: [
    {
      binding: "CHATBOT_DB",
      database_name: "adbles-chatbot",
      database_id: "00000000-0000-4000-8000-000000000000",
    },
  ],
  routes: [
    { pattern: "adbles.com", custom_domain: true },
    { pattern: "www.adbles.com", custom_domain: true },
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
