# SEO Glossary

How people **find** a site through Google, Maps and AI answers.

SEO (search engine optimization) means making pages that search engines can read and that answer what people look for.

**To add a term:** copy the last row and keep the table A–Z.

## Local Businesses (Start Here)

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Citation | The business name, address and phone listed on another site. | "List the directories where this business's details are wrong." |
| Google Business Profile | The free listing shown in Maps and Search. | "Compare the site's hours and phone with the Google Business Profile." |
| Local Pack | The map with a few businesses in search results. | "Which searches near this town show a local pack?" |
| Local Ranking | Google says it mainly weighs [relevance, distance and prominence](https://support.google.com/business/answer/7091), and you cannot pay for a better spot. | "Make each service page clearer so it is more relevant to local searches." |
| LocalBusiness Schema | [Structured data](https://developers.google.com/search/docs/appearance/structured-data/local-business) with the address, hours and phone. | "Add LocalBusiness JSON-LD that matches the visible page. Use the most specific type, such as GolfCourse." |
| NAP | Name, Address, Phone. | "Make the NAP identical on every page." |
| Service Area Page | A page for a place the business serves. | "Write one service area page with real local details. Do not copy it for every town." |

## Pages and Words

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Anchor Text | The words you click in a link. | "Use anchor text that names the page, not Click Here." |
| Internal Link | A link to another page on the same site. | "Link each service page to the related FAQ and the contact page." |
| Keyword | What someone types in search. | "Pick one main keyword per page and use it naturally in the title and heading." |
| Meta Description | The short summary that can show under a search result. | "Write a unique meta description for each page in one or two sentences." |
| PDP (Product Detail Page) | A page for one product. | "Build the PDP with price, photos, stock and Product schema." |
| PLP (Product Listing Page) | A page listing many products. | "Give the PLP a short intro and links real people can filter." |
| Search Intent | What the person really wants. | "For 'golf lessons near me', the intent is booking. Lead with price and a button." |
| Title Tag | The page name in the browser tab and often in search results. | "Write a unique title tag: service, town, then business name." |

## Technical

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| Canonical URL | The main address when several show the same page. | "Set a canonical URL on every page." |
| CLS (Cumulative Layout Shift) | How much the page jumps while loading. Good is [0.1 or less](https://web.dev/articles/vitals). | "Set image sizes so CLS stays under 0.1." |
| Core Web Vitals | Google's three measures of real-world page experience: LCP, INP and CLS. | "Check Core Web Vitals on the home page and fix the worst one." |
| Indexing | A search engine saving a page so it can appear. | "Make sure every public page can be indexed." |
| INP (Interaction to Next Paint) | How fast the page reacts to a tap. Good is [200ms or less](https://web.dev/articles/vitals). | "Find what is slowing INP on the booking form." |
| LCP (Largest Contentful Paint) | How fast the biggest thing appears. Good is [2.5 seconds or less](https://web.dev/articles/vitals). | "Load the hero image first to improve LCP." |
| Metadata | Page information for browsers and search engines. | "Use the Next.js metadata API on every page." |
| Open Graph | The title and image shown when a link is shared. | "Add an Open Graph image and check the preview." |
| Redirect | Sends an old address to a new one. | "Set a permanent redirect from each old URL to its closest new page." |
| Robots.txt | A file telling search bots where they may go. | "Allow search bots on the live site, and keep preview sites out of search." |
| Sitemap | A file listing your pages. | "Generate a sitemap from the real routes." |
| Structured Data (Schema) | Labels in the code saying what things are, often written as JSON-LD. | "Add structured data only for things visible on the page." |

## AI Answers

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| AEO and GEO | Answer (or generative) engine optimization: showing up in AI answers. Google says this is [still SEO](https://developers.google.com/search/docs/appearance/ai-features). | "Focus on clear, original pages. Do not add special AI-only tricks." |
| Entity | A specific thing a search engine can recognize: a person, place or business. | "Make it obvious which business this is and where." |
| LLMs.txt | A text file some people add for AI tools. [Google Search ignores it](https://developers.google.com/search/docs/appearance/ai-features). | "Skip llms.txt unless a specific tool we care about uses it." |
| Query Fan-Out | AI search splitting one question into several related searches. Making a page for every variation to game rankings [breaks Google's spam policy](https://developers.google.com/search/docs/appearance/ai-features). | "List the follow-up questions a visitor would have, then answer them on this one page." |
| RAG (Retrieval-Augmented Generation) | The AI looks up pages first, then writes from them. | "Make sure the key facts are real text on the page, not only in images." |
| Semantic Triple | A fact as subject, relationship, object: "Oak Hill Golf Club is in Knoxville." | "State the key facts as simple subject-verb-object sentences." A clear-writing habit. Google says you do not need to [rewrite content for AI](https://developers.google.com/search/docs/appearance/ai-features). |

See the `deploy` skill for the launch checklist.

## My Terms

| Term | Plain Meaning | How To Say It To Claude |
|---|---|---|
| | | |
