#!/usr/bin/env node
// Checks a running site for launch problems. No packages needed.
// Usage: node check-site.mjs http://localhost:3000 [--max=50]

const args = process.argv.slice(2)
const start = args.find((arg) => !arg.startsWith("--"))
const max = Number(args.find((arg) => arg.startsWith("--max="))?.slice(6) || 50)
if (!start || !URL.canParse(start) || !(max > 0)) {
  console.error("Usage: node check-site.mjs http://localhost:3000 [--max=50]")
  process.exit(2)
}

const { origin } = new URL(start)
const results = []
const add = (level, page, message) => results.push({ level, page, message })

async function get(url) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) })
    return { status: res.status, url: res.url, headers: res.headers, body: await res.text() }
  } catch (error) {
    return { status: 0, url, headers: new Headers(), body: "", error: error.message }
  }
}

const decode = (text) =>
  text.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'")
const tags = (html, name) => html.match(new RegExp(`<${name}(?=[\\s>/])(?:"[^"]*"|'[^']*'|[^'">])*>`, "gi")) ?? []
const attr = (tag, name) => {
  const match = tag.match(new RegExp(`\\s${name}(?:\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+)))?(?=[\\s/>])`, "i"))
  return match ? decode(match[1] ?? match[2] ?? match[3] ?? "") : null
}
const meta = (html, key) => {
  const tag = tags(html, "meta").find((item) => (attr(item, "name") ?? attr(item, "property")) === key)
  return tag ? attr(tag, "content") : null
}

const first = await get(start)
if (first.status !== 200) {
  console.error(`Could not open ${start}: ${first.error ?? first.status}`)
  process.exit(2)
}

// Site-wide files
const robots = await get(`${origin}/robots.txt`)
if (robots.status !== 200) add("WARN", "/robots.txt", "Missing")
else if (/^\s*disallow:\s*\/\s*$/im.test(robots.body)) add("FAIL", "/robots.txt", "Has a rule blocking a whole site; check who it applies to")
const sitemap = await get(`${origin}/sitemap.xml`)
if (sitemap.status !== 200 || !/<(urlset|sitemapindex)/.test(sitemap.body)) add("FAIL", "/sitemap.xml", "Missing or not a sitemap")
const missing = await get(`${origin}/check-site-missing-page`)
if (missing.status !== 404) add("FAIL", "/check-site-missing-page", `Missing pages should return 404, got ${missing.status}`)

// Pages: start here, follow internal links and the sitemap
const clean = (url) => { const next = new URL(url); next.hash = ""; next.search = ""; return next.href }
const queue = [clean(start)]
for (const [, loc] of sitemap.body.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)) {
  if (URL.canParse(loc)) queue.push(clean(origin + new URL(loc).pathname))
}
const seen = new Set()
const titles = new Map()
const descriptions = new Map()
let schema = 0

while (queue.length && seen.size < max) {
  const url = queue.shift()
  if (seen.has(url)) continue
  seen.add(url)
  const path = new URL(url).pathname
  const res = await get(url)
  if (res.status !== 200) { add("FAIL", path, `Broken: ${res.error ?? res.status}`); continue }
  if (new URL(res.url).origin !== origin) continue
  if (!res.headers.get("content-type")?.includes("text/html")) continue

  const raw = res.body.replace(/<!--[\s\S]*?-->/g, "")
  for (const [, open, json] of raw.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (!/application\/ld\+json/i.test(open)) continue
    schema += 1
    try { JSON.parse(json) } catch { add("FAIL", path, "Structured data is not valid JSON") }
  }
  const html = raw.replace(/<(script|style|svg|template)\b[\s\S]*?<\/\1>/gi, "")

  const title = decode(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1].trim() ?? "")
  const description = meta(html, "description")?.trim()
  if (!title) add("FAIL", path, "No title")
  else if (titles.has(title)) add("FAIL", path, `Same title as ${titles.get(title)}`)
  else titles.set(title, path)
  if (!description) add("FAIL", path, "No description")
  else if (descriptions.has(description)) add("WARN", path, `Same description as ${descriptions.get(description)}`)
  else descriptions.set(description, path)

  if (/noindex/i.test(`${meta(html, "robots")} ${meta(html, "googlebot")} ${res.headers.get("x-robots-tag")}`)) add("FAIL", path, "Hidden from search (noindex)")
  const canonical = tags(html, "link").find((tag) => attr(tag, "rel") === "canonical")
  if (!canonical) add("WARN", path, "No canonical URL")
  if (!meta(html, "og:image")) add("WARN", path, "No share image")
  if (!attr(tags(html, "html")[0] ?? "", "lang")) add("FAIL", path, "No page language")
  if (!meta(html, "viewport")) add("FAIL", path, "No mobile viewport")
  const headings = tags(html, "h1").length
  if (headings !== 1) add("WARN", path, `${headings} main headings (h1); use one`)
  const noAlt = tags(html, "img").filter((tag) => attr(tag, "alt") === null).length
  if (noAlt) add("FAIL", path, `${noAlt} image(s) with no alt attribute`)

  for (const tag of tags(html, "a")) {
    const href = attr(tag, "href")
    if (!href || !URL.canParse(href, res.url)) continue
    const next = new URL(href, res.url)
    if (next.origin === origin) queue.push(clean(next.href))
  }
}
if (!schema) add("WARN", "Site", "No structured data found")
const left = new Set(queue.filter((url) => !seen.has(url))).size
if (left) add("WARN", "Site", `Stopped at ${max} pages with ${left} left; raise --max`)

results.sort((a, b) => a.level.localeCompare(b.level) || a.page.localeCompare(b.page))
for (const { level, page, message } of results) console.log(`${level}  ${page}  ${message}`)
const fails = results.filter((item) => item.level === "FAIL").length
console.log(`\n${seen.size} page(s) checked: ${fails} to fix, ${results.length - fails} to review.`)
process.exitCode = fails ? 1 : 0
