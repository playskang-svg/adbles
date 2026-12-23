// 챗봇 '연락처 남기기' 접수 메일을 회사 메일 서버(mail.adbles.com, SMTP 465, 처음부터 TLS)로 보낸다.
// 비밀값(Cloudflare secret): SMTP_USER, SMTP_PASSWORD   선택: SMTP_HOST(기본 mail.adbles.com), CHAT_LEAD_TO(기본 contact@adbles.com,adbleseddy@muse.ai, 쉼표로 여러 명)
import tls from "node:tls";
import { randomUUID } from "node:crypto";
import { serverEnv } from "./server-env";

const b64 = (s: string) => Buffer.from(s, "utf8").toString("base64");
const wrap = (s: string) => s.replace(/.{1,76}/g, "$&\r\n");
const encHeader = (s: string) => `=?UTF-8?B?${b64(s)}?=`;

export function mailReady() {
  return Boolean(serverEnv("SMTP_USER") && serverEnv("SMTP_PASSWORD"));
}

export function leadRecipients() {
  return (serverEnv("CHAT_LEAD_TO") || "contact@adbles.com,adbleseddy@muse.ai").split(",").map((s) => s.trim()).filter(Boolean);
}

function buildMessage(o: { from: string; fromName: string; to: string[]; replyTo?: string; subject: string; text: string; html: string }) {
  const boundary = `adb_${randomUUID().replace(/-/g, "")}`;
  const domain = o.from.split("@")[1] || "adbles.com";
  return [
    `From: ${encHeader(o.fromName)} <${o.from}>`,
    `To: ${o.to.map((t) => `<${t}>`).join(", ")}`,
    ...(o.replyTo ? [`Reply-To: <${o.replyTo}>`] : []),
    `Subject: ${encHeader(o.subject)}`,
    `Date: ${new Date().toUTCString().replace("GMT", "+0000")}`,
    `Message-ID: <${randomUUID()}@${domain}>`,
    "MIME-Version: 1.0",
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    "",
    `--${boundary}`,
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    wrap(b64(o.text)),
    `--${boundary}`,
    "Content-Type: text/html; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    wrap(b64(o.html)),
    `--${boundary}--`,
    "",
  ].join("\r\n");
}

// 아주 작은 SMTP 대화(EHLO → AUTH PLAIN → MAIL FROM → RCPT TO → DATA → QUIT)
function smtpSend(host: string, user: string, pass: string, from: string, to: string[], raw: string) {
  return new Promise<void>((resolve, reject) => {
    const sock = tls.connect({ host, port: 465, servername: host });
    const steps: { cmd: string | null; ok: number[] }[] = [
      { cmd: null, ok: [220] },
      { cmd: "EHLO adbles.com", ok: [250] },
      { cmd: `AUTH PLAIN ${Buffer.from(`\u0000${user}\u0000${pass}`).toString("base64")}`, ok: [235] },
      { cmd: `MAIL FROM:<${from}>`, ok: [250] },
      ...to.map((t) => ({ cmd: `RCPT TO:<${t}>`, ok: [250, 251] })),
      { cmd: "DATA", ok: [354] },
      { cmd: `${raw.replace(/\r\n\./g, "\r\n..")}\r\n.`, ok: [250] },
      { cmd: "QUIT", ok: [221] },
    ];
    let i = 0;
    let buf = "";
    let done = false;
    const finish = (err?: Error) => {
      if (done) return;
      done = true;
      sock.destroy();
      if (err) reject(err);
      else resolve();
    };
    sock.setTimeout(20_000, () => finish(new Error("메일 서버 응답 시간 초과")));
    sock.on("error", (e) => finish(e));
    sock.on("data", (chunk) => {
      buf += chunk.toString("utf8");
      if (!buf.endsWith("\r\n")) return;
      const lines = buf.trim().split("\r\n");
      const last = lines[lines.length - 1];
      if (last[3] === "-") return; // 여러 줄 응답이 아직 이어짐
      buf = "";
      const code = Number(last.slice(0, 3));
      if (!steps[i].ok.includes(code)) return finish(new Error(`SMTP ${code} ${last.slice(4, 120)}`));
      i += 1;
      if (i >= steps.length) return finish();
      sock.write(`${steps[i].cmd}\r\n`);
      if (steps[i].cmd === "QUIT") setTimeout(() => finish(), 3000);
    });
  });
}

export async function sendLeadMail(o: { subject: string; text: string; html: string; replyTo?: string }) {
  const user = serverEnv("SMTP_USER") as string;
  const pass = serverEnv("SMTP_PASSWORD") as string;
  const host = serverEnv("SMTP_HOST") || "mail.adbles.com";
  const to = leadRecipients();
  const raw = buildMessage({ from: user, fromName: "애드블스 Ai애디", to, replyTo: o.replyTo, subject: o.subject, text: o.text, html: o.html });
  await smtpSend(host, user, pass, user, to, raw);
}
