# {{SITE_NAME}} Data and Security

Keep this matching the code. The privacy policy is written from it. Never write a password, key or real customer detail here.

## Data Collected

Keep only what the site needs. A simple site usually has one row: the contact form.

| Data | Why It Is Needed | Where It Goes | Who Can See It | Deleted After |
|---|---|---|---|---|
| [ ] | [ ] | [ ] | [ ] | [ ] |

**Customers are in:** [states and countries. UK, EU or children: get legal advice first.]

**Card numbers:** never stored by the site. Use the payment provider's checkout.

## Accounts

| Service | Owner | Who Has Access | Two-Factor On | Who Pays |
|---|---|---|---|---|
| Domain | [Client] | [ ] | [ ] | [Client] |
| Hosting | [ ] | [ ] | [ ] | [ ] |
| Code | [ ] | [ ] | [ ] | [ ] |

Secrets live in the host's environment variables, never in the code.

## Ways In

| Way In | What Could Go Wrong | Protection | Risk (High, Medium, Low) | Tested |
|---|---|---|---|---|
| Contact form | Spam or harmful text | Server checks, spam protection, rate limit | [ ] | [ ] |
| Service accounts | Stolen password | Two-factor, separate logins | [ ] | [ ] |
| [File upload, login, admin, API, embed] | [ ] | [ ] | [ ] | [ ] |
