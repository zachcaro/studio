#!/usr/bin/env node
// Looks for common security and privacy mistakes. No packages needed. Never prints a secret.
// Usage, from the site's root: node check-safety.mjs [http://localhost:3000]
import { execFileSync } from "node:child_process"
import { existsSync, readFileSync, statSync } from "node:fs"

const start = process.argv[2]
if (start && !URL.canParse(start)) {
  console.error("Usage: node check-safety.mjs [http://localhost:3000]")
  process.exit(2)
}
const results = []
const add = (level, place, message) => {
  if (!results.some((item) => item.place === place && item.message === message)) results.push({ level, place, message })
}

// Written to work in both JavaScript and Git
const secrets = [
  ["AWS key", "AKIA[0-9A-Z]{16}"],
  ["Anthropic or OpenAI key", "sk-(ant-|proj-)[A-Za-z0-9_-]{20,}"],
  ["Database address with a password", "(postgres(ql)?|mysql|mongodb(\\+srv)?)://[^:/ \"'<>]+:[^@ \"'<>]{6,}@"],
  ["GitHub token", "(gh[pousr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{50,})"],
  ["Private key", "-----BEGIN [A-Z ]*PRIVATE KEY-----"],
  ["Resend key", "re_[A-Za-z0-9]{8}_[A-Za-z0-9]{20,}"],
  ["SendGrid key", "SG\\.[A-Za-z0-9_-]{20,}\\.[A-Za-z0-9_-]{20,}"],
  ["Slack token", "xox[abprs]-[A-Za-z0-9-]{20,}"],
  ["Stripe secret key", "(sk|rk)_live_[A-Za-z0-9]{20,}"],
  ["Stripe webhook secret", "whsec_[A-Za-z0-9]{24,}"],
  ["Supabase secret key", "sb_secret_[A-Za-z0-9_-]{20,}"],
]
const findSecrets = (text) => secrets.filter(([, pattern]) => new RegExp(pattern).test(text)).map(([name]) => name)
const git = (...args) => execFileSync("git", args, { encoding: "utf8", maxBuffer: 1e9, stdio: ["ignore", "pipe", "ignore"] })

