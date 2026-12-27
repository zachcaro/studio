# {{SITE_NAME}} Data, Launch and Handoff

Update the top three tables in the same change as any form, script or service. The privacy policy is written from them. Never write a password, key or real customer detail here. Tick a box only when you have seen it work.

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

## Before Launch

- [ ] Every feature in `plan.md` meets its "Done When"
- [ ] The data, accounts and ways in above match the site
- [ ] `npm run check -- --launch` passes
- [ ] `/safety-audit` has no High risk open, and each Medium is fixed or accepted
- [ ] Privacy policy and other needed pages are approved by the client
- [ ] Photos, fonts and reviews are real and allowed
- [ ] Keyboard use and a 375px screen tested by hand
- [ ] One real test sent through every form, and received

## Handoff

- [ ] Client owns the domain
- [ ] Client knows the monthly cost, what care covers and how to ask for changes
- [ ] Client knows what they get if they leave
- [ ] Uptime alert set up
- [ ] Launch date and final approval: [ ]

## If Something Breaks or Leaks

1. Go back to the last good deployment: [how]
2. Change any exposed passwords and keys.
3. Write down what happened and when.
4. Tell the client the same day: [name, phone, email]
5. If personal data may have been seen, get legal advice right away. Notice deadlines apply.
