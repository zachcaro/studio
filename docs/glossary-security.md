# Security Glossary

What keeps a site from being **hacked or leaking data**. For laws and policies, see `glossary-legal.md`.

**To add a term:** type `/save-to-studio` and the word. It goes in the table it fits, A–Z, or gets a new heading and table if none fits.

## The Big Five (Start Here)

| Rule | Why |
|---|---|
| Keep secrets on the server | Anything sent to the browser can be read by anyone |
| Check permission on the server, every time | Hiding a button does not stop someone calling the code behind it |
| Never trust what a visitor sends | Forms, links and uploads can all carry bad input |
| Update Next.js quickly | [Security fixes are published](https://nextjs.org/blog/december-2026-security-release), so attackers can read them too |
| Turn on two-factor for every account | One stolen password can lose the domain, the code and the site |

**Best default:** build websites without logins or a database, and link to the client's booking tool. You cannot leak data you do not hold.

## Secrets

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| .env.local | The file on your computer holding secrets. It must never go to GitHub. | "Confirm .env.local is ignored by Git and was never committed." |
| API Key | A password one program uses to talk to another. | "Use this API key only on the server." |
| Environment Variable | A setting kept outside the code. | "Move this key to an environment variable and add its name to .env.example." |
| Least Privilege | Giving each key or person only the access they need. | "Make this key able to send email and nothing else." |
| NEXT_PUBLIC_ | A prefix that [puts a setting into the browser code](https://nextjs.org/docs/app/guides/environment-variables), where anyone can read it. | "Check that nothing starting with NEXT_PUBLIC_ is secret." |
| Rotate a Key | Cancel the old key and make a new one. Deleting it from the code is not enough, because Git keeps history. | "This key was committed. Walk me through rotating it." |

## Logins and Private Data

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Admin Route | A page only staff should reach, such as `/admin`. | "Check the user's role on the server for every admin page and action." |
| Authentication | Proving who you are. | "Use a trusted login service. Do not build password storage." |
| Authorization | What you may do once you are in. | "Recheck authorization inside every server action." |
| Broken Access Control | People reaching things they should not. It is [number one on the OWASP list](https://top10.owasp.org/2025/). | "Try each private action as a logged-out user and as the wrong user." |
| IDOR (Insecure Direct Object Reference) | Changing a number in the address to see someone else's record. Owning your data means checking the record is yours. | "Before returning a booking, check it belongs to this user." |
| Row Level Security (RLS) | Database rules for who can see each row. | "Turn on RLS for every table and show me the rule for each." |
| Session | How the site remembers you are signed in. | "Keep the session in a secure, HTTP-only cookie." |
| Two-Factor Authentication (2FA) | A second proof after the password. | "List every account for this site that needs 2FA." |

## Forms and Input

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| CSRF | Another site tricking your browser into sending a request while you are signed in. | "Check that custom route handlers reject requests from other sites." |
| Honeypot | A hidden field only bots fill in. | "Add a honeypot field to the contact form." |
| Injection | Input that gets run as a command, such as SQL injection. | "Use parameterized queries. Never build SQL from text." |
| Rate Limit | A cap on how often someone can do something. | "Limit the contact form to a few sends per person each hour." |
| Sanitize | Cleaning risky input before showing it. | "Sanitize any HTML that did not come from our own code." |
| Server Action | A Next.js function that runs on the server. [Anyone can call it directly](https://nextjs.org/docs/app/guides/data-security), not only your form. | "Treat every server action as a public door: validate, authorize, then act." |
| Validate | Checking input is the right type and size. | "Validate on the server too. Browser checks can be skipped." |
| XSS (Cross-Site Scripting) | Someone else's code running on your page. | "Find every dangerouslySetInnerHTML and prove its content is safe." |

## The Site and Its Parts

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Backup | A copy you have tested restoring. | "Show me how to restore yesterday's version." |
| CSP (Content Security Policy) | A list of what may load on a page. The strictest kind [stops pages from being static](https://nextjs.org/docs/app/guides/content-security-policy), which can slow a simple site. | "Set frame-ancestors for now. Suggest a stricter CSP only if we add logins." |
| Dependency | Code from someone else that your site uses. | "Do we need this package? Who maintains it?" |
| HTTPS | The encrypted connection behind the padlock. | "Redirect all traffic to HTTPS." |
| npm audit | A check for known problems in packages. | "Run npm audit and explain only what affects the live site." |
| OWASP Top 10 | A respected [list of the biggest web security risks](https://top10.owasp.org/2025/). | "Review this feature against the OWASP Top 10." |
| Patch | An update that fixes a problem. | "Is there a security release for our Next.js version?" |
| Security Headers | Instructions telling the browser to be stricter. | "Check the security headers on the live site." |
| Supply Chain Attack | Attacking you through a package you install. | "Check the exact package name and its history before installing." |

Run `/safety-audit security` to check a real site.