// 1. The code and its history
let files = []
try {
  files = git("ls-files", "-co", "--exclude-standard", "-z").split("\0").filter(Boolean)
} catch {
  add("WARN", "Code", "Not a Git repo, so the code and history were not checked")
}
const isEnv = (file) => /(^|\/)\.env(\.|$)/.test(file) && !/\.(example|sample|template)$/.test(file)
const own = (file) => !/^\.(claude|impeccable)\/|package-lock\.json$/.test(file)
for (const file of files) {
  if (isEnv(file)) add("FAIL", file, "Secrets file is not ignored by Git")
  if (!existsSync(file) || statSync(file).size > 2e6) continue
  const text = readFileSync(file, "utf8")
  for (const name of findSecrets(text)) add("FAIL", file, `${name} in the code. Rotate it, then remove it`)
  if (!own(file) || !/\.(jsx?|tsx?|mjs|cjs)$/.test(file)) continue
  const bad = text.match(/NEXT_PUBLIC_[A-Z0-9_]*(SECRET|PRIVATE|PASSWORD|SERVICE_ROLE)[A-Z0-9_]*/)
  if (bad) add("FAIL", file, `${bad[0]} sounds secret but is sent to every visitor`)
  if (/dangerouslySetInnerHTML/.test(text) && !/application\/ld\+json/.test(text)) add("WARN", file, "Puts raw HTML on the page. Confirm it never includes visitor text")
  if (/^\s*["']use server["']/m.test(text)) add("WARN", file, "Server action: anyone can call it. Confirm it validates and checks permission")
  if (/(^|\/)route\.[jt]s$/.test(file)) add("WARN", file, "Public endpoint. Confirm it validates and checks permission")
  if (/<(Checkbox|Switch|input)\b[^>]*\sdefaultChecked(?!=\{false\})/.test(text)) add("WARN", file, "A box or switch starts turned on. Never do this for consent")
}
if (files.length) {
  try {
    const old = git("log", "--all", "--format=", "--name-only", "--diff-filter=A").split("\n").filter(isEnv)
    for (const file of new Set(old)) add("FAIL", file, "Was committed in the past. Rotate every key it held")
    for (const [name, pattern] of secrets) {
      const hits = git("log", "--all", "--format=%h", "-E", `-G${pattern}`).split("\n").filter(Boolean)
      if (hits.length) add("FAIL", `Git history ${hits.at(-1)}`, `${name} was committed. Rotate it`)
    }
  } catch {
    add("WARN", "Git history", "Could not be checked")
  }
}

// 2. The running site
const trackers = [
  ["Google Analytics or Tag Manager", /googletagmanager\.com|google-analytics\.com/],
  ["Hotjar", /static\.hotjar\.com/],
  ["Intercom", /widget\.intercom\.io/],
  ["Meta Pixel", /connect\.facebook\.net/],
  ["Microsoft Clarity", /clarity\.ms/],
  ["Tawk chat", /embed\.tawk\.to/],
  ["TikTok Pixel", /analytics\.tiktok\.com/],
]
const get = async (url, redirect = "follow") => {
  try {
    const res = await fetch(url, { redirect, signal: AbortSignal.timeout(15000) })
    return { status: res.status, headers: res.headers, url: res.url, body: await res.text() }
  } catch (error) {
    return { status: 0, headers: new Headers(), url, body: "", error: error.message }
  }
}

let pages = 0
if (start) {
  const { origin, hostname, protocol } = new URL(start)
  const local = ["localhost", "127.0.0.1"].includes(hostname)
  const first = await get(start)
  if (first.status !== 200) {
    console.error(`Could not open ${start}: ${first.error ?? first.status}`)
    process.exit(2)
  }

  const head = first.headers
  if (head.get("x-content-type-options") !== "nosniff") add("WARN", "Headers", "X-Content-Type-Options is missing")
  if (!head.get("referrer-policy")) add("WARN", "Headers", "Referrer-Policy is missing")
  if (!head.get("x-frame-options") && !/frame-ancestors/.test(head.get("content-security-policy") ?? "")) add("WARN", "Headers", "Other sites can put this one in a frame")
  if (!local) {
    if (protocol !== "https:") add("FAIL", "HTTPS", "The address does not use HTTPS")
    else {
      if (!head.get("strict-transport-security")) add("WARN", "Headers", "Strict-Transport-Security is missing")
      const plain = await get(origin.replace("https:", "http:"), "manual")
      if (plain.status && !plain.headers.get("location")?.startsWith("https:")) add("FAIL", "HTTPS", "The http address does not redirect to https")
    }
  }
  for (const [path, sign] of [["/.env", /^[A-Z_]+=/m], ["/.env.local", /^[A-Z_]+=/m], ["/.git/config", /\[core\]/]]) {
    const res = await get(origin + path)
    if (res.status === 200 && !/<html/i.test(res.body) && sign.test(res.body)) add("FAIL", path, "Private file is public")
  }

  const clean = (url) => { const next = new URL(url); next.hash = ""; next.search = ""; return next.href }
  const queue = [clean(start)]
  const sitemap = await get(`${origin}/sitemap.xml`)
  for (const [, loc] of sitemap.body.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)) if (URL.canParse(loc)) queue.push(clean(origin + new URL(loc).pathname))
  const seen = new Set()
  const scripts = new Set()
  while (queue.length && seen.size < 50) {
    const url = queue.shift()
    if (seen.has(url)) continue
    seen.add(url)
    const res = await get(url)
    if (res.status !== 200 || new URL(res.url).origin !== origin || !res.headers.get("content-type")?.includes("text/html")) continue
    pages += 1
    const path = new URL(url).pathname
    const html = res.body

    for (const cookie of res.headers.getSetCookie()) add("WARN", path, `Sets the cookie "${cookie.split("=")[0]}" before any choice. Confirm it is needed`)
    for (const [name, pattern] of trackers) if (pattern.test(html)) add("WARN", path, `${name} is in the page. Confirm it waits for consent`)
    for (const name of findSecrets(html)) add("FAIL", path, `${name} is visible in the page. Rotate it`)
    for (const [, tag, src] of html.matchAll(/<(script|iframe)\b[^>]*?\ssrc="([^"]+)"/gi)) {
      if (!URL.canParse(src, url)) continue
      const from = new URL(src, url)
      if (from.origin !== origin) add("WARN", path, `Loads a third-party ${tag.toLowerCase()} from ${from.hostname}. Include it in the privacy policy or remove it`)
      else if (tag.toLowerCase() === "script") scripts.add(from.href)
    }
    if ([...html.matchAll(/<input\b[^>]*>/gi)].some(([tag]) => /type="checkbox"/i.test(tag) && /\schecked(=|\s|\/|>)/i.test(tag)) || /role="checkbox"[^>]*aria-checked="true"|aria-checked="true"[^>]*role="checkbox"/i.test(html)) add("WARN", path, "A checkbox starts ticked. Never do this for consent")
    const links = [...html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/gi)].map(([, href]) => href.replaceAll("&amp;", "&"))
    if (/<(form|textarea)\b|type="(email|tel)"/i.test(html) && !links.some((href) => /privacy/i.test(href))) add("FAIL", path, "Has a form but no link to a privacy policy")
    for (const href of links) if (URL.canParse(href, url) && new URL(href, url).origin === origin) queue.push(clean(new URL(href, url)))
  }
  if (queue.some((url) => !seen.has(url))) add("WARN", "Site", "Stopped at 50 pages")
  for (const url of scripts) for (const name of findSecrets((await get(url)).body)) add("FAIL", new URL(url).pathname, `${name} is in the browser code. Rotate it`)
}

results.sort((a, b) => a.level.localeCompare(b.level) || a.place.localeCompare(b.place))
for (const { level, place, message } of results) console.log(`${level}  ${place}  ${message}`)
const fails = results.filter((item) => item.level === "FAIL").length
console.log(`\n${files.length} file(s) and ${pages} page(s) checked: ${fails} to fix, ${results.length - fails} to review.`)
if (!start) console.log("Add the site's address to check the running site too.")
process.exitCode = fails ? 1 : 0
