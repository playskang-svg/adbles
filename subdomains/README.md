# adbles 하위 도메인 이전 워커 (psaksg Cloudflare 계정 f9e7f4b4...)
- web.adbles.com → m.bizhelp.kr 원본을 그대로 보여 줌 (web/)
- auto.adbles.com → on.bizhelp.kr 원본을 그대로 보여 줌 (auto/)
배포: $env:XDG_CONFIG_HOME='C:\Users\sgk76\.cf-adbles'; npx wrangler@4 deploy (각 폴더에서). 원본 코드는 proxy/worker.js, 고치면 두 폴더에 복사.
