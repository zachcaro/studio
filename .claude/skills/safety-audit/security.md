# Security Checklist

Guides: https://nextjs.org/docs/app/guides/data-security and https://top10.owasp.org/2025/

## Every Site

- **Secrets:** none in code, Git history or browser files. `NEXT_PUBLIC_` values are public by design. If a secret was ever committed, rotate it first, then clean up.
- **Updates:** compare the installed Next.js version with the latest security release at https://nextjs.org/blog. Commit the lockfile.
- **Headers:** `nosniff`, a referrer policy, and `frame-ancestors` or `X-Frame-Options` on the live site. HTTPS only.
- **Outside scripts:** each has a reason and an owner. Remove the rest.
- **Accounts:** 2FA on GitHub, hosting, domain, email and analytics. The client owns the domain. Each person has their own login.
- **Errors:** visitors see a plain message, never code details or keys.
- **Undo:** the last good deployment is known, and Zach knows how to go back.

## Forms

- Validate type, length and format on the server. Reject extra fields.
- Block spam with a honeypot and a rate limit that works across servers, not one kept in memory.
- Send to a fixed address. Do not let visitor text set the To, From or Subject.
- Treat text as text. Do not put it in HTML, logs or email markup without escaping.
- Limit uploads by type and size, and store them away from the site's own code.

## Logins, Admin or Saved Data

This is an app, not a website. Tell Zach before going further.

- Use a trusted login service. Never store passwords yourself.
- Check who the user is and what they may do inside every server action, route handler and private page. A check in `proxy.ts` or a hidden button is not enough.
- Check each record belongs to the user. Test logged out, as the wrong user, and with a changed ID.
- Turn on row-level rules in the database. Keep the all-access key on the server.
- Return only the fields the page needs.
- Use parameterized queries.
- Verify the signature on every webhook.
- Log sign-ins and admin changes, without passwords or personal details. Test a backup restore.

## Payments

Use a hosted checkout, such as Stripe Checkout, so card numbers never touch the site. Set prices on the server.
