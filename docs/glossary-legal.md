# Legal Glossary

What keeps a site and its owner **out of legal trouble**. For keeping hackers out, see `glossary-security.md`.

This is a guide to what to ask, not legal advice. Rules checked December 23, 2026 for a small US business, with Tennessee as the home state. Have a lawyer review real policies and contracts.

**To add a term:** type `/save-to-studio` and the word. It goes in the table it fits, A–Z, or gets a new heading and table if none fits.

## What Usually Applies (Start Here)

| If the Site | Then It Needs |
|---|---|
| Collects names, emails or phone numbers | A privacy policy, linked in the footer and near the form |
| Emails offers, or you email strangers to win clients | The CAN-SPAM rules |
| Has a shop, memberships or deposits | Clear terms, refund and cancellation rules before payment |
| Is for any business open to the public | Accessible pages |
| Is for a city or county, such as a municipal golf course | WCAG 2.1 AA by a set deadline |
| Shows reviews or testimonials | Real ones, with permission |
| Targets customers in the UK or EU | UK or EU privacy rules, and advice from a lawyer there |
| Uses chat, ad pixels or session recording | Consent before they load, or leave them out |

**Best default:** collect less. No ad pixels, no session recording, and one short form means fewer rules, a faster site and often no cookie banner.

## Privacy and Tracking

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| CalOPPA | California's rule that a commercial site collecting personal details from Californians must [post a privacy policy](https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?sectionNum=22575.&lawCode=BPC). A site in Tennessee can have visitors from California. | "Add a privacy page that covers what CalOPPA asks for." |
| CCPA | California's bigger privacy law. It covers businesses over [about $26.6 million in revenue, or that handle or sell a lot of personal data](https://cppa.ca.gov/faq). Most small businesses are under it. | "Check whether this client meets the CCPA thresholds before adding its notices." |
| CIPA | A California wiretapping law used to sue over chat, pixels and session recording, at [$5,000 per violation](https://andersonkreiger.com/california-narrows-cipa-website-tracking-suits-what-sb-690-does-and-doesnt-change/). A 2027 change ends some private suits, not all. | "List every script that sends what visitors type to another company." |
| Cookie | A small file a site saves in your browser. Some are needed, some track you. | "List every cookie this site sets, who sets it and why." |
| Cookie Banner | The box asking permission to track. It only helps if tracking [really waits for a yes](https://newmeyerdillion.com/publications/governor-newsom-signs-sb-690-private-website-pen-register-and-trap-and-trace-claims-are-over-but-cipa-risk-is-not/). | "Do not load analytics or pixels until the visitor accepts. Prove it in the network tab." |
| Data Minimization | Collecting only what you need. | "Remove every form field we do not need to reply." |
| Global Privacy Control (GPC) | A browser signal that says "do not sell or share my data." [Businesses covered by CCPA must honor it](https://oag.ca.gov/privacy/ccpa/gpc). | "If we add ad tracking, turn it off when the browser sends GPC." |
| Pre-Ticked Box | A box already checked for you. It [does not count as consent](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-pecr-rules) under UK rules and is a bad habit anywhere. | "Leave the newsletter box unchecked and separate from the contact form." |
| Privacy Policy | The page saying what you collect, why, who gets it and how to ask for removal. It must match what the site really does. | "Draft the privacy policy from the actual forms, scripts and services in this code." |
| Reject All | A button as easy to find as Accept All. [Required in the UK](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/what-are-the-pecr-rules) for optional cookies, and the fair choice everywhere. | "Give Accept All and Reject All the same size, color weight and position." |
| Third-Party Embed | Something from another company inside your page, such as a map, video, chat or booking tool. It may track visitors. | "Show a still image first, and load the video only when clicked." |
| TIPA | Tennessee's privacy law. It covers businesses [over $25 million in revenue](https://www.tn.gov/attorneygeneral/news/2025/4/30/pr25-25.html) that also handle a lot of personal data. | "Note in the audit whether TIPA could apply to this client." |

## Access for Everyone

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Accessibility Overlay | An add-on that claims to fix a site automatically. The Justice Department says automated tools [need care and a manual check](https://www.ada.gov/resources/web-guidance/). | "Fix accessibility in the code. Do not add an overlay." |
| Accessibility Statement | A page saying how to report a problem and get help. | "Add an accessibility page with a phone number and email. Do not claim we are fully compliant." |
| ADA | The US disability rights law. The Justice Department says it [covers the websites of businesses open to the public](https://www.ada.gov/resources/web-guidance/). | "Check every page by keyboard and with a screen reader." |
| ADA Title II | The part for state and local government. Sites must meet WCAG 2.1 AA [by April 26, 2027 for populations of 50,000 or more, and April 26, 2028 for smaller ones](https://www.ada.gov/resources/small-entity-compliance-guide/), even when an outside designer builds them. | "This course is city-owned, so treat WCAG 2.1 AA as required." |
| WCAG | The standard for accessible pages. AA is the usual target. | "Build to WCAG 2.1 AA and list anything you could not verify." |

## Words, Photos and Claims

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Copyright | The maker owns a photo, song, video or text unless they give permission. Being on Google does not make it free. | "List every image and font with its source and license." |
| Deceptive Claim | Saying something untrue or that you cannot back up, such as "number one course in the state." | "Flag any claim without proof." |
| Fake Review | A review from someone who does not exist, was not a customer, or did not say it. [Federal rules ban them](https://www.ftc.gov/business-guidance/resources/consumer-reviews-testimonials-rule-questions-answers), and an agency that writes one can be liable too. | "Use a clear placeholder until the client sends real reviews." |
| License | The permission that says how you may use a photo, font or code. | "Check that this font allows use on a client's website." |
| Model Release | Written permission to use a recognizable person's photo in marketing. | "List photos with recognizable people so I can ask about releases." |
| Trademark | A protected name or logo. | "Do not use another brand's logo in a way that suggests they endorse us." |

## Selling and Emailing

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Auto-Renewal | A membership that keeps charging. Federal law asks for [clear terms, a real yes and a simple way to stop](https://www.chargebee.com/resources/guides/click-to-cancel-compliance-hub/), and some states ask for more. | "Show the price, renewal date and how to cancel beside the button." |
| CAN-SPAM | The US law for marketing email: honest sender and subject, a mailing address, and a working opt-out. It [covers email to businesses too](https://www.ftc.gov/business-guidance/resources/can-spam-act-compliance-guide-business), up to $53,088 per email. | "Check my outreach email to golf courses against CAN-SPAM." |
| Refund Policy | What you give back, and when. Tennessee stores [set their own policy](https://www.tn.gov/commerce/news/2015/12/30/consumer-affairs-offers-tips-about-returning-gifts.html), with [special rules for clothing](https://law.justia.com/codes/tennessee/2023/title-47/chapter-18/part-1/section-47-18-104/). Other states differ. | "Put the refund rules before the pay button, not only in the footer." |
| Terms and Conditions | The rules for using or buying from the site. Useful for sales and accounts, often optional for a simple information site. | "Draft terms that fit what this site sells. Mark every choice the client or lawyer must make." |

## UK and EU

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| GDPR | The EU and UK privacy laws. A US site is not covered [just because someone there can open it](https://commission.europa.eu/law/law-topic/data-protection/data-protection-explained_en). It must offer them something or monitor them. | "Does this client sell to or track people in the UK or EU?" |
| ICO Fee | A yearly UK fee for organizations handling personal data, [unless exempt](https://ico.org.uk/for-organisations/data-protection-fee/pay-your-data-protection-fee/). It does not apply to a US business unless UK law covers it. | "Skip the ICO fee unless this client serves the UK." |
| PECR | The UK rules for cookies and marketing messages. | "For the UK client, block optional cookies until they accept." |

## You and the Client

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Breach Notice | Telling people their data was exposed. Tennessee gives [45 days for certain sensitive data](https://law.justia.com/codes/tennessee/title-47/chapter-18/part-21/section-47-18-2107/), and whoever holds it for a client must tell the client. | "List what personal data we store and where, so we know what a breach would expose." |
| Indemnity | Who pays if someone else sues. | "Point out any indemnity wording in this contract so I can ask a lawyer." |
| Limitation of Liability | A cap on what you could owe. | "Flag this contract if it has no liability cap." |
| Professional Liability Insurance | Coverage if a client says your work caused them a loss. Also called errors and omissions. | "List the questions I should ask an insurance agent." |

Run `/safety-audit legal` to check a real site.
