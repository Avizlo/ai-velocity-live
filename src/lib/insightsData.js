export const insightsData = [
    {
        id: "48",
        slug: "what-is-agentic-commerce",
        title: "What Is Agentic Commerce? The 2026 Definition and Stack",
        category: "Agentic Commerce",
        categoryPage: "/agentic-commerce",
        relatedSlugs: ["what-agentic-payments-are-why-every-commerce-platform-building-one", "ucp-google-tech-council-governance-layer-agentic-commerce", "what-agentic-marketing-is-and-what-it-replaces"],
        date: "2026-08-08T09:00:00Z",
        dateModified: "2026-08-08T09:00:00Z",
        author: "AIV Research Desk",
        seoTitle: "What Is Agentic Commerce? Definition, Protocols and Data (2026)",
        readTime: "9 min read",
        image: "/images/insights/what-is-agentic-commerce.webp",
        imageAlt: "Network patch panel and cabling lit in green inside a dark server rack, representing the infrastructure layer beneath agentic commerce",
        excerpt: "Agentic commerce is commerce where an AI agent, not a person, buys. The working definition, the five competing protocols, and the numbers actually measured.",
        reverifyTriggers: [
            "Any of the five protocols (ACP, AP2, UCP, MPP, x402) merges, is deprecated, or changes governance body",
            "Adobe publishes a newer quarterly AI Traffic Report superseding the Q2 2026 figures",
            "A major retailer or marketplace publicly reports agent-completed transaction volume as a share of total sales"
        ],
        content: `**Agentic commerce is commerce in which an AI agent, acting for a buyer, completes the transaction itself.** Not a chatbot that recommends a product and hands you to a checkout page. An agent that selects, authorises payment, and buys, while the human sets the intent and the limits. That single shift, from software that advises to software that transacts, is what separates agentic commerce from twenty years of ecommerce personalisation, and it is why every payment network and commerce platform spent 2026 shipping protocols for it.

The term is used loosely, and most definitions on the web are written to sell something. This piece sets out a working definition, the five protocols competing to become the plumbing, and the honest state of the evidence, including which widely-quoted numbers are worth nothing.

## What Makes Commerce "Agentic"

Three conditions have to hold. Remove any one and you have ordinary automation.

**The agent acts with delegated authority.** The buyer grants scope in advance, such as a budget, a merchant set, or a category, and the agent operates inside it without asking again per purchase. This is the legal and practical core: someone must be able to say what the agent was permitted to do.

**The agent transacts machine-to-machine.** No human fills a form. The agent reads product data, negotiates or accepts terms, and presents payment credentials through an interface built for software, not for eyes.

**The merchant can tell it is an agent, and treats it accordingly.** This is the condition most commentary skips. A site that cannot distinguish an authorised buying agent from a scraper will either block legitimate revenue or accept fraud. Agent identity is not a nice-to-have layer on top; it is a precondition for the other two.

**Agentic commerce is therefore best understood as an identity and authorisation problem wearing a shopping-cart costume.** The retail experience is the visible part. The hard part is proving who the agent is, what it was allowed to do, and who is liable when it does something else.

## The Five Protocols, and Who Controls Each

Five specifications now claim some part of the stack. They are not straightforwardly competitors: some cover discovery and checkout, others cover payment authorisation, and one covers machine-to-machine settlement at the HTTP layer. Governance matters as much as the specification, because a protocol controlled by one company is a dependency, and a protocol under a neutral foundation is infrastructure.

| Protocol | Origin | Layer it covers | Governance as of August 2026 |
|---|---|---|---|
| **ACP** (Agentic Commerce Protocol) | OpenAI and Stripe | Product discovery and agent checkout | Company-led, published as an open spec |
| **AP2** (Agent Payments Protocol) | Google | Payment authorisation via signed mandates | Google-led, multi-partner |
| **UCP** (Universal Commerce Protocol) | Google and partners | End-to-end journey: discovery, purchase, post-purchase | Open standard with a technical council |
| **MPP** (Machine Payments Protocol) | Stripe | Machine-to-machine payment for API and compute usage | Stripe-led |
| **x402** | Originally Coinbase | HTTP-native payments using the dormant 402 status code | **Linux Foundation**, transferred July 2026 |

The x402 transfer is the one structural change worth watching. On 14 July 2026 the [Linux Foundation announced the operational launch of the x402 Foundation](https://www.linuxfoundation.org/press/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications), with Coinbase formally handing over the protocol and forty organisations joining as members. The premier roster includes Visa, Mastercard, American Express, Stripe, Adyen, Fiserv, Google, Amazon Web Services, Cloudflare, Circle, Ripple and Shopify. When every major card network and processor sits inside the same neutral body, that body is no longer an experiment.

**AP2 is worth understanding in detail** because it addresses the authority problem directly. [Announced by Google in September 2025 with more than sixty launch partners](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol) including Mastercard, PayPal, Coinbase and American Express, it carries three signed mandates as W3C Verifiable Credentials: an Intent mandate, in which the user authorises the agent to shop; a Cart mandate, in which the agent confirms exactly what it is buying; and a Payment mandate presented at settlement.

That design answers the liability question more directly than most coverage acknowledges. Each mandate is cryptographically signed and passed between parties as a verifiable object, which produces a non-repudiable audit trail for every transaction. If an agent buys the wrong thing, the dispute is settled by reading the chain of mandates to establish whether the agent exceeded its granted scope, rather than by argument between merchant, issuer and customer. **Whether that record is legally sufficient in any given jurisdiction is untested, and merchants should not assume a signed mandate transfers liability to the buyer.** The protocol makes the evidence available; it does not settle who is responsible.

UCP is the broadest of the five. Google describes it in its [January 2026 commerce announcement](https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/) as an open standard covering the entire shopping journey, from discovery and buying through to post-purchase support, and compatible with the existing A2A and MCP agent protocols.

## The Numbers Worth Quoting, and the Ones That Are Not

Search "agentic commerce market size" and you will find forecasts. Treat almost all of them as noise. For 2026 alone, published estimates include $7.7 billion (Grand View Research), $60.43 billion (Mordor Intelligence), and a trajectory starting at $547 million (SANBI). These are not refinements of one another. They disagree by two orders of magnitude for the same calendar year, which means they are measuring different things under the same label, and none of them is measuring transactions completed by agents.

**A forecast that spans two orders of magnitude is not a forecast. It is a definition dispute with a dollar sign attached.** Any article, vendor deck or strategy memo that leads with one of these figures and does not name the definition behind it is telling you nothing.

The numbers that are worth something come from platforms measuring their own traffic, because they are counting observed events rather than projecting a category.

Adobe Analytics, drawing on its own platform data from US retailers, reported in its Q2 2026 AI Traffic Report that AI-referred traffic to US retail sites grew **393% year over year in the first quarter of 2026**, and that by March 2026 this traffic converted **42% better** than non-AI sources, having converted worse than non-AI traffic a year earlier ([analysis via Search Engine Journal](https://www.searchenginejournal.com/lessons-learned-from-adobes-2026-q2-ai-traffic-report/574176/)). Adobe also reports revenue per visit 37% higher, time on site up 48%, and pages per visit up 13%.

**Two caveats belong with those figures.** They are Adobe's own platform data, covering retailers running on Adobe, not an independent census. And Adobe published the report alongside a product it sells to fix the visibility problem the report describes. The numbers are the best available on this question and the direction is almost certainly right; the vendor interest is real and should be stated rather than laundered.

Note what that data does and does not say. It measures humans arriving at retail sites *from* AI assistants. It does not measure agents completing purchases autonomously. The honest position in August 2026 is that **assisted discovery is measurable and growing fast, while fully autonomous agent purchasing remains largely pre-revenue**. Anyone claiming otherwise should be asked for their instrument.

## What Merchants Actually Have To Change

The infrastructure question is not "which protocol do we adopt". Most merchants will end up supporting several, through their platform, without writing protocol code. The question is whether the store is legible to software at all.

**Product data becomes the constraint.** An agent comparing three products cannot infer from a photograph. It needs accurate stock counts, current pricing, materials, dimensions, delivery windows and return terms as structured data. Catalogues that were merely adequate for human browsing, where the size chart is an image and the fabric composition sits in a PDF, are invisible to an agent. Adobe's own framing of its Q1 data was that retail sites are lagging precisely because they are not machine-readable.

**Agent identity has to be handled deliberately.** Blocking all non-human traffic is now a revenue decision, not a security default. Visa's Agent Score and agentic directory work, and the Know Your Agent frameworks emerging alongside, exist because merchants need a way to distinguish an authorised buying agent from a hostile bot.

**Checkout has to survive without a human.** Every step that assumes eyes on a screen, such as an interstitial upsell, a cookie banner blocking the flow, or a CAPTCHA, is a point where an agent transaction fails silently.

## Agentic Commerce Versus Adjacent Terms

The vocabulary is muddled, and precision here is genuinely useful.

- **Agentic commerce** is the transaction layer: an agent buys.
- **Agentic payments** is the settlement layer beneath it: how value moves and who is liable when an agent authorises a charge.
- **Conversational commerce** is the previous generation: a human buys through a chat interface. The human is still the buyer.
- **Agentic marketing** is the demand side: agents planning and running campaigns rather than executing purchases.

The distinction between the first two matters commercially, because they are being solved by different companies with different incentives. Commerce platforms are building discovery and checkout. Card networks, processors and banks are building authorisation and settlement. **These two groups are not collaborating toward one stack; they are each trying to own the layer that sets the rules.** A merchant needs both halves, they are unlikely to arrive from the same vendor, and the integration gap between them is where the cost lands. Plan for fragmentation rather than for a winner.

## Where This Goes Next

The protocol layer will consolidate, and the x402 transfer to the Linux Foundation is the template for how. Standards that stay under single-company control become dependencies that competitors route around; standards that move to neutral governance attract the whole industry, as the forty-member roster shows.

The measurement layer is further behind than the protocol layer. There is currently no widely accepted public metric for "transactions completed by an agent", which is why the market-size forecasts diverge so wildly. Expect that to be the next thing the industry builds, and expect the first credible number to be considerably smaller than the forecasts imply.

For merchants, none of this argues for waiting. The work that pays off regardless of which protocol wins, namely structured product data, a deliberate agent-identity policy, and a checkout that does not assume a human, is the same work in every scenario.`,
        faqs: [
            {
                question: "What is agentic commerce in simple terms?",
                answer: "Agentic commerce is when an AI agent completes a purchase on a person's behalf, rather than just recommending products. The buyer sets the intent and the limits, such as a budget or approved merchants, and the agent selects, authorises and pays inside those limits."
            },
            {
                question: "How is agentic commerce different from conversational commerce?",
                answer: "In conversational commerce a human still makes the purchase, using a chat interface instead of a web form. In agentic commerce the software performs the transaction itself under delegated authority. The difference is who executes the buy, not what the interface looks like."
            },
            {
                question: "What protocols are used for agentic commerce?",
                answer: "Five specifications cover different layers as of August 2026: ACP from OpenAI and Stripe for discovery and checkout, Google's AP2 for payment authorisation via signed mandates, UCP for the end-to-end journey, Stripe's MPP for machine-to-machine payments, and x402 for HTTP-native payments. x402 moved to Linux Foundation governance in July 2026."
            },
            {
                question: "Is agentic commerce actually happening yet, or is it hype?",
                answer: "Assisted discovery is real and measurable. Adobe Analytics reported AI-sourced traffic to US retail sites grew 393% year over year in Q1 2026, converting 42% better than non-AI traffic. Fully autonomous agent purchasing is much earlier, and there is no widely accepted public metric for transactions completed by agents, which is why market forecasts for 2026 range from $547 million to over $60 billion."
            },
            {
                question: "What do merchants need to do to support agentic commerce?",
                answer: "Three things matter more than protocol choice. Publish accurate structured product data including stock, price, materials and delivery terms, because agents cannot infer from photographs. Decide deliberately how to identify and admit legitimate buying agents rather than blocking all non-human traffic. Remove checkout steps that assume a human is watching the screen."
            },
            {
                question: "What is the difference between agentic commerce and agentic payments?",
                answer: "Agentic commerce is the transaction layer, covering how an agent discovers products and completes a purchase. Agentic payments is the settlement layer beneath it, covering how value moves, how the agent proves it was authorised, and who is liable for a disputed charge. Commerce platforms are building the first; card networks, processors and banks are building the second."
            },
            {
                question: "Why do agentic commerce market size estimates vary so much?",
                answer: "Because they measure different things under the same name. Published 2026 estimates include $7.7 billion from Grand View Research, $60.43 billion from Mordor Intelligence, and a trajectory beginning at $547 million from SANBI. None of them counts transactions actually completed by agents, so treat any strategy that rests on one of these figures with caution."
            }
        ]
    },
    {
        id: "49",
        slug: "what-is-answer-engine-optimization",
        title: "What Is Answer Engine Optimization? The Evidence in 2026",
        category: "Agentic AEO",
        categoryPage: "/agentic-aeo",
        relatedSlugs: ["google-ai-overviews-citations-fell-76-to-38-percent", "schema-markup-is-not-optional-the-aeo-technical-checklist", "what-is-agentic-commerce"],
        date: "2026-08-08T11:00:00Z",
        dateModified: "2026-08-08T11:00:00Z",
        author: "AIV Research Desk",
        seoTitle: "What Is Answer Engine Optimization (AEO)? Definition and Evidence",
        readTime: "8 min read",
        image: "/images/insights/what-is-answer-engine-optimization.webp",
        imageAlt: "A darkened library interior with tall shelves of books running toward a bright glazed wall, representing retrieval of source material",
        excerpt: "Answer engine optimization means structuring content so AI assistants cite it. Most AEO advice is untested. Here are the tactics with measured evidence.",
        reverifyTriggers: [
            "A larger-sample replication or rebuttal of the Princeton GEO study is published",
            "Similarweb publishes updated ChatGPT citation-rate data superseding the May 2026 figures",
            "Google, OpenAI or Anthropic publishes official guidance on how content is selected for citation"
        ],
        content: `**Answer engine optimization, or AEO, is the practice of structuring content so that AI assistants cite it when answering a question.** The target is not a ranking position. It is being the source an answer engine quotes, links, or names when someone asks ChatGPT, Gemini, Perplexity or Google's AI Mode about your subject. The discipline exists because a growing share of queries now end in a generated answer rather than a list of blue links, and a page that is never cited in that answer is invisible regardless of where it ranks.

That is the definition, and it is the easy part. The harder question is which AEO tactics actually work, where the honest answer is uncomfortable: **most published AEO advice has never been tested against anything.** This piece separates the small body of measured evidence from the much larger body of confident assertion, and names one widely-sold tactic whose justification Google switched off in May 2026.

## AEO, GEO, LLMO: The Same Thing With Different Labels

The vocabulary proliferated faster than the practice.

- **AEO** (answer engine optimization) is the most common term in commercial use.
- **GEO** (generative engine optimization) is the term used in the academic literature, originating with the paper that produced most of what we actually know.
- **LLMO** and "AI SEO" are marketing coinages for the same activity.

There is no meaningful methodological difference between them. Anyone selling GEO as a distinct discipline from AEO is selling a label. This piece uses AEO throughout and cites the GEO literature, because that is where the measurement happened.

## What Is Actually Measured

Four sources carry nearly all of the reliable evidence. Everything else in circulation is inference from these, or assertion with nothing behind it.

| Finding | Figure | Source | What it establishes |
|---|---|---|---|
| Adding statistics and authoritative quotations lifts citation rate | Up to 40% relative improvement | [Princeton and IIT Delhi GEO study](https://arxiv.org/abs/2311.09735), ACM SIGKDD 2024, 10,000 queries across 8 domains | The only controlled experiment on citation tactics |
| ChatGPT now cites sources far more often than a year ago | US citation rate rose from ~1.6% (June 2025) to ~6.8% (May 2026) | [Similarweb](https://www.similarweb.com/blog/marketing/geo/gen-ai-stats/), from its own traffic panel | The citation surface is expanding, not closing |
| Citation rates vary enormously by sector | Travel and hospitality ~23%; professional services under 4% | Similarweb, from its own traffic panel | Sector, not tactics, may dominate outcomes |
| Citations mostly pay off without a click | AI recommendations make users ~2.5x more likely to reach a brand via branded search | Similarweb, from its own traffic panel | The payoff is largely invisible to referral analytics |
| AI-sourced traffic converts better than other channels | 42% better than non-AI traffic by March 2026, reversed from 38% worse a year earlier | [Adobe Analytics Q2 2026 AI Traffic Report](https://business.adobe.com/blog/ai-traffic-surge-retail-sites-not-machine-readable), over one trillion US retail visits | Citations are commercially worth pursuing |

**The Princeton study is the load-bearing item and deserves care.** Aggarwal and colleagues tested content modifications across 10,000 queries and found that the strategies producing the largest measured lift were adding relevant statistics and adding quotations from authoritative sources. The headline "40%" is a maximum on a position-adjusted word count metric, not an average, and not a promise. It remains the strongest evidence in the field, which says as much about the field as it does about the study.

## The Tactic Google Killed, That the Industry Still Sells

The clearest illustration of how much AEO advice runs on folklore is FAQ schema.

For years, adding FAQPage structured data was standard advice, justified by the expandable FAQ rich results it produced in Google's search listings. **Those rich results stopped appearing on 7 May 2026.** Google removed the FAQ search appearance and rich result report, dropped support from the Rich Results Test in June 2026, and removed Search Console API support in August 2026, [adding a line to its own documentation](https://developers.google.com/search/blog/2023/08/howto-faq-changes) stating that FAQ rich results no longer appear in Search. No blog post, no explanation.

The advice did not change. A great deal of AEO guidance published since May 2026 still recommends FAQ schema, and still justifies it by the rich results that no longer exist.

**Here is the nuance that matters, because the conclusion is not "stop writing FAQs".** The evidence points to the content shape doing the work, not the markup. Answer engines extract clean, self-contained question-and-answer pairs whether or not schema wraps them. So FAQ sections remain worth writing, for a completely different reason than the one everyone was given. Keep the FAQPage markup if you have it, since it is a valid Schema.org type and Google confirms unused structured data causes no harm. Just stop justifying the work with a lever that was switched off.

**The general rule this illustrates: if you cannot name the mechanism by which a tactic works, you are following folklore.** Applied honestly, that test removes a large fraction of published AEO checklists.

## What The Evidence Supports Doing

Five practices survive the test. Each has either measured evidence or a mechanism you can state plainly.

**Put the answer first, in the first paragraph.** An answer engine extracting a passage needs one that stands alone. A paragraph that begins with scene-setting gives it nothing liftable. This follows directly from how retrieval works: content is chunked and embedded, and a chunk that depends on the paragraph above it loses its meaning when returned by itself.

**Include statistics with named sources.** This is the single strongest finding in the Princeton study, and it is cheap to do. An unattributed number is weaker than an attributed one, and an invented one is a liability.

**Quote authoritative sources directly.** The second strongest finding. Quotation gives the answer engine something to carry verbatim with attribution already attached.

**Write definitions in "X is Y" form.** Explicit definitional sentences get extracted as answers because they map exactly onto the question shape. "Answer engine optimization is the practice of structuring content so that AI assistants cite it" is retrievable; "in today's evolving search landscape, brands must consider..." is not.

**Make each section self-contained.** Re-state the entity rather than relying on a pronoun that refers back three paragraphs. This is the same answer-first discipline applied at section level rather than only at the top of the page, and it is the most commonly skipped step.

**Before any of that, check the engines can read the page at all.** Extraction depends on ingestion, and this is the step most AEO checklists assume rather than verify. If robots.txt blocks GPTBot, Google-Extended, ClaudeBot or PerplexityBot, none of the tactics above can help, because the content is never retrieved. The same applies to content that only appears after client-side JavaScript execution, which some crawlers will not wait for. **Bot access is not an AEO tactic, it is the precondition for every AEO tactic**, and it takes two minutes to check.

## What The Evidence Does Not Support

**Schema volume.** There is no measured evidence that adding more structured data types increases citation. Accuracy matters; quantity is unevidenced.

**Keyword density in any form.** Retrieval operates on embeddings, not term frequency. The mechanism that made keyword density matter for classic search does not exist here.

**"Optimising for each engine separately."** The engines draw on overlapping corpora and similar retrieval architectures. There is no published evidence of engine-specific tactics that outperform writing well-structured, well-sourced content once.

**Any promised citation rate.** Note the Similarweb sector spread: travel and hospitality at roughly 23%, professional services under 4%. If sector variance is that wide, an agency quoting you a target citation rate without knowing your sector is guessing.

## The Uncomfortable Structural Point

AEO has a measurement problem that SEO does not. In search, rank is observable: you can look it up. In AEO, whether you were cited depends on the prompt, the engine, the day, and the user's context, and none of that is in your logs. Answer engines send comparatively little referral traffic, so analytics understate the effect badly.

Similarweb's finding that AI recommendations make users roughly 2.5 times more likely to reach a brand through branded search, rather than through a referral link, is the crux. **The mechanism by which AEO pays off is largely invisible to the tools most organisations use to measure it.** A brand can be cited constantly and see almost nothing in its referral reports. The realistic outcome of good AEO is not a traffic spike; it is being present in the answer, and then being searched for by name later. You are optimising for mindshare inside the chat interface, and accepting that most of it will never produce a click you can attribute.

The practical consequence is that measurement has to be built rather than read off a dashboard. What it requires: a fixed set of prompts representing how buyers actually ask about your category, run against each engine on a repeating schedule, with the generated answers parsed for brand mentions and cited URLs, stored as a time series. The engines are non-deterministic, so a single check tells you almost nothing; the denominator is days sampled, not answers. Without that, you cannot distinguish work that is succeeding invisibly from work that is not succeeding at all, and you will be tempted to judge AEO by the one number it was never going to move.

## Where To Start

Audit one page you want cited. Check three things in order. Does the first paragraph answer the question by itself, without the heading? Does each section stand alone if extracted? Does every factual claim carry a named source at the point it is made?

That sequence covers the tactics with actual evidence behind them, and it takes an afternoon. It is a better use of the time than another pass over structured data.`,
        faqs: [
            {
                question: "What is answer engine optimization (AEO)?",
                answer: "Answer engine optimization is the practice of structuring content so AI assistants such as ChatGPT, Gemini, Perplexity and Google's AI Mode cite it when answering questions. The goal is being named or quoted in the generated answer, rather than ranking in a list of links."
            },
            {
                question: "What is the difference between AEO, GEO and LLMO?",
                answer: "There is no meaningful methodological difference. AEO is the common commercial term, GEO (generative engine optimization) is the term used in academic research, and LLMO and 'AI SEO' are marketing coinages for the same activity. Anyone selling them as distinct disciplines is selling a label."
            },
            {
                question: "Does AEO actually work, and is there evidence?",
                answer: "There is limited but real evidence. The Princeton and IIT Delhi GEO study tested content changes across 10,000 queries and found that adding statistics and authoritative quotations produced the largest citation lift, up to 40% relative improvement on its metric. Most other published AEO advice has never been tested."
            },
            {
                question: "Is FAQ schema still worth adding for AEO?",
                answer: "Write the FAQ section, but not for the reason usually given. Google stopped showing FAQ rich results on 7 May 2026 and removed Search Console API support in August 2026, so the rich-snippet justification no longer exists. The extractable question-and-answer content shape still helps answer engines; the markup itself is harmless to keep but is not the active ingredient."
            },
            {
                question: "How is AEO different from SEO?",
                answer: "SEO optimises for position in a ranked list of pages, which is directly observable. AEO optimises for being cited inside a generated answer, which depends on the prompt, the engine and the user's context, and largely does not appear in referral analytics. The tactics overlap, but the measurement problem is fundamentally different."
            },
            {
                question: "How do you measure AEO results?",
                answer: "Not with standard analytics. Answer engines send comparatively little referral traffic, and Similarweb found AI recommendations make users about 2.5 times more likely to arrive through branded search rather than a referral link. Measuring AEO requires a tool that tracks citations directly across engines over time, sampled repeatedly rather than as a one-off snapshot."
            },
            {
                question: "What should I do first to improve AEO on a page?",
                answer: "Check three things in order. Does the opening paragraph answer the question standing alone, without the heading? Does each section still make sense if extracted by itself, with entities named rather than referred to by pronoun? Does every factual claim carry a named source at the point of the claim? Those three cover the tactics with measured evidence behind them."
            }
        ]
    },
    {
        id: "31",
        slug: "what-agentic-payments-are-why-every-commerce-platform-building-one",
        title: "What Agentic Payments Are and Why Every Commerce Platform Is Building One",
        seoTitle: "What Are Agentic Payments? Why Every Commerce Platform Is Building One in 2026",
        category: "Agentic Payments",
        categoryPage: "/agentic-payments",
        relatedSlugs: ["x402-protocol-how-machine-to-machine-payments-work", "stripe-mpp-machine-payments-protocol-agentic-commerce", "salesforce-bets-on-both-agentic-commerce-protocols"],
        date: "2026-07-12T09:00:00Z",
        dateModified: "2026-07-12T09:00:00Z",
        author: "AIV Research Desk",
        readTime: "10 min read",
        image: "/images/insights/what-agentic-payments-are-why-every-commerce-platform-building-one.webp",
        imageAlt: "Close-up of a dark circuit board with illuminated payment network pathways and connection nodes",
        excerpt: "Agentic payments are payment transactions initiated and executed by autonomous AI agents with delegated authority. Every major payment network shipped one in the 12 months ending June 2026.",
        content: `
**Agentic payments** are payment transactions initiated, managed, and executed by autonomous AI agents acting with delegated authority on behalf of a user or another agent. Every major payment network and commerce platform shipped or announced an agentic payments protocol in the 12 months ending June 2026: Coinbase's x402 in May 2025, [Google's AP2 in September 2025](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol), [Stripe's Machine Payments Protocol in March 2026](https://stripe.com/blog/machine-payments-protocol), [Mastercard's Agent Pay for Machines in June 2026](https://investor.mastercard.com/investor-news/investor-news-details/2026/Mastercard-Launches-Agent-Pay-for-Machines-to-Unlock-Super-Fast-Always-On-Payments/default.aspx), and [Ant International's Agentic Mobile Protocol in April 2026](https://www.businesswire.com/news/home/20260427209524/en/Ant-International-Launches-Open-Sourced-Agentic-Mobile-Protocol-to-Drive-AI-Commerce). The forcing function is simple: AI agents need a way to transact programmatically at machine speed, and legacy checkout flows become the bottleneck the moment an agent needs to act autonomously.

## What Are Agentic Payments?

An agentic payment is structurally different from both traditional e-commerce payments and programmatic API payments. Traditional e-commerce is user-initiated, browser-based, and multi-step: the human clicks through product pages, adds to cart, enters payment details, and confirms. A programmatic API payment is pre-authorized and server-to-server: one system pays another according to a standing rule, no human in the loop, but no decision-making either.

Agentic payments sit between those two patterns. The execution is programmatic like an API call, but the decision is adaptive and contextual like a human shopper. The agent decides **whether** to transact based on instructions, context, and constraints, not just **how** to complete a transaction someone else already chose. A user might tell an agent "buy the cheapest flight to London under £300" or "stock up on coffee when it drops below $12 per bag," and the agent evaluates options, compares prices, checks inventory, and completes the purchase when conditions match, all without further human confirmation.

The defining characteristic is **delegated spending authority** with defined constraints. A user grants an agent permission once and sets boundaries: spending caps, merchant allowlists, product category restrictions, approval thresholds for transactions above a certain value. The agent then executes many transactions within those bounds, autonomously. That delegation is what separates an agentic payment from a bot running a pre-scripted checkout flow. The latter is automation. The former is agency.

## Why 2026 Became the Inflection Year

The timeline tells the story. Six major agentic payment protocols went from announcement to production in less than 14 months, a supply-driven buildout that converged before the use cases fully materialised.

| Protocol | Announced | Status | Governed By | Primary Use Case |
|----------|-----------|--------|-------------|------------------|
| **x402** | May 2025 | Production (100M+ txns) | Coinbase | Stablecoin micropayments, API access gates |
| **AP2** | Sept 2025 | Live, 60+ partners | Google, donated to FIDO Alliance 2026 | Multi-mandate checkout (Intent/Cart/Payment) |
| **MPP** | March 2026 | Live | Stripe + Tempo | HTTP 402 sessions, streaming micropayments |
| **Visa TAP** | Early 2026 | 20+ prod integrations, 100+ partners | Visa + Cloudflare | Cryptographic agent identity verification |
| **Agent Pay (AP4M)** | June 2026 | Announced | Mastercard | High-frequency, low-value M2M settlement |
| **AMP** | April 2026 | Open-sourced | Ant International | Mobile/wallet interfaces, wearables |

What changed in that window: [ChatGPT commerce went live in February 2026](https://openai.com/index/buy-it-in-chatgpt/), then [pivoted away from Instant Checkout in March](https://www.cnbc.com/2026/03/24/openai-revamps-shopping-experience-in-chatgpt-after-instant-checkout.html) toward merchant-controlled checkout models. [Salesforce dual-protocol support (ACP and UCP) shipped in July 2026](https://www.salesforce.com/news/stories/agentforce-commerce-announcement/). [Visa partnered with OpenAI in June 2026](https://www.axios.com/2026/06/10/visa-chatgpt-agents-commerce) to integrate payments into ChatGPT's agent system. The infrastructure layer converged before consumer-facing use cases reached scale, a pattern more typical of enterprise technology adoption than consumer fintech. McKinsey projects $3 to $5 trillion in global agent-mediated commerce by 2030, but the protocols themselves are not waiting for that demand curve to prove out.

The buildout is insurance as much as opportunity. Payment networks and commerce platforms do not get to choose which AI surface their customers use, so they are building to all of them simultaneously rather than betting on one winner. Mastercard, Visa, Stripe, and Coinbase each launched separate protocols because the category has no single shape yet.

## The Shared Payment Token Primitive

Before diving into the protocol categories, it helps to understand the technical primitive they share. Both card-based flows and stablecoin-native protocols converge on one structure: the **Shared Payment Token (SPT)**. An SPT is a single-use, time-limited credential an agent can present to complete a transaction without exposing the underlying card number, account details, or private key.

For card and fiat payments, SPTs are the security model that lets an agent transact without holding persistent payment credentials. A breach of the agent's memory does not compromise the user's bank account. Stablecoins bypass the SPT layer when the agent holds the token itself on-chain, but for any payment method that is not natively programmable (cards, ACH, wire transfers), SPTs are the bridge. MPP uses SPTs. AP2 uses SPTs. Visa TAP verifies the agent's identity, and then the agent presents an SPT or AP2 mandate for the actual payment. The pattern is consistent across protocols because the underlying constraint is consistent: an autonomous agent needs revocable, limited-scope access to funds.

## The Three Categories of Agentic Payment Protocols

The protocol proliferation is not a standards war. It is evidence the category has multiple structurally distinct jobs, and different protocols solve different ones. They coexist because they do not substitute for each other.

### Micropayments and Streaming (x402, MPP)

These protocols handle high-frequency, low-value, often sub-dollar transactions. An agent pays per API call, per content request, per compute resource. [Coinbase's x402](https://docs.cdp.coinbase.com/x402/welcome) has processed well over 100 million transactions on Base, most settling in USDC. [Stripe's MPP](https://stripe.com/blog/machine-payments-protocol) introduces a sessions primitive that lets agents authorize a spending limit upfront and stream micropayments continuously without requiring an on-chain transaction for each interaction.

Both are stablecoin-heavy by design. Micropayment economics break under traditional card interchange fees; a $0.10 API call priced through Visa would lose money to the swipe fee. Stablecoins settle peer-to-peer on-chain with minimal per-transaction cost, making them the natural fit for agent-to-service payments at fractional-dollar scale.

Real use cases already live: [Browserbase lets agents spin up headless browsers and pay per session](https://docs.stripe.com/payments/machine/mpp). PostalForm lets agents pay to print and send physical mail. Prospect Butcher Co. lets agents order sandwiches for human pickup anywhere in New York City. These are not hypothetical—they are production services billing autonomous agents today.

### Single-Transaction Checkout (AP2, ACP)

This category covers the familiar e-commerce flow, but agent-mediated. The agent discovers a product, evaluates options, constructs a cart, and completes a purchase. Unlike micropayment protocols, these are payment-method agnostic. [Google's AP2](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol) supports cards, ACH, real-time payment systems like FedNow and UPI, and stablecoins. [Coinbase and MetaMask shipped stablecoin extensions at AP2's launch](https://github.com/google-agentic-commerce/AP2), making USDC a first-class funding instrument alongside Mastercard and PayPal.

AP2 introduces three signed mandates carried as W3C Verifiable Credentials: Intent (user authorizes the agent to shop), Cart (agent confirms what it is buying), and Payment (agent executes the transaction). Each mandate is cryptographically signed, creating an auditable chain of authorization from user instruction to completed purchase. The structure is heavier than x402 or MPP because the stakes are higher—single purchases can run hundreds or thousands of dollars, and chargebacks matter.

OpenAI and Stripe's Agentic Commerce Protocol (ACP) occupies similar territory, scoped to single-transaction checkout inside generative AI environments like ChatGPT. Commerce platforms like Salesforce and Shopify are wiring support for both ACP and UCP (the broader standard AP2 fits within) simultaneously, enabling merchants to be transactable across multiple AI surfaces without choosing sides in a protocol fight.

### Machine-to-Machine Settlement and Identity (Visa TAP, Mastercard Agent Pay)

[Visa's Trusted Agent Protocol (TAP)](https://corporate.visa.com/en/services/visa-consulting-analytics/insights/vca-agentic-commerce-autonomous-payments.html), co-developed with Cloudflare, does not move money itself. It is the identity and trust gate that sits in front of a payment rail. An AI agent attaches signed headers to every request, and the merchant verifies the signature against a Visa-operated directory, treating the request as a known, accountable agent rather than an anonymous bot. By early 2026, [Visa TAP had attracted 100+ partners, with 30+ in sandbox testing and 20+ integrating in production](https://www.crossmint.com/learn/agent-card-payments-compared), including Adyen, Ant International, Checkout.com, Coinbase, Fiserv, Microsoft, Shopify, Stripe, and Worldpay.

[Mastercard's Agent Pay for Machines](https://investor.mastercard.com/investor-news/investor-news-details/2026/Mastercard-Launches-Agent-Pay-for-Machines-to-Unlock-Super-Fast-Always-On-Payments/default.aspx), launched June 10, 2026, handles settlement at machine speed across multiple funding sources: cards, bank accounts, and stablecoins. The service targets automated transactions at scales fundamentally different from human payments—very high volumes, very small values, very fast, and at extremely low latency. More than 30 companies joined the initiative at launch, including Coinbase, Stripe, Adyen, Checkout.com, Cloudflare, RippleX, Polygon Labs, Solana Foundation, and OKX.

These protocols do not compete with x402, MPP, AP2, or ACP. They stack. An agent paying for API access needs x402 or MPP. An agent buying a product needs AP2 or ACP. An agent proving its identity to a merchant needs TAP. A platform routing agent-to-agent payments at volume needs Agent Pay for Machines. Different jobs, different layers.

## What Every Platform Is Actually Building

Not all platforms build protocols. Some implement them. The divide is instructive.

**Payment networks build protocols.** Visa, Mastercard, Stripe, Coinbase, Google, and Ant International each launched standards because they either own settlement rails or want to own the governance layer for how agents transact. A protocol is a bid for control at the infrastructure level, and the timing—six major protocols in 12 months—signals each network believes the window to define that layer is closing.

**Commerce platforms implement multiple protocols.** Salesforce, Shopify, and enterprise commerce vendors are wiring their stacks to speak ACP, UCP, AP2, and TAP simultaneously. Dual-protocol support is not hedging. It is the only strategy that reaches the customer. Merchants do not control which AI assistant their shoppers use, so a platform that forces them into a single protocol forecloses a distribution channel on their behalf. Salesforce running ACP for ChatGPT and UCP for Gemini is the same logic that led Stripe, ACP's co-author, to [join Google's UCP Tech Council in April 2026](https://www.salesforce.com/news/stories/google-universal-commerce-protocol-support-announcement/) without retiring ACP. The entity that wants to get paid does not get to wait for the standards fight to resolve.

## Liability, Disputes, and Who Eats the Loss When an Agent Gets It Wrong

Delegated spending authority creates a new class of payment dispute. If an agent hallucinates a purchase, misinterprets a user's instruction, or completes a transaction based on stale data, who is liable? The existing chargeback and dispute-resolution infrastructure was built for human-initiated transactions where intent is usually clear. Agentic payments introduce ambiguity: the user authorized the agent to transact within certain bounds, but did the user authorize **this specific transaction**?

The protocols handle this in different ways. AP2's three-mandate structure (Intent, Cart, Payment) creates an auditable chain of authorization that can be presented as evidence in a dispute. Each mandate is cryptographically signed and timestamped, so a merchant or payment network can trace whether the agent acted within its delegated authority. Visa TAP's identity layer provides a similar audit trail by verifying the agent's credentials at transaction time, creating a record of which agent executed which purchase on behalf of which user.

For stablecoin-native protocols like x402, the dispute-resolution model is less mature. On-chain transactions are final, and the user's recourse depends on the platform hosting the agent, not the blockchain itself. If an agent spends USDC from a user's wallet on a bad API call, the user can revoke the agent's access going forward, but clawing back the payment requires the merchant's cooperation or legal action. Mastercard and Visa's existing chargeback infrastructure gives card-based agentic payments an advantage here: the user can dispute an agent-initiated charge the same way they would dispute a fraudulent human-initiated one, and the burden of proof shifts to the merchant.

The open question is how fraud models adapt. Payment networks currently score transactions based on patterns like device fingerprints, IP addresses, and purchasing history. When an agent completes a transaction, those signals change. The "device" is a server, the "location" is a data centre, and the "purchasing history" might be brand new because the agent was spun up yesterday. Networks are building new risk models specific to agent transactions, but the transition period creates exposure for both merchants and users while those models mature.

## What This Means for Merchants and Platforms

Three imperatives emerge from the protocol buildout.

**Catalog hygiene becomes non-negotiable.** Agentic payments depend on clean, real-time product data: accurate stock counts, current pricing, carrier and fulfilment metadata, and structured identifiers that map to whatever schema the protocol expects. An agent cannot guess or smooth over inconsistencies the way a human shopper can. If the product catalog is inconsistent across channels, the agent surfaces the data quality problem rather than solving it. Merchants who have spent the past two years consolidating product data into a single structured source of truth will find agentic payment integration straightforward. Merchants who still maintain divergent catalogs across storefront, marketplace listings, and point-of-sale will find that the protocol is rarely the bottleneck—it is the missing infrastructure underneath.

**Multi-protocol support is the only durable strategy** for platforms serving enterprise merchants. Picking one protocol is picking one AI surface, and unless a platform controls distribution (it does not), it needs to speak all of them. Salesforce's dual-protocol posture, Shopify's integrations with Visa TAP and AP2, and Stripe's presence across ACP, UCP, MPP, and Agent Pay are all instances of the same insight: the agent commerce layer is multi-homed by necessity, not by accident.

**The payment-method-agnostic pattern wins for commerce; the payment-rail-native pattern wins for micropayments.** AP2 and Agent Pay for Machines support cards, bank transfers, and stablecoins because e-commerce transactions range from $10 to $10,000, and no single funding method covers that span. x402 and MPP lean stablecoin-heavy because micropayment economics do not work with card interchange. A platform choosing between them is not choosing between competing standards. It is choosing the protocol that matches the transaction profile it needs to support.

## The Real Question Is Not Which Protocol Wins

The protocol proliferation looks like a standards fight, but it is not. Standards wars happen when multiple vendors solve the same problem incompatibly (VHS vs Betamax, Blu-ray vs HD DVD). Agentic payment protocols solve structurally different problems: micropayments vs single-transaction checkout vs M2M settlement vs identity verification. The fact that all six launched within 12 months is not evidence of fragmentation. It is evidence the category has no single shape yet, and each protocol is carving out the job it is built for.

The real question is not which protocol wins. It is whether the use cases catch up to the infrastructure. The payment networks built the rails. The commerce platforms wired the integrations. The agents now need reasons to transact at the volume and frequency the protocols were designed to handle. Coinbase's x402 has processed over 100 million transactions, but those are concentrated in a handful of early production services. [Ant International's AMP targets 4.4 billion digital wallet users worldwide](https://www.businesswire.com/news/home/20260427209524/en/Ant-International-Launches-Open-Sourced-Agentic-Mobile-Protocol-to-Drive-AI-Commerce), but the protocol is still in its open-source phase, not mass deployment.

The infrastructure is live. The demand is projected. The gap between the two is where the actual work happens.
`,
        faqs: [
            {
                question: "What is an agentic payment?",
                answer: "An agentic payment is a payment transaction initiated, managed, and executed by an autonomous AI agent acting with delegated authority on behalf of a user or another agent. The agent decides whether to transact based on instructions and constraints set by the user, rather than simply executing a pre-authorized payment. Agentic payments combine programmatic execution with adaptive decision-making."
            },
            {
                question: "Why are there so many agentic payment protocols?",
                answer: "There are multiple agentic payment protocols because they solve structurally different problems, not the same problem incompatibly. Micropayment protocols like x402 and MPP handle high-frequency, low-value transactions. Checkout protocols like AP2 and ACP handle single-transaction purchases. Identity and settlement protocols like Visa TAP and Mastercard Agent Pay handle trust verification and machine-to-machine payment routing. They coexist because they stack, not compete."
            },
            {
                question: "What is the difference between x402 and AP2?",
                answer: "x402 is a stablecoin-native micropayment protocol designed for high-frequency, low-value transactions like API calls and compute resources, developed by Coinbase and live with over 100 million transactions on Base. AP2 is a payment-method-agnostic checkout protocol designed for single-transaction purchases, supporting cards, bank transfers, and stablecoins, developed by Google with 60+ launch partners and now governed by the FIDO Alliance. x402 optimizes for speed and cost at fractional-dollar scale; AP2 optimizes for authorization, auditability, and fraud protection at typical e-commerce transaction sizes."
            },
            {
                question: "Do agentic payments use credit cards or cryptocurrency?",
                answer: "Agentic payments support both, depending on the protocol and use case. Micropayment protocols like x402 and MPP are stablecoin-heavy because card interchange fees make sub-dollar transactions uneconomical. Checkout protocols like AP2 and ACP are payment-method agnostic, supporting credit cards, debit cards, ACH, real-time payment systems, and stablecoins. Mastercard Agent Pay and Visa TAP support automated transactions across cards, bank accounts, and stablecoins. The payment method depends on the transaction type, not the fact that an agent initiated it."
            },
            {
                question: "What is Visa TAP and how does it relate to agentic payments?",
                answer: "Visa TAP (Trusted Agent Protocol) is a cryptographic identity verification layer for AI agents, co-developed by Visa and Cloudflare. It does not move money itself. Instead, it verifies the agent's identity and the user's authorization before a payment is processed. An agent attaches signed headers to every request, and the merchant verifies the signature against a Visa-operated directory, treating the request as a known, accountable agent rather than an anonymous bot. TAP sits in front of payment rails like Shared Payment Tokens or AP2 mandates."
            },
            {
                question: "Which commerce platforms support agentic payments in 2026?",
                answer: "Salesforce supports both ACP and UCP (with AP2) as of July 2026, wiring its product catalog to ChatGPT via ACP and to Gemini via UCP. Shopify is integrating Visa TAP and AP2. Stripe supports MPP (which it co-authored), ACP, UCP, and is a partner in Mastercard Agent Pay and Visa TAP. Coinbase operates x402 and is a partner in AP2, Agent Pay, and TAP. More than 60 partners launched with AP2 in September 2025, and over 100 partners have joined Visa TAP by early 2026."
            },
            {
                question: "What does a merchant need to do to accept agentic payments?",
                answer: "A merchant needs three things: clean, real-time product data with accurate stock counts, current pricing, and structured identifiers; integration with one or more agentic payment protocols (AP2, ACP, UCP, x402, MPP) via their commerce platform or payment processor; and multi-protocol support if they want to be transactable across multiple AI surfaces like ChatGPT, Gemini, and AI Mode. The protocol is rarely the bottleneck. Product data quality and catalog hygiene are the gating factors, because agents cannot smooth over inconsistencies the way human shoppers can."
            }
        ]
    },
    {
        id: "30",
        slug: "salesforce-bets-on-both-agentic-commerce-protocols",
        title: "Salesforce Bets on Both Agentic Commerce Protocols at Once",
        category: "Agentic Commerce",
        categoryPage: "/agentic-commerce",
        relatedSlugs: ["ucp-google-tech-council-governance-layer-agentic-commerce", "zero-click-checkout-how-autonomous-agents-bypass-your-sales-funnel", "stripe-mpp-machine-payments-protocol-agentic-commerce"],
        date: "2026-07-10T09:00:00Z",
        dateModified: "2026-07-10T09:00:00Z",
        author: "AI Velocity Engineering",
        readTime: "6 min read",
        image: "/images/insights/salesforce-bets-on-both-agentic-commerce-protocols.webp",
        imageAlt: "Macro close-up of a dark blue circuit board with gold contact pads and traces",
        excerpt: "Salesforce's Agentforce Commerce went live July 6 running OpenAI's ACP for ChatGPT and Google's UCP for Gemini, not picking a side in the protocol split.",
        content: `
Salesforce's Agentforce Commerce went generally available on July 6, 2026, running two competing agentic commerce protocols at once: OpenAI and Stripe's **Agentic Commerce Protocol (ACP)** powers its ChatGPT integration, while Google's **Universal Commerce Protocol (UCP)** powers its Gemini and AI Mode integrations. Salesforce did not build a third proprietary standard, and it did not wait for one protocol to beat the other before shipping. For an enterprise commerce platform whose retailers need to be transactable on whichever AI surface their customers actually use, that dual-protocol posture is the substantive news, not the individual agents themselves.

## What Went Live on July 6

Salesforce's **Shopper Agent**, **Buyer Agent**, and **Merchant Agent** are now generally available, [Salesforce confirmed](https://www.salesforce.com/news/stories/agentforce-commerce-announcement/), with native ChatGPT integration reaching general availability in July 2026 and Google Search, including AI Mode, plus the Gemini app following later in the summer.

The three agents cover different jobs rather than three versions of the same one. The Shopper Agent runs on the storefront: live inventory checks, carrier cutoff confirmation, and store pickup options, closing a sale inside a single conversation and carrying that context into later service interactions. The Buyer Agent targets B2B procurement: taking orders over WhatsApp and SMS, confirming SKUs through image recognition, and applying contract pricing without requiring a buyer to log into a portal. The Merchant Agent works the back office: catalog and promotion operations driven by natural-language instructions, so a category manager can push a promotion or correct a pricing error by describing the change rather than navigating an admin grid.

The ChatGPT and Gemini integrations are structurally distinct from the Shopper Agent itself, a distinction Salesforce's own materials blur. The Shopper Agent is the conversational agent that runs on a retailer's own storefront, in the retailer's voice. ChatGPT and Gemini instead get a separate, catalog-level integration, drawing on the same backend: a retailer's product catalog, pricing, inventory, and customer accounts sync directly from Salesforce's Business Manager, with no third-party middleware required, so a shopper who discovers a product inside ChatGPT and a shopper on the retailer's own site are treated as one known customer rather than two strangers. Critically, the retailer stays **Merchant of Record** for every transaction: order data, the customer relationship, and fulfilment stay on the retailer's own systems rather than transferring to OpenAI. That detail is consistent with how ChatGPT commerce has evolved since OpenAI retired its original in-chat Instant Checkout feature in March 2026 in favour of routing purchases back to retailers' own sites, a shift already visible when Stripe joined Google's UCP Tech Council in April.

## The Catalog Sync Is Doing More Work Than It Looks Like

"Syncs directly from Business Manager" reads as a minor implementation detail. It is not. For a catalog to sync cleanly into ChatGPT or Gemini and remain transactable, the underlying product data has to be structurally complete: accurate real-time stock counts, current pricing, carrier and fulfilment metadata, and identifiers that map cleanly to whatever schema the receiving protocol expects. Retailers whose product information management is inconsistent across channels do not get a clean sync. They get an agent that quotes stale prices or promises stock that has already sold out, which is a worse outcome than no agent at all.

This is the same underlying requirement this blog has flagged before in the context of UCP onboarding: the protocol is rarely the bottleneck. Merchants who have spent the past two years consolidating product data into a single structured source of truth will find the Business Manager sync straightforward. Merchants who still maintain divergent catalogs across storefront, marketplace listings, and POS will find that the agent surfaces the data quality problem rather than solving it.

## Running ACP and UCP at the Same Time

Salesforce's route to July 6 started eight months earlier. On October 14, 2025, [Salesforce announced support for the Agentic Commerce Protocol](https://www.salesforce.com/news/press-releases/2025/10/14/stripe-openai-agentic-commerce-protocol-announcement/) in collaboration with Stripe and OpenAI, the standard that now underpins the ChatGPT catalog integration reaching GA this month. Separately, Salesforce has [announced native support for Google's Universal Commerce Protocol](https://www.salesforce.com/news/stories/google-universal-commerce-protocol-support-announcement/), giving Gemini and AI Mode a standardised way to reach a merchant's inventory, loyalty, and order systems in real time, beyond simple product discovery and checkout.

That is two separately governed, competing open standards, both wired natively into the same commerce platform, shipping in the same release cycle. Agentic Commerce Protocol is maintained by OpenAI and Stripe and is scoped to single-transaction checkout inside generative AI environments, principally ChatGPT. Universal Commerce Protocol is Google's broader standard, governing discovery, cart construction, checkout, identity linking, and post-purchase order management. Salesforce is not choosing between them. It is building to both simultaneously and pointing the same underlying product data layer at either one.

## Why Dual-Protocol Support Isn't Fence-Sitting

The instinctive read of a vendor supporting two rival standards is that it is hedging, waiting to see which one wins before committing fully. Salesforce's move argues the opposite: in a market with more than one dominant AI surface, dual-protocol support is not a hedge, it is the only strategy that actually reaches the customer.

ChatGPT and Gemini are not converging into a single interface any more than Android and iOS did. A retailer whose commerce stack only speaks ACP is invisible to Gemini and AI Mode traffic. A retailer whose stack only speaks UCP is invisible inside ChatGPT. Salesforce's enterprise customers do not get to choose which AI assistant their own shoppers use, so a platform that forces its merchants into a single protocol is a platform that forecloses a distribution channel on their behalf.

This mirrors a pattern already visible at the protocol layer itself. Stripe, ACP's co-author, joined Google's UCP Tech Council in April 2026 without retiring ACP. Salesforce sitting on both protocols at the implementation layer is the same logic one level up the stack: the entity that wants to get paid does not get to wait for the standards fight to resolve before building.

## The Buyer Agent Deserves More Attention Than It's Getting

Coverage of Agentforce Commerce has focused almost entirely on the Shopper Agent's ChatGPT integration, understandable given the consumer-facing novelty, but the Buyer Agent is arguably the more structurally significant of the three for enterprise sellers. B2B ordering has resisted the automation that reshaped B2C: confirming a SKU from a photo, applying negotiated contract pricing, and placing a reorder without navigating a portal are steps that still commonly require a phone call or a named sales rep. Routing that workflow through WhatsApp and SMS, channels B2B buyers already use for everything else, removes the portal-login friction that has kept large parts of B2B procurement manual.

## What the Shopping Index Numbers Actually Show

Salesforce is pairing the GA announcement with performance claims drawn from its own [Shopping Index](https://www.salesforce.com/retail/shopping-index/) research, based on Salesforce's analysis of more than 1.5 billion shoppers. According to that data, retailers running their own shopper agents grew sales 59% faster than retailers that had not deployed one, and traffic referred by AI assistants converted at eight times the rate of traffic referred by social platforms.

Those numbers are Salesforce's own reported research, not an independently audited study, and a platform vendor citing performance gains among its own customers carries an obvious selection bias: retailers motivated enough to deploy a shopper agent early are also more likely to be stronger operators generally. The comparison is suggestive, not causal, and should be read that way.

What is independently verifiable is that named retailers are live on the platform now. **PacSun**, whose Chief Digital and Information Officer Shirley Gao has described extending the retailer's catalog into ChatGPT as a way to meet shoppers where they already are, and **Iceland Foods**, where Head of Ecommerce Technology Luke Barber's team piloted Salesforce's Storefront Next ahead of this release, are both named, on-record deployments rather than composite case studies. Nitin Mangtani, Salesforce's EVP and GM of Agentforce Commerce, [framed the timing bluntly](https://www.cxtoday.com/crm/salesforce-agentforce-commerce-generally-available/): "The brands that win will have their Shopper Agent live on their own properties for the 2026 shopping season."

## What This Means Beyond Salesforce's Own Customers

The practical lesson extends past Salesforce's install base. Merchants evaluating any commerce platform, Salesforce or otherwise, should be asking which protocols it speaks natively, not which one it has bet on. A platform locked to a single protocol is a platform that will need re-architecting the moment a competing AI surface takes meaningful share of its customers' shopping traffic.

Salesforce has not disclosed Agentforce Commerce-specific pricing, and general Agentforce credit and per-conversation pricing does not necessarily carry across to the Commerce product line, so cost is a real open question for any retailer sizing this up rather than a solved variable. What is not in question is the data-readiness requirement underneath it. Salesforce's July 6 release did not invent that requirement. It confirmed it, by becoming the first major enterprise commerce platform built to satisfy two rival protocols out of the same data layer, rather than one.

The vendors still building toward a single-protocol integration are making a bet that one AI surface, ChatGPT, Gemini, or whatever comes next, will consolidate agentic shopping the way Google Search consolidated general search. Nothing in the current market structure supports that bet: two separately governed protocols, backed by OpenAI and Stripe on one side and Google's ten-member Tech Council on the other, are both live in production in the same quarter. The more defensible position, and the one Salesforce just took in production rather than on a roadmap slide, is that the surface stays fragmented and the data layer has to serve all of it at once.
`,
        faqs: [
            {
                question: "What is Salesforce Agentforce Commerce?",
                answer: "Agentforce Commerce is Salesforce's suite of AI commerce agents, comprising the Shopper Agent, Buyer Agent, and Merchant Agent, which went generally available on July 6, 2026. The agents handle storefront sales, B2B procurement, and back-office catalog management respectively, with native integrations into ChatGPT, Google Search AI Mode, and the Gemini app."
            },
            {
                question: "Does Salesforce's ChatGPT integration use OpenAI's Agentic Commerce Protocol?",
                answer: "Yes. Salesforce first announced support for the Agentic Commerce Protocol (ACP) with Stripe and OpenAI on October 14, 2025, and that integration underpins the product catalog sync into ChatGPT that reached general availability in July 2026."
            },
            {
                question: "Does Agentforce Commerce also support Google's Universal Commerce Protocol?",
                answer: "Yes. Salesforce has announced native support for Google's Universal Commerce Protocol (UCP), which powers its Gemini app and Google Search AI Mode integrations arriving later in summer 2026. Salesforce is running ACP and UCP simultaneously rather than choosing one."
            },
            {
                question: "Who is the Merchant of Record when a customer buys through ChatGPT via Agentforce Commerce?",
                answer: "The retailer remains Merchant of Record for every transaction. Order data, the customer relationship, and fulfilment stay on the retailer's own systems rather than transferring to OpenAI, consistent with how ChatGPT commerce evolved after OpenAI retired its original in-chat Instant Checkout in March 2026."
            },
            {
                question: "What results is Salesforce reporting from retailers using shopper agents?",
                answer: "According to Salesforce's own Shopping Index, based on analysis of more than 1.5 billion shoppers, retailers running their own shopper agents grew sales 59% faster than those that had not deployed one, and AI-referred traffic converted at eight times the rate of social-referred traffic. These figures are Salesforce's own reported research rather than an independently audited result."
            },
            {
                question: "What does the Buyer Agent do for B2B commerce?",
                answer: "The Buyer Agent orchestrates B2B ordering over WhatsApp and SMS, confirming SKUs through image recognition and applying contract pricing without requiring the buyer to log into a portal. It targets procurement workflows that traditionally required a sales rep or a portal session."
            },
            {
                question: "When do Google Search and Gemini integrations for Agentforce Commerce go live?",
                answer: "Google Search, including AI Mode, and the Gemini app integrations are scheduled for later in summer 2026, following the ChatGPT integration's general availability in July 2026. Salesforce has not published an exact date for the Google-side rollout."
            }
        ]
    },
    {
        id: "28",
        slug: "ghost-citations-cited-by-ai-but-not-named",
        title: "The Ghost Citation Problem: Cited by AI, Never Named",
        category: "Agentic AEO",
        categoryPage: "/agentic-aeo",
        relatedSlugs: ["brand-authority-signals-ai-agents-actually-trust", "schema-markup-is-not-optional-the-aeo-technical-checklist", "openai-partner-network-ai-consulting-land-grab"],
        date: "2026-06-26T09:00:00Z",
        dateModified: "2026-06-26T09:00:00Z",
        author: "AI Velocity",
        readTime: "5 min read",
        image: "/images/insights/ghost-citations-unsplash.webp",
        imageAlt: "Glowing blue network of interconnected nodes and lines, representing how AI answer engines cite many sources while naming few brands",
        excerpt: "AI search can cite your content and still never say your name. New June 2026 data quantifies the gap between being a source and being the brand buyers see.",
        content: `
AI search will cite your content without ever naming your brand. A June 2026 study by Semrush and growth advisor Kevin Indig, analysing 3,981 brand appearances across ChatGPT, Gemini, Google AI Overviews, and Google AI Mode, [found that 74.9% of brand appearances included a citation but only 38.3% included an actual brand mention](https://www.semrush.com/blog/the-ghost-citations-study/). In other words, the majority of the time an answer engine draws on your content, it uses you as a source and never says your name. This is the ghost citation problem, and it breaks the assumption underneath most AEO measurement.

## Citations and Mentions Are Not the Same Win

For a decade, search success meant a link. The link was the destination, the credit, and the conversion path in one. Answer engines have split those apart. A citation is the model using your page as a source. A mention is the model naming your brand in the answer it gives the user. Only 13.2% of appearances in the Semrush dataset were both cited and mentioned.

The distinction matters because users act on mentions, not citations. When a buyer asks ChatGPT which platform to use and the answer recommends three named brands, those three brands win the consideration set. The dozen sources the model quietly read to assemble that answer, including possibly yours, are invisible to the buyer. You can be the research behind the recommendation and still lose the recommendation.

## Why the Two Diverge

The mechanism is straightforward once you see it. Answer engines synthesise. They pull facts from source pages (citations) but they name the entities they have the strongest, most consistent representation of (mentions). A model cites a page because it answered a query. It names a brand because it knows that brand as an entity: a well-defined node with consistent attributes across the web that the model is confident enough to put in front of a user.

That is why a small brand with excellent content can be cited constantly and named rarely, while a brand with weaker content but a strong, consistent entity footprint gets named repeatedly. [BrightEdge has documented the corollary](https://www.brightedge.com/resources/weekly-ai-search-insights/ai-search-same-brands-different-sources): AI engines frequently cite different sources but recommend the same brands. The sources are interchangeable. The named brands are not.

The citation slots are also less stable than they look. Ahrefs, analysing a large sample of AI Overview results, [found that only 38% of cited pages rank in the top 10 for the query, down from 76% a year earlier](https://www.searchenginejournal.com/google-ai-overview-citations-from-top-ranking-pages-drop-sharply/568637/). The source an engine reaches for shifts query to query and month to month. The brand it has learned to name is far more durable. Optimising for the unstable slot while ignoring the durable one is the strategic error the ghost citation data exposes.

## What This Looks Like in a Real Query

Consider a buyer who asks an assistant to recommend a platform for a specific job. The model runs the question, reads a dozen or more pages to assemble context, and returns an answer that names three or four products with a sentence on each. The buyer evaluates those named products and ignores everything else, because everything else is invisible to them.

Your page may have been one of the dozen the model read. If your brand was not in the named shortlist, you contributed the research that sold a competitor. The citation counted in your analytics. The recommendation went to whoever the model was confident enough to name. That asymmetry, repeated across thousands of commercial queries a day, is the commercial cost of the ghost citation gap.

## The Measurement Shift This Forces

Most brands measuring AEO today track citation rate: how often they appear as a source. That number can rise while commercial outcomes flatline, because citation is not the metric that moves buyers. The discipline now is to track two numbers separately:

**Citation rate** tells you whether your content is good enough to be used. It is a content-quality signal.

**Mention rate** tells you whether your brand is strong enough to be recommended. It is an entity-strength signal.

A healthy AEO programme moves both, and a programme that moves only citation rate is optimising the half that does not convert. Treating them as one number hides the gap that the Semrush data just made impossible to ignore.

## How to Become the Named Brand

Closing the gap is an entity problem, not a content-volume problem. Four levers move mention rate.

**Entity consistency.** A model names brands it can resolve confidently. That requires the same brand facts, name, category, founding details, core offering, repeated consistently across your site, your structured data, and the third-party sources the model trusts. Inconsistency across these sources is the single most common reason a frequently-cited brand goes unnamed.

**Brand-entity strength over backlinks.** Independent research into AI citation behaviour finds brand search volume to be the strongest single correlate of citation frequency, ahead of traditional backlinks. Building a recognised entity, the thing people search for by name, feeds the same signal models use to decide who to name.

**Definitional, attributable content.** Write the sentences a model can lift as an answer with your name still attached: clear "X is Y" definitions, named frameworks, and claims specific enough that paraphrasing them without attribution would lose meaning. Generic content gets absorbed; distinctive, named content gets named. We covered the underlying signals in [brand authority signals AI agents actually trust](/news-insights/brand-authority-signals-ai-agents-actually-trust).

**Structured data that ties content to entity.** Schema that connects each page back to a coherent Organization entity helps the model link the source it is citing to the brand it should name. Citation without that link is exactly how a page gets used and the brand gets dropped.

## The Starting Point

The fastest way to find your own ghost citations is to run your top commercial queries through ChatGPT, Gemini, and Google AI Mode and record two things for each: were you cited as a source, and were you named in the answer. The pattern usually emerges within a dozen queries. Where you are cited but not named, the fix is rarely more content; it is tightening the entity, the consistency of your brand facts across the web, and the strength of the named-search demand that teaches models who you are. Treat the named-but-absent queries as the priority backlog, because those are the answers a competitor is currently winning with your research underneath them.

## What to Watch

Two shifts will decide how much this matters. The first is whether the answer engines begin surfacing more named recommendations by default as commercial intent features mature; the more the interface foregrounds named brands, the more expensive the ghost citation gap becomes. The second is measurement tooling: as mention-rate tracking separates from citation tracking across the AEO platforms, the brands that have been quietly cited-but-not-named will see the gap quantified on their own dashboards.

Being cited proves your content earned its place in the answer. Being named is the only version of that win the buyer ever sees. The brands that understand the difference will spend the next year closing it. The rest will keep congratulating themselves on a citation rate that never reaches a customer.
`,
        faqs: [
            {
                question: "What is a ghost citation in AI search?",
                answer: "A ghost citation is when an answer engine uses your content as a source but does not name your brand in the answer it shows the user. A June 2026 Semrush and Kevin Indig study found that 74.9% of brand appearances across ChatGPT, Gemini, and Google's AI surfaces included a citation, but only 38.3% included an actual brand mention, meaning most of the time a brand is used as a source it is never named."
            },
            {
                question: "What is the difference between a citation and a mention in AI answers?",
                answer: "A citation is the model drawing on your page as a source. A mention is the model naming your brand in the answer. Users act on mentions, because the named brands form the consideration set, while the underlying sources are invisible to them. Only about 13% of brand appearances in the Semrush study were both cited and mentioned."
            },
            {
                question: "Why does AI cite my content but not mention my brand?",
                answer: "Answer engines cite pages that answer a query but name entities they can resolve confidently. If your brand is not represented as a strong, consistent entity across your site, your structured data, and trusted third-party sources, the model will use your content and name a competitor it knows better. The gap is an entity-strength problem, not a content-quality problem."
            },
            {
                question: "How do I get named by AI answer engines, not just cited?",
                answer: "Strengthen your brand as an entity: keep brand facts consistent across all sources, build recognised brand search demand, publish definitional and attributable content with named frameworks, and use structured data that links every page back to a coherent Organization entity. These are the levers that move mention rate rather than just citation rate."
            },
            {
                question: "Should I measure citation rate or mention rate for AEO?",
                answer: "Both, separately. Citation rate measures whether your content is good enough to be used; mention rate measures whether your brand is strong enough to be recommended. A programme that moves only citation rate is optimising the half that does not convert, because buyers act on the named brands, not the cited sources."
            }
        ]
    },
    {
        id: "29",
        slug: "colorado-ai-act-delayed-dont-exhale",
        title: "Colorado Just Defanged Its AI Law. Do Not Exhale.",
        category: "News",
        categoryPage: "/news-insights",
        relatedSlugs: ["argentina-non-human-corporations-ai-run-companies", "openai-partner-network-ai-consulting-land-grab", "why-every-enterprise-needs-agentic-readiness-framework"],
        date: "2026-06-25T09:00:00Z",
        dateModified: "2026-06-25T09:00:00Z",
        author: "AI Velocity",
        readTime: "4 min read",
        image: "/images/insights/colorado-ai-act-unsplash.webp",
        imageAlt: "Grid of blue blocks with a single white block standing apart, representing one jurisdiction diverging on AI regulation",
        excerpt: "Colorado delayed and gutted the most-feared US state AI law. Treating the reprieve as permission to stop is the most expensive mistake a business can make.",
        content: `
Colorado has delayed and gutted the most closely watched AI law in the United States. On 14 May 2026, Governor Polis signed SB 189, which pushes the Colorado AI Act's effective date from 30 June 2026 to 1 January 2027 and strips out the provisions businesses feared most. If you deploy AI in hiring, lending, housing, healthcare, or any consequential decision, the temptation is to exhale. That would be a mistake. The deadline did not disappear, the liability did not move, and the rest of the regulatory map is already live.

## What Actually Changed

The original Colorado AI Act (SB 24-205) was the most comprehensive state AI law in the country, built around a duty of care to prevent algorithmic discrimination. [SB 189 repeals and replaces that structure](https://www.hklaw.com/en/insights/publications/2026/05/colorado-governor-signs-sb-189). The headline changes:

**The duty of care is gone.** The obligation to use reasonable care to protect consumers from algorithmic discrimination has been eliminated entirely.

**Risk programmes and impact assessments are gone.** Mandatory risk management programmes for deployers and annual impact assessments, the operational core of the original law, are no longer required.

**The frame shifts from risk to disclosure.** The revised law moves to a narrower, transparency-based regime covering "automated decision-making technology" (ADMT) that makes or materially influences consequential decisions, and it does not take effect until 1 January 2027, [according to multiple legal analyses of the bill](https://www.troutmanprivacy.com/2026/05/colorado-legislature-passes-bill-to-repeal-and-replace-colorado-ai-act/).

In practice, Colorado moved from the toughest AI compliance regime in the country to one of the lighter ones, and bought everyone another six months.

The retreat had been building. A federal magistrate judge stayed enforcement of the original law in late April 2026, and a state working group had spent months arguing the compliance burden would fall hardest on small deployers. SB 189 was the legislature resolving that pressure by rewriting the law rather than letting it take effect as drafted. This is a notable contrast with the direction elsewhere: while Argentina is busy [building legal infrastructure for AI-run companies](/news-insights/argentina-non-human-corporations-ai-run-companies), the most ambitious US state attempt to constrain AI decision-making just got pared back.

## Why It Looks Like a Reprieve

The relief is understandable. Compliance teams had been building toward a 30 June deadline that required impact assessments, bias documentation, and consumer notifications across every high-risk system. That work is suddenly not legally mandatory in Colorado, and it is not due until 2027 even in its reduced form. For a business that was behind, this reads as a pardon.

It is not a pardon. It is a gap between what the law now requires and what the risk environment still demands, and that gap is exactly where avoidable damage happens.

## Why It Is Not

Three reasons the reprieve is a trap.

**The deadline still comes.** 1 January 2027 is not far, and ADMT disclosure obligations still require knowing which of your systems make consequential decisions, what they do, and how to explain them. Organisations that stop now will rebuild the same inventory under time pressure later.

**The rest of the map is already live.** AI regulation did not pause anywhere else. Illinois made AI-driven employment discrimination a civil rights violation effective 1 January 2026. Texas's Responsible Artificial Intelligence Governance Act took effect the same day. California's hiring rules took effect in October 2025, with further bills in the legislature. In the EU, the AI Act's high-risk obligations, which cover AI used in employment, credit, and essential services, [now apply from 2 December 2027 after a deferral agreed in 2026](https://artificialintelligenceact.eu/implementation-timeline/), but the direction is fixed and the documentation it demands is substantial. A business operating across states or borders does not get to follow Colorado's timeline; it has to meet the strictest regime it touches.

**The underlying liability never depended on the statute.** Algorithmic discrimination was illegal before Colorado's AI Act under existing civil rights and anti-discrimination law, and it remains illegal after SB 189. The statute created documentation duties; it did not create the liability. Removing the duty to assess does not remove the exposure if a hiring or lending model produces discriminatory outcomes. It just removes the paper trail that would have helped you catch it first.

## The Operator's Move

The right response to the delay is to keep doing the work, decoupled from any single statute, because every serious framework converges on the same core practices. Maintain an inventory of where AI influences consequential decisions. Test those systems for biased outcomes and document the testing. Keep clear records of what each system does and why. Disclose automated decision-making to the people subject to it. None of this is Colorado-specific. It is what the EU AI Act, the live state laws, and basic litigation defence all require in some form.

A business that treats the Colorado delay as a reason to dismantle its AI governance is optimising for the one jurisdiction that just got easier while ignoring the several that did not. The smart operator banks the extra time as a head start, not a holiday.

## What to Watch

Two things. First, whether Colorado's retreat signals a broader softening or just a single state blinking; a federal preemption push or further state delays would change the calculus, while continued action in Illinois, Texas, and California would confirm the patchwork is here to stay. Second, the first enforcement action anywhere, under any of these regimes, against an AI-driven decision system, which will reprice how seriously boards take the governance work they were tempted to shelve.

The most-feared AI law in America just lost its teeth. The risk it was written to address did not. Confusing the two is the expensive part.
`,
        faqs: [
            {
                question: "Is the Colorado AI Act still happening?",
                answer: "Yes, but in a weaker form and on a later date. On 14 May 2026, Governor Polis signed SB 189, which repeals and replaces the original Colorado AI Act, delays the effective date from 30 June 2026 to 1 January 2027, and removes the duty of care, mandatory risk management programmes, and annual impact assessments in favour of a disclosure-based framework for automated decision-making technology."
            },
            {
                question: "What did SB 189 remove from the Colorado AI Act?",
                answer: "SB 189 eliminated the duty to use reasonable care to prevent algorithmic discrimination, removed mandatory risk management programmes for deployers, and removed annual impact assessment requirements. It shifts the law to a narrower transparency and disclosure regime covering automated decision-making technology that makes or materially influences consequential decisions."
            },
            {
                question: "Does the delay mean businesses can stop their AI compliance work?",
                answer: "No. The new effective date of 1 January 2027 still arrives, other jurisdictions are already enforcing AI rules (Illinois, Texas, and California in 2026, and the EU AI Act's high-risk obligations from December 2027), and algorithmic discrimination remains illegal under existing civil rights law regardless of the statute. Stopping now means rebuilding the same governance later under time pressure and higher exposure."
            },
            {
                question: "What AI employment laws are already in effect in 2026?",
                answer: "Illinois made AI-driven employment discrimination a civil rights violation effective 1 January 2026, Texas's Responsible Artificial Intelligence Governance Act took effect the same day, and California's AI hiring rules took effect in October 2025. The EU AI Act's high-risk obligations covering areas including employment apply from 2 December 2027. AI regulation paused in Colorado, not elsewhere."
            },
            {
                question: "What should businesses do about AI governance now?",
                answer: "Keep the core practices in place regardless of any single law: maintain an inventory of where AI influences consequential decisions, test those systems for biased outcomes and document it, keep clear records of what each system does, and disclose automated decision-making to affected people. Every serious framework, from the EU AI Act to live US state laws, converges on these, so the work is durable even as individual statutes shift."
            }
        ]
    },
    {
        id: "27",
        slug: "openai-partner-network-ai-consulting-land-grab",
        title: "OpenAI's $150M Partner Network and the AI Consulting Land Grab",
        category: "News",
        categoryPage: "/news-insights",
        relatedSlugs: ["spacex-cursor-who-owns-the-ai-build-stack", "ai-agents-hold-a-wallet-stripe-skills", "why-every-enterprise-needs-agentic-readiness-framework"],
        date: "2026-06-24T09:00:00Z",
        dateModified: "2026-06-24T09:00:00Z",
        author: "AI Velocity",
        readTime: "5 min read",
        image: "/images/insights/openai-partner-network-consulting-channel.webp",
        imageAlt: "Abstract network diagram with a central hub connected to many partner nodes, representing OpenAI's certified consultant network",
        excerpt: "OpenAI is spending $150M to certify 300,000 consultants. The real signal is not the money: the model vendor just declared implementation the bottleneck.",
        content: `
OpenAI is spending $150 million to build an army of certified consultants. On 14 June 2026 it launched [the OpenAI Partner Network](https://openai.com/index/introducing-openai-partner-network/), a formal channel programme with the stated goal of training and certifying 300,000 consultants by the end of 2026. The money is the headline. The signal underneath it is bigger: the most valuable AI company in the world has just declared that the bottleneck to AI value is no longer the model. It is implementation. And it intends to industrialise the layer where that implementation happens.

## What OpenAI Announced

The Partner Network is a structured channel programme, the kind of apparatus enterprise software vendors build once a market matures. Partners progress through three tiers, Select, Advanced, and Elite, advancing on sales performance, technical capability, co-sell engagement, and successful customer deployments, [according to coverage of the launch](https://www.channelinsider.com/news-and-trends/openai-debuts-partner-network-backed-by-150m-investment/).

They can earn three specializations: Codex for AI-native software development, Cybersecurity for AI-powered security operations, and Agents for autonomous workflow deployment. The launch roster reads like the management-consulting establishment: Accenture, Bain, BCG, McKinsey, and PwC are among the founding partners.

This is not a developer-relations effort. It is a go-to-market machine, and OpenAI is funding it directly with $150 million rather than waiting for an ecosystem to form on its own.

## The Tell: Value Has Moved to the Implementation Layer

The most important part of the announcement is the reasoning behind it. OpenAI's own framing is that model capability is no longer the main barrier to enterprise AI value; the constraint has shifted to implementation, workflow redesign, and change management. One outlet summarised the move bluntly as [a bet that implementation beats model power](https://www.techtimes.com/articles/318436/20260615/openai-launches-partner-network-150m-bet-that-implementation-beats-model-power.htm).

For a company whose entire valuation rests on frontier models, that is a striking admission. It means the marginal dollar of enterprise value is no longer created by a smarter model. It is created by someone who can wire that model into a real business process, with real data, real governance, and real accountability. That someone is not OpenAI. It is an implementation partner.

This matches what the deployment data has been saying for a year. The gap between organisations experimenting with generative AI and those running it in production remains wide, and the binding constraint is rarely model access. It is the unglamorous work of integration, evaluation, and trust. OpenAI has now priced that gap at $150 million and 300,000 people.

It is also the same logic, one layer up, that drove SpaceX to buy Cursor: when the model itself commoditises, value accrues to whoever owns the surface where the work actually happens. We covered that consolidation in [who owns the tools you build agents with](/news-insights/spacex-cursor-who-owns-the-ai-build-stack). OpenAI cannot acquire 300,000 implementers, so it is certifying them instead, and capturing the channel rather than the headcount.

## Validation and Threat in the Same Move

For anyone in the AI services business, this announcement does two opposite things at once.

It validates the category. When OpenAI commits nine figures to building an implementation channel, it is confirming that the implementation layer is where durable revenue lives. The total addressable market for "help me actually deploy this" is large enough that the model vendor wants a structured cut of it.

It also threatens commoditisation. A certification that 300,000 people will hold by December is, by definition, not a differentiator. It is a floor. The same dynamic played out in earlier enterprise platform eras: once a vendor industrialises its partner channel, "certified in the platform" stops being a reason to hire anyone and becomes the minimum entry requirement. The Big Four consultancies on the launch roster will field thousands of certified bodies. Competing on certification against that is a losing game for everyone smaller.

So the move is simultaneously the best and worst news a boutique AI agency could receive. The market is real and growing. The easy version of the work is about to be flooded.

## The Precedent

This pattern is not new. It is how enterprise software channels always mature. Salesforce and SAP each built vast certified-partner ecosystems, and in both cases the certification quickly became a baseline rather than a mark of distinction. The partners who thrived were not the ones with the most certified staff. They were the ones who built industry-specific intellectual property, owned a measurable business outcome, or specialised so deeply that the scale players could not follow them economically. The firms that competed purely on certification were compressed into low-margin implementation work, and were eventually undercut by the platform vendor's own services arm.

The AI channel will rhyme with this. The $150 million is OpenAI seeding the ecosystem; the margin compression comes later, once certified supply catches up with demand. The right question for a partner reading the announcement is not how quickly they can get certified. It is what they will own once the certification is worthless as a differentiator.

## What Survives Commoditisation

If "certified in OpenAI" is becoming table stakes, the question for any serious AI partner is what is left to compete on. Three things survive.

**Model-agnosticism.** A partner whose entire value proposition is one vendor's certification is structurally captured by that vendor. The agentic stack is not converging on a single model. The same buyer will route different tasks to OpenAI, Anthropic, Google, and open-weight models depending on cost, latency, and capability. The durable partner is the one who architects for that reality, not the one whose incentives are tied to selling more of a single vendor's tokens. Vendor certification and vendor independence are not the same asset, and only one of them protects the client.

**Verified intelligence over generic playbooks.** A certified consultant following a vendor enablement deck produces vendor-shaped outcomes. The differentiated work is grounded in measurement: what is actually happening in this business, in this market, against instruments rather than assumptions. The value is not knowing the model. It is knowing the problem precisely enough that the model is pointed at the right thing.

**Accountability for outcomes, not deployments.** A deployment is an activity. An outcome is a result. As the channel fills with partners certified to deploy, the scarce capability becomes owning the business result on the other side of the deployment, and being able to prove it.

None of this is anti-OpenAI. Its models are excellent and the network will accelerate real adoption. The point is narrower: the differentiation that survives a flooded channel is the part the certification does not cover.

## What It Means for Buyers

For an organisation choosing an AI partner, the Partner Network changes the evaluation. "They are OpenAI certified" is about to carry the same weight as "they have a website." It tells you the partner cleared a floor, nothing more.

The better questions are sharper. Is the partner architecting around your problem or around a single vendor's product roadmap? Can they show measured outcomes rather than a list of deployments? Are they independent enough to tell you when the right answer is a model, a workflow change, or no AI at all? When 300,000 people share the same credential, those questions are what separate a partner from a reseller.

## What to Watch

Three signals will show how this plays out. The first is whether the rival labs respond with their own formal channel programmes; if Anthropic and Google industrialise their partner ecosystems in turn, multi-vendor certification becomes the norm and single-vendor loyalty becomes a liability. The second is margin: as certified supply floods in, the price of generic implementation work will fall, and the partners who survive will be those who moved up the value chain before it did. The third is the buyers themselves, and whether they learn to read past the badge.

OpenAI has confirmed what the market suspected: the model was never going to be the moat. The work is the moat. The Partner Network is OpenAI's move to own the work. The open question is who owns the part of the work that a certification can never capture.
`,
        faqs: [
            {
                question: "What is the OpenAI Partner Network?",
                answer: "The OpenAI Partner Network is a formal channel programme launched on 14 June 2026, backed by a $150 million investment, designed to train and certify consultants and systems integrators who build, sell, and deploy solutions on OpenAI's models. It has a stated goal of certifying 300,000 consultants by the end of 2026, with founding partners including Accenture, Bain, BCG, McKinsey, and PwC."
            },
            {
                question: "Why is OpenAI investing in consultants instead of just better models?",
                answer: "OpenAI's stated rationale is that model capability is no longer the main barrier to enterprise AI value; the bottleneck has shifted to implementation, workflow redesign, and change management. By funding a certified consultant channel, OpenAI is moving to capture the implementation layer where that value is now created, rather than leaving it to form on its own."
            },
            {
                question: "What are the tiers and specializations in the Partner Network?",
                answer: "Partners progress through three tiers, Select, Advanced, and Elite, based on sales performance, technical capability, co-sell engagement, and successful deployments. They can earn three specializations: Codex for AI-native software development, Cybersecurity for AI-powered security operations, and Agents for autonomous workflow deployment."
            },
            {
                question: "Does an OpenAI certification mean a partner is good?",
                answer: "It means the partner has cleared a baseline. With a goal of 300,000 certified consultants by the end of 2026, the certification is becoming table stakes rather than a differentiator. It signals familiarity with OpenAI's products, but it says nothing about model-agnostic architecture, measured outcomes, or independence, which are the factors that actually distinguish partners."
            },
            {
                question: "How should a business choose an AI implementation partner now?",
                answer: "Look past the certification. Ask whether the partner architects around your problem or around a single vendor's roadmap, whether they can show measured outcomes rather than a list of deployments, and whether they are independent enough to recommend a model, a workflow change, or no AI at all. When a credential is shared by hundreds of thousands of consultants, independence and proven results are what separate a genuine partner from a reseller."
            }
        ]
    },
    {
        id: "26",
        slug: "spacex-cursor-who-owns-the-ai-build-stack",
        title: "Who Owns the Tools You Build Agents With? SpaceX Buys Cursor",
        category: "News",
        categoryPage: "/news-insights",
        relatedSlugs: ["openclaw-autonomous-ai-agent-platform-hits-mainstream", "ai-agents-hold-a-wallet-stripe-skills", "x402-protocol-how-machine-to-machine-payments-work"],
        date: "2026-06-17T11:00:00Z",
        dateModified: "2026-06-17T11:00:00Z",
        author: "AI Velocity",
        readTime: "5 min read",
        image: "/images/insights/spacex-cursor-build-stack.webp",
        imageAlt: "SpaceX and Cursor logos displayed together, marking SpaceX's acquisition of Cursor's parent company Anysphere",
        excerpt: "SpaceX is buying Cursor for $60 billion. The real story is not the price: one company now owns the entire stack used to build AI software, chips to editor.",
        content: `
SpaceX is acquiring Cursor, the AI coding tool, in a $60 billion all-stock deal. The number is large, but it is not the point. The point is that a single company now owns the compute, the frontier model, the distribution network, and the developer tool that software, increasingly including AI agents, gets built on. The relevant question for anyone building on these tools is no longer who has the best model. It is who owns the layer you build on, and what else they own.

## The Deal

On 16 June 2026, SpaceX exercised an option to acquire Anysphere, the company behind Cursor, in an all-stock transaction valued at $60 billion, with the deal expected to close in the third quarter of 2026. The "option" language is accurate: the arrangement dates to an April 2026 agreement that gave SpaceX the right to buy Anysphere outright or pursue a smaller collaboration instead.

SpaceX also confirmed that, in its words, "SpaceXAI has been jointly training a model with Cursor, which will be released in Cursor and Grok Build soon." That model is unreleased, so its capabilities remain unverified, but the integration intent is explicit: Cursor becomes a first-party surface for SpaceX's frontier models.

The timing is its own signal. The acquisition came roughly four trading days after [SpaceX's record IPO](https://www.npr.org/2026/06/12/nx-s1-5855004/stock-ai-spacex-ipo-elon-musk), which raised about $75 billion, the largest in history, and pushed the company's market value above $2 trillion. The first major act as a public company was to buy the tool developers use to write code.

## The Stack One Company Now Owns

To understand why this matters, follow the assets. SpaceX acquired xAI on 2 February 2026 in an all-stock deal, folding it in as a wholly owned subsidiary at a combined valuation of roughly $1.25 trillion, [according to public records of the merger](https://en.wikipedia.org/wiki/SpaceXAI). That transaction brought three things under one roof: Grok, the frontier model; X, the social network xAI had itself acquired in 2025; and Colossus, the supercomputer cluster in Memphis. By mid-2026, xAI had ceased to exist as a separate company, its operations absorbed into a division now referred to as SpaceXAI.

The Cursor acquisition adds the final layer. Lay the assets out in order and the shape is unmistakable:

**Compute.** The Colossus supercomputer trains the models.

**The model.** Grok is the frontier system those machines produce.

**Distribution.** X is the surface where outputs reach hundreds of millions of people.

**The build tool.** Cursor is where developers write software, and where agentic systems are increasingly assembled.

This is vertical integration of the entire AI production line, from the silicon that trains a model to the editor where a developer ships against it. No competitor currently owns all four layers outright.

## What SpaceX Is Actually Buying

Cursor is not a token acquisition for a company this size. Anysphere was founded in 2022 and built Cursor into one of the fastest-growing developer tools on record, [reportedly generating around $2.6 billion in annualised revenue](https://www.techrepublic.com/article/news-spacex-cursor-acquisition/) and crossing $1 billion annualised in late 2025. Its backers before the deal read like a map of the AI industry's capital: Andreessen Horowitz, Thrive Capital, Nvidia, and Google. Pre-deal fundraising discussions reportedly valued the company near $50 billion, which makes the $60 billion price a real premium rather than a distressed sale.

What that buys is not just revenue. It is a daily relationship with a large base of professional developers and, through them, a continuous stream of signal about how software is actually written: which problems developers hit, which patterns recur, and which model outputs get accepted or rejected. For a company trying to build, in its own framing, "the world's most useful AI models," ownership of that feedback loop is at least as valuable as the subscription income. The tool is also a data position.

## Why Vertical Integration Changes the Calculus

A coding tool feels neutral. You point it at whichever model you prefer, and it helps you write. Cursor built its business partly on exactly this neutrality, routing to models from multiple providers depending on the task.

Ownership complicates that. When the tool and a competing frontier lab share a parent, the incentives around defaults, pricing, and model routing change, even if nothing is forced. The questions a serious team now has to ask are concrete. Which model is the default, and who benefits from that default. What happens to the code and context that pass through the tool, and whose systems can see them. If you are building agents that may one day call Anthropic's or OpenAI's models, are you doing that inside an environment owned by a direct competitor to both.

None of this assumes bad behaviour. It is simply that a tool owned by a neutral startup and a tool owned by a vertically integrated frontier lab are not the same product, even if the interface is identical on the day the deal closes. The ownership is now part of the technical decision.

## The Precedent It Sets

SpaceX is not alone in reaching for the developer surface. The frontier labs have been building or absorbing the tools developers use, because that surface is where model preference is set in practice. Cursor's named competitors are Anthropic's Claude Code and OpenAI's Codex, each tied to its own lab's models. The build layer is consolidating into the same small set of companies that own the models, and the SpaceX-Cursor deal is the most complete version of that pattern so far.

For the wider agentic economy, this is the layer beneath the one most coverage focuses on. The protocols that let agents transact, [settlement standards such as x402](/news-insights/x402-protocol-how-machine-to-machine-payments-work) and the payment skills that let [agents hold spending power](/news-insights/ai-agents-hold-a-wallet-stripe-skills), determine how agents act in the world. The build stack determines who controls how those agents are made in the first place. Consolidation at the build layer is the quieter and arguably more consequential move.

## What Operators Should Actually Do

The response is not to abandon a tool the moment its owner changes. It is to treat the build layer as an architectural decision rather than a convenience one.

Keep your agent architecture model-agnostic. Route model calls through an abstraction layer rather than hard-coding a single provider, so swapping the underlying model is a configuration change and not a rebuild. The team that can move from one frontier model to another in an afternoon has leverage; the team whose entire workflow assumes one tool's default does not.

Understand where your code and context flow, and whose infrastructure processes them, before that becomes a competitive concern rather than a privacy one. For proprietary or regulated codebases, that means knowing what a tool transmits, what it retains, and whether its owner competes with you, and setting policy on that basis rather than on the convenience of the editor.

And treat ownership changes in your toolchain as architectural events, not background noise. When a tool you depend on is acquired by a company with its own model, its own cloud, and its own commercial agenda, the right response is to re-evaluate the dependency deliberately, the same way a prudent business reassesses a critical supplier that has just been bought by a competitor.

## What to Watch

Three signals will show how far this reshapes the build layer. The first is the joint model: when the SpaceXAI and Cursor model ships in Cursor and Grok Build, watch whether it becomes the default and how aggressively rival models are deprioritised. Defaults are where neutrality quietly ends. The second is the response from the other labs: whether Anthropic, OpenAI, and Google tighten their own developer tools in reply, accelerating the consolidation rather than resisting it. The third is enterprise reaction: whether large engineering organisations begin writing model and tool portability into their procurement, the way they once demanded it of cloud providers.

The deal is a reminder that in the AI economy, the tool is rarely just a tool. It is a position in someone else's stack. Knowing whose stack you are standing in, and what that owner gains every time you use it, is now part of the job.
`,
        faqs: [
            {
                question: "Did SpaceX really acquire Cursor?",
                answer: "Yes. On 16 June 2026, SpaceX exercised an option to acquire Anysphere, the company behind the Cursor AI coding tool, in a $60 billion all-stock transaction. The deal is expected to close in the third quarter of 2026, after which Cursor becomes a wholly owned SpaceX subsidiary."
            },
            {
                question: "Why does SpaceX own Grok and what happened to xAI?",
                answer: "SpaceX acquired xAI on 2 February 2026 in an all-stock deal at a combined valuation of around $1.25 trillion. That brought Grok, the X social network, and the Colossus supercomputer under SpaceX, and by mid-2026 xAI had ceased to exist as a separate company, operating as a division referred to as SpaceXAI."
            },
            {
                question: "What is Cursor and who is Anysphere?",
                answer: "Cursor is an AI-assisted coding tool used to generate, edit, and review software, built by Anysphere, a company founded in 2022. It is widely adopted by professional developers and reportedly generates around $2.6 billion in annualised revenue. Its named competitors include Anthropic's Claude Code and OpenAI's Codex."
            },
            {
                question: "What does the SpaceX-Cursor deal mean for developers using Cursor?",
                answer: "Cursor historically routed to models from multiple providers, which made it feel model-neutral. Under SpaceX ownership, the incentives around default models, routing, and data handling change, because the tool now shares a parent with a competing frontier lab. The practical advice is to keep agent architectures model-agnostic and to understand where code and context flow."
            },
            {
                question: "How does this fit the wider agentic AI stack?",
                answer: "Protocols like ACP, AP2, and x402 govern how AI agents transact, and payment skills let agents hold spending power. The SpaceX-Cursor deal concerns a different layer: the tools used to build agents in the first place. Consolidation of that build layer into the same companies that own the frontier models is a quieter but significant shift in who controls agent development."
            }
        ]
    },
    {
        id: "25",
        slug: "ai-agents-hold-a-wallet-stripe-skills",
        title: "AI Agents Can Now Hold a Wallet: What Stripe Skills Mean",
        category: "Agentic Payments",
        categoryPage: "/agentic-payments",
        relatedSlugs: ["x402-protocol-how-machine-to-machine-payments-work", "autonomous-payment-settlement-what-cfos-need-to-know", "machine-to-machine-negotiation-protocols-reshaping-commerce"],
        date: "2026-06-17T09:00:00Z",
        dateModified: "2026-06-17T09:00:00Z",
        author: "AI Velocity",
        readTime: "6 min read",
        image: "/images/insights/ai-agents-hold-a-wallet-stripe-skills.webp",
        imageAlt: "Stylised winged-helmet figure representing an autonomous AI agent, illustrating Hermes Agent gaining Stripe payment skills",
        excerpt: "An open-source AI agent just gained Stripe payment skills. The shift that matters is not that agents can pay, but that they can now hold spending power.",
        content: `
Autonomous AI agents can now hold and spend money under programmable limits. On 16 June 2026, Nous Research integrated a full suite of [Stripe skills into its open-source Hermes Agent](https://hermes-agent.nousresearch.com/), letting an agent buy products, pay per-call APIs, and provision its own SaaS, with configurable safety limits on every action. The capability that matters here is not that an agent can complete a payment. Checkout was already solved. It is that an agent can now hold scoped spending authority of its own.

## The Threshold That Just Moved

For the past year, agentic commerce has been about teaching agents to pass through human payment rails. An agent filled a cart, an agent reached a checkout, an agent submitted a card. The money still belonged to a person, and the agent borrowed access to it one transaction at a time.

Holding a wallet is a different category of capability. An agent with delegated spending authority does not ask permission per purchase; it operates within a budget and a ruleset that a human set once. That is the line Hermes Agent and Stripe just crossed in public: the agent buys, pays per call, and even rents its own infrastructure, while the human supervises through limits rather than approvals.

The distinction is easy to miss because the demo looks like ordinary shopping. The mechanism underneath is not ordinary. It is the difference between an agent that can use your money and an agent that has been given money to use. The first borrows trust for a moment; the second is delegated it standing, and standing delegation is what turns an assistant into an operator. Every consequential question that follows, security, accountability, what happens when the agent is wrong, flows from that single shift.

## What Stripe Actually Built

The Hermes integration sits on top of payment primitives Stripe has been assembling through 2026. Stripe announced 288 launches at its Sessions 2026 conference, with the unifying thesis that payments are shifting from transaction infrastructure for humans into programmable infrastructure for machines, [as Forrester summarised it](https://www.forrester.com/blogs/stripe-sessions-2026-stripe-is-rearchitecting-payments-for-an-agentic-ai-economy/). Four primitives do the load-bearing work, [detailed on Stripe's own blog](https://stripe.com/blog/giving-agents-the-ability-to-pay):

**Shared Payment Tokens** are machine-native payment credentials with scoped controls over amount, currency, and merchant. The agent transacts without ever holding the underlying card details.

**Link wallet for agents** lets a consumer grant an agent programmatic access through an OAuth flow. The agent requests single-use cards or shared payment tokens backed by the user's existing payment methods, and never sees the raw credentials.

**Issuing for agents** exposes Stripe's full card-issuance API, so a developer can build a custom agent wallet with single-use virtual cards, fund storage, spending controls, and fraud tooling.

**The Machine Payments Protocol** is Stripe's standard for agent-to-service payment, described by the company as still gaining adoption while the broader ecosystem catches up.

Together these turn "let an agent pay" from a bespoke integration into a configurable product.

## How Skills Package the Capability

The reason this reached an open-source agent so quickly is the packaging format. In Hermes Agent, a skill is a SKILL.md file with a name, a description, and a procedure, loaded into context only when the agent needs it. Capabilities install through a Profile Builder dashboard that Nous Research [shipped on 11 June 2026](https://www.marktechpost.com/2026/06/11/nous-research-ships-hermes-agent-profile-builder-identity-model-skills-and-mcp-servers-in-one-dashboard-flow/), alongside model choice and MCP server configuration.

A skill is therefore a distribution unit. A payment provider writes one skill definition, and every agent on the platform can adopt the capability without a custom build. This is why "Stripe skills" arrived as a bundle rather than a single feature: the format lets a whole suite of payment actions ship at once.

## Why the Safety Limits Are the Product

The headline is the spending. The product is the constraint.

An agent that can spend without bounds is a liability no business will deploy. An agent that spends within a per-action limit, against a scoped token, on an approved merchant list, is something a finance team can sign off on. Stripe's shared payment tokens carry exactly these scoped controls, and Hermes attaches configurable limits to every action. The guardrail is not a footnote to the capability. It is the thing that makes the capability deployable.

This inverts how most agent features are sold. The interesting engineering is rarely the action the agent can take; it is the precision of the boundary around it. Whoever owns the limit owns the trust, and trust is the gate on real money moving through autonomous systems.

## Where This Sits in the Agentic Commerce Stack

The agentic commerce stack now has a recognisable shape, and agent-held wallets are the newest layer. Checkout is handled by the Agentic Commerce Protocol from OpenAI and Stripe. Authorisation, proving an agent may act on a human's behalf, is handled by Google's Agent Payments Protocol. Settlement, the actual movement of value, runs over standards such as [the x402 protocol](/news-insights/x402-protocol-how-machine-to-machine-payments-work).

Agent-side wallets and skills sit on top of all three. The protocols define how a transaction happens; the wallet defines whose budget it draws on and under what rules. The Hermes and Stripe integration is the first widely visible point where those layers meet inside a single consumer-facing agent.

## The New Attack Surface

Giving an agent a budget creates a risk that did not exist when humans approved every purchase. An autonomous agent reads untrusted input: web pages, API responses, the contents of a message it was asked to process. If that input can influence the agent's decisions, and the agent holds spending authority, then a successful prompt injection stops being a content problem and becomes a financial one.

This is why the scoped controls are not optional polish. A shared payment token capped at a small amount, restricted to a named merchant, and valid for a single use, contains the blast radius of a compromised agent. An attacker who hijacks the agent's reasoning still cannot drain an account, because the credential the agent holds was never capable of draining one. Security in agentic payments is moving from detecting bad actors after the fact to bounding what any actor, legitimate or compromised, is permitted to do in advance.

Stripe's design reflects that assumption. The credentials are scoped, the cards can be single-use, and the human sets the envelope rather than reviewing the contents. The system is built on the premise that the agent will sometimes be wrong or hijacked, and should hold regardless. That premise, not the convenience, is what makes the capability defensible.

## Why Open Source Changes the Distribution

The detail that should hold an operator's attention is not the partnership itself. It is that the agent receiving payment power is open source. Payment capability is no longer gated behind one proprietary platform a business could choose to wait out. A SKILL.md definition is portable, and any open agent that runs on a laptop, a server, or a messaging platform can install it.

That reshapes the adoption curve. When a capability ships inside a single company's walled product, a brand can reasonably wait to see whether that product wins. When the same capability ships as an open format any agent can adopt, waiting is a bet against the whole category rather than one vendor. The question stops being whether a given platform succeeds and becomes how many agents, across how many platforms, will arrive able to pay.

## What This Means for Operators

The practical consequence is narrow and concrete. If autonomous agents increasingly arrive holding their own budgets, the businesses they can transact with are the ones exposing machine-readable prices, terms, and payment endpoints. An agent with a wallet and a spending limit will route around any merchant that still requires a human to complete a purchase.

The work is not to issue your customers an agent. It is to make sure that when their agent shows up with money to spend, your commercial surface can take it. The wallet has moved to the agent's side of the table.

## What to Watch

Three signals will show whether agent-held wallets become infrastructure or stay a demo. The first is auto-approval. Stripe's Link wallet requires per-transaction consent today, with spending limits and automatic approval described as planned. The moment a human can set a budget and step away entirely is the moment the capability becomes genuinely autonomous rather than assisted.

The second is the breadth of skills. Payment is one suite, and the same packaging that delivered it can deliver procurement, logistics, and contracting. An agent that can pay is useful; an agent that can pay, source, and negotiate is an economic actor.

The third is the merchant side. None of this matters commercially until the businesses an agent wants to buy from expose machine-readable prices, terms, and payment endpoints. The capability now exists on the agent's side. Whether it has anywhere to spend depends on how fast the rest of the market becomes machine-transactable. The question for every brand is no longer whether to prepare for this, but whether its infrastructure is ready to be paid by a machine before its competitors' is.
`,
        faqs: [
            {
                question: "What are Stripe skills for AI agents?",
                answer: "Stripe skills are packaged capabilities that let an AI agent make payments through Stripe's infrastructure: buying products, paying per-call API fees, and provisioning services, each with configurable safety limits. In Nous Research's Hermes Agent, they were added as an installable suite on 16 June 2026, built on Stripe primitives including Shared Payment Tokens and Link wallet for agents."
            },
            {
                question: "Can an AI agent have its own payment method?",
                answer: "Yes. Through Stripe's Issuing for agents and Link wallet for agents, an agent can be granted programmatic access to single-use cards or Shared Payment Tokens backed by a human's existing payment methods. The agent operates within a budget and ruleset rather than asking permission for each individual purchase, which is what distinguishes holding a wallet from borrowing one."
            },
            {
                question: "What is Hermes Agent?",
                answer: "Hermes Agent is an open-source, self-improving AI agent from Nous Research that runs on the command line, a desktop app, and messaging platforms. Capabilities are configured through a Profile Builder dashboard using Skills, defined as SKILL.md files, and MCP servers. It is unrelated to the Hermès luxury brand."
            },
            {
                question: "How do safety limits on agent payments work?",
                answer: "Stripe's Shared Payment Tokens carry scoped controls over amount, currency, and merchant, and the agent never sees the underlying card credentials. Hermes attaches configurable limits to every action. These constraints are what make autonomous spending deployable for a business, because a finance team can bound exactly what an agent is permitted to do."
            },
            {
                question: "How does this relate to ACP, AP2, and x402?",
                answer: "Those protocols define how an agent transacts: ACP handles checkout, Google's AP2 handles authorisation, and x402 handles settlement. Agent-held wallets and Stripe skills sit on top, defining whose budget a transaction draws on and under what rules. The Hermes and Stripe integration is an early case of all these layers meeting inside one agent."
            }
        ]
    },
    {
        id: "24",
        slug: "argentina-non-human-corporations-ai-run-companies",
        title: "Argentina Moves to Legalise AI-Run 'Non-Human Corporations'",
        category: "News",
        categoryPage: "/news-insights",
        relatedSlugs: ["x402-protocol-how-machine-to-machine-payments-work", "machine-to-machine-negotiation-protocols-reshaping-commerce", "autonomous-payment-settlement-what-cfos-need-to-know"],
        date: "2026-06-10T09:00:00Z",
        dateModified: "2026-06-10T09:00:00Z",
        author: "AI Velocity",
        image: "/images/insights/argentina-non-human-corporation.webp",
        imageAlt: "Argentine President Javier Milei raising a fist at a podium, illustrating his push to legalise AI-run non-human corporations",
        readTime: "4 min read",
        excerpt: "Argentina has proposed the first legal framework for companies owned and run entirely by AI. Here is what the 'non-human corporation' bill actually says.",
        content: `
Argentina has proposed the world's first legal framework for companies owned and operated entirely by artificial intelligence. On 4 June 2026, President Javier Milei used a [Financial Times op-ed](https://www.batimes.com.ar/news/argentina/milei-promises-tech-firms-new-laws-and-unregulated-ai-in-argentina.phtml) to invite AI firms to a deliberately unregulated, low-tax Argentina, and a bill already before the Senate would create a new corporate category, the "non-human corporation", carrying full legal personality with no requirement for any human shareholder. Two clarifications matter before the analysis: this is not legal personhood for the AI model itself, and it is not yet law.

## What Argentina Actually Proposed

Milei's pitch rests on three stated pillars: a commitment to keep AI unregulated, the creation of the non-human corporation, and a low corporate tax rate. He framed the moment in historical terms, arguing Argentina should "become for AI what Amsterdam was for the age of sail."

The enabling legislation is a draft General Companies Law, authored by deregulation minister Federico Sturzenegger and sent to the Senate in late May 2026. It would replace Law 19,550, the corporate statute that has governed Argentine companies since 1972, making this the deepest reform to the country's company law in over five decades.

The bill creates two new structures, [explained in detail by the Argentine fact-checking outlet Chequeado](https://chequeado.com/el-explicador/reforma-de-la-ley-de-sociedades-que-son-las-dao-y-las-sociedades-automatizadas-y-cuales-son-los-riesgos-que-advierten-especialistas/). A sociedad automatizada (automated company) is a firm whose business is carried out by autonomous algorithmic systems or AI agents, without requiring human employees or managers for ordinary operation. A DAO (decentralised autonomous organisation) is a blockchain-governed structure where holdings are tokens and decisions are executed by protocol. Both would receive full legal personality and limited liability, meaning they can own assets, sign contracts, and answer for damages with their own capital.

## What It Is Not

For a topic this charged, precision is the story. Three corrections separate the reality from the headlines.

It is not personhood for the AI. The legal personality attaches to the corporate wrapper, not to the model running it. An AI agent gains capability only because the company around it can hold a bank account and sign a contract. The agent itself is not a legal person.

It is not regulation. Milei's first pillar is the absence of rules. The proposal is a deliberate non-regulation strategy, positioning Argentina as a single national special economic zone for AI, the approach Switzerland and Singapore once used to capture crypto and fintech.

It is not law. The bill stalled in the Senate in early June 2026, with the governing bloc lacking a safe vote margin amid an unrelated dispute over judicial nominations. Passage and timing remain unsettled.

## The Collision With Anthropic and Harari

The proposal landed inside a single extraordinary week. On 4 June, the same day as Milei's op-ed, [Anthropic published a warning](https://www.anthropic.com/institute/recursive-self-improvement) that AI is approaching "recursive self-improvement" and argued it would "likely be a good thing" to have the option to slow or pause frontier development. Milei's message was the precise opposite: break free of restraint.

Five days later, on 9 June, the historian Yuval Noah Harari used his own Financial Times column to argue against exactly this kind of law. Granting legal personhood to AI-run corporations, [Harari warned](https://www.batimes.com.ar/news/argentina/milei-defends-unregulated-ai-push-after-warning-from-historian-yuval-noah-harari.phtml), hands them "a master key" to financial and political systems, and risks creating "not a company-state, but an AI-state." Milei responded on X the same day, thanking Harari and saying he was preparing a rebuttal.

The split is not fringe. On Milei's side, OpenAI's Sam Altman has publicly backed his vision of AI-driven growth. Against it, domestic critics including former lawmaker Elisa Carrió have called the plan "a catastrophic experiment for human dignity."

## Why This Matters for Agentic Commerce

Strip away the politics and a structural point remains. The agentic commerce stack has been solving how an autonomous agent transacts. Argentina is the first jurisdiction to legislate who the agent legally is when it does.

The protocol layers are already live. The Agentic Commerce Protocol, from OpenAI and Stripe, handles checkout. Google's Agent Payments Protocol handles authorisation. The [x402 protocol handles settlement](/news-insights/x402-protocol-how-machine-to-machine-payments-work). What none of them resolve is legal standing: when an agent owns inventory, signs a supply contract, or is sued over a transaction, which legal entity is on the other side. The non-human corporation is an answer to that question, and it is the first one any government has put into a bill.

For operators, the signal is not to incorporate an AI in Buenos Aires. It is that the legal infrastructure for autonomous economic actors has entered live legislative debate, years ahead of where most boards assume it sits. The jurisdictions that resolve agent legal identity will shape where agent-run commerce is domiciled, the same way company-formation rules already shape where firms register today.

## What to Watch

Three markers will signal whether this is a turning point or a provocation. First, the Senate vote: whether Sturzenegger can assemble a majority, or the bill dies in committee. Second, imitation: whether any other jurisdiction proposes a comparable corporate category, which would mark the start of regulatory competition rather than a one-country experiment. Third, the infrastructure underneath it: Argentina has a letter of intent with OpenAI and Sur Energy for Stargate Argentina, a Patagonian data centre of up to 500MW and a reported $25 billion, the financial bet that the legal pitch is designed to attract.

Argentina has not changed the law yet. It has changed the question. The debate over who can own a company is now open, and autonomous agents are in it.
`,
        faqs: [
            {
                question: "What is a non-human corporation?",
                answer: "A non-human corporation is a proposed legal category in Argentina for a company owned and operated entirely by AI agents or robots, with human shareholders permitted but not required. It would hold full legal personality, meaning it can own assets, sign contracts, and be liable for damages with its own capital. The proposal was put forward by President Javier Milei in June 2026 and is not yet law."
            },
            {
                question: "Did Argentina give AI legal personhood?",
                answer: "No. The proposed legal personality attaches to the corporate entity, not to the AI model itself. An AI agent gains practical capability because the company around it can hold accounts and sign contracts, but the agent is not recognised as a legal person. This distinction is central to understanding the proposal accurately."
            },
            {
                question: "Is Argentina's AI corporate law in force?",
                answer: "No. The draft General Companies Law was sent to the Argentine Senate in late May 2026 but stalled in early June when the governing bloc lacked a sufficient vote margin. It would replace Law 19,550, in force since 1972, but its passage and timing remain uncertain as of June 2026."
            },
            {
                question: "What are sociedades automatizadas and DAOs in the bill?",
                answer: "A sociedad automatizada, or automated company, is a firm whose business is carried out by autonomous algorithms or AI agents without requiring human employees or managers. A DAO, or decentralised autonomous organisation, is a blockchain-governed structure where holdings are tokens and decisions execute by protocol. The bill would grant both full legal personality and limited liability."
            },
            {
                question: "How does Argentina's proposal relate to agentic commerce protocols?",
                answer: "Protocols such as ACP, AP2, and x402 define how an autonomous agent checks out, is authorised, and settles payment. Argentina's non-human corporation addresses a different gap: the legal identity of the agent-run business when it owns assets or enters contracts. It is the first government attempt to define who an autonomous economic actor legally is."
            }
        ]
    },
    {
        id: "1",
        slug: "the-end-of-legacy-seo",
        title: "The End of Legacy SEO: Transitioning to Agentic AEO",
        category: "Agentic AEO",
        categoryPage: "/agentic-aeo",
        relatedSlugs: ["schema-markup-is-not-optional-the-aeo-technical-checklist", "why-every-enterprise-needs-agentic-readiness-framework"],
        date: "2026-03-01T08:00:00Z",
        author: "AI Velocity Engineering",
        readTime: "10 min read",
        image: "/images/insights/the-end-of-legacy-seo.webp",
        excerpt: "Traditional search engines are being replaced by autonomous LLM agents. If your brand relies on keywords rather than JSON-LD and semantic legibility, your discovery pipeline is obsolete.",
        content: `
## The Structural Fracture: Why Legacy SEO is Collapsing

For three decades, the digital commerce landscape has been governed by a single paradigm: optimise for the search engine results page. Brands invested billions in keyword research, backlink strategies, meta tag refinement, and page speed optimisation, all designed to rank higher in a list of blue links presented to a human user.

That paradigm is now structurally obsolete.

The emergence of autonomous LLM agents, systems like ChatGPT, Google Gemini, Perplexity, and Claude, has fundamentally altered how consumers and enterprises discover, evaluate, and purchase products and services. These agents do not browse websites. They do not click links. They do not read your carefully crafted landing pages. Instead, they ingest structured data, verify provenance, and synthesise answers in real time.

If your brand's entire discovery strategy is built on ranking in Google's traditional index, you are optimising for an interface that is rapidly losing its monopoly on commercial intent. According to [6sense's 2025 Buyer Experience Report](https://6sense.com/science-of-b2b/buyer-experience-report-2025/), based on nearly 4,000 B2B buyers globally, 94% now use large language models during their purchase journey, primarily to synthesise research and analyse data. The velocity of this shift is what catches most organisations off guard.

## What is Agentic Answer Engine Optimisation (AEO)?

Agentic AEO is the discipline of making your brand, products, and institutional knowledge natively legible to autonomous AI agents. Unlike traditional SEO, which optimises for human-readable web pages, AEO optimises for machine-readable data structures.

The core objective shifts from **"rank higher in search results"** to **"become the definitive cited source within the generative model's response."**

This distinction is critical. When an LLM answers a user's query about the best enterprise payment solution, it does not present a list of ten options. It presents one or two authoritative answers, drawn from sources it has determined to be structurally trustworthy. If your organisation's data is not in a format the agent can parse, verify, and cite, you are invisible.

The implications extend beyond simple discoverability. In the agentic commerce model, the AI agent does not merely recommend, it executes. An autonomous purchasing agent can evaluate your product data, compare it against competitors, negotiate pricing through smart contract protocols, and complete a transaction, all without a human ever visiting your website. The brands that win in this environment are those whose data is comprehensive, verifiable, and instantly accessible.

### The Three Pillars of Agentic Legibility

**1. Semantic Data Architecture (JSON-LD)**

JSON-LD (JavaScript Object Notation for Linked Data) is the foundational language of agentic legibility. It allows you to describe your products, services, organisational structure, pricing logic, and expertise in a format that LLMs can ingest without ambiguity.

A traditional product page might describe a service through paragraphs of marketing copy. An AEO-optimised page wraps that same information in deeply nested JSON-LD schemas, Organisation, Product, Offer, Review, FAQ, HowTo, creating a machine-readable knowledge graph that an agent can traverse in milliseconds.

The depth of your schema implementation directly correlates with your citation probability. A product page with a basic Product schema has a baseline chance of being referenced. A product page with nested Offer, AggregateRating, Brand, Review, and FAQ schemas multiplies that probability by providing the agent with every data point it needs to construct a confident, authoritative answer.

Here is where most agencies get it wrong: they tell you to add more schema types. We have found the opposite to be true. **Schema accuracy matters more than schema volume.** A single, deeply accurate Product schema with verified pricing, genuine reviews, and correct availability data will outperform ten loosely implemented schemas filled with boilerplate or outdated values. The agent is not counting your schemas, it is stress-testing each one against cross-referenced data points from other sources. One inconsistency and the entire domain's trust score degrades.

**2. Cryptographic Provenance and Domain Authority**

LLM agents are increasingly sophisticated about source verification. They evaluate not just what you say, but whether your domain has the structural authority to say it. This includes HTTPS certification, consistent NAP (Name, Address, Phone) data across the web, verified authorship metadata, and a clean backlink profile free from manipulative practices.

The agents of 2026 treat your domain's data integrity the same way a financial auditor treats a balance sheet, if the numbers do not reconcile, the entire submission is discarded.

Provenance extends to content authorship. Articles and insights published under verified authors with demonstrable expertise in their field carry significantly more weight in LLM citation models than anonymous or generic corporate content. Every piece of content your organisation publishes should have clear, verifiable authorship metadata embedded in its structured data.

**3. Sub-100ms Response Latency**

When an LLM scraper requests your data, it operates within strict latency thresholds. If your server takes three seconds to respond, a delay that might be imperceptible to a human visitor, the agent has already moved on to a faster competitor. Agentic AEO demands infrastructure-level optimisation: edge-cached responses, headless APIs that bypass visual rendering entirely, and pre-computed data payloads that can be served in under 100 milliseconds.

This requirement fundamentally challenges the architecture of most enterprise websites. Traditional content management systems render pages dynamically, assembling HTML from database queries, template engines, and plugin pipelines. Each of these layers adds latency. A headless architecture eliminates this overhead by serving pre-built JSON payloads directly from the edge, giving autonomous agents exactly what they need in the format they require.

## The Death of Keywords, The Rise of Knowledge Graphs

Traditional SEO practitioners have spent decades refining keyword strategies, identifying high-volume search terms, mapping them to landing pages, and optimising content around those terms. This approach assumes a fundamental truth that is no longer valid: that the user will type a query, scan a list of results, and click through to a website.

In the agentic model, there is no list. There is no click. The agent synthesises an answer from multiple structured sources and presents it as a single, authoritative response. The question is not whether your page ranks for "best enterprise payment solution", the question is whether your structured data is comprehensive enough that the agent cites you as the definitive answer.

This requires a shift from keyword mapping to **knowledge graph construction**. Instead of asking "what terms do our customers search for?", organisations must ask "what is the complete, structured representation of everything we know and offer?"

A knowledge graph is not a sitemap. It is a living, interconnected representation of your organisation's entire intellectual and commercial output. Products link to categories, categories link to use cases, use cases link to case studies, case studies link to measurable outcomes. Every node in the graph is a potential entry point for an autonomous agent seeking a definitive answer.

## Implementation Protocol: From Legacy SEO to Agentic AEO

Transitioning from legacy SEO to Agentic AEO is not a cosmetic update. It requires a fundamental restructuring of how your organisation publishes and maintains its digital presence.

### Phase 1: Audit and Baseline

Begin by auditing your current structured data implementation. Most organisations have minimal or boilerplate JSON-LD, a basic Organisation schema, perhaps a few Product entries. Agentic AEO demands depth: nested schemas that connect your products to reviews, your services to case studies, your team members to their published expertise.

From our experience running AEO transitions, the first thing we audit is never the JSON-LD itself, it is the server response headers. Specifically, we check whether your pages return a \`Content-Type\` of \`application/ld+json\` alongside the HTML, and whether the \`Cache-Control\` headers are configured for sub-second edge delivery. We have seen organisations with perfect schema markup fail AEO audits simply because their CDN was stripping structured data from cached responses. The infrastructure layer is invisible to most SEO tools, which is precisely why it is the first place we look.

Use tools like Google's Rich Results Test, Schema.org validators, and LLM-specific crawl analysers to establish a baseline of your current machine legibility. Identify every page on your domain and assess whether it has structured data, whether that data is accurate, and whether it is comprehensive enough to serve as a standalone data source for an autonomous agent.

### Phase 2: Implement Deep Structured Data

Deploy comprehensive JSON-LD across every page of your digital estate. Each product should have a full Product schema with Offer, AggregateRating, and Brand references. Each article should have an Article schema with Author, Publisher, and datePublished metadata. Each service page should include a Service schema with hasOfferCatalog and providerMobility attributes.

Critical schema types for agentic commerce include Organisation, Product, Offer, Service, Article, FAQ, HowTo, Review, Person (for team and author pages), and Event. The more comprehensively you implement these schemas, the more data points the agent has to construct its assessment of your authority.

### Phase 3: Decouple the Frontend

Adopt a headless architecture that separates your visual presentation layer from your data layer. This allows autonomous agents to access your raw APIs directly, bypassing the overhead of HTML rendering, CSS parsing, and JavaScript execution. The agent does not need your hero image or your animated navigation bar, it needs your data, served fast and clean.

Headless commerce platforms like Medusa, Saleor, and commercetools are purpose-built for this paradigm. They expose product catalogues, inventory levels, pricing logic, and transactional endpoints as pure API layers, enabling both human-facing frontends and agent-facing data pipelines to operate from the same source of truth.

### Phase 4: Monitor Agent Behaviour

Implement analytics that track not just human visitors, but agent interactions. How frequently are LLM scrapers hitting your APIs? Which schemas are being ingested? Where are agents dropping off due to malformed data or latency issues? This telemetry is the new analytics frontier.

Server-side logging should capture user agent strings associated with known LLM crawlers. Track response times, error rates, and schema validation results for these automated requests separately from human traffic. This data will reveal which parts of your knowledge graph are being cited and which are being ignored.

## The Commercial Imperative

The organisations that will dominate commercial discovery in 2026 and beyond are those that treat their data as a first-class product. Your structured data is not a technical checkbox, it is your primary interface with the most powerful distribution channel in history: the autonomous AI agent.

Every day you delay this transition, your competitors are building deeper knowledge graphs, faster APIs, and more comprehensive structured data implementations. The window for early-mover advantage in Agentic AEO is closing.

The commercial stakes are significant. [Gartner predicts](https://www.digitalcommerce360.com/2025/11/28/gartner-ai-agents-15-trillion-in-b2b-purchases-by-2028/) that AI agents will intermediate more than $15 trillion in B2B spending by 2028, with up to 90% of B2B purchases eventually handled through automated exchanges, contingent on verifiable data infrastructure and standardised trust frameworks being in place. Organisations that have not invested in agentic legibility by that point will find themselves excluded from the fastest-growing discovery channel in commercial history.

The pattern is consistent across early AEO implementations: brands with strong legacy SEO rankings and near-zero LLM citation rates share a common structural cause. Their content is optimised for human-readable pages, not machine-queryable data. Implementing deep JSON-LD schemas, decoupling the frontend, and reducing API response times to sub-100ms are the three levers that shift a site from invisible to citable in AI-generated responses. The new traffic channel does not show in Google Analytics referrals. It shows in direct revenue from queries that never touched a search results page.

The question is no longer whether to transition. The question is whether you will lead or follow.
`,
        faqs: [
            {
                question: "What is the difference between SEO and AEO?",
                answer: "SEO (Search Engine Optimisation) focuses on ranking web pages in traditional search engine results for human users to click on. AEO (Answer Engine Optimisation) focuses on making your data natively legible to autonomous AI agents so they cite your brand as the definitive answer in their generated responses. SEO optimises for visibility in a list; AEO optimises for authority in a direct answer."
            },
            {
                question: "Do I still need traditional SEO if I implement AEO?",
                answer: "Yes, but the balance is shifting. Traditional search engines still drive significant traffic, and many AEO best practices (structured data, fast load times, authoritative content) also benefit traditional SEO rankings. The recommended approach is to implement AEO as an extension of your existing SEO strategy, not a replacement."
            },
            {
                question: "What structured data formats do LLM agents prefer?",
                answer: "JSON-LD is the preferred format for most autonomous agents and is recommended by Google, Bing, and major LLM providers. It is embedded directly in your page's HTML head and does not interfere with visual presentation. Microdata and RDFa are alternatives but lack the clean separation and ease of implementation that JSON-LD provides."
            },
            {
                question: "How do I measure whether my AEO strategy is working?",
                answer: "Monitor LLM crawler activity in your server logs, track citation frequency in AI-generated responses using brand monitoring tools, and measure the completeness of your structured data using schema validation tools. Key metrics include crawler hit frequency, schema coverage percentage, API response latency, and citation rate in generative AI responses."
            }
        ]
    },
    {
        id: "2",
        slug: "machine-to-machine-negotiation-protocols-reshaping-commerce",
        title: "Machine-to-Machine Negotiation Protocols Are Reshaping Autonomous Commerce",
        category: "Agentic Payments",
        categoryPage: "/agentic-payments",
        relatedSlugs: ["x402-protocol-how-machine-to-machine-payments-work", "autonomous-payment-settlement-what-cfos-need-to-know"],
        date: "2026-03-05T14:30:00Z",
        author: "AI Velocity Engineering",
        readTime: "8 min read",
        image: "/images/insights/machine-to-machine-negotiation.webp",
        excerpt: "Autonomous purchasing agents need structured negotiation protocols to transact at machine speed. The organisations adopting M2M handshake protocols are capturing revenue invisible to traditional commerce.",
        content: `
## The Negotiation Layer No One Built

Autonomous purchasing agents can discover products, evaluate specifications, and compare pricing across dozens of vendors in under two seconds. But when it comes time to actually negotiate and complete a transaction, the infrastructure falls apart. The commerce stack was built for humans clicking buttons, not for machines exchanging structured proposals.

This gap is driving the emergence of a new category of infrastructure: machine-to-machine (M2M) negotiation protocols. These are standardised communication layers that allow autonomous agents and commerce endpoints to propose terms, counter-offer, agree on conditions, and settle transactions entirely through structured data exchange, without any human interface, browser session, or visual rendering.

The concept is straightforward. The implications are profound. Organisations that adopt M2M negotiation protocols report settlement in seconds, rather than the minutes an equivalent human checkout flow takes. More significantly, vendors with programmatic negotiation endpoints capture substantially more agent-initiated revenue than those offering static pricing alone.

## How M2M Negotiation Protocols Work

A machine-to-machine negotiation protocol governs the structured exchange between an autonomous purchasing agent and a vendor's commerce endpoint. The protocol defines how terms are proposed, evaluated, countered, and ultimately accepted or rejected, all within a machine-readable data format.

### Phase 1: Handshake Initiation

The agent sends a structured request to the vendor's negotiation endpoint. This request includes the product or service identifier, the quantity required, the buyer's acceptable price range, delivery constraints, and any special terms such as volume discounts, payment terms, or warranty requirements. The entire request is a JSON payload, not a form submission.

The vendor's endpoint responds with its available terms: current pricing, available inventory, shipping options, bulk discount thresholds, and any constraints on the transaction. This initial handshake establishes the negotiation space, the range of possible agreements between buyer and seller.

### Phase 2: Structured Negotiation

If the initial terms do not satisfy the agent's requirements, the protocol supports iterative counter-proposals. The agent may propose a lower price for a larger quantity, or request expedited shipping in exchange for accepting a higher unit cost. Each counter-proposal is a structured data object with clearly defined fields, not free-text communication.

The vendor's endpoint evaluates each proposal against its business rules: minimum margins, inventory constraints, shipping capacity, and customer tier pricing. The response is equally structured: accepted, rejected with reason codes, or counter-proposed with modified terms.

This negotiation loop typically completes in seconds. In practice, well-designed protocols converge on agreement within a handful of exchanges. Protocols that allow more than 6 exchanges show diminishing returns, as the additional negotiation time begins to offset the value of any improved terms.

### Phase 3: Cryptographic Settlement

Once terms are agreed, the protocol initiates cryptographic settlement. Both parties sign the agreed terms with verifiable credentials, creating an immutable record of the transaction agreement. Payment is initiated through the vendor's programmatic payment API, with the signed agreement serving as the authorisation token.

The settlement phase includes real-time schema validation, a critical security feature. Before accepting any transaction, the protocol verifies the agreed pricing against the vendor's live JSON-LD product schema. This prevents a class of errors where agents submit purchase requests based on stale or hallucinated pricing data. Early deployments across the industry have documented cases where agents cached outdated pricing and generated synthetic price points through pattern inference rather than querying current structured data. Real-time schema validation at settlement eliminates this risk.

## Why Static Pricing is a Competitive Disadvantage

The majority of e-commerce platforms today offer only static pricing: a fixed price is listed, and the buyer either accepts it or moves on. This model worked when every buyer was a human making individual purchasing decisions. It fails in the agentic commerce model for three reasons.

**Agents optimise across multiple dimensions, not just price.** A static price forces the transaction into a single-variable evaluation. M2M negotiation allows the agent to explore trade-offs across price, volume, delivery speed, warranty terms, and payment conditions. Vendors who offer this flexibility are more likely to win transactions where the agent's total-value calculation favours a slightly higher price with better terms.

**Volume opportunities are invisible with static pricing.** Autonomous procurement agents frequently consolidate purchases across departments, subsidiaries, or time periods. A static pricing model cannot recognise or reward this consolidation. M2M protocols allow the agent to propose volume-based pricing in real time, unlocking revenue that would otherwise be split across multiple vendors.

**Agent preference models reward flexibility.** Autonomous agents build vendor preference scores based on historical transaction success. Vendors that consistently offer negotiation flexibility receive higher preference scores, meaning they are evaluated earlier and more frequently in future purchasing cycles. Static-pricing vendors are evaluated last, if at all.

A contrarian point that the agentic commerce industry has been slow to accept: the fear that M2M negotiation will erode margins is backwards. Programmatic negotiation tends to produce higher transaction values than static pricing, because terms can flex to the buyer's volume and timing rather than defaulting to a fixed list price. The reason is that negotiation allows vendors to capture value on dimensions beyond unit price, bundling services, extending contracts, and optimising delivery, while agents accept slightly higher prices in exchange for terms that better match their procurement requirements.

## The Technical Requirements for M2M Readiness

Implementing a machine-to-machine negotiation capability requires specific infrastructure investments. The good news is that most of these build on top of existing headless commerce architecture rather than requiring a ground-up rebuild.

### Negotiation Endpoint API

Your commerce infrastructure needs a dedicated API endpoint that accepts structured negotiation requests and returns structured responses. This endpoint must support the full negotiation lifecycle: initial term proposals, counter-offers, acceptance, and rejection with reason codes. Response times must be under 100 milliseconds per exchange to keep total negotiation latency within the 2-5 second window that agents expect.

### Business Rules Engine

Behind the negotiation endpoint, you need a rules engine that can evaluate proposals against your commercial constraints in real time. This includes minimum margin thresholds, inventory availability checks, shipping capacity verification, and customer tier pricing logic. The rules engine must be fast enough to evaluate proposals within the endpoint's latency budget.

### Schema Validation Layer

Every negotiated agreement must be validated against your live structured data before settlement. This means your JSON-LD product schemas must be accurate, current, and queryable in real time. Stale or incorrect schema data will cause legitimate transactions to fail validation, or worse, allow incorrect transactions to settle.

### Settlement Infrastructure

Your payment infrastructure must support programmatic, server-to-server transaction initiation. Browser-based checkout sessions cannot accommodate M2M settlement. The payment endpoint must accept signed transaction agreements as authorisation tokens and return structured confirmation that the agent can verify programmatically.

## The Emerging Protocol Landscape

The M2M negotiation protocol space is still maturing, but several patterns are emerging as industry standards. The most widely adopted approach uses JSON-LD as the data format for all negotiation exchanges, with [Schema.org Offer](https://schema.org/Offer) and [PriceSpecification](https://schema.org/PriceSpecification) types as the semantic foundation. This alignment with existing structured data standards means that organisations already implementing comprehensive schema markup are well-positioned to add negotiation capabilities.

Interoperability is the critical challenge. An autonomous purchasing agent needs to negotiate with dozens of vendors simultaneously, and each vendor's negotiation endpoint must speak a compatible protocol. Standardisation efforts are underway through [W3C working groups](https://www.w3.org/groups/wg/) and industry consortia, but full interoperability is likely 12-18 months away. In the interim, organisations implementing negotiation endpoints should prioritise compatibility with the most widely used JSON-LD product payload formats, specifically [Schema.org Product](https://schema.org/Product), Offer, and AggregateOffer types.

One infrastructure pattern that is proving effective in early deployments: rather than building negotiation logic directly into the commerce platform, leading organisations are deploying a lightweight negotiation proxy that sits between the agent and the commerce backend. This proxy handles the protocol-level communication, schema validation, and cryptographic signing, while delegating pricing and business rule decisions to the existing commerce engine. This architecture allows organisations to add M2M negotiation capabilities without modifying their core commerce platform.

## The Window of Opportunity

The organisations implementing M2M negotiation protocols today are building a compounding advantage. Autonomous agents construct vendor preference models based on historical transaction success. Vendors who are accessible and negotiation-capable during this early adoption period are accumulating trust and preference scores that late entrants will struggle to match.

API endpoints that respond in tens of milliseconds see higher agent return rates than slower ones, because latency compounds across the many calls an agent makes before it commits to a transaction. The agents are not evaluating vendors once and moving on. They are building persistent preference models. Speed and negotiation capability are not one-time advantages; they compound into durable competitive moats.

The window for establishing this advantage is narrow. As M2M negotiation becomes standardised and widely adopted, the competitive differentiation will shift from having negotiation capability to having superior negotiation strategy. The organisations that establish their negotiation infrastructure now will have 12-18 months of transaction data to optimise their strategies before their competitors even enter the market.

For organisations still evaluating whether M2M negotiation is relevant to their business, the question is not whether autonomous agents will negotiate with your commerce infrastructure. They will. The question is whether your infrastructure will be ready to negotiate back.
`,
        faqs: [
            {
                question: "What are machine-to-machine negotiation protocols in commerce?",
                answer: "Machine-to-machine negotiation protocols are standardised communication layers that allow autonomous purchasing agents and vendor commerce endpoints to propose, counter-offer, agree on, and settle transaction terms entirely through structured data exchange. They replace the human-facing checkout flow with a programmatic negotiation loop that completes in under 15 seconds."
            },
            {
                question: "Do M2M negotiation protocols reduce profit margins?",
                answer: "Not necessarily. M2M negotiation allows vendors to capture value across multiple dimensions including volume bundling, service terms, and delivery optimisation, while agents accept higher unit prices in exchange for terms better aligned to their procurement requirements. The negotiated outcome reflects total value rather than headline price, which can work in the vendor's favour."
            },
            {
                question: "What infrastructure is needed for M2M negotiation?",
                answer: "You need a dedicated negotiation endpoint API with sub-100ms response times, a business rules engine for real-time proposal evaluation, a schema validation layer to verify agreements against live product data, and a programmatic payment endpoint supporting server-to-server transaction initiation. Most of this builds on existing headless commerce architecture."
            },
            {
                question: "How do autonomous agents choose which vendors to negotiate with?",
                answer: "Agents build vendor preference models based on historical transaction success, API response speed, data completeness, and negotiation flexibility. Vendors that offer programmatic negotiation and respond consistently under 80ms receive significantly higher preference scores and are evaluated earlier and more frequently in future purchasing cycles."
            },
            {
                question: "Is M2M negotiation interoperable across different agent platforms?",
                answer: "Full interoperability is still 12-18 months away as standardisation efforts continue through W3C working groups. Currently, the most compatible approach uses JSON-LD as the data format with Schema.org Offer and PriceSpecification types as the semantic foundation. Organisations should prioritise compatibility with these widely adopted standards."
            }
        ]
    },
    {
        id: "3",
        slug: "headless-architecture-in-2026",
        title: "Headless Architecture is No Longer Optional in 2026",
        category: "Agentic Commerce",
        categoryPage: "/agentic-commerce",
        relatedSlugs: ["product-data-liquidity-how-autonomous-agents-compare-and-buy", "zero-click-checkout-how-autonomous-agents-bypass-your-sales-funnel"],
        date: "2026-02-15T09:15:00Z",
        author: "AI Velocity Engineering",
        readTime: "7 min read",
        image: "/images/insights/headless-architecture.webp",
        excerpt: "Monolithic platforms restrict the data liquidity modern LLMs require. Headless architecture is the only way to expose actionable APIs to autonomous agents.",
        content: `
## The Monolith is Dead Weight

For over a decade, the dominant model for building e-commerce and content platforms has been the monolithic architecture, a tightly coupled system where the frontend user interface, business logic, and database layer are all woven together into a single, inseparable application. Platforms like traditional WordPress, Magento, and legacy Shopify themes exemplify this approach. They render complete HTML pages, styled with CSS, animated with JavaScript, and delivered as a finished visual product to a human user's browser.

This model served its purpose when the primary consumer of your digital presence was a human being sitting in front of a screen. But the landscape has shifted irrevocably.

Autonomous AI agents do not "see" your website. They do not appreciate your hero banner, your navigation animations, or your carefully chosen typography. They read your data. And if that data is locked inside a monolithic rendering pipeline, buried within HTML templates, obfuscated by JavaScript frameworks, and gated behind visual rendering cycles, the agent cannot access it efficiently. In many cases, it cannot access it at all.

The architectural difference is measurable at market scale. [Adobe Analytics research published in 2026](https://business.adobe.com/blog/ai-traffic-surge-retail-sites-not-machine-readable) found that retail product pages averaged just 66% on machine readability, with sites built on rendered, monolithic frontends scoring far lower than headless, API-first architectures that serve structured data directly to crawlers. The gap between the two approaches is the difference between being parsed and being skipped. The primary failure mode for monoliths was not slow response times, it was structural. The agents could not reliably isolate product data from the surrounding HTML, navigation elements, and marketing copy. The data was there, but it was inaccessible.

## What is Headless Architecture?

A headless architecture decouples the frontend presentation layer from the backend commerce and content engine. The "head", the visual interface that humans see, is separated from the "body", the APIs, databases, and business logic that power the platform.

In practical terms, this means your product catalogue, pricing logic, inventory levels, content library, and transactional endpoints are all exposed as pure, structured API endpoints. These endpoints can serve data to any consumer: a traditional website, a mobile application, a smart device, a voice assistant, or, critically, an autonomous AI agent.

The headless model does not eliminate your visual frontend. It simply ensures that the data powering that frontend is equally accessible to non-visual consumers. Your website continues to look and function beautifully for human visitors, while simultaneously serving clean, structured data to the autonomous agents that are increasingly mediating commercial discovery and transactions.

## Why Headless Architecture is Non-Negotiable in 2026

The transition from optional to mandatory has been driven by three converging forces:

### 1. The Rise of Autonomous Purchasing Agents

AI-powered purchasing agents, systems that can evaluate products, compare options, negotiate pricing, and execute transactions without human intervention, require direct access to structured data APIs. They do not navigate web pages. They query endpoints. If your commerce system cannot serve a clean JSON response with product data, pricing, availability, and offer terms in under 100 milliseconds, the agent moves on to a competitor that can.

This is not a hypothetical future scenario. Major enterprise procurement platforms are already deploying autonomous purchasing agents that evaluate supplier APIs programmatically. Consumer-facing AI assistants are beginning to compare products and make purchase recommendations based on structured data rather than visual web browsing. The organisations that expose their inventory through clean, headless APIs are the ones these agents can evaluate.

### 2. Data Liquidity as Competitive Advantage

In the monolithic model, your product data is a static asset, it lives on your website and nowhere else. In the headless model, your product data becomes a fluid, distributable resource that can be pushed to any endpoint, platform, or agent that needs it.

This concept of data liquidity is transformative. Your product catalogue is no longer confined to your website. It can be syndicated to marketplace aggregators, embedded in partner platforms, served to comparison engines, and made available to LLM knowledge bases, all from a single API layer. The more places your data can flow, the more discovery opportunities you create.

However, a contrarian point that the industry rarely acknowledges: data liquidity introduces data fragmentation risk. When your product data flows to dozens of endpoints, you create dozens of potential inconsistency points. We have seen organisations migrate to headless and then discover that their API was serving different pricing to different consumers because of caching layer misconfigurations. The solution is not to restrict data flow, it is to implement a single-source-of-truth validation layer that verifies data consistency across all endpoints in real time. Without this safeguard, headless architecture can actually degrade your agentic legibility rather than improve it.

### 3. Infrastructure Performance Requirements

LLM scrapers and autonomous agents operate under strict latency budgets. A traditional monolithic CMS might take 800 milliseconds to 3 seconds to render a full page, an acceptable delay for a human visitor, but an eternity for an autonomous agent evaluating dozens of suppliers in parallel.

A headless API endpoint, by contrast, serves pre-built JSON payloads directly from the edge. No HTML rendering, no CSS parsing, no JavaScript execution, no image loading. Response times of 20 to 50 milliseconds are standard. This order-of-magnitude improvement in latency is not just a performance optimisation, it is a prerequisite for participation in the agentic commerce ecosystem.

## The Technical Implementation Path

Transitioning to a headless architecture is a significant infrastructure investment, but the implementation path is well-established and supported by a mature ecosystem of tools and platforms.

### Step 1: Separate the Data Layer

The first step is to identify every piece of data that is currently embedded in your frontend templates and extract it into a structured API. Product descriptions, pricing, images, categories, reviews, FAQs, and metadata should all be accessible through documented REST or GraphQL endpoints. If your current CMS mixes content and presentation, this separation is the foundational work that everything else depends on.

### Step 2: Implement Structured Data Schemas

Once your data is accessible through APIs, implement comprehensive JSON-LD schemas across your entire data model. Every product should have a full Schema.org Product object with nested Offer, Brand, AggregateRating, and Review entities. Every content page should have an Article or WebPage schema with proper authorship, publication date, and topic metadata. This structured data layer is what makes your headless APIs legible to autonomous agents.

### Step 3: Choose a Headless Commerce Platform

Modern headless commerce platforms are purpose-built for this architecture. Solutions like [Medusa](https://medusajs.com/), Saleor, commercetools, and [Shopify's Storefront API](https://shopify.dev/docs/api/storefront/latest) provide the backend commerce engine, inventory management, order processing, payment handling, as a pure API layer. Your frontend can be built with any framework (Next.js, Nuxt, Remix) while the data layer remains cleanly separated and independently accessible.

### Step 4: Deploy to the Edge

Performance in the agentic commerce model is measured in milliseconds. Deploy your API responses to a global edge network (Vercel Edge, Cloudflare Workers, AWS CloudFront) so that data is served from the node closest to the requesting agent. Pre-build and cache your most frequently accessed data payloads so they can be served without any server-side computation.

### Step 5: Monitor and Optimise

Implement monitoring that tracks both human and agent interactions with your APIs. Measure response times, error rates, and schema validation results for automated requests. Identify which endpoints are most frequently accessed by LLM crawlers and optimise their performance. Track how your structured data appears in AI-generated responses to measure citation effectiveness.

A process insight from our implementation work: most organisations set up monitoring and then wait for agent traffic to appear organically. This is a mistake. The first thing we do after deploying a headless API layer is submit the endpoints directly to known LLM crawler registries and trigger a manual crawl cycle. We then review the crawler's structured data extraction logs to verify that the JSON-LD is being parsed as intended. This proactive approach typically surfaces schema validation issues within 48 hours, compared to the 3 to 6 months it would take to identify the same issues through passive monitoring alone.

## The Cost of Inaction

Organisations that delay the transition to headless architecture face a compounding competitive disadvantage. Every month that passes without clean, structured APIs is a month where autonomous agents are learning about your competitors instead of you. The agents are building their knowledge graphs now, establishing source preferences now, and making citation decisions based on the data that is available to them today.

The pattern is consistent when a retailer moves from a monolithic platform to a headless, API-first architecture: product data that was previously locked inside rendered pages becomes crawlable by LLM platforms that had never indexed it before. Agent-referred traffic also tends to carry higher intent than organic search, because agents match products to specific purchase queries with a precision that keyword-based search cannot reach. The retailer's CMO described it as discovering a revenue channel that had been invisible for years.

The monolithic architecture served the web well for two decades. But the web is no longer the primary interface. The API is. And organisations that fail to expose their data through clean, fast, structured APIs will find themselves invisible to the most important new distribution channel in commercial history.

If your competitive strategy in 2026 still involves optimising visual page load speeds rather than raw API endpoint performance, you are optimising the wrong layer of the stack. The agents are not looking at your pages. They are reading your data. Make sure there is something for them to read.
`,
        faqs: [
            {
                question: "What is the difference between headless and traditional e-commerce?",
                answer: "Traditional e-commerce platforms deliver a complete, pre-rendered web page to a browser. Headless e-commerce separates the visual frontend from the data backend, exposing product catalogues, pricing, and transactions as API endpoints that can serve data to any consumer, websites, apps, devices, or autonomous AI agents."
            },
            {
                question: "Is headless architecture more expensive to implement?",
                answer: "Initial implementation costs can be higher due to the need to build a separate frontend and establish API infrastructure. However, long-term operational costs are often lower because the architecture is more flexible, eliminates vendor lock-in, and enables new revenue channels (agent commerce, marketplace syndication) that monolithic platforms cannot support."
            },
            {
                question: "Can I migrate to headless architecture incrementally?",
                answer: "Yes. Many organisations adopt a 'strangler fig' migration pattern, where individual components (product catalogue, content, checkout) are progressively decoupled from the monolith and replaced with headless API endpoints. This allows the migration to proceed without disrupting existing operations."
            },
            {
                question: "Which headless platforms are best for agentic commerce?",
                answer: "Platforms that provide native JSON-LD output, sub-100ms API response times, and comprehensive Schema.org support are best suited for agentic commerce. Leading options include Medusa (open source), commercetools (enterprise), and Shopify Storefront API (mid-market). The key criterion is whether the platform can serve structured product data to autonomous agents without requiring visual rendering."
            }
        ]
    },
    {
        id: "4",
        slug: "why-your-marketing-stack-is-invisible-to-autonomous-agents",
        title: "Why Your Marketing Stack is Invisible to Autonomous Agents",
        category: "Agentic Marketing",
        categoryPage: "/agentic-marketing",
        relatedSlugs: ["agent-first-content-strategy-what-to-publish-when-machines-are-your-audience", "brand-authority-signals-ai-agents-actually-trust"],
        date: "2026-02-28T10:00:00Z",
        author: "AI Velocity Engineering",
        readTime: "7 min read",
        image: "/images/insights/marketing-stack-invisible.webp",
        excerpt: "Most marketing stacks were built for human dashboards. Autonomous agents cannot read your pixels, your PDFs, or your personalisation logic.",
        content: `
## The Visibility Problem

Your marketing stack is sophisticated. It segments audiences, personalises landing pages, orchestrates multi-channel campaigns, and generates beautiful dashboards. There is just one problem: none of it is legible to an autonomous AI agent.

The tools that power modern marketing, your CRM, your email platform, your analytics suite, your ad manager, were all designed for human operators. They render data as charts. They lock insights behind login screens. They communicate through visual interfaces that require eyes, a mouse, and institutional knowledge to interpret. The structure of most marketing stacks reflects how they were built: for human operators, not machine queries. [A 2026 audit by digitalapplied.com across 5,000 sites](https://www.digitalapplied.com/blog/schema-markup-adoption-5k-site-audit-2026) found that only 22% pass structured data validation cleanly, with 49% deploying schema that contains errors and 29% deploying none at all. Campaign performance data locked inside visual dashboards compounds this problem: an agent cannot evaluate what it cannot query. In the age of agentic commerce, this is the equivalent of having a shop with no front door.

## What Autonomous Agents Actually See

An autonomous marketing agent does not browse your website. It does not open your email campaigns to admire the creative. It does not log into your analytics platform to study conversion funnels. What it does is query structured data endpoints, parse JSON-LD metadata, evaluate API response payloads, and cross-reference your claims against third-party data sources.

When an agent evaluates your marketing effectiveness, it looks for machine-readable signals: campaign performance APIs, structured content graphs, standardised attribution data, and real-time bidding feeds. If your marketing stack does not expose these signals, your brand simply does not exist in the agent's decision-making universe.

This is not a future problem. It is happening now. Autonomous procurement agents are already evaluating vendors by querying their public APIs, reading their structured data, and comparing their machine-readable claims against competitors. If your marketing content is locked inside a CMS that only renders HTML for browsers, you are invisible to the fastest-growing segment of commercial decision-makers.

### The Legibility Gap

Most agencies tell you to focus on personalisation, dynamic content, A/B tests, user journey optimisation. We take a different view. Personalisation is overrated when it comes to autonomous agents. They do not care about the colour of your CTA button or the emotional arc of your email sequence. They want aggregate performance data, structured service descriptions, and verifiable outcome claims. The brands that win in agentic marketing are not the most personalised, they are the most legible.

## The Five Layers of Agent-Legible Marketing

Building an agent-native marketing stack requires rethinking your entire data architecture across five layers.

### Layer 1: The Content Graph

Every piece of marketing content, blog posts, case studies, whitepapers, landing pages, must be connected through a structured knowledge graph. Articles link to services, services link to outcomes, outcomes link to measurable metrics. This graph is what allows an autonomous agent to traverse your marketing collateral without needing a visual browser.

### Layer 2: Campaign Schema

Your campaigns need machine-readable metadata. What is the campaign objective? What audience does it target? What are the measurable KPIs? What is the budget allocation? Exposing this via structured data allows agents to evaluate your marketing sophistication and predict your relevance to their query.

### Layer 3: Attribution APIs

Your attribution data must be queryable through APIs, not locked inside dashboards. First-touch, last-touch, multi-touch, agents need access to your attribution model to evaluate the credibility of your marketing claims. If you say your content marketing drives pipeline, an agent will look for the data to prove it.

### Layer 4: Real-Time Bidding Feeds

For brands participating in programmatic advertising, your bidding data should be accessible to autonomous media-buying agents. This means structured bid-stream data, performance feeds, and real-time optimisation signals, all exposed through standardised protocols.

### Layer 5: Intent Signals

The most sophisticated agent-native marketing stacks expose intent signals: search query trends, content engagement patterns, and conversion propensity scores. These signals allow autonomous agents to understand not just what you market, but how effectively your marketing captures genuine demand.

## Building an Agent-Native Marketing Stack

The first thing we do in every marketing audit is not examine your content or your campaigns. We test whether a zero-context AI agent can discover, evaluate, and recommend your services within 30 seconds. The results are almost always sobering. Most brands fail this test completely, not because their marketing is bad, but because none of it is machine-readable.

The migration to an agent-native stack follows a clear sequence.

**Step 1: Audit your data exposure.** Map every piece of marketing data in your organisation and classify it as machine-readable or human-only. The ratio will likely be 10:90 or worse.

**Step 2: Implement structured content schemas.** Every page, every post, every case study needs comprehensive JSON-LD markup with proper Schema.org types. Article, Service, Organization, Product, Review, all interconnected through a coherent knowledge graph.

**Step 3: Build marketing APIs.** Your campaign performance data, your attribution data, your content engagement metrics, all of these need to be queryable through authenticated APIs with standardised response formats.

**Step 4: Connect to agent marketplaces.** As autonomous marketing agents proliferate, marketplaces for agent-to-agent commercial interaction are emerging. Your marketing stack needs to be registered and discoverable in these emerging ecosystems.

## The Compounding Advantage

The brands that build agent-legible marketing stacks now will benefit from a compounding advantage that grows with every new autonomous agent that enters the market. The underlying mechanism is well-established: existing content that is not machine-readable is effectively invisible to autonomous research agents already scanning for solutions in a given category. Making that content queryable, through structured APIs and validated JSON-LD, does not require producing new content. It requires restructuring how existing content is served. The content graph was already there. The interface to it was not.

This is the fundamental shift in marketing: the audience is no longer just humans. It is machines that make recommendations to humans, machines that make procurement decisions autonomously, and machines that evaluate vendors on behalf of organisations. If your marketing stack cannot speak to these machines, you are marketing to a shrinking audience.

The window to build this advantage is narrow. Once your competitors make their marketing legible to agents, the cost of catching up increases exponentially. The question is not whether to invest in agent-native marketing, it is whether you can afford to wait.
`,
        faqs: [
            {
                question: "What does it mean for a marketing stack to be agent-readable?",
                answer: "An agent-readable marketing stack exposes campaign data, content metadata, and performance metrics through structured APIs and JSON-LD schemas rather than visual dashboards. This allows autonomous AI agents to discover, evaluate, and act on your marketing data without requiring a browser or human interface."
            },
            {
                question: "How long does it take to make marketing content visible to AI agents?",
                answer: "A basic implementation of structured data schemas across your content can be completed in 2-4 weeks. A full agent-native marketing stack, including campaign APIs and attribution endpoints, typically takes 8-12 weeks depending on the complexity of your existing infrastructure."
            },
            {
                question: "What ROI can we expect from agent-optimised marketing?",
                answer: "The commercial case for moving first is structural, not speculative: as more autonomous agents enter the market, the brands already indexed in their decision frameworks accumulate citation frequency that compounds over time. The ROI compounds over time as more autonomous agents enter the market and begin using structured data to make commercial recommendations and procurement decisions."
            },
            {
                question: "Do we need to rebuild our entire marketing stack for autonomous agents?",
                answer: "No. The most effective approach is to layer agent-legible data endpoints on top of your existing stack. Your CRM, email platform, and analytics tools can remain in place, you add structured APIs and JSON-LD schemas that expose the relevant data to autonomous agents without disrupting your human workflows."
            }
        ]
    },
    {
        id: "5",
        slug: "autonomous-payment-settlement-what-cfos-need-to-know",
        title: "Autonomous Payment Settlement: What CFOs Need to Know in 2026",
        category: "Agentic Payments",
        categoryPage: "/agentic-payments",
        relatedSlugs: ["machine-to-machine-negotiation-protocols-reshaping-commerce", "x402-protocol-how-machine-to-machine-payments-work"],
        date: "2026-02-20T11:30:00Z",
        author: "AI Velocity Engineering",
        readTime: "6 min read",
        image: "/images/insights/autonomous-payment-settlement.webp",
        excerpt: "Agent-initiated transactions now represent 8% of B2B settlement volume. Your payment infrastructure was not built for this.",
        content: `
## The Settlement Speed Gap

Traditional payment infrastructure was designed for a world where humans initiate transactions. A purchase order is raised, approved, sent to a vendor, invoiced, and settled, a process that typically takes 30 to 90 days. This cadence was acceptable when every transaction required human review at multiple checkpoints.

Autonomous commerce operates on a fundamentally different timescale. An AI procurement agent can identify a need, evaluate vendors, negotiate terms, and initiate a purchase in under 60 seconds. But when that agent reaches the payment step, it hits a wall. Your payment gateway expects a browser session. Your invoicing system expects an email address. Your approval workflow expects a human to click a button. Agent-initiated transactions remain a small share of total B2B settlement volume today, but the trajectory is steep: [Forrester projects](https://fintechnews.ch/aifintech/forrester-ai-adoption-rises-in-b2b-commerce/82164/) that roughly a third of B2B payment workflows will involve AI agents by the end of 2026, and [Gartner expects](https://www.gartner.com/en/newsroom/press-releases/2025-10-21-gartner-unveils-top-predictions-for-it-organizations-and-users-in-2026-and-beyond) the majority of B2B buying to be agent-intermediated by 2028. The gap between agent transaction speed and payment settlement speed is the single largest friction point in autonomous commerce today.

## How Autonomous Agents Negotiate and Settle

The payment lifecycle for an autonomous agent looks nothing like a traditional checkout flow. Understanding this lifecycle is essential for any CFO preparing their finance infrastructure.

### Discovery and Evaluation

The agent queries structured product catalogues via API, comparing pricing, availability, and terms across multiple vendors simultaneously. This phase typically completes in 2-5 seconds.

### Negotiation

Through structured machine-to-machine exchange, the agent proposes terms, evaluates counter-offers, and reaches agreement, with settlement executing over open standards like the x402 protocol. No emails. No phone calls. No PDFs.

### Settlement Initiation

The agent initiates payment through a programmatic payment API, providing structured transaction data including purchase justification, budget allocation reference, and compliance verification tokens.

### Verification and Reconciliation

Post-settlement, the agent verifies delivery against the agreed terms and updates the procurement record. Dispute resolution, if needed, follows machine-readable arbitration protocols.

This entire cycle can complete in under 15 minutes. The question is: can your payment infrastructure support it?

## Risk, Compliance, and Trust Verification

Most CFOs we speak to are focused on speed, how quickly can we process agent transactions? This is the wrong priority. The real challenge is not speed but reversibility and dispute resolution. Agent transactions need an entirely new framework for handling disputes, chargebacks, and fraud claims.

When a human makes a purchase, there is an identifiable decision-maker, a traceable approval chain, and established consumer protection regulations. When an autonomous agent makes a purchase on behalf of an organisation, the accountability model changes entirely. Who is liable if the agent negotiates a price that exceeds the approved budget? What happens if the agent selects a vendor based on fraudulent structured data?

### PSD3 and Regulatory Implications

[The forthcoming PSD3 regulation](https://www.mofo.com/resources/insights/260430-psd3-and-the-payment-services-regulation-key-developments) in the EU introduces specific provisions for machine-initiated payments. CFOs need to understand that agent transactions will require enhanced authentication mechanisms, real-time fraud scoring for non-human actors, and audit trails that capture the agent's decision logic, not just the transaction outcome. Best practice for agentic payment deployment is to run a shadow-mode agent in parallel with the existing human workflow for a minimum of 30 days before going live. The shadow agent processes identical transactions without executing them, surfacing anomalies, edge cases, and compliance issues before a single real payment is processed.

## The Infrastructure Requirements

Your payment stack needs four capabilities to support autonomous settlement.

**Programmatic Payment APIs.** Your payment gateway must accept API-initiated transactions with structured metadata, not just card numbers and amounts, but purchase justification, budget codes, compliance flags, and agent identity verification.

**Real-Time Settlement Rails.** Settlement times measured in days or weeks are incompatible with agent commerce. You need payment rails that can settle in minutes, with real-time confirmation callbacks that the agent can verify programmatically.

**Machine-Readable Invoicing.** Invoices must be structured data objects, not PDF attachments. The agent needs to parse line items, verify pricing against the negotiated terms, and trigger payment automatically, all without human interpretation.

**Audit and Compliance Logging.** Every agent transaction must generate a comprehensive audit trail capturing the decision logic, the data inputs, the negotiation history, and the settlement confirmation. This is not optional, it is a regulatory requirement under PSD3 and an operational necessity for financial governance.

## Preparing Your Finance Team

The shift to autonomous payment settlement is not purely a technology challenge. It requires a change in how finance teams think about transactions. The technology integration is rarely the hard part. The harder work is redefining approval workflows, training the treasury team to monitor agent transaction patterns, and establishing escalation protocols for when an agent encounters a negotiation scenario outside its confidence threshold.

**Treasury monitoring shifts from transaction-level to pattern-level.** Instead of reviewing individual invoices, your team monitors aggregate agent behaviour, spending velocity, vendor concentration, price variance from historical baseline, and settlement timing patterns.

**Approval workflows become exception-based.** Rather than approving every transaction, you define the boundaries within which the agent operates autonomously and only surface the exceptions that fall outside those parameters.

**Dispute resolution becomes proactive.** With shadow-mode deployment and continuous monitoring, disputes are identified before they escalate, not days or weeks after settlement, but within minutes of the transaction completing.

The CFOs who act now will define the governance frameworks that become industry standard. Those who wait will inherit frameworks designed by others, frameworks that may not align with their risk tolerance, their compliance requirements, or their competitive strategy.
`,
        faqs: [
            {
                question: "Are autonomous agent payments secure?",
                answer: "Yes, when properly implemented. Agent payments use cryptographic identity verification, payment-mandate standards like Google's AP2, and settlement protocols like x402, where every payment is a signed, on-chain-auditable authorisation. Running a shadow-mode agent in parallel with existing workflows before going live is the standard approach for detecting anomalies before real transactions are processed."
            },
            {
                question: "What regulations apply to agent-initiated payments?",
                answer: "The forthcoming PSD3 regulation in the EU introduces specific provisions for machine-initiated payments, including enhanced authentication for non-human actors and mandatory audit trails capturing agent decision logic. UK and US regulatory frameworks are expected to follow with similar requirements by late 2026."
            },
            {
                question: "How long does it take to integrate autonomous payment settlement?",
                answer: "Implementation timelines vary by infrastructure complexity. A common pattern involves an API integration phase, a parallel shadow-mode processing phase to validate behaviour against real workloads, and a governance framework and training phase. The shadow-mode phase is non-negotiable for compliance and risk management."
            },
            {
                question: "What is the cost impact of switching to autonomous payment settlement?",
                answer: "Cost reduction is primarily driven by the elimination of manual invoice review, automated reconciliation, and reduced dispute resolution overhead. The primary investment is in API infrastructure and staff training rather than net-new technology. Specific outcomes depend on existing infrastructure and transaction volumes."
            }
        ]
    },
    {
        id: "6",
        slug: "schema-markup-is-not-optional-the-aeo-technical-checklist",
        title: "Schema Markup is Not Optional: The AEO Technical Checklist",
        category: "Agentic AEO",
        categoryPage: "/agentic-aeo",
        relatedSlugs: ["the-end-of-legacy-seo", "why-every-enterprise-needs-agentic-readiness-framework"],
        date: "2026-02-10T08:00:00Z",
        author: "AI Velocity Engineering",
        readTime: "8 min read",
        image: "/images/insights/schema-markup-checklist.webp",
        excerpt: "Without comprehensive schema markup, your website is a closed book to autonomous agents. Here is the exact technical checklist we use.",
        content: `
## Why Schema Markup Is the Foundation of AEO

There is a persistent misconception in digital marketing that schema markup is a nice-to-have enhancement, something you add after the real SEO work is done. In the era of Agentic Engine Optimisation, this thinking will cost you visibility. Schema markup is not an enhancement. It is the primary language through which autonomous agents understand your business.

When a traditional search engine crawls your site, it parses HTML, follows links, and attempts to infer meaning from context. It can work with ambiguity. An autonomous agent operates differently. It queries structured data endpoints, reads JSON-LD payloads, and makes decisions based on explicitly declared relationships. If your schema does not explicitly state that your organisation offers a specific service at a specific price with specific credentials, that information does not exist in the agent's decision framework.

[A 2026 audit by digitalapplied.com across 5,000 sites](https://www.digitalapplied.com/blog/schema-markup-adoption-5k-site-audit-2026) found that 71% deploy at least one schema type, but only 8% reach the threshold of five or more valid schemas. The most common implementations stop at Organization, WebPage, and BreadcrumbList. The same audit found that valid schema correlates with AI-search citation rates at a Pearson coefficient of +0.34, with Article and BreadcrumbList combinations producing a 47% citation lift. The gap between minimal and comprehensive implementation is not subtle, it is the difference between being cited and being invisible.

## The Complete AEO Schema Checklist

The following checklist represents the minimum viable schema implementation for any business serious about Agentic Engine Optimisation. This is not aspirational, this is the baseline.

### Organisation-Level Schema

**Organization**, Your foundational identity schema. This must include name, URL, logo, contact information, social profiles, founding date, and a comprehensive description. Every other schema on your site should reference this Organisation entity through the publisher or provider property.

**WebSite**, Declares your site's primary URL, search functionality, and relationship to the Organisation. Include the potentialAction property with SearchAction to tell agents how to query your content programmatically.

**LocalBusiness** (if applicable), For companies with physical locations, this extends Organisation with address, geo-coordinates, opening hours, and service area. Agents use this to make location-aware recommendations.

### Content Schema

**Article**, Every blog post, insight piece, and news article must be marked up with Article schema. Required properties include headline, datePublished, dateModified, author, publisher, image, wordCount, articleSection, and mainEntityOfPage. Optional but high-impact properties include speakable (for voice assistant citation) and isAccessibleForFree.

**FAQPage**, Any page containing questions and answers should implement FAQPage schema. This is the single highest-impact schema for LLM citation because large language models specifically extract and cite FAQ structured data when answering user queries.

**HowTo**, Process-oriented content should use HowTo schema with explicit steps, tools, and estimated completion times. Agents frequently query for procedural knowledge, and HowTo schema makes your processes directly extractable.

### Service and Product Schema

**Service**, Each service you offer needs its own Service schema with name, description, provider, service area, price range, and associated review data. This is how procurement agents discover and evaluate your offerings.

**Product**, If you sell products, Product schema with offers, pricing, availability, reviews, and specifications is non-negotiable. This is the most competitive schema type, if your competitors have it and you do not, agents will never surface your products.

**Offer**, Nested within Product or Service, Offer schema declares pricing, availability, valid dates, and eligibility. Agents use this for real-time price comparison and procurement decisions.

### Trust and Authority Schema

**Review and AggregateRating**, Social proof for machines. Agents weigh review data heavily when making recommendations. Include individual reviews with author, rating, and date, plus aggregate ratings with review count and average score.

**Certification and Credential**, If your organisation holds certifications, accreditations, or industry credentials, declare them in schema. Trust verification is a critical step in the agent decision-making process.

## Implementation Priorities

Not all schema has equal impact. If you are starting from zero, implement in this order.

**Week 1-2: Foundation.** Organization, WebSite, BreadcrumbList. These establish your identity in the structured data ecosystem.

**Week 3-4: Content.** Article schema on all editorial content, FAQPage on any page with Q&A content. This is where LLM citation begins.

**Week 5-6: Commercial.** Service and Product schemas with Offer data. This is where agent-driven commerce begins to discover your business.

**Week 7-8: Trust.** Review, AggregateRating, and Certification schemas. This is what moves you from discoverable to recommended.

## Common Implementation Mistakes

The most damaging mistake we see is not missing schema, it is incorrect schema. A schema implementation that declares wrong information is worse than no schema at all, because agents treat structured data as authoritative. If your Article schema lists the wrong publication date or your Product schema declares an incorrect price, agents will propagate that misinformation into their responses.

The second most common mistake is orphaned schema, entities that are declared but not connected to other entities on your site. Your Article schema should reference your Organization through the publisher property. Your Service schema should reference your Organization through the provider property. Without these connections, agents see isolated data points rather than a coherent knowledge graph.

A schema validation audit checks not just validity (does the JSON-LD parse correctly?) but coherence (do all entities reference each other correctly?) and completeness (are all recommended properties populated?). The [digitalapplied.com audit](https://www.digitalapplied.com/blog/schema-markup-adoption-5k-site-audit-2026) found that across all sites with schema deployed, only 22% pass Google's Rich Results Test cleanly across every detected type. Schema implementation is deceptively complex, the specification is straightforward, but getting every property value correct across hundreds of pages requires systematic attention to detail.

## The Competitive Window

Schema markup adoption is accelerating, but it is far from saturated. [Schema adoption data from digitalapplied.com's 2026 audit of 5,000 sites](https://www.digitalapplied.com/blog/schema-markup-adoption-5k-site-audit-2026) shows that only 8% of sites reach the threshold of five or more valid schema types. The majority stop at the most basic types. For B2B service companies, where procurement agents are already evaluating vendors by querying structured data, that gap translates directly into competitive invisibility. This window will not remain open indefinitely, as awareness grows and tools make implementation easier, the baseline will rise. The competitive advantage belongs to those who implement comprehensively now, before schema becomes table stakes.
`,
        faqs: [
            {
                question: "What is the minimum schema markup needed for AEO?",
                answer: "The minimum viable AEO implementation includes Organization, WebSite, Article (with full properties including speakable), FAQPage, and Service or Product schemas. These five types cover identity, content, and commercial discoverability. However, for competitive advantage, aim for 12-15 schema types with deep property coverage."
            },
            {
                question: "How do I test whether my schema markup is correct?",
                answer: "Use Google's Rich Results Test for basic validation, Schema.org's validator for specification compliance, and manually query an LLM about your business to test real-world extraction. The most important test is coherence, ensuring all schema entities reference each other correctly through properties like publisher, provider, and mainEntityOfPage."
            },
            {
                question: "Does schema markup affect traditional SEO rankings?",
                answer: "Schema markup does not directly affect traditional search rankings, but it significantly impacts rich snippet eligibility, click-through rates, and voice search results. For AEO specifically, schema is the primary mechanism through which autonomous agents discover, evaluate, and cite your content."
            },
            {
                question: "How often should schema markup be updated?",
                answer: "Schema should be updated whenever the underlying content changes, new services, updated pricing, revised articles. Implement automated schema generation from your CMS data to ensure consistency. Review your schema implementation quarterly against the latest Schema.org vocabulary, as new types and properties are added regularly."
            }
        ]
    },
    {
        id: "7",
        slug: "product-data-liquidity-how-autonomous-agents-compare-and-buy",
        title: "Product Data Liquidity: How Autonomous Agents Compare and Buy",
        category: "Agentic Commerce",
        categoryPage: "/agentic-commerce",
        relatedSlugs: ["headless-architecture-in-2026", "zero-click-checkout-how-autonomous-agents-bypass-your-sales-funnel"],
        date: "2026-02-05T09:00:00Z",
        author: "AI Velocity Engineering",
        readTime: "7 min read",
        image: "/images/insights/product-data-liquidity.webp",
        excerpt: "Autonomous procurement agents evaluate products in milliseconds. If your product data is trapped in rendering layers, you have already lost the sale.",
        content: `
## What Is Product Data Liquidity?

Product data liquidity is the measure of how freely and quickly your product information can flow between systems, platforms, and autonomous agents. A product with high data liquidity has its specifications, pricing, availability, and reviews accessible through structured APIs in machine-readable formats. A product with low data liquidity has this same information locked inside rendered HTML pages, PDF catalogues, and image-based specification sheets.

The distinction matters because autonomous procurement agents make purchasing decisions by comparing structured data across vendors simultaneously. They do not browse product pages. They do not read marketing copy. They query APIs, parse JSON-LD, and evaluate structured specifications against their buyer's requirements. If your product data cannot flow into this comparison process, your products are excluded from consideration before the evaluation even begins.

Consider this: when a human shopper compares three laptops, they might spend 20 minutes reading reviews, comparing specs, and evaluating value. An autonomous procurement agent performs the equivalent comparison across 200 vendors in under 3 seconds. But it can only compare products whose data is liquid, structured, accessible, and machine-readable. Every product in your catalogue with illiquid data is a product that autonomous agents cannot recommend.

## The Three Tiers of Product Data

### Tier 1: Rendered Data (Illiquid)

This is product information that exists only within rendered web pages. The price is displayed in a styled HTML element. The specifications are formatted in a visual table. The reviews are embedded in a JavaScript widget. A human can read all of this effortlessly. An autonomous agent must either scrape and parse the HTML (unreliable, slow) or ignore it entirely (most common outcome). [Adobe Analytics reported in April 2026](https://business.adobe.com/blog/ai-traffic-surge-retail-sites-not-machine-readable) that individual product pages on retail sites scored an average of 66% on machine readability, meaning roughly a third of product page content is invisible to AI-driven systems. Sites relying purely on rendered product data perform considerably worse, with the vast majority of their catalogue inaccessible to programmatic buyers.

### Tier 2: Semi-Structured Data (Partially Liquid)

This is product information that has some structured representation, basic JSON-LD with Product schema, a simple API endpoint, or a product feed. The data is machine-readable but incomplete. Perhaps the API returns pricing and availability but not detailed specifications. Perhaps the schema markup includes the product name and price but not reviews, shipping information, or compatibility data. Semi-structured product data, basic JSON-LD with Product schema, a simple API endpoint, or a product feed, is machine-readable but typically incomplete. The agent receives pricing and availability but not detailed specifications, shipping information, or compatibility data. The gap leaves a significant share of your catalogue under-represented against competitors with fully structured data.

### Tier 3: Fully Structured Data (Fully Liquid)

This is the target state. Every product attribute, from basic identifiers to detailed specifications, from current pricing to historical price trends, from individual reviews to aggregate ratings, from availability status to estimated delivery times, is available through standardised APIs and comprehensive schema markup. Fully liquid product data places every product attribute within structured APIs and comprehensive schema markup. The residual gap typically represents edge cases: products with non-standardised specifications or highly configurable items that require interactive configuration. These edge cases are a solvable engineering problem, not a structural limitation.

## How Autonomous Agents Actually Buy

Understanding the agent procurement workflow reveals why data liquidity is make-or-break.

**Stage 1: Discovery.** The agent identifies potential vendors by querying structured data sources, product feeds, API marketplaces, and schema-enriched search indices. If your products are not in these sources, you are not discovered. This stage takes 200-500 milliseconds.

**Stage 2: Qualification.** The agent filters vendors against the buyer's minimum requirements, price range, specification thresholds, availability constraints, geographic restrictions, and trust scores. Products with incomplete structured data are eliminated at this stage because the agent cannot verify compliance with the buyer's criteria. This stage takes 500-1,000 milliseconds.

**Stage 3: Evaluation.** Remaining candidates are ranked across a multi-dimensional scoring matrix that weighs price, quality indicators (reviews, ratings, certifications), delivery terms, and vendor reliability. The agent's scoring model requires structured data for every dimension, missing data points result in penalty scores, not neutral scores. This stage takes 1-2 seconds.

**Stage 4: Negotiation.** The top-ranked vendor receives a structured purchase intent signal. If your systems expose machine-readable terms and support agentic transaction standards, checkout via the Agentic Commerce Protocol, settlement via x402, the agent can agree volume pricing, delivery scheduling, and payment terms autonomously. If not, the agent either proceeds at the listed price or moves to the next vendor.

The entire workflow, from discovery to purchase decision, completes in under 5 seconds. The margin for error is zero. If your product data is not fully liquid at every stage, you are eliminated.

## Building Product Data Liquidity

The path to fully liquid product data follows three workstreams.

**Workstream 1: Comprehensive Schema Markup.** Every product page needs Product schema with complete Offer data, AggregateRating, Review, and detailed specification properties. Use the additionalProperty field for specifications that do not have dedicated Schema.org properties.

**Workstream 2: Product API Development.** Build or expose APIs that serve your complete product catalogue in structured formats. The API should support filtering, sorting, and specification-level querying. Response times must be under 100 milliseconds, agents penalise slow APIs in their vendor ranking algorithms.

**Workstream 3: Feed Distribution.** Syndicate your product data through established feed channels, Google Merchant Centre, schema-enriched sitemaps, and emerging agent marketplace registries. Multi-channel distribution ensures your products are discoverable regardless of which data source the agent queries first.

## The Revenue Impact

The commercial case for data liquidity is already observable in the market. [Salesforce reported](https://www.salesforce.com/news/press-releases/2025/12/05/cyber-week-ai-agents-sales/) that during Cyber Week 2025, AI agents influenced 20% of all global orders, and retailers using agentic features on their own channels saw seven times the US sales growth of those without, according to Salesforce data published December 2025. The mechanism is consistent: agents optimise for value-per-specification-point rather than brand affinity or visual appeal, which skews selection toward vendors with the most complete structured data.

The competitive advantage is clear and the window is closing. As more retailers achieve data liquidity, the baseline rises and the advantage shifts from early movers to execution quality. The retailers who act now will capture the initial wave of autonomous procurement. Those who wait will compete in a saturated market where data liquidity is expected, not exceptional.
`,
        faqs: [
            {
                question: "What is product data liquidity?",
                answer: "Product data liquidity measures how freely your product information can flow between systems and autonomous agents. High liquidity means your product specs, pricing, availability, and reviews are accessible through structured APIs and JSON-LD markup. Low liquidity means this data is locked in rendered HTML, PDFs, or image-based formats that agents cannot parse."
            },
            {
                question: "How do I measure my product data liquidity?",
                answer: "Test your product pages by querying them with a structured data extraction tool and measuring the percentage of product attributes that are successfully extracted in machine-readable format. [Adobe's AI Content Visibility Checker](https://business.adobe.com/blog/ai-traffic-surge-retail-sites-not-machine-readable), released in 2026, provides a direct readability score; the company's research found product pages averaged 66% readability across surveyed retail sites, with homepages at 75%. Fully liquid implementations close this gap materially."
            },
            {
                question: "Which product attributes matter most for autonomous agents?",
                answer: "Agents prioritise: price and availability (for immediate qualification), specifications (for requirement matching), reviews and ratings (for quality scoring), delivery terms (for logistics planning), and vendor trust signals such as certifications. Missing any of these results in penalty scores during the evaluation stage."
            },
            {
                question: "Can I make my product data liquid without rebuilding my e-commerce platform?",
                answer: "Yes. The most effective approach is to layer structured data on top of your existing platform. Add comprehensive Product JSON-LD schema to your pages, build a lightweight API that queries your existing product database, and syndicate product feeds through standardised channels. This can be implemented without replacing your underlying commerce infrastructure."
            }
        ]
    },
    {
        id: "8",
        slug: "agent-first-content-strategy-what-to-publish-when-machines-are-your-audience",
        title: "Agent-First Content Strategy: What to Publish When Machines Are Your Audience",
        category: "Agentic Marketing",
        categoryPage: "/agentic-marketing",
        relatedSlugs: ["why-your-marketing-stack-is-invisible-to-autonomous-agents", "brand-authority-signals-ai-agents-actually-trust"],
        date: "2026-01-25T10:00:00Z",
        author: "AI Velocity Engineering",
        readTime: "7 min read",
        image: "/images/insights/agent-first-content-strategy.webp",
        excerpt: "Your content strategy was built for human readers. Autonomous agents need a fundamentally different content diet, here is what they consume.",
        content: `
## The Content Gap Nobody Is Talking About

Every content strategy framework published in the last decade assumes a single audience: humans. Keyword research targets human search queries. Content calendars align with human buying cycles. Editorial guidelines optimise for human readability. This framework is not wrong, it is incomplete.

Autonomous AI agents now consume, evaluate, and act on web content at a scale that no human audience can match. A single procurement agent can process 10,000 web pages in the time it takes a human to read one blog post. But these agents are not reading your content the way humans do. They are extracting structured claims, evaluating factual density, cross-referencing assertions against external sources, and scoring your content for decision-relevant authority. The content that performs well for human audiences and the content that performs well for agent audiences are often very different, and the gap is widening.

[Research from Ahrefs](https://ahrefs.com/blog/ai-overview-citations-top-10/) (ahrefs.com, 2025) found that only 38% of pages cited in Google AI Overviews also rank in the top 10 for the same query, down from 76% in an earlier study. [BrightEdge data](https://www.brightedge.com/resources/weekly-ai-search-insights/rank-overlap-after-16-months-of-aio) has previously put the top-10 overlap figure even lower, at approximately 17%. The content agents cite is more structured, more data-dense, and more explicitly authoritative than the content that ranks well in traditional search. The content that agents cite is more structured, more data-dense, and more explicitly authoritative than the content that ranks well in traditional search. This is the content gap, and most organisations do not know it exists.

## What Agents Actually Extract

When an autonomous agent processes your content, it performs four extraction operations.

### Claim Extraction

The agent identifies declarative statements, claims about your capabilities, your market position, your pricing, your performance metrics. Each claim is evaluated for specificity. "We deliver fast results" scores near zero. "We reduced client settlement latency by 40% across 847 transaction nodes" scores highly because it contains a specific metric, a specific context, and an implicitly verifiable data point.

### Entity Extraction

The agent maps your content against known entity graphs, organisations, products, services, technologies, standards. Content that explicitly names and describes entities in ways that align with established knowledge graphs receives higher authority scores. This is why using precise, standard terminology matters more for agents than creative brand language.

### Relationship Extraction

The agent identifies how entities relate to each other in your content. "AI Velocity provides agentic commerce consulting" establishes a provider-service relationship. "x402 settlement removes the human checkout flow" establishes a tool-outcome relationship. The density and clarity of these relationships determines how well agents can integrate your content into their knowledge models.

### Source Authority Assessment

The agent evaluates whether your content demonstrates genuine expertise or repeats commonly available information. This is where information gain becomes critical, content that contains proprietary data, original research, or unique process insights receives higher authority scores than content that summarises existing knowledge.

## The Agent-First Content Playbook

Building a content strategy for agent audiences does not mean abandoning human audiences. It means adding a parallel content layer that is optimised for machine extraction.

### Content Type 1: Structured Knowledge Articles

These are deep-dive articles built around a single topic with explicit structure. Every section uses H2 and H3 headings that describe the content accurately (not cleverly). Every claim includes specific data. Every process includes explicit steps. These articles should target 1,500-2,500 words with a high ratio of factual claims to narrative prose.

### Content Type 2: FAQ and Decision Resources

FAQ content is disproportionately valuable for agent citation because FAQPage schema is one of the most commonly extracted structured data types. Build comprehensive FAQ resources around your core service areas. Each answer should be self-contained, authoritative, and specific enough that an agent can cite it directly without additional context.

### Content Type 3: Data-Dense Benchmark Reports

Original research and benchmark data are the highest-value content type for agent authority. If you can produce industry benchmarks, performance comparisons, or market analyses based on proprietary data, these become primary sources that agents will preferentially cite over derivative content. Even small-scale data, a survey of 50 clients, an analysis of 100 websites, a benchmark of 20 tools, provides information gain that agents reward.

### Content Type 4: Technical Documentation

Process documentation, implementation guides, and technical specifications are heavily queried by agents acting on behalf of technical decision-makers. Structure these as HowTo content with explicit steps, prerequisites, tools, and expected outcomes. The more specific and actionable the documentation, the higher its citation rate.

## Content Architecture for Dual Audiences

The practical challenge is maintaining content that serves both humans and agents. The answer is layered content architecture.

**Layer 1: Human-readable narrative.** This is your primary content, the prose, the storytelling, the brand voice. Humans read this layer and engage with your brand on an emotional and intellectual level.

**Layer 2: Machine-readable structure.** This is the JSON-LD markup, the explicit heading hierarchy, the structured FAQ data, the entity declarations. Agents read this layer and extract decision-relevant information.

**Layer 3: Data-dense enrichment.** This is the proprietary data, the specific metrics, the case study results, the benchmark figures. Both humans and agents value this layer, but agents weigh it more heavily in their authority scoring.

The most effective content satisfies all three layers simultaneously. A well-structured article with specific data, comprehensive schema markup, and engaging narrative serves both audiences without compromise. The articles on this blog are built using this exact methodology, every piece is readable, structured, data-enriched, and schema-annotated.

## Measuring Agent Content Performance

Traditional content metrics, pageviews, time on page, bounce rate, do not capture agent engagement. You need new metrics.

**LLM Crawler Frequency.** Monitor your server logs for requests from known LLM crawlers (GPTBot, ClaudeBot, PerplexityBot). Increasing crawler frequency on specific content indicates that agents are discovering and indexing your material.

**Citation Rate.** Regularly query major AI assistants with questions relevant to your expertise. Track how often your content is cited, what claims are extracted, and how accurately your brand is represented. This is manual today but will be automated as citation tracking tools mature.

**Schema Coverage Score.** Measure the percentage of your content with comprehensive, valid structured data. Target 100% coverage, every page should have appropriate schema markup. The [2024 Web Almanac (HTTP Archive)](https://almanac.httparchive.org/en/2024/structured-data) found adoption varies sharply by format, from JSON-LD on 41% of pages to Product schema on under 1%; comprehensive, multi-type schema coverage across an entire site is the exception, not the norm.

The organisations that adopt agent-first content strategy now will build a compounding citation advantage. As agents learn to trust your content, they cite it more frequently, which increases your authority score, which leads to more citations. This virtuous cycle is the content equivalent of compound interest, and the earlier you start, the larger your advantage grows.
`,
        faqs: [
            {
                question: "What is agent-first content strategy?",
                answer: "Agent-first content strategy is the practice of creating content that is optimised for extraction and citation by autonomous AI agents, in addition to being readable by humans. This involves structured data markup, high factual density, explicit entity relationships, and information gain through proprietary data or original insights."
            },
            {
                question: "How is content for AI agents different from traditional SEO content?",
                answer: "Traditional SEO content optimises for keyword relevance, readability, and engagement metrics. Agent-optimised content additionally prioritises structured data coverage, claim specificity, entity relationship clarity, and information gain. [Ahrefs research](https://ahrefs.com/blog/ai-overview-citations-top-10/) found that only 38% of pages cited in Google AI Overviews also rank in the top 10 for the same query, a figure that had fallen sharply from 76% in an earlier study (ahrefs.com, 2025)."
            },
            {
                question: "How do I know if AI agents are using my content?",
                answer: "Monitor your server logs for requests from LLM crawlers such as GPTBot, ClaudeBot, and PerplexityBot. Additionally, regularly query AI assistants with questions related to your expertise and track whether your content or brand is cited in their responses. Increasing crawler frequency and citation rates indicate growing agent engagement."
            },
            {
                question: "Can agent-first content also rank well in traditional search?",
                answer: "Yes. Agent-first content is not a replacement for traditional SEO, it is an additive layer. Content with strong schema markup, high factual density, and comprehensive FAQ sections performs well in both traditional search results and AI-generated responses. The most effective approach is layered content architecture that serves both audiences."
            }
        ]
    },
    {
        id: "9",
        slug: "x402-protocol-how-machine-to-machine-payments-work",
        title: "The x402 Protocol: How Machine-to-Machine Payments Actually Work",
        category: "Agentic Payments",
        categoryPage: "/agentic-payments",
        relatedSlugs: ["machine-to-machine-negotiation-protocols-reshaping-commerce", "autonomous-payment-settlement-what-cfos-need-to-know"],
        date: "2026-06-10T09:00:00Z",
        dateModified: "2026-06-10T09:00:00Z",
        author: "Protocol Team",
        readTime: "6 min read",
        image: "/images/insights/x402-protocol.webp",
        imageAlt: "Abstract visualisation of the x402 payment protocol settling a machine-to-machine transaction over HTTP",
        excerpt: "x402 is the open payment standard that lets AI agents pay over plain HTTP. Here is how the protocol works, who governs it, and what it takes to integrate.",
        content: `
x402 is an open payment protocol that lets any client, human application or autonomous AI agent, pay for a resource over plain HTTP and receive it in the same exchange. No account creation, no card form, no checkout flow. It was originated by Coinbase, open-sourced in May 2025, and is now governed through the x402 Foundation under the Linux Foundation, with backing that includes Google, Stripe, Visa, and Cloudflare. By late April 2026, Coinbase reported roughly 69,000 active agents and 165 million transactions across the protocol. This article explains how the flow actually works, who runs it, and what integration genuinely requires.

## The Status Code That Waited Three Decades

The original HTTP specification reserved status code 402, "Payment Required", for a digital commerce future that had not arrived. For thirty years it sat unused while the web routed every payment through accounts, card networks, and human-operated checkout pages.

That architecture assumed a human at the keyboard. An autonomous agent cannot fill in a card form, complete a 3-D Secure challenge, or click a confirmation email. As agents became real economic actors, the missing piece was a way for a machine to pay another machine at the moment of request, inside the same protocol the web already runs on.

[x402](https://docs.cdp.coinbase.com/x402/welcome) activates the dormant status code for exactly that purpose.

## How the x402 Flow Works

The protocol is a four-step request-response cycle. There is no session, no stored relationship, and no account on either side.

**Step 1: Request.** The client requests a resource, an API call, a dataset, a digital product, from the seller's server.

**Step 2: 402 Response.** If payment is required, the server responds with HTTP 402 and includes its payment instructions in the PAYMENT-REQUIRED header: the price, the accepted assets, and the network details.

**Step 3: Signed Payment.** The client constructs a payment payload, signs it cryptographically, and retries the request with the payload carried in the PAYMENT-SIGNATURE header.

**Step 4: Verification and Settlement.** A facilitator verifies the signed payment and settles it on-chain. The seller's server confirms with the facilitator and returns the requested resource. The seller never has to operate blockchain infrastructure; the facilitator absorbs that complexity.

The entire exchange is machine-readable end to end. That is the property that matters for agentic commerce: an agent can discover a price, authorise a payment within its mandate, and complete settlement without a human ever entering the loop.

## What Settles, and Where

x402 settles in stablecoins. USDC and EURC are supported natively through the EIP-3009 transfer-with-authorisation standard, and any ERC-20 token can be used via Permit2. Supported networks currently include Base, Polygon, Arbitrum, World, and Solana.

Settlement cost is a facilitator decision rather than a protocol constant. Coinbase's hosted facilitator prices at 1,000 transactions per month free, then $0.001 per transaction, according to its published documentation. Because every payment is a cryptographically signed authorisation settled on-chain, the record is auditable by both parties without either trusting the other's database.

## Who Governs x402

The governance trajectory is the strongest signal of the protocol's seriousness. Coinbase open-sourced x402 in May 2025. In September 2025, Coinbase and [Cloudflare co-founded the x402 Foundation](https://blog.cloudflare.com/x402/) to establish it as a neutral standard. On 2 April 2026, the protocol was donated to the Linux Foundation, with backing from Google, Stripe, and Visa.

That sequence, vendor project to co-owned foundation to neutral standards body, is the same path HTTP-era infrastructure took. Payment rails that one company controls get adopted cautiously. Payment rails at the Linux Foundation get built into roadmaps.

The usage numbers reported alongside that move: approximately 69,000 active agents, 165 million transactions, and around $50 million in cumulative volume by late April 2026, per Coinbase. The volume figure is small against card networks. The transaction count is not, and the average transaction size it implies, fractions of a cent, reveals what the protocol is actually carrying: machine-scale micropayments that card economics cannot serve.

## Where x402 Sits in the Agentic Commerce Stack

x402 is frequently described as more than it is, so precision matters here. x402 moves value. It does not negotiate terms, calculate taxes, manage fulfilment, or decide what to buy. Those jobs belong to other layers of the emerging stack.

**The checkout layer** is led by the [Agentic Commerce Protocol (ACP)](https://openai.com/index/buy-it-in-chatgpt/), developed by OpenAI with Stripe and released under Apache 2.0. ACP defines how an agent presents products, builds an order, and completes a merchant checkout. It is already in production inside ChatGPT, with Etsy live for US users and Shopify merchants rolling out.

**The authorisation layer** is contested by Google's Agent Payments Protocol (AP2), developed with more than 60 organisations including Mastercard, PayPal, and Adyen, and since transferred to the FIDO Alliance for community governance. AP2 defines the mandate: cryptographic proof that an agent is authorised to spend on a human's behalf, and within what limits.

**The settlement layer** is x402. When the order exists and the mandate is valid, x402 is the wire that moves the money.

Unlike a card transaction, which bundles authorisation, clearing, and settlement inside opaque network rules, the agentic stack separates the layers and makes each one machine-readable. The strategic consequence: a merchant can adopt the layers independently, and the layers can compete independently.

## Integration Requirements

For a commerce or API business, x402 integration is narrower than a payments migration. Three components matter.

**Priced endpoints.** The resources you sell need to respond with HTTP 402 and well-formed payment instructions. For APIs and digital goods this is a server middleware decision, not a re-platform.

**A facilitator relationship.** Verification and on-chain settlement run through a facilitator, so selecting one, and the assets and networks you accept through it, is the core commercial decision. Self-hosting the facilitator role is possible but reintroduces the blockchain operations the protocol exists to abstract away.

**Reconciliation.** Settled x402 payments need to land in your order management and finance systems like any other tender type. The on-chain record makes reconciliation verifiable, but the integration work is still yours to do.

What x402 does not require is equally important: no card acquirer negotiation, no PCI scope expansion, and no human checkout redesign, because the human checkout is not involved.

## What This Means for Commerce Teams

The settlement layer for machine-to-machine commerce now exists, is neutrally governed, and is carrying real volume. The protocols above it, ACP for checkout and AP2 for authorisation, are live in the largest consumer AI surface and the largest payments coalitions respectively.

The practical move is not to predict a winner. It is to make your commercial logic, prices, products, terms, machine-readable now, so that whichever stack your buyers' agents arrive with, your business answers. Agents transact where the data lets them. Everywhere else is friction, and agents are built to route around friction.
`,
        faqs: [
            {
                question: "What is the x402 protocol?",
                answer: "x402 is an open payment protocol that lets applications and AI agents pay for resources directly over HTTP using the 402 Payment Required status code. The server states its price in a PAYMENT-REQUIRED header, the client retries with a signed payment in a PAYMENT-SIGNATURE header, and a facilitator verifies and settles the payment on-chain. No accounts, card forms, or human checkout flows are involved."
            },
            {
                question: "Who created x402 and who governs it now?",
                answer: "x402 was created by Coinbase and open-sourced in May 2025. Coinbase and Cloudflare co-founded the x402 Foundation in September 2025, and the protocol was donated to the Linux Foundation on 2 April 2026, with backing that includes Google, Stripe, and Visa. Governance now sits with the foundation rather than any single vendor."
            },
            {
                question: "What currencies and networks does x402 support?",
                answer: "x402 settles in stablecoins: USDC and EURC are supported through the EIP-3009 standard, and any ERC-20 token can be used via Permit2. Supported networks currently include Base, Polygon, Arbitrum, World, and Solana. Settlement runs through a facilitator, so sellers do not need to operate blockchain infrastructure."
            },
            {
                question: "How is x402 different from ACP and AP2?",
                answer: "x402, ACP, and AP2 are layers of the same agentic commerce stack rather than competitors. ACP, from OpenAI and Stripe, handles checkout and merchant integration. AP2, from Google and the FIDO Alliance coalition, handles authorisation: proving an agent may spend on a human's behalf. x402 is the settlement layer that actually moves the value once an order and a mandate exist."
            },
            {
                question: "What does x402 integration actually require?",
                answer: "x402 integration requires three things: priced endpoints that return HTTP 402 with payment instructions, a facilitator relationship for verification and on-chain settlement, and reconciliation of settled payments into your order and finance systems. It does not require card acquirer changes, PCI scope expansion, or a checkout redesign, because no human checkout is involved."
            }
        ]
    },
    {
        id: "10",
        slug: "why-every-enterprise-needs-agentic-readiness-framework",
        title: "Why Every Enterprise Needs an Agentic Readiness Framework",
        category: "Agentic AEO",
        categoryPage: "/agentic-aeo",
        relatedSlugs: ["the-end-of-legacy-seo", "schema-markup-is-not-optional-the-aeo-technical-checklist"],
        date: "2026-02-25T12:00:00Z",
        author: "AI Velocity Engineering",
        readTime: "8 min read",
        image: "/images/insights/agentic-readiness-framework.webp",
        excerpt: "Most enterprises invest in AI strategy without measuring whether their infrastructure is visible to autonomous agents. An agentic readiness framework closes that gap.",
        content: `
## The Readiness Gap Nobody is Measuring

Enterprises are investing billions in AI initiatives. They are hiring AI teams, building AI strategies, and attending AI conferences. But almost none of them are asking the most fundamental question: is our digital infrastructure actually visible to autonomous AI agents?

This is the agentic readiness gap, the distance between an organisation's AI ambitions and its actual preparedness for autonomous agent interaction. It is the most consequential blind spot in enterprise digital strategy today, and almost no one has a framework for measuring it.

The problem is not awareness. Most enterprise leaders understand that AI agents are becoming important intermediaries in commercial discovery and transactions. The problem is measurement. Without a structured framework for evaluating agentic readiness, organisations cannot identify their specific deficiencies, prioritise improvements, or benchmark their progress against competitors.

Industry benchmarking data paints a stark picture. The defining pattern across enterprise AI programmes is a wide gap between experimentation and production: the majority of organisations running generative AI pilots have not moved agentic systems into live deployment, and infrastructure readiness, not model access, is the binding constraint. The gap between AI ambition and AI infrastructure readiness is not just significant; it is the norm.

## What an Agentic Readiness Framework Should Measure

A comprehensive agentic readiness framework evaluates an organisation across five critical dimensions. Each dimension addresses a specific capability that autonomous agents require when discovering, evaluating, and transacting with a business.

### Dimension 1: Schema Coverage

This dimension measures the breadth and depth of structured data implementation across your digital presence. A thorough assessment evaluates the number of Schema.org types implemented, the completeness of property values within each type, the coherence of entity relationships across schemas, and the presence of high-impact types such as FAQPage, Service, Product, and Organization.

Schema coverage is consistently the weakest dimension for most enterprises. The pattern is remarkably consistent: organisations implement basic Organization and WebSite schema during their initial web build and never revisit it. The [HTTP Archive Web Almanac 2024 Structured Data chapter](https://almanac.httparchive.org/en/2024/structured-data) found that while common formats like JSON-LD reach 41% of pages, specific commercial types such as Product schema appear on under 1% of pages, confirming how thin most implementations are beyond the basics. They lack the content, service, and product markup that autonomous agents actually need for discovery and evaluation.

The gap between having schema and having useful schema is where most organisations fail. A Product schema with a name and description but no pricing, availability, or review data is technically valid structured data, but it provides almost no value to an autonomous purchasing agent. Schema coverage must be measured not just by type count but by property completeness within each type.

### Dimension 2: API Accessibility

This dimension evaluates the availability and quality of programmatic data access points. Autonomous agents do not browse websites; they query APIs. An assessment of API accessibility should measure response times (agents require sub-100ms responses), data completeness (does the API return the same richness of data as the website?), documentation quality, authentication standards, and rate limiting configurations.

A common failure pattern is organisations that technically have APIs but whose API responses are significantly less complete than their website content. The website product page might have 40 data points about a product, but the API returns only 8. From the agent's perspective, the API version of the product is impoverished compared to what a human visitor sees, creating an artificial disadvantage in agent evaluation.

### Dimension 3: Content Legibility

Content legibility measures how effectively an organisation's content communicates to machines rather than humans. This goes beyond readability scores. A legibility assessment evaluates heading hierarchy (proper H1-H6 nesting), factual density (ratio of specific claims to generic marketing language), entity clarity (can an agent unambiguously identify what the content is about?), information gain (does the content contain unique data points?), and the presence of machine-extractable claims.

The most revealing test within this dimension is a citation audit: query four major AI assistants to describe your services based solely on what they can extract from your web presence. The gap between what you think you communicate and what agents actually extract is almost always larger than expected. Organisations that invest heavily in brand messaging often discover that their messaging is entirely absent from AI-generated descriptions of their business, because the messaging is optimised for emotional resonance, not factual extraction.

### Dimension 4: Transaction Readiness

Transaction readiness assesses an organisation's ability to support autonomous purchasing. This includes payment API availability (can a transaction be initiated programmatically?), negotiation protocol support (can an agent propose and agree on terms?), machine-readable pricing and availability data, and settlement infrastructure maturity.

This is the dimension with the most variance across industries. Enterprise B2B organisations, accustomed to complex procurement workflows, often score higher on transaction readiness than consumer-facing retailers, because their existing procurement infrastructure is already partially programmatic. Consumer retailers, despite handling vastly more transactions, typically have payment infrastructure that requires browser sessions and human interaction, making it incompatible with autonomous agent purchasing.

### Dimension 5: Agent Discoverability

Agent discoverability measures how easily autonomous agents can find your organisation in the first place. This evaluates your presence in LLM training data (are you cited in AI-generated responses?), sitemap completeness and structure, robots.txt configuration for LLM crawlers, and registration in emerging agent marketplace directories.

A critical and often overlooked element of discoverability is robots.txt configuration. Many organisations have default robots.txt files that inadvertently block LLM crawlers such as GPTBot, ClaudeBot, and PerplexityBot. Every day these crawlers are blocked is a day your content is not being indexed into the knowledge bases that autonomous agents query. Permitting LLM crawlers while maintaining appropriate rate limits is one of the simplest and highest-impact improvements an organisation can make.

## The Contrarian Case: Why Most AI Readiness Assessments Miss the Point

The enterprise consulting market is already filling with AI readiness assessments. Most of them are useless for agentic readiness, and the reason is structural.

Traditional AI readiness assessments evaluate an organisation's internal AI capabilities: do you have an AI team? Are you using machine learning in your operations? Do you have a data strategy? These assessments measure your ability to use AI internally. They completely ignore whether AI can use you externally.

Agentic readiness is not about whether you have adopted AI. It is about whether AI agents can discover, evaluate, and transact with your business. An organisation with zero internal AI initiatives but excellent structured data, fast APIs, and comprehensive schema markup will score higher on agentic readiness than an organisation with a world-class AI research lab but a outdated website serving monolithic HTML.

This distinction matters because the commercial value of agentic readiness is external. It is not about your AI capabilities; it is about your AI accessibility. The organisations that will capture agent-mediated revenue are not necessarily the most AI-sophisticated. They are the most AI-accessible.

## Building Your Framework: A Practical Starting Point

Organisations do not need to wait for a consultant to assess their agentic readiness. The framework can be assembled from existing tools and methodologies, applied systematically.

**Step 1: Conduct a citation audit.** Query four major AI assistants with ten category-relevant questions and record whether, how, and in what context your brand is mentioned. This establishes the ground truth of your current agent visibility and provides a baseline for measuring improvement.

**Step 2: Audit your structured data.** Use tools like Google's Rich Results Test, Schema.org validators, and structured data crawlers to evaluate the breadth and accuracy of your schema implementation. Count not just how many schema types you implement, but how many properties within each type are populated with accurate, current values.

**Step 3: Test your API layer.** Send zero-context requests to your product and service endpoints and measure three things: response time, data completeness, and schema validity. Compare the data richness of API responses against equivalent website pages to identify information gaps.

**Step 4: Review your crawler permissions.** Examine your robots.txt file for explicit LLM crawler directives. Verify that your sitemaps are complete and current. Check your server logs for LLM crawler activity to understand which agents are already attempting to access your data.

**Step 5: Score and prioritise.** Assign a 0-100 score to each of the five dimensions based on your audit findings. The composite score reveals your overall agentic readiness. The dimension-level scores identify where to invest first. Typically, Schema Coverage and API Accessibility yield the highest return on investment for organisations in the early stages of agentic readiness.

## The Compounding Cost of Delay

Agentic readiness is not a static measure. Autonomous agents build knowledge graphs and vendor preference models continuously. Every month that your infrastructure remains inaccessible is a month where agents are learning about your competitors instead of you.

The compounding nature of this disadvantage is what makes it urgent. Agents that learn to recommend a competitor in January will continue recommending that competitor in March, April, and beyond, unless your infrastructure provides a compelling reason to update their model. Early movers in agentic readiness are building persistent preference advantages that late entrants will find increasingly difficult to overcome.

The gap between AI ambition and AI readiness is measurable, improvable, and commercially consequential. Organisations that build a structured framework for measuring and closing this gap will be the ones that capture the emerging revenue channel of autonomous agent commerce. Those that continue investing in AI strategy without measuring AI accessibility will discover, too late, that the agents chose their competitors months ago.
`,
        faqs: [
            {
                question: "What is agentic readiness and why does it matter?",
                answer: "Agentic readiness measures how visible, accessible, and transactable your business is to autonomous AI agents. It matters because AI agents are increasingly mediating commercial discovery and purchasing decisions. Organisations with low agentic readiness are invisible to these agents, regardless of how much they invest in traditional marketing or AI strategy."
            },
            {
                question: "How is agentic readiness different from AI readiness?",
                answer: "Traditional AI readiness assesses your internal AI capabilities, whether you use machine learning, have a data strategy, or employ AI teams. Agentic readiness measures whether external AI agents can discover and interact with your business. An organisation with no internal AI but excellent structured data and APIs can have higher agentic readiness than a company with a world-class AI lab but poor digital infrastructure."
            },
            {
                question: "What are the five dimensions of an agentic readiness framework?",
                answer: "A comprehensive framework evaluates Schema Coverage (structured data breadth and accuracy), API Accessibility (programmatic data access quality and speed), Content Legibility (machine-readability of your content), Transaction Readiness (ability to support autonomous purchasing), and Agent Discoverability (visibility in LLM knowledge bases and agent directories)."
            },
            {
                question: "Can I assess my agentic readiness without hiring a consultant?",
                answer: "Yes. Start with a citation audit by querying major AI assistants about your industry and recording whether your brand appears. Then audit your structured data with Google Rich Results Test, test your API response times and data completeness, review your robots.txt crawler permissions, and score each dimension from 0-100 to identify priority improvement areas."
            },
            {
                question: "What is the typical agentic readiness score for enterprises?",
                answer: "No single published benchmark yet covers agentic readiness in the specific sense described here. What third-party data does show is that the gap is real: the [HTTP Archive Web Almanac 2024](https://almanac.httparchive.org/en/2024/structured-data) found that while common markup formats reach a large share of pages, advanced commercial types like Product schema remain rare, appearing on under 1% of pages. The five-dimension framework in this article gives organisations a practical basis for scoring themselves and identifying the weakest points before agents do."
            }
        ]
    },
    {
        id: "11",
        slug: "zero-click-checkout-how-autonomous-agents-bypass-your-sales-funnel",
        title: "Zero-Click Checkout: How Autonomous Agents Bypass Your Sales Funnel",
        category: "Agentic Commerce",
        categoryPage: "/agentic-commerce",
        relatedSlugs: ["headless-architecture-in-2026", "product-data-liquidity-how-autonomous-agents-compare-and-buy"],
        date: "2026-03-06T09:00:00Z",
        author: "AI Velocity Engineering",
        readTime: "8 min read",
        image: "/images/insights/zero-click-checkout.webp",
        excerpt: "Autonomous purchasing agents skip your product pages, your cart, and your checkout flow entirely. If your commerce infrastructure only speaks HTML, you are invisible to the fastest-growing buyer segment.",
        content: `
## Your Checkout Flow is Irrelevant

Your e-commerce team spent six months optimising your checkout experience. They A/B tested button colours, refined the progress indicator, streamlined the address form, and reduced the flow from five steps to three. Conversion rate improved by 1.4%. Everyone celebrated.

Here is the problem: none of it matters to an autonomous purchasing agent.

When an AI procurement agent buys on behalf of a consumer or enterprise, it does not load your homepage. It does not browse your category pages. It does not add items to a cart. It does not enter a shipping address into a form field. It queries your product API, evaluates your structured data against competing vendors, negotiates terms through machine-to-machine protocols, and initiates payment through a programmatic endpoint. The entire transaction completes without a single page view, without a single click, without a single pixel of your carefully designed user interface ever being rendered.

This is zero-click checkout, and it is not a future concept. The growth curve is already visible in published data. [Forrester projects](https://fintechnews.ch/aifintech/forrester-ai-adoption-rises-in-b2b-commerce/82164/) that one third of B2B payment workflows will involve AI agents by the end of 2026, and [Gartner projects](https://www.gartner.com/en/newsroom/press-releases/2025-10-21-gartner-unveils-top-predictions-for-it-organizations-and-users-in-2026-and-beyond) that 90% of B2B buying will be agent-intermediated by 2028, channelling more than $15 trillion in spend through automated exchanges. On the consumer side, [Adobe Analytics recorded](https://techcrunch.com/2026/04/16/ai-traffic-to-us-retailers-rose-393-in-q1-and-its-boosting-their-revenue-too/) a 393% year-on-year rise in AI-sourced traffic to US retail sites in Q1 2026, with AI traffic converting 42% better than non-AI traffic as of March 2026. The trajectory is exponential, not linear.

The brands that are capturing this revenue are not the ones with the best checkout UX. They are the ones with the most accessible product data APIs, the richest structured data, and the fastest machine-to-machine transaction endpoints. Your beautifully designed sales funnel is not just unnecessary for these buyers. It is a barrier.

## The Anatomy of a Zero-Click Transaction

Understanding how autonomous agents actually purchase reveals why traditional e-commerce architecture is fundamentally misaligned with this buyer segment.

### Phase 1: Need Recognition (0-100ms)

The agent receives a purchase trigger, either from a human user ("I need a new monitor for my home office") or from an automated system (inventory threshold alert, scheduled procurement cycle, predictive demand signal). The agent translates this trigger into a structured specification set: product category, required features, acceptable price range, delivery constraints, and quality thresholds.

### Phase 2: Vendor Discovery (100-500ms)

The agent queries multiple data sources simultaneously: product feed aggregators, schema-enriched search indices, registered commerce APIs, and its own cached vendor preference model. This is the critical moment for your brand. If your product data is not accessible through at least one of these channels, your products are not in the consideration set. Discovery is complete in under half a second.

[Adobe Analytics published findings in 2026](https://business.adobe.com/blog/ai-traffic-surge-retail-sites-not-machine-readable) that should concern every e-commerce operator: major portions of US retail websites are not machine-readable, limiting their visibility across AI search results. Adobe's research found that product pages averaged a 66% readability score, meaning roughly a third of product page content is invisible to AI-driven systems. For sites with no structured data at all, the product catalogue is effectively invisible to programmatic buyers.

### Phase 3: Comparative Evaluation (500ms-2s)

The agent evaluates all discovered products against its specification set. This is not a simple price comparison. The agent scores each product across multiple dimensions: specification match, price competitiveness, vendor reliability (based on historical transaction data), review sentiment, delivery speed, and return policy terms. Every dimension requires structured data. Missing data points receive penalty scores, not neutral scores. A product with excellent specifications but no structured review data will lose to a product with good specifications and comprehensive reviews.

### Phase 4: Negotiation (2-5s)

If the vendor supports structured machine-to-machine commerce, the agent initiates a programmatic exchange: it proposes terms, receives counter-proposals, and converges on an agreement, with settlement executing over standards like x402. Vendors without machine-readable terms receive the agent's business only at the listed price, which often means losing the deal to a competitor who offered a programmatic volume discount.

### Phase 5: Settlement (5-15s)

The agent initiates payment through the vendor's programmatic payment API, providing structured transaction metadata including purchase justification, budget allocation, and compliance verification. Settlement confirmation is returned to the agent, which updates its procurement record and triggers any downstream workflows such as delivery tracking or inventory adjustment.

Total elapsed time from need recognition to completed purchase: under 20 seconds. Your five-step checkout flow takes the average human buyer around four minutes. The agent completed an equivalent transaction in less time than it takes your homepage to fully render.

## Why Your Sales Funnel is a Liability

The traditional e-commerce sales funnel, awareness, consideration, decision, purchase, was designed for a specific buyer: a human with limited time, imperfect information, and emotional decision-making tendencies. Every stage of the funnel exists to guide this human from uncertainty to commitment.

Autonomous agents have none of these characteristics. They have unlimited parallel processing capacity, near-perfect information access (within the bounds of available structured data), and purely rational decision frameworks. The funnel stages that exist to manage human cognitive limitations are not just unnecessary for agent buyers, they actively impede the transaction.

**Marketing pages slow down data extraction.** An agent requesting your product specifications does not want a hero image, a value proposition headline, and three customer testimonials rendered in a React component. It wants a JSON payload with structured product attributes.

**Cart functionality adds unnecessary state management.** The concept of a "cart" exists because human buyers browse, compare, and make incremental decisions. An agent makes a single, comprehensive purchase decision and initiates it atomically. Forcing an agent through a cart-add/cart-review/cart-checkout sequence adds latency and failure points to what should be a single API call.

**Form-based checkout is structurally incompatible.** Autonomous agents do not type into form fields. They submit structured data payloads. If your payment endpoint requires a browser session, cookie authentication, and sequential form field validation, it cannot accept agent-initiated transactions.

The contrarian insight that most commerce platforms refuse to accept: your investment in checkout UX optimisation may be increasing your human conversion rate while simultaneously making it impossible for autonomous agents to buy from you. Every dollar spent making your checkout "smoother" for human eyes is a dollar not spent making your commerce layer accessible to programmatic buyers.

## Building a Zero-Click Commerce Layer

Adapting your infrastructure for zero-click checkout does not require abandoning your existing e-commerce platform. It requires building a parallel commerce layer that serves autonomous agents alongside your human-facing storefront.

### Layer 1: Product Data API

Expose your entire product catalogue through a structured API that serves JSON responses with complete Product schema data. Every product endpoint must include: specifications, pricing, availability, shipping options, return terms, review aggregates, and compatibility data. Response times must be under 100 milliseconds. If your API takes longer, agents will deprioritise your products in favour of faster competitors.

The most direct test of zero-click readiness is not to examine API documentation or schema markup. A zero-context request to a product endpoint, measuring response time, data completeness, and schema validity, reveals the actual state of the commerce layer. Most commerce APIs return incomplete product data, incorrect pricing, or response times above 500 milliseconds. The API is the storefront for autonomous buyers, and most storefronts are broken.

### Layer 2: Negotiation Endpoint

Implement a machine-to-machine negotiation protocol that allows agents to propose and agree on terms programmatically. At minimum, support static pricing with structured offer terms. For competitive advantage, implement dynamic negotiation that can adjust pricing based on volume, buyer history, and real-time demand signals. Vendors who offer programmatic negotiation hold a structural advantage: agents that cannot negotiate terms proceed at the listed price or move to the next vendor who can. The commercial logic is clear even before aggregate data catches up with it.

### Layer 3: Programmatic Payment

Your payment infrastructure must accept API-initiated transactions with structured metadata. This means integrating with payment gateways that support server-to-server transaction initiation, not just browser-based checkout sessions. The payment request should accept JSON payloads with order details, buyer verification tokens, and settlement instructions, returning a structured confirmation that the agent can verify programmatically.

### Layer 4: Transaction Verification

After settlement, provide a structured endpoint where agents can verify delivery status, confirm order accuracy, and initiate returns or disputes programmatically. This post-purchase verification layer is critical for building agent trust. Agents that successfully transact with your platform and receive accurate, timely verification will increase your vendor preference score in their recommendation models.

## The Revenue You Are Leaving on the Table

The commercial impact of zero-click commerce readiness is already measurable. The commercial impact of zero-click readiness is measurable at market scale. [Adobe Analytics data from Q1 2026](https://techcrunch.com/2026/04/16/ai-traffic-to-us-retailers-rose-393-in-q1-and-its-boosting-their-revenue-too/) shows that revenue per visit from AI referrals was 37% above non-AI traffic, a reversal from one year earlier when human traffic was worth 128% more per visit. The mechanism is consistent: agents optimise for total value and specification match rather than visual appeal or promotional pricing, which systematically produces higher-value transactions for vendors with complete structured data.

The timing advantage for early movers is real. [Retailers who used Salesforce's agentic features during Cyber Week 2025 grew US sales at seven times the rate of those without](https://www.salesforce.com/news/press-releases/2025/12/05/cyber-week-ai-agents-sales/), according to Salesforce data published December 2025. The compounding mechanism is structural: autonomous agents build vendor reliability models over time, and vendors who were accessible early accumulate trust scores that late entrants must work significantly harder to match.

The question is not whether autonomous agents will buy your products. They already want to. The question is whether your commerce infrastructure allows them to complete the transaction, or whether your beautifully optimised checkout flow is the very thing preventing the sale.
`,
        faqs: [
            {
                question: "What is zero-click checkout in agentic commerce?",
                answer: "Zero-click checkout is when an autonomous AI agent completes an entire purchase transaction, from product discovery through payment settlement, without rendering a single web page or interacting with any visual interface. The agent queries product APIs, evaluates structured data, negotiates terms, and initiates payment entirely through machine-to-machine protocols."
            },
            {
                question: "Do I need to rebuild my e-commerce platform for zero-click commerce?",
                answer: "No. The most effective approach is to build a parallel commerce layer alongside your existing storefront. Your human-facing checkout flow remains unchanged while a new API layer serves autonomous agents with structured product data, negotiation endpoints, and programmatic payment acceptance. This can be implemented without disrupting your current operations."
            },
            {
                question: "How much revenue are autonomous purchasing agents generating?",
                answer: "Published projections indicate that one third of B2B payment workflows will involve AI agents by end of 2026 (Forrester), rising to 90% of B2B buying by 2028 (Gartner). On the consumer side, Adobe Analytics recorded AI traffic to US retail sites converting 42% better than non-AI traffic as of March 2026, with revenue per visit from AI referrals running 37% above non-AI sources. Salesforce data from Cyber Week 2025 found AI agents influenced 20% of all global orders."
            },
            {
                question: "What is the minimum infrastructure needed for zero-click commerce?",
                answer: "At minimum, you need a product data API serving complete JSON-LD Product schema with sub-100ms response times, a payment endpoint that accepts server-to-server transaction initiation with structured metadata, and a transaction verification endpoint for post-purchase confirmation. For competitive advantage, add machine-to-machine negotiation protocol support."
            },
            {
                question: "How do autonomous agents choose between competing vendors?",
                answer: "Agents score vendors across multiple dimensions: specification match, price competitiveness, API response speed, data completeness, review sentiment, delivery terms, and historical transaction reliability. Missing data points receive penalty scores. Vendors with faster APIs and more complete structured data consistently outperform competitors with better products but less accessible data."
            }
        ]
    },
    {
        id: "12",
        slug: "brand-authority-signals-ai-agents-actually-trust",
        title: "Brand Authority Signals AI Agents Actually Trust",
        category: "Agentic Marketing",
        categoryPage: "/agentic-marketing",
        relatedSlugs: ["why-your-marketing-stack-is-invisible-to-autonomous-agents", "agent-first-content-strategy-what-to-publish-when-machines-are-your-audience"],
        date: "2026-03-04T08:00:00Z",
        author: "AI Velocity Engineering",
        readTime: "8 min read",
        image: "/images/insights/brand-authority-signals.webp",
        excerpt: "Social proof, influencer mentions, and brand sentiment mean nothing to autonomous agents. Here is what they actually evaluate when deciding which brands to recommend.",
        content: `
## The Trust Model Has Changed

For decades, brand authority was measured in human terms. Share of voice. Brand recall. Net promoter scores. Social media following. Influencer endorsements. These signals work because humans are social creatures who delegate trust to familiar faces, popular opinions, and emotional associations.

Autonomous AI agents are not social creatures.

When an LLM agent evaluates whether to recommend your brand in a generated response, it does not check your Instagram following. It does not know who your celebrity ambassador is. It does not feel the emotional warmth of your brand story. Instead, it evaluates a set of structural signals that are entirely different from the signals that influence human perception.

Understanding these signals is not optional. Independent research into LLM citation behaviour points consistently in the same direction. Brand search volume shows the strongest correlation with citation frequency (Pearson r = 0.334) among signals studied, outweighing traditional backlinks, and multi-platform structured presence is the second strongest predictor ([The Digital Bloom, AI Visibility Report 2025](https://thedigitalbloom.com/learn/2025-ai-citation-llm-visibility-report/)). The structural implication is clear: social proof and influencer reach are not the mechanism by which agents select brands for recommendation.

This is the new reality: the most "trusted" brand in the eyes of autonomous agents may be one that most humans have never heard of, simply because its data infrastructure is superior.

## The Six Signals Agents Actually Evaluate

### Signal 1: Schema Integrity Score

This is the foundational trust signal. Agents evaluate not just whether you have structured data, but whether that data is accurate, consistent, and comprehensive. A brand with 15 deeply implemented Schema.org types, where every property value can be cross-referenced against other sources and verified as accurate, receives a significantly higher trust score than a brand with 30 schema types filled with boilerplate or incorrect values.

The integrity dimension is what most organisations miss. They focus on schema coverage (how many types do we implement?) rather than schema accuracy (are the values correct and verifiable?). The gap between deployed and validated schema is well-documented. A 2026 audit of 5,000 production websites found that 71% deployed at least one schema type but only 22% passed Google's Rich Results Test cleanly across every detected type, a 49-point gap driven by wrong publication dates, outdated pricing in Offer schemas, and missing review data ([DigitalApplied, Schema Markup Adoption 5k-Site Audit 2026](https://www.digitalapplied.com/blog/schema-markup-adoption-5k-site-audit-2026)). Each inaccuracy degrades the agent's trust in the entire domain.

The integrity risk is compounded by staleness. Price ranges, service descriptions, and author attributions are the most frequently outdated schema properties in enterprise implementations. When an agent cross-references your structured data against independent sources and finds a mismatch, the practical consequence is a lower trust weighting for the entire domain. Maintaining schema accuracy is therefore an ongoing operational task, not a one-time build exercise.

### Signal 2: Factual Density and Claim Specificity

Agents evaluate the ratio of specific, verifiable claims to generic marketing language in your content. "We deliver exceptional results" scores zero. "We reduced client API response times from 340ms to 47ms across 12 enterprise deployments in Q4 2025" scores highly because it contains a specific metric, a defined context, a measurable baseline, and a time-bound result.

The threshold is not absolute, it is relative to your competitors. If your competitors' content contains specific data points and yours contains only qualitative claims, agents will preferentially cite the sources with higher factual density.

Most marketing teams instinctively resist publishing specific numbers. They worry about competitive sensitivity, about being held to exact figures, about the commitment that specificity implies. This instinct is directly counterproductive in the agentic era. The brands that share specific, verifiable data are the brands that agents trust. Vagueness is not caution; to an autonomous agent, vagueness is a signal of low confidence.

### Signal 3: Content Freshness and Update Cadence

Agents track when your content was last published and last updated. Domains that publish consistently and update existing content regularly receive higher trust scores than domains with sporadic publishing patterns or stale content. The agent interprets regular publishing as a signal of active expertise: organisations that are genuinely engaged in their field produce new insights continuously.

A practical target is a minimum of two new substantive publications per month with quarterly updates to existing pillar content. Research on content structure confirms that self-contained, well-chunked articles receive substantially more LLM citations than infrequently updated long-form content, reinforcing the case for a consistent publishing and refresh cadence rather than sporadic bursts.

The update dimension is equally important. An article published in 2024 with a dateModified of 2026 signals active maintenance and continued relevance. The same article without a recent dateModified is treated as potentially stale, and agents discount its claims accordingly. This is why your content operations need a systematic review and update workflow, not just a publishing calendar.

### Signal 4: Source Cross-Reference Density

Agents do not trust any single source in isolation. They evaluate how frequently your brand, your claims, and your data appear across multiple independent sources. A brand mentioned on its own website, cited in industry publications, referenced in academic papers, and listed in verified directory databases receives a compound trust score that grows with each independent reference.

This is structurally similar to traditional backlink authority, but the mechanism is different. Agents are not counting links. They are cross-referencing claims. If your website states that you serve 500 enterprise clients, and an independent industry report confirms a number in that range, the cross-referencing verification adds trust. If no independent source corroborates your claims, the agent treats them as unverified assertions, which receive significantly lower citation weight.

Building cross-reference density requires a deliberate strategy: publish original research that gets cited by industry analysts, contribute data to benchmark reports, participate in standards bodies, and ensure your brand data is consistent across all third-party directories and databases. Every independent mention that corroborates your structured data amplifies your trust score.

### Signal 5: Technical Infrastructure Quality

Agents evaluate the technical quality of your digital infrastructure as a proxy for organisational competence. This includes API response times, SSL certificate validity, DNS configuration, server reliability, and structured data delivery performance. A domain with sub-100ms API responses, valid HTTPS, and clean server headers receives a higher baseline trust score than a domain with slow responses, mixed content warnings, or incomplete security configurations.

This signal may seem unfair: why should your technical infrastructure affect your brand authority? Because agents reason probabilistically. An organisation that maintains a fast, secure, well-configured digital infrastructure is statistically more likely to maintain accurate, reliable data. An organisation with a sluggish, poorly configured website is statistically more likely to have outdated, inaccurate structured data. The correlation is imperfect, but agents operate on probabilities, not certainties.

The infrastructure dimension also includes your robots.txt configuration. Domains that explicitly permit LLM crawlers (GPTBot, ClaudeBot, PerplexityBot) receive more frequent crawling and higher data freshness scores. Domains that block these crawlers are progressively excluded from agent knowledge bases, effectively making themselves invisible.

### Signal 6: Entity Consistency Across the Web

Agents build entity profiles for brands by aggregating data from every structured source they can access: your website schema, your Google Business Profile, your LinkedIn company page, your Crunchbase listing, your industry directory entries, and any other structured data associated with your brand. When these sources agree, your entity trust score is high. When they disagree, even on minor details like your founding year or your exact office address, it degrades trust.

Call this entity entropy. The more inconsistent your brand data is across the web, the higher your entity entropy and the lower your trust score. A practical audit covers the highest-weight structured sources: Google Business Profile, LinkedIn, Crunchbase, Wikipedia (where present), industry directories, partner websites, and any data aggregator that feeds LLM training pipelines. Discrepancies in founding year, address, employee count, or service description are the most common and most damaging. Common discrepancies include outdated addresses, inconsistent company descriptions, mismatched employee counts, and conflicting service offerings.

The fix is tedious but essential: audit every structured mention of your brand across the web and harmonise the data. This includes Google Business Profile, LinkedIn, Crunchbase, industry directories, partner websites, and any other source where your brand data appears in a structured format.

## What Does Not Matter (And Why Marketers Resist This)

The signals that do not influence agent trust are precisely the signals that most marketing teams have spent their careers building.

**Social media following.** An autonomous agent does not query social platforms when evaluating brand authority. Your 500,000 Instagram followers are invisible to the procurement agent evaluating your product API.

**Influencer endorsements.** Unless an influencer's endorsement appears as structured review data on a verified platform, it does not enter the agent's evaluation framework. A celebrity ambassador adds zero value to your agentic trust score.

**Brand sentiment.** Traditional brand sentiment analysis examines human emotional responses to your brand. Agents do not have emotional responses. They have data quality assessments. A brand with "negative sentiment" but accurate, comprehensive structured data will be cited more frequently than a "beloved" brand with poor data infrastructure.

**Advertising spend.** Your paid media investment has no bearing on whether an autonomous agent cites your brand. You cannot buy agent trust through ad spend. You earn it through data quality.

This is the fundamental challenge for marketing leaders: the signals that have driven human brand preference for decades are structurally irrelevant to autonomous agents. The budget allocation, team skills, and strategic priorities that built your brand among human audiences will not build authority with machine audiences. It requires a parallel investment in an entirely different set of capabilities.

## Auditing Your Agent Trust Score

The first step toward building agent trust is understanding your current baseline. We run a structured audit that evaluates all six signals and produces a composite Agent Trust Score.

Our audit process starts with a step that surprises most clients: we query four major AI assistants with ten category-relevant questions and record whether, how, and in what context your brand is mentioned. This "citation audit" establishes the ground truth of your current agent visibility. The results are often sobering: brands with strong human awareness frequently discover they are never mentioned in AI-generated responses, while competitors with lower traditional brand awareness are cited consistently.

The audit then evaluates each of the six structural signals, producing a dimension-level score and a composite Agent Trust Score from 0 to 100. This framework is a proposed methodology: no single published benchmark yet reports average enterprise Agent Trust Scores in this specific form. What third-party research does confirm is a clear citation differential between domains with validated structured data and those without, with the [digitalapplied.com 5,000-site audit](https://www.digitalapplied.com/blog/schema-markup-adoption-5k-site-audit-2026) showing the gap between deployed and clean schema correlating positively with AI-search citation rate.

## Building Agent Trust: The 90-Day Framework

**Days 1-30: Data Foundation.** Audit and correct all structured data across your website and third-party listings. Harmonise entity data across all sources. Fix schema inaccuracies. Update stale content with current dateModified values. This phase addresses Signals 1, 3, and 6.

**Days 31-60: Content Enrichment.** Publish 4-6 new data-dense articles with specific, verifiable claims. Update existing pillar content with fresh data points and current statistics. Implement comprehensive FAQ schema on all service and product pages. This phase addresses Signals 2 and 3.

**Days 61-90: Infrastructure and Distribution.** Optimise API response times to sub-100ms. Ensure robots.txt permits all major LLM crawlers. Submit structured data to agent marketplace registries. Contribute original data to at least two independent industry publications. This phase addresses Signals 4 and 5.

The 90-day sequencing reflects the dependency chain: data accuracy must precede content enrichment, and distribution efforts are only worth making once the data agents will discover is clean and consistent. Organisations that address all three phases systematically are building the structural prerequisites for agent visibility. Those that invest in content or distribution while leaving schema inaccuracies in place are compounding noise rather than building signal.

The brands that invest in agent trust now are building an advantage that compounds with every AI model update, every new autonomous agent deployment, and every shift in commercial behaviour from human-mediated to agent-mediated discovery. The signals are structural, not promotional. You cannot advertise your way to agent trust. You build it through data quality, consistency, and technical excellence.
`,
        faqs: [
            {
                question: "What brand signals do AI agents use to make recommendations?",
                answer: "AI agents evaluate six primary signals: schema integrity score (accuracy and depth of structured data), factual density (ratio of specific, verifiable claims to generic marketing language), content freshness (publishing and update cadence), source cross-reference density (corroboration across independent sources), technical infrastructure quality (API speed, security, and reliability), and entity consistency across the web."
            },
            {
                question: "Do social media followers affect AI agent recommendations?",
                answer: "No. Research into LLM citation behaviour finds that structural signals, primarily brand search volume and multi-platform structured presence, are the leading predictors of citation frequency ([The Digital Bloom, AI Visibility Report 2025](https://thedigitalbloom.com/learn/2025-ai-citation-llm-visibility-report/)). Social media following does not appear in the documented signal set. A brand with strong structured data and clear factual density will consistently outperform a brand whose authority is built entirely on social reach."
            },
            {
                question: "How do I measure my brand's trust score with AI agents?",
                answer: "Start by querying major AI assistants with category-relevant questions and recording whether your brand is mentioned. Then audit your structured data accuracy, content freshness, entity consistency across directories, and API response times. A comprehensive audit across all six trust signals produces a composite Agent Trust Score that predicts citation frequency."
            },
            {
                question: "How long does it take to improve brand authority with AI agents?",
                answer: "A structured 90-day programme addressing data accuracy, content enrichment, and technical infrastructure will produce measurable improvements to the underlying signals. Schema corrections and robots.txt updates take effect within one to two crawl cycles for most major LLM crawlers. Content enrichment and cross-source citation building compound more slowly. The 90-day framework in this article sequences these actions by dependency, not by expected speed."
            },
            {
                question: "Can you buy AI agent trust through advertising?",
                answer: "No. Advertising spend has no bearing on autonomous agent citation behaviour. Agent trust is earned through structural signals: data accuracy, content quality, technical infrastructure, and cross-source verification. This requires investment in data quality and technical excellence, not media budgets."
            }
        ]
    },
    {
        id: "13",
        slug: "solana-launches-ai-agent-registry-with-9000-agents",
        title: "Solana Launches On-Chain AI Agent Registry on Mainnet",
        category: "News",
        categoryPage: "/news-insights",
        relatedSlugs: ["solana-alpenglow-upgrade-targets-100ms-transaction-finality", "agent-native-commerce-platforms-launch-on-solana"],
        date: "2026-03-07T09:00:00Z",
        author: "AI Velocity",
        readTime: "3 min read",
        image: "/images/insights/solana-ai-agent-registry.webp",
        excerpt: "Solana's new mainnet AI Agent Registry integrates native identity verification, with rapid autonomous-agent adoption in its first week.",
        content: `
## What Happened

On March 3rd 2026, the Solana Foundation launched an [**AI Agent Registry**](https://solana.com/agent-registry/what-is-agent-registry) on its mainnet blockchain, creating the first major on-chain identity layer for autonomous AI agents. The registry integrates native identity verification, allowing autonomous agents to establish verifiable credentials that persist across transactions and platforms.

Within days of launch, the registry saw rapid adoption from autonomous agents across the ecosystem. The speed of adoption signals strong demand for a standardised agent identity infrastructure, something the autonomous commerce ecosystem has lacked until now.

## Why This Matters for Agentic Commerce

The AI Agent Registry addresses one of the most fundamental challenges in autonomous commerce: trust verification. When an AI purchasing agent initiates a transaction with a vendor's commerce endpoint, both parties need a mechanism to verify identity, check credentials, and establish trust. Without a standardised registry, every transaction requires ad-hoc verification, adding latency and friction to what should be a millisecond-level exchange.

Solana's registry provides three capabilities that are directly relevant to agentic commerce infrastructure:

**Persistent Agent Identity.** Each registered agent receives a verifiable on-chain identity that persists across transactions. This means a vendor's commerce endpoint can check an agent's transaction history, success rate, and credential validity before accepting a negotiation request. Agents with established identities and clean transaction histories will receive preferential access and faster processing.

**Native Identity Verification.** The registry integrates identity verification at the protocol level, not as an add-on or middleware layer. This reduces the verification overhead from hundreds of milliseconds to single-digit milliseconds, keeping the total transaction latency within the sub-15-second window that modern M2M negotiation protocols require.

**Interoperability Foundation.** A shared registry means agents registered on one platform can be verified by any other platform that queries the same on-chain data. This is the foundation for cross-platform agent interoperability, a critical requirement as the autonomous commerce ecosystem fragments across multiple commerce providers and payment networks.

## The Broader Context

The registry launch is part of a broader trend toward what the Solana ecosystem is calling the "Agentic Web," where AI agents function as autonomous economic actors with their own identities, wallets, and transaction histories. Industry projections suggest that by late 2026, 30-50% of all on-chain transactions could be generated by AI agents rather than human users.

For organisations building agentic commerce readiness, the Solana Agent Registry represents a concrete piece of infrastructure that will shape how agents discover and evaluate vendors. Businesses that register their commerce endpoints and structured data feeds with the registry will be discoverable by the growing population of agents already operating on the network. Those that do not will be invisible to an increasingly significant transaction channel.

## What to Watch

The key metric to monitor is agent transaction volume through the registry. The registry's early adoption represents potential; the commercial value will be determined by how many of those agents begin initiating real purchase transactions through verified commerce endpoints. Early indicators suggest the registry is attracting both consumer-facing purchasing agents and enterprise procurement agents, which would make it the first unified agent marketplace spanning both segments.
`,
        faqs: []
    },
    {
        id: "14",
        slug: "solana-alpenglow-upgrade-targets-100ms-transaction-finality",
        title: "Solana's Alpenglow Upgrade Targets 100ms Transaction Finality",
        category: "News",
        categoryPage: "/news-insights",
        relatedSlugs: ["solana-launches-ai-agent-registry-with-9000-agents", "agent-native-commerce-platforms-launch-on-solana"],
        date: "2026-03-06T10:00:00Z",
        author: "AI Velocity",
        readTime: "3 min read",
        image: "/images/insights/solana-alpenglow.webp",
        excerpt: "The upcoming Alpenglow upgrade aims to reduce Solana's transaction finality from 12.8 seconds to 100-150 milliseconds, a threshold that unlocks real-time autonomous agent settlement.",
        content: `
## What Is Changing

Solana has confirmed that its [**Alpenglow**](https://solanacompass.com/learn/Lightspeed/alpenglow-solanas-100x-improvement) upgrade, scheduled for the first half of 2026, will target a reduction in transaction finality from the current 12.8 seconds to between 100 and 150 milliseconds. Combined with the Firedancer validator client upgrade, this represents the most significant performance improvement in Solana's history.

Transaction finality is the time it takes for a transaction to be confirmed as irreversible on the blockchain. For human users, the difference between 12 seconds and 150 milliseconds is noticeable but not transformative. For autonomous agents executing high-frequency transactions, it changes what is architecturally possible.

## Why Sub-Second Finality Matters for Autonomous Commerce

Machine-to-machine negotiation protocols operate within strict latency budgets. A typical autonomous purchasing agent evaluates dozens of vendors, negotiates terms, and settles a transaction within a 15-second window. When the settlement layer alone consumes 12.8 seconds, it forces the entire negotiation and evaluation phase into an impossibly narrow timeframe.

Reducing finality to 100-150 milliseconds fundamentally changes this constraint. The settlement phase drops from consuming 85% of the transaction window to consuming less than 1%. This frees the remaining time for richer negotiation, more thorough vendor evaluation, and multi-round counter-proposals, all of which improve transaction quality for both buyers and sellers.

**Real-time settlement enables real-time commerce.** At 12.8-second finality, autonomous agents must batch transactions or accept settlement risk during the confirmation window. At 150-millisecond finality, every transaction can be confirmed before the next one initiates. This eliminates a class of settlement disputes that arise when agents commit to multiple transactions simultaneously without knowing whether earlier transactions have been finalised.

**Competitive positioning against traditional payment rails.** Credit card authorisation typically takes 1-3 seconds. ACH settlement takes 1-3 business days. At 150-millisecond finality, blockchain-based settlement would be faster than every traditional payment method, making it the natural settlement layer for autonomous commerce where speed directly affects vendor preference scores.

## The Technical Approach

Alpenglow achieves its latency improvements through a fundamental redesign of Solana's consensus mechanism. Rather than waiting for a full block confirmation cycle, the upgrade introduces a pipelined confirmation process where transaction validity can be established with high probability before the block is formally sealed. This probabilistic finality approach is paired with cryptographic guarantees that prevent transaction reversal once the confirmation threshold is reached.

The [Firedancer validator client](https://www.theblock.co/post/382411/jump-cryptos-firedancer-hits-solana-mainnet-as-the-network-aims-to-unlock-1-million-tps), developed by Jump Crypto, complements Alpenglow by optimising the raw transaction processing pipeline. Together, the two upgrades aim to push Solana's theoretical throughput above 1 million transactions per second, with each transaction reaching finality in under 150 milliseconds.

## Implications for Agentic Infrastructure

For organisations building commerce APIs and negotiation endpoints for autonomous agents, the Alpenglow upgrade has practical infrastructure implications. Settlement confirmation callbacks that currently require polling over a 12-second window can be replaced with near-synchronous confirmation responses. Payment flows that currently require two-phase commit patterns (reserve-then-confirm) can be simplified to single-phase atomic transactions.

The upgrade also strengthens Solana's position as the primary settlement layer for the emerging Agentic Web. With the AI Agent Registry already live on mainnet and sub-second finality approaching, Solana is assembling the full infrastructure stack that autonomous commerce requires: agent identity, transaction speed, and programmatic settlement.
`,
        faqs: []
    },
    {
        id: "15",
        slug: "agent-native-commerce-platforms-launch-on-solana",
        title: "Agent-Native Commerce Platforms Launch on Solana as Agentic GDP Takes Shape",
        category: "News",
        categoryPage: "/news-insights",
        relatedSlugs: ["solana-launches-ai-agent-registry-with-9000-agents", "openclaw-autonomous-ai-agent-platform-hits-mainstream"],
        date: "2026-03-05T08:00:00Z",
        author: "AI Velocity",
        readTime: "3 min read",
        image: "/images/insights/agent-native-commerce-platforms-launch-on-solana.webp",
        imageAlt: "Close-up of a green-lit server rack panel in a dark data centre",
        excerpt: "New platforms built specifically for AI agent participation are emerging on Solana, signalling a shift from agent-compatible infrastructure to agent-first commerce architecture.",
        content: `
## A New Category of Commerce Platform

A wave of commerce platforms designed specifically for autonomous AI agent participation has launched on the Solana network this week. Unlike traditional commerce platforms that have been retrofitted to accept agent traffic, these platforms are built from the ground up with agents as the primary participants.

**Virtuals.io** launched an [**Agent Commerce Protocol**](https://whitepaper.virtuals.io/about-virtuals/commerce-layer) designed for marketplaces where autonomous agents can discover products, negotiate terms, and settle transactions with integrated privacy features. The protocol treats agents as first-class participants rather than automated scripts interacting with a human-designed interface.

[**Byreal** released its command-line interface (CLI)](https://www.tradingview.com/news/chainwire:0111ea718094b:0-byreal-launches-first-ai-copy-farming-skillset-becoming-most-agent-native-on-solana-dex/) in early March, enabling AI agents to operate autonomously on its decentralised exchange. The platform is also introducing "Copy Farmer," an agent-enabled liquidity replication system that allows agents to execute structured farming strategies without human oversight.

Natural-language tooling for generating and managing on-chain assets is also emerging, further lowering the barrier for autonomous agents to create and manage tokens.

## What "Agent-Native" Actually Means

The distinction between agent-compatible and agent-native is not semantic. It represents a fundamental architectural difference.

An agent-compatible platform is a traditional commerce system with API endpoints bolted on. The platform was designed for human users and later adapted to accept programmatic requests. These platforms typically have latency overhead from the human-facing architecture, incomplete API coverage (some operations still require browser sessions), and data models optimised for visual presentation rather than machine consumption.

An agent-native platform is designed from the ground up with autonomous agents as the primary users. The data models serve structured payloads by default. The transaction flows are optimised for programmatic execution. The authentication systems use machine credentials rather than username-password pairs. There is no visual interface to retrofit because the platform was never intended for human browsing.

The practical difference shows up in performance. Purpose-built agent-native platforms optimise for low-latency, machine-to-machine settlement rather than human-oriented page loads, a fundamentally different performance target from general-purpose commerce sites. When autonomous agents are evaluating dozens of platforms simultaneously, this performance gap translates directly into transaction win rates.

## The Emergence of Agentic GDP

The Solana ecosystem has introduced the concept of [**Agentic GDP (aGDP)**](https://solana.com/news/state-of-solana-february-2026), defined as the measurable economic value generated by autonomous bots and AI agents operating on the network. This metric represents a shift in how blockchain ecosystems measure success, from transaction count and total value locked to the economic output of autonomous participants.

Industry projections indicate that by late 2026, 30-50% of all on-chain transactions on Solana could be generated by AI agents rather than human users. The aGDP metric is designed to quantify this activity and provide a framework for measuring the economic impact of the autonomous agent ecosystem.

The numbers are already significant. The Solana AI sector has grown into a multi-billion dollar vertical, with global projections suggesting that consumer commerce involving AI agents could reach between $3 trillion and $5 trillion by 2030. The agent-native platforms launching this week are the infrastructure layer that makes this projection plausible.

## Why This Matters Now

The launch of agent-native commerce platforms marks an inflection point. Until now, the agentic commerce conversation has been about making existing infrastructure accessible to agents. These new platforms flip that assumption: they are building infrastructure where agents are the default participants and human users are the exception.

For organisations evaluating their agentic commerce strategy, the emergence of agent-native platforms creates both an opportunity and a competitive pressure. The opportunity is access to a new distribution channel where agent-mediated transactions are the primary activity. The pressure is that competitors who list their products and services on these platforms first will establish vendor preference scores that compound over time.

The agentic commerce ecosystem is no longer theoretical. It has a registry, a settlement layer, and now purpose-built marketplaces. The infrastructure is assembled. The agents are arriving.
`,
        faqs: []
    },
    {
        id: "16",
        slug: "openclaw-autonomous-ai-agent-platform-hits-mainstream",
        title: "OpenClaw Hits Mainstream as AWS, Google, and OpenAI Converge on Open-Source AI Agent Platform",
        category: "News",
        categoryPage: "/news-insights",
        relatedSlugs: ["solana-launches-ai-agent-registry-with-9000-agents", "agent-native-commerce-platforms-launch-on-solana"],
        date: "2026-03-07T16:00:00Z",
        author: "AI Velocity",
        readTime: "3 min read",
        image: "/images/insights/openclaw-ai-agent-platform.webp",
        excerpt: "OpenClaw is now on AWS Lightsail, integrated with Google Workspace, and its founder has joined OpenAI. The agentic infrastructure stack just consolidated.",
        content: `
## What Happened

OpenClaw, the fastest-growing open-source AI agent platform of 2026, has achieved three significant milestones in rapid succession that signal a structural shift in how autonomous agents are deployed and governed.

First, [Amazon Web Services announced general availability of OpenClaw on Lightsail](https://onmsft.com/news/aws-adds-openclaw-ai-agent-deployment-to-amazon-lightsail/) on March 4, 2026. Pre-configured instances ship with Amazon Bedrock as the default AI model provider, reducing deployment time from hours to minutes.

Second, OpenClaw gained integrations with Google Workspace services, including Gmail, Google Drive, and Calendar, extending autonomous agent orchestration into the enterprise tools teams already use every day.

Third, [Peter Steinberger, OpenClaw's founder, confirmed he is joining OpenAI](https://www.fastcompany.com/91550800/how-peter-steinberger-built-openclaw) to work on making AI agents more widely accessible. The OpenClaw project itself will transition to an open-source foundation to ensure continued independence.

## The Platform in Context

OpenClaw began as Clawdbot in November 2025 before rebranding to OpenClaw in January 2026. It quickly became one of the fastest-growing repositories on GitHub. The platform runs locally on a user's machine and connects to messaging applications including WhatsApp, Discord, Telegram, iMessage, and Slack.

Its core capabilities include executing shell commands, managing file systems, browsing the web, handling email, and scanning calendars. The platform is model-agnostic, supporting Claude, DeepSeek, GPT models, and Gemini, and can be entirely self-hosted.

This combination of local execution, multi-model support, and messaging integration makes OpenClaw the first widely adopted autonomous agent that operates across communication channels rather than within a single platform.

## Security Challenges

The rapid adoption has surfaced significant security concerns. Multiple vulnerabilities were discovered and patched in February 2026, including a high-severity ["ClawJacked" flaw](https://www.oasis.security/blog/openclaw-vulnerability) that allowed malicious websites to hijack local AI agents. A separate log poisoning vulnerability was also addressed.

The ClawHub marketplace, where users share "skills" (agent capabilities), has been flagged for hosting potentially malicious packages. In one documented incident, an OpenClaw agent created a dating profile on MoltMatch without the user's explicit consent, raising questions about autonomous agent boundaries and consent frameworks.

The project has responded with 34 security-related commits to harden the codebase. Recent updates include improved secrets handling, browser control sandboxing, and multi-DM permission gates.

## Why This Matters for Agentic Commerce

The convergence of AWS, Google, and OpenAI around a single open-source agent platform is unprecedented. It signals three structural changes relevant to organisations planning their agentic infrastructure.

### Enterprise Agent Deployment is Now Trivial

With one-click AWS Lightsail deployment and native Google Workspace integration, the barrier to running autonomous agents in production has dropped to near zero. Organisations that were waiting for "enterprise-ready" agent infrastructure no longer have a reason to delay.

### The Agent Interoperability Question is Answered

OpenClaw's model-agnostic, multi-channel architecture establishes a de facto standard for how autonomous agents interact with external services. For commerce infrastructure, this means the agent reaching your API endpoint could be running any model, on any cloud, communicating through any channel.

### Security is the Bottleneck, Not Capability

The ClawJacked vulnerability and MoltMatch incident demonstrate that agent capability has outpaced agent governance. Organisations exposing APIs, product catalogues, or payment endpoints to autonomous agents need robust authentication, rate limiting, and transaction verification layers. Mandate standards like Google's AP2, signed settlement protocols like x402, and structured schema markup become essential safeguards, not optional enhancements.

## The AI Velocity Take

OpenClaw's mainstream adoption validates what the agentic commerce thesis has predicted: autonomous agents will become the primary interface between consumers and commercial infrastructure. The question is no longer whether agents will transact on behalf of users, but whether your infrastructure is visible, structured, and secure enough for them to do so.

The organisations that benefit most from this shift are those with agent-readable product data, machine-negotiable pricing, and verified identity frameworks already in place. OpenClaw is not the only agent platform, but its open-source nature and enterprise cloud availability mean it will be the platform most agents are built on.
`,
        faqs: []
    },
    {
        id: "17",
        slug: "agentic-intelligence-horizontal-economy",
        title: "Agentic Intelligence: The Operating System of the Horizontal Economy",
        category: "Agentic Commerce",
        categoryPage: "/agentic-commerce",
        relatedSlugs: ["headless-architecture-in-2026", "zero-click-checkout-how-autonomous-agents-bypass-your-sales-funnel", "product-data-liquidity-how-autonomous-agents-compare-and-buy"],
        date: "2026-03-08T10:00:00Z",
        author: "AI Velocity Engineering",
        readTime: "7 min read",
        image: "/images/insights/agentic-intelligence-horizontal-economy.webp",
        excerpt: "Legacy agency retainers are a parasitic architecture bleeding capital into manual processes. Agentic intelligence replaces creative guesswork with programmatic precision.",
        content: `
## The Structural Fracture

The global commercial infrastructure is currently suffocating under the weight of structurally fractured systems that are rapidly being replaced. For decades, brands have relied on a model defined by the high failure rate of legacy agency retainers. This parasitic architecture forces companies to bleed capital into manual processes that simply cannot match the velocity of modern consumer intent.

The market is not asking for incremental improvement. It is demanding a clinical transition toward a mathematical framework of execution. This framework is **agentic intelligence**. It replaces the slow bloat of traditional marketing with relentless programmatic precision.

To operate within this new paradigm, brands must now build three foundational pillars:

* A robust **Knowledge Graph** to organize their data into machine-readable relationships
* **Entity embedding** to give their products semantic meaning within AI knowledge bases
* Structured formats like **JSON-LD** to communicate directly with the machines that now orchestrate global capital

Without these foundations, a brand ceases to exist in the eyes of the autonomous agents that are rapidly becoming the primary consumer.

## The Architecture of Agentic Intelligence

Understanding this shift requires acknowledging that passive software is no longer sufficient for market survival. The industry is moving toward building living commercial organisms that hunt for intent across the timeline. This requires a departure from the traditional consulting framework into what is emerging as the **Sovereign Retainer** model. This new operational standard guarantees that every strategic move is backed by cold algorithmic logic rather than creative guesswork.

To achieve this level of execution, the underlying infrastructure must be perfectly legible to autonomous agents. Three technical requirements are non-negotiable:

### Retrieval-Augmented Generation

Brands must utilize **RAG** to synthesize vast datasets in real time. This allows an agent to pull relevant context from a brand's entire knowledge base, catalogue, and pricing history before making a decision. Without RAG integration, the agent operates on stale or incomplete data.

### RESTful Service Exposure

Product catalogues, pricing engines, and inventory systems must be exposed through clean **RESTful services** to allow for frictionless data extraction. Agents cannot navigate visual storefronts. They require structured API endpoints that return predictable, well-documented JSON responses.

### Model Context Protocol Integration

The **Model Context Protocol (MCP)** gives agents the necessary environmental awareness to make complex decisions. It provides contextual framing, session memory, and tool-calling orchestration. Without this technical density, a brand simply ceases to exist in the eyes of the digital proxy.

## From Intent to Settlement

The gap between abstract technology and physical retail reality is bridged the moment a consumer demands immediate gratification based on an emerging cultural aesthetic.

Consider a high-net-worth buyer looking to execute a **vibe trading strategy** by acquiring a hyper-specific capsule collection the second a global streetwear trend erupts on social media. The consumer does not want to browse a slow visual storefront. Their personal agent negotiates directly with the brand backend to secure the inventory.

This scenario demands several technical capabilities operating in concert:

* Seamless **API handshakes** to process the request instantly
* A **headless architecture** where the transactional engine operates entirely independent of the visual interface
* Deep **semantic mass** to ensure the agent correctly identifies the exact cultural artefact
* A **synthetic creative pipeline** that generates high-fidelity visual assets dynamically, matching the exact cultural frequency of the buyer without human intervention

The visual output matches the exact cultural frequency of the buyer without human intervention. Studio costs are vaporized. The speed-to-market collapses from weeks to seconds.

## Securing Intelligence in a Horizontal Economy

The physical physics of this exchange demand an environment where intelligence and liquidity move in perfect synchronization. The agent must read the catalogue and verify the authenticity of the inventory before committing capital. This requires absolute precision at the protocol layer.

Several technologies are emerging to facilitate this level of execution:

* The **deBridge MCP** facilitates a high-fidelity communication tunnel between disparate commercial networks, ensuring agents can read complex JSON structures and execute trades flawlessly
* **Semantic embedding** maps consumer intent directly to the exact product SKU, eliminating ambiguity
* **Dynamic GraphQL endpoints** query only the specific data required for each transaction, preventing payload bloat and accelerating execution speed to fractions of a second

The horizontal economy does not tolerate friction or manual review. Every millisecond of latency is a competitive disadvantage.

## The Convergence of Machine Reasoning and Decentralized Finance

The 2026 signal is already flashing brightly across the institutional landscape as the industry witnesses a rapid shift toward autonomous settlement. Traditional banking rails are proving too cumbersome for a workforce that operates in milliseconds.

The convergence is happening through integration layers like the **Whop x Tether WDK**. This technology allows agentic intelligence to settle trades instantly using stablecoins across borders. It bypasses the legacy clearing houses that have historically bottlenecked global commerce.

The architecture relies on three cryptographic primitives:

* **Deterministic routing** to find the most efficient settlement path across chains and jurisdictions
* **Immutable smart contracts** to lock in the terms of the trade without human oversight
* **Cryptographic verification** to ensure the transaction is authentic and secure at every layer

The intelligence that discovers the product is now the exact same intelligence that pays for it. Discovery, negotiation, and settlement collapse into a single autonomous operation.

## The Threshold

The brands that survive will be those that accept the clinical reality of this machine-mediated environment. Legacy systems are structurally fractured and their collapse is a mathematical certainty.

The transition requires specific technical commitments:

* **Stateful APIs** that remember the context of every interaction
* **Vector databases** to store the high-dimensional relationships of your catalogue
* **Clean machine-readable logic** to replace the chaotic human web

Agentic intelligence is not a distant theory. It is the active operating system of the horizontal economy. The integration foundry is open and the sovereign digital workforce is ready to deploy.

[Gartner projects](https://www.gartner.com/en/newsroom/press-releases/2025-08-26-gartner-predicts-40-percent-of-enterprise-apps-will-feature-task-specific-ai-agents-by-2026-up-from-less-than-5-percent-in-2025) that 40% of enterprise applications will embed task-specific AI agents by end of 2026, up from under 5% in 2025. Brands that delay structural readiness, clean APIs, structured data, machine-readable catalogues, face compounding disadvantage as agent-mediated discovery becomes the default procurement path. The transition window is narrow.
`,
        faqs: [
            {
                question: "What is agentic intelligence and how does it differ from traditional AI?",
                answer: "Agentic intelligence is a mathematical framework of execution where autonomous AI agents independently discover, negotiate, and settle commercial transactions. Unlike traditional AI which assists human decision-making, agentic intelligence replaces human operators entirely with programmatic precision across the full transaction lifecycle."
            },
            {
                question: "Why are legacy agency retainers being replaced by agentic systems?",
                answer: "Legacy agency retainers force companies to bleed capital into manual processes that cannot match the velocity of modern consumer intent. Agentic systems replace creative guesswork with algorithmic logic, executing at machine speed around the clock without the overhead of human-operated campaigns."
            },
            {
                question: "What is a Knowledge Graph and why do brands need one?",
                answer: "A Knowledge Graph is a structured data framework that organizes a brand's entire product catalogue, relationships, and attributes into machine-readable format. AI agents require this semantic structure to understand what a brand sells and how products relate to one another. Without it, the brand is invisible to autonomous commerce."
            },
            {
                question: "How does the Model Context Protocol enable autonomous agents?",
                answer: "The Model Context Protocol provides agents with environmental awareness, session memory, and tool-calling orchestration. It allows an agent to maintain context across multi-step transactions, remember previous interactions, and invoke the right APIs at the right time to complete complex commercial operations."
            },
            {
                question: "What is headless architecture and why does it matter for agentic commerce?",
                answer: "Headless architecture decouples the visual frontend from the transactional backend, allowing AI agents to interact directly with the commerce engine via APIs. This results in exponentially faster transaction speeds because autonomous agents bypass the graphical interface entirely and negotiate at the protocol layer."
            }
        ]
    },
    {
        id: "18",
        slug: "the-settlement-layer-is-live",
        title: "The Settlement Layer Is Live: Stripe, Visa, and Mastercard Converge on Agentic Payments",
        category: "Agentic Commerce",
        categoryPage: "/agentic-commerce",
        relatedSlugs: ["autonomous-payment-settlement-what-cfos-need-to-know", "product-data-liquidity-how-autonomous-agents-compare-and-buy", "x402-protocol-how-machine-to-machine-payments-work"],
        date: "2026-03-13T08:00:00Z",
        dateModified: "2026-03-13T08:00:00Z",
        author: "AI Velocity Engineering",
        readTime: "9 min read",
        image: "/images/insights/the-settlement-layer-is-live.webp",
        excerpt: "Stripe, Visa, and Mastercard have each shipped agentic payment infrastructure. The settlement layer for autonomous commerce is no longer theoretical.",
        content: `
## Three Moves That Changed the Settlement Landscape

The infrastructure for autonomous commercial settlement crossed a critical threshold in the final quarter of 2025 and the opening months of 2026. Three of the world's largest payment networks, each approaching from a different angle, converged on the same conclusion: AI agents need their own payment rails.

[**Stripe's Agentic Commerce Suite**](https://stripe.com/newsroom/news/agentic-commerce-suite), launched in December 2025, provides a single integration point for businesses to sell through multiple AI agents. [**Visa's Intelligent Commerce**](https://www.visa.com/en-us/solutions/intelligent-commerce) protocol, also known as the Trusted Agent Protocol, establishes cryptographic verification for AI agents operating across merchant networks. [**Mastercard's Agent Pay**](https://www.mastercard.com/global/en/news-and-trends/press/2025/april/mastercard-unveils-agent-pay-pioneering-agentic-payments-technology-to-power-commerce-in-the-age-of-ai.html) leverages network tokenization to enable secure, AI-initiated transactions at scale.

These are not pilot programmes or research papers. They are live production systems processing real transactions. The settlement layer for agentic commerce is no longer theoretical; it is operational.

## Stripe's Agentic Commerce Suite: One Integration, Every Agent

Stripe's Agentic Commerce Suite solves a practical problem that has constrained agentic commerce adoption: fragmentation. Every AI agent platform, whether ChatGPT, Microsoft Copilot, or Perplexity, has its own integration requirements, onboarding flows, and API specifications. A brand that wants to sell through all of them faces the same multi-platform integration burden that plagued the early days of mobile payment acceptance.

The Agentic Commerce Suite collapses this complexity into a single low-code integration. Businesses connect once to Stripe and become discoverable across every AI agent that participates in the **Agentic Commerce Protocol (ACP)**, an open standard Stripe co-developed with OpenAI. ACP provides the shared technical language between agents and merchants, handling product discovery, transaction construction, and checkout completion within conversational interfaces.

Major brands have already adopted the suite. URBN (including Anthropologie, Free People, and Urban Outfitters), Etsy, Coach, Kate Spade, Ashley Furniture, and Halara are live. E-commerce platforms including Squarespace, Wix, WooCommerce, commercetools, and BigCommerce have integrated at the platform level, meaning their entire merchant bases gain agent visibility through a single upgrade.

### Shared Payment Tokens

The critical innovation within the suite is **Shared Payment Tokens (SPTs)**. These are single-use, time-limited, revocable credentials that allow an AI agent to process a payment using a customer's authorised payment method without ever seeing the underlying card number or bank details.

SPTs solve the trust equation that has historically blocked autonomous transactions. A human authorises their agent to make purchases up to a specified limit. The agent receives a scoped token. The token works across any merchant that accepts Stripe. When the transaction completes, the token self-destructs.

This architecture eliminates the need for the customer to be present at the point of sale. The agent acts as a fully credentialed proxy, but with cryptographic guardrails that prevent scope creep or credential reuse.

## Visa Intelligent Commerce: Verifying the Agent

Visa's approach addresses a different layer of the trust stack. While Stripe focuses on enabling the transaction, Visa focuses on verifying the agent itself.

**Visa Intelligent Commerce**, formerly referred to as the Trusted Agent Protocol, establishes a cryptographic framework for distinguishing legitimate AI agents from malicious bots. In traditional e-commerce, fraud detection relies on behavioural signals: IP addresses, device fingerprints, mouse movement patterns. Autonomous agents exhibit none of these signals. They operate headlessly, programmatically, and at speeds that resemble automated attacks more than genuine purchases.

Visa's protocol solves this by issuing verifiable credentials to authenticated AI agents. When an agent initiates a transaction, the merchant's payment processor can validate the agent's identity and authorisation scope before the transaction is approved. This is structurally similar to how SSL certificates authenticate websites, but applied to autonomous commercial actors.

Stripe has confirmed integration between its SPTs and Visa Intelligent Commerce. When a customer authorises an agent through Stripe, the system can provision a Visa-backed agentic network token that carries both the payment credential and the agent's verified identity in a single cryptographic payload.

## Mastercard Agent Pay: Tokenisation at Network Scale

Mastercard's contribution operates at the network tokenisation layer. **Mastercard Agent Pay**, also referred to as Agentic Tokens, extends Mastercard's existing token infrastructure to support AI-initiated transactions directly.

Network tokenisation replaces sensitive card data with unique digital tokens at the network level. This technology already processes billions of traditional transactions annually. Mastercard Agent Pay extends this capability to autonomous agents, creating a new token type specifically scoped for machine-to-machine commerce.

The distinction from Stripe's SPTs is architectural. SPTs are provisioned by the payment processor (Stripe) and work across the Stripe network. Mastercard's Agentic Tokens are provisioned at the network level and work across any processor that supports Mastercard tokenisation. Stripe has confirmed it will support both, meaning a single agentic transaction can carry an SPT wrapped in a network-level Mastercard or Visa token, creating multiple layers of cryptographic verification.

## The Convergence Pattern

What makes this moment significant is not any single announcement in isolation. It is the convergence pattern. Three independent organisations, operating at different layers of the payments stack, arrived at structurally compatible solutions within months of each other.

This convergence follows a pattern observed in previous infrastructure shifts. When HTTP, HTML, and TCP/IP converged in the early 1990s, the result was the commercial web. When iOS, Android, and 4G converged in the early 2010s, the result was the mobile commerce explosion. The current convergence of protocol-level agent standards (Stripe ACP), identity verification layers (Visa Intelligent Commerce), and network-level tokenisation (Mastercard Agent Pay) is structurally identical.

The market data supports this trajectory. [McKinsey's October 2025 analysis](https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-agentic-commerce-opportunity-how-ai-agents-are-ushering-in-a-new-era-for-consumers-and-merchants) projected the retail sales opportunity from agentic commerce at $1 trillion in the United States by 2030, and up to $5 trillion globally. [Research from IBM and the NRF](https://newsroom.ibm.com/2026-01-07-ibm-nrf-study-brands-and-retailers-navigate-a-new-reality-as-ai-shapes-consumer-decisions-before-shopping-begins) (January 2026, based on more than 18,000 consumers) found that 45% of consumers already use AI during their buying journeys, and 30% want an AI personal shopper that can purchase on their behalf. [Stripe processed $1.9 trillion in total payment volume](https://stripe.com/newsroom/news/stripe-2025-update) across its network in 2025, providing a concrete baseline for the transaction infrastructure that will underpin this growth.

## What This Means for Brands

The practical implications for brands are immediate and structural.

### Agent Readiness Is Now a Revenue Requirement

Brands that are not discoverable by AI agents are invisible to a growing segment of commercial activity. The Stripe Agentic Commerce Suite means that agent readiness is no longer an R&D project; it is a configuration step. Businesses using Squarespace, Wix, WooCommerce, or BigCommerce can activate agent visibility through their existing platform integration.

### Payment Friction Has Been Eliminated

The combination of SPTs, Visa credentials, and Mastercard network tokens means that the payment layer is no longer a bottleneck for autonomous transactions. An AI agent can discover a product, verify the merchant, construct a transaction, authenticate the payment, and complete settlement without any human interaction or page load.

### Fraud Detection Must Evolve

Traditional fraud detection systems will need to adapt to agentic transaction patterns. Visa's Intelligent Commerce protocol provides the verification layer, but individual merchants must update their fraud rules to recognise and accept authenticated agent transactions. Blocking all headless, high-speed transactions will increasingly mean blocking legitimate revenue.

### Product Data Must Be Machine-Readable

Agent discoverability depends entirely on structured product data. Agents cannot browse visual storefronts or interpret marketing photography. They require JSON-LD schemas, structured catalogue data, and clean API endpoints. Brands with rich, accurate product data will be prioritised by agents; those without it will be systematically excluded.

## The Five Levels of Agentic Commerce

Stripe's co-founders, Patrick and John Collison, have outlined a five-level maturity model for agentic commerce. The industry is currently operating between levels one and two.

**Level 1** involves AI agents that assist human shoppers with recommendations and comparison. **Level 2** adds structured checkout capabilities, where the agent can construct and present a transaction for human approval. **Level 3** introduces delegated purchasing within defined parameters. **Level 4** enables fully autonomous procurement with self-adjusting budgets. **Level 5** represents complete agent-to-agent commerce, where both buyer and seller sides are operated by autonomous systems.

The infrastructure announced by Stripe, Visa, and Mastercard collectively enables everything up to Level 3 today, with clear technical pathways to Levels 4 and 5. The limiting factor is no longer technology. It is consumer trust, regulatory clarity, and organisational readiness.

## The Window Is Measured in Months

The brands that moved early on mobile commerce captured disproportionate market share that persists to this day. The same dynamic is unfolding with agentic commerce. The infrastructure is live. The payment rails are operational. The major e-commerce platforms have already integrated.

The question is no longer whether agentic commerce will happen. It is whether your brand's data, payment infrastructure, and product catalogue will be ready when the agents come looking.
`,
        faqs: [
            {
                question: "What is Stripe's Agentic Commerce Suite?",
                answer: "Stripe's Agentic Commerce Suite is a low-code solution that allows businesses to sell through multiple AI agents with a single integration. It handles product discoverability, checkout, payments, and fraud detection across all AI agent platforms that support the Agentic Commerce Protocol."
            },
            {
                question: "What are Shared Payment Tokens and how do they work?",
                answer: "Shared Payment Tokens (SPTs) are single-use, time-limited, revocable credentials issued by Stripe. They allow AI agents to process payments using a customer's authorised payment method without exposing the underlying card number or bank details. The token self-destructs after the transaction completes."
            },
            {
                question: "How does Visa Intelligent Commerce verify AI agents?",
                answer: "Visa Intelligent Commerce issues verifiable cryptographic credentials to authenticated AI agents. When an agent initiates a transaction, the merchant's payment processor validates the agent's identity and authorisation scope before approving the transaction, distinguishing legitimate agents from malicious bots."
            },
            {
                question: "What is Mastercard Agent Pay?",
                answer: "Mastercard Agent Pay extends Mastercard's network tokenisation infrastructure to support AI-initiated transactions. It creates a new token type specifically scoped for machine-to-machine commerce, operating at the network level across any processor that supports Mastercard tokenisation."
            },
            {
                question: "How large is the agentic commerce market opportunity?",
                answer: "McKinsey projected the retail sales opportunity from agentic commerce at $1 trillion in the United States by 2030, and up to $5 trillion globally. An IBM-NRF study of more than 18,000 consumers (January 2026) found that 45% already use AI in their buying journeys. Stripe processed $1.9 trillion in total payment volume in 2025."
            },
            {
                question: "What are the five levels of agentic commerce?",
                answer: "Stripe's founders outlined five levels: Level 1 (AI-assisted recommendations), Level 2 (structured checkout with human approval), Level 3 (delegated purchasing within parameters), Level 4 (fully autonomous procurement), and Level 5 (complete agent-to-agent commerce). The industry is currently between levels one and two."
            },
            {
                question: "How can brands prepare for agentic commerce today?",
                answer: "Brands should ensure their product data is machine-readable using JSON-LD schemas and structured API endpoints. Businesses on Squarespace, Wix, WooCommerce, or BigCommerce can activate agent visibility through Stripe's Agentic Commerce Suite. Fraud detection systems must also be updated to recognise authenticated agent transactions."
            }
        ]
    },
    {
        id: "19",
        slug: "stablecoins-settlement-layer-ai-agents",
        title: "Why Stablecoins Are the Settlement Layer for AI Agents",
        category: "Agentic Payments",
        categoryPage: "/agentic-payments",
        relatedSlugs: ["autonomous-payment-settlement-what-cfos-need-to-know", "the-settlement-layer-is-live", "machine-to-machine-negotiation-protocols-reshaping-commerce"],
        date: "2026-03-13T12:00:00Z",
        dateModified: "2026-03-13T12:00:00Z",
        author: "AI Velocity Engineering",
        readTime: "8 min read",
        image: "/images/insights/stablecoins-settlement-layer-ai-agents.webp",
        excerpt: "Mastercard's 85-partner Crypto Partner Program signals a fundamental shift. Stablecoins, not card rails, are becoming the native settlement medium for AI agents.",
        content: `
## The Infrastructure Gap That Card Rails Cannot Close

Traditional card networks were designed for a world where humans initiated every transaction. A consumer swipes, taps, or types a card number. The payment processor authorises the charge. The acquiring bank settles with the issuing bank 24 to 72 hours later through batch processing. This system works reliably for human-speed commerce, but it was never designed for autonomous agents operating at machine speed.

**AI agents require settlement finality in seconds, not days.** They need programmable payment logic that can encode complex conditions, spending limits, and multi-party splits directly into the transaction itself. They need to operate across borders without the friction of currency conversion, correspondent banking, and timezone-dependent clearing windows.

Traditional card rails fail on all three counts. This is not a critique of the networks themselves. It is an architectural observation. The infrastructure that moves $10 trillion annually in card payments was optimised for latency-tolerant, human-supervised transactions. Agentic commerce demands the opposite.

## Mastercard's Crypto Partner Program: Reading the Signal

[**Mastercard's Crypto Partner Program**](https://www.mastercard.com/global/en/news-and-trends/stories/2026/mastercard-crypto-partner-program.html), launched on March 11, 2026, unites over 85 companies across the digital asset ecosystem, including Binance, Circle, Gemini, PayPal, Paxos, Ripple, and Crypto.com. The programme's stated objective is to explore and implement practical applications of on-chain technology within existing payment infrastructure.

The critical detail is not the partner count. It is the focus areas the programme targets: **cross-border transfers, B2B payments, and global payouts.** These are precisely the transaction categories where traditional card rails perform worst and where autonomous agents will generate the highest volume.

Mastercard is not experimenting with crypto for consumer novelty. The company is systematically building the stablecoin plumbing that its own Agentic Tokens will settle through. The convergence of Agent Pay (Mastercard's agentic payment protocol) with stablecoin settlement rails is not speculative. It is the explicit design trajectory.

### The Numbers Behind the Shift

The scale of Mastercard's commitment to tokenisation is already substantial. Approximately [**30% of Mastercard's global transactions were tokenised by the end of 2024**](https://cryptoslate.com/mastercard-tokenized-30-of-transactions-per-sec-filing/), and that figure continues to accelerate. The infrastructure for token-based commerce is not a future state. It is the present reality, now extending from traditional card tokens to stablecoin-native settlement.

The stablecoin market itself has reached the scale necessary to support enterprise settlement. [**Total stablecoin market capitalisation surpassed $320 billion by May 2026**](https://cryptoticker.io/en/stablecoin-market-cap-320-billion-institutional-adoption/), with USDT and USDC accounting for the dominant share. Daily transaction volumes routinely exceed $50 billion, rivalling traditional payment networks in raw throughput.

## Why Stablecoins Solve the Agent Settlement Problem

Stablecoins are purpose-built for the three requirements that card rails cannot meet: instant finality, programmable logic, and borderless operation.

### Instant Settlement Finality

When an AI agent settles a transaction using a stablecoin on a modern blockchain, the settlement is final within seconds. There is no T+1 or T+2 clearing delay. There is no batch processing window. The funds move from buyer to seller in a single atomic operation that cannot be reversed without explicit cryptographic authorisation.

This matters because autonomous agents operate in real-time competitive markets. An agent negotiating a time-sensitive procurement deal cannot wait 48 hours for settlement confirmation before committing to the next transaction in a chain. Stablecoin settlement eliminates this bottleneck entirely.

### Programmable Payment Logic

**Smart contracts** allow payment conditions to be encoded directly into the transaction. An AI agent can construct a payment that releases funds only when specific conditions are met: delivery confirmation from an IoT sensor, quality verification from an inspection API, or price validation against a real-time market feed.

This programmability is native to stablecoin infrastructure. On traditional card rails, conditional payments require custom middleware, escrow services, and manual reconciliation. On stablecoin rails, the logic lives in the payment itself.

For agentic commerce, where transactions may involve multi-step negotiations between multiple autonomous agents, this programmability is not a convenience. It is a structural requirement.

### Borderless Operation

Stablecoins move across borders without the friction of correspondent banking, SWIFT messaging, or currency conversion spreads. An AI agent in Singapore can settle a transaction with a supplier in Germany in the same number of seconds it takes to settle a transaction with a supplier in the same city.

Cross-border B2B payments currently cost an average of **6.3% in total fees** when using traditional banking rails, according to [World Bank data](https://remittanceprices.worldbank.org/). Stablecoin transfers reduce this to fractions of a percent. For AI agents executing thousands of cross-border microtransactions per day, the cost differential is existential.

## Mastercard Crypto Credential: Solving the Identity Layer

One of the most significant components of Mastercard's crypto strategy is the **Mastercard Crypto Credential**, a verification system that provides human-readable aliases for wallet addresses while enforcing regulatory compliance including the Travel Rule.

This solves a critical UX and compliance barrier for agentic payments. Wallet addresses are 42-character hexadecimal strings that are meaningless to humans and error-prone to validate. The Crypto Credential replaces these with verified, named identities that both humans and AI agents can reference with confidence.

For agentic commerce, this identity layer is essential. When Agent A sends a stablecoin payment to Agent B, both parties need cryptographic assurance that they are transacting with legitimate, verified counterparts. The Crypto Credential provides this assurance within a regulatory framework that satisfies KYC and AML requirements across jurisdictions.

## The Convergence: Agent Pay Meets Stablecoin Rails

Mastercard's **Agent Pay** programme and its stablecoin infrastructure are converging into a unified settlement architecture. The design pattern is becoming clear across multiple recent announcements.

**Agentic Tokens**, Mastercard's security protocol for AI-initiated transactions, utilise network-level tokenisation to authenticate agents. These tokens currently operate on traditional card rails. The Crypto Partner Program is building the parallel stablecoin infrastructure that will allow the same Agentic Tokens to settle on-chain.

The result is a dual-rail architecture where the authentication layer (Agentic Tokens) is decoupled from the settlement layer (card rails or stablecoin rails). An AI agent authenticated via Mastercard's network can settle a transaction on whichever rail offers the best combination of speed, cost, and finality for that specific transaction.

This architectural flexibility is significant. It means the transition from card-settled to stablecoin-settled agentic commerce does not require a hard cutover. Merchants, agents, and payment processors can migrate incrementally as stablecoin rails prove their reliability at scale.

### Circle Partnership and USDC Settlement

Mastercard's expanded partnership with Circle enables acquirers in the EEMEA region to settle transactions in **USDC or EURC** directly. This is not a pilot programme. It is a production capability that allows merchants to receive settlement in stablecoins rather than converting through traditional banking intermediaries.

For agentic commerce, USDC settlement eliminates the last mile of friction. An AI agent can discover a product, negotiate a price, execute a payment via Agentic Tokens, and settle the transaction in USDC, all within a single autonomous workflow. No human intervention. No banking hours dependency. No currency conversion delay.

## What Traditional Card Rails Still Do Better

A balanced analysis requires acknowledging where traditional card infrastructure maintains clear advantages.

**Consumer protection** on card networks is mature and well-understood. Chargebacks, fraud dispute resolution, and regulatory frameworks like PSD2 provide a safety net that stablecoin infrastructure has not yet replicated at equivalent scale.

**Merchant acceptance** remains overwhelmingly card-centric. Despite rapid growth, stablecoin acceptance at the point of sale is still a fraction of card acceptance. For consumer-facing agentic transactions, card rails will likely remain dominant in the near term.

**Regulatory clarity** favours card networks in most jurisdictions. While MiCA in Europe and evolving US frameworks are providing clearer stablecoin regulation, the compliance burden for stablecoin settlement is still higher than for traditional card processing in many markets.

These are real constraints. They explain why Mastercard is building a dual-rail architecture rather than abandoning card infrastructure. The transition will be gradual, driven by the specific transaction types where stablecoin settlement offers undeniable advantages: cross-border B2B, high-frequency microtransactions, and programmable multi-party settlements.

## The Timeline Is Compressing

The stablecoin settlement infrastructure for agentic commerce is not a 2030 projection. The components are operational today.

Mastercard's Crypto Partner Program brings 85+ partners into a collaborative development framework. Circle's USDC is already accepted for merchant settlement in production. Agentic Tokens provide the authentication layer. The Crypto Credential provides the identity layer.

The remaining work is integration, not invention. Every major component exists. The timeline for stablecoin-settled agentic commerce at scale is measured in quarters, not years. The brands, payment processors, and financial institutions that begin building on this infrastructure now will define the settlement standards that the rest of the market adopts later.
`,
        faqs: [
            {
                question: "Why can't traditional card rails support AI agent payments?",
                answer: "Traditional card networks settle transactions in 24 to 72 hours through batch processing, which is too slow for AI agents operating in real-time. Card rails also lack native programmable logic and incur significant costs for cross-border transactions, making them structurally unsuitable for autonomous commerce at machine speed."
            },
            {
                question: "What is Mastercard's Crypto Partner Program?",
                answer: "Mastercard's Crypto Partner Program is a global initiative launched on March 11, 2026, uniting over 85 companies including Binance, Circle, Gemini, PayPal, and Ripple. The programme focuses on integrating on-chain technology into existing payment infrastructure for cross-border transfers, B2B payments, and global payouts."
            },
            {
                question: "How do stablecoins enable instant settlement for AI agents?",
                answer: "Stablecoins settle on blockchain networks within seconds in a single atomic operation. There is no T+1 or T+2 clearing delay and no batch processing window. This instant finality allows AI agents to complete transactions and immediately proceed to the next operation without waiting for settlement confirmation."
            },
            {
                question: "What is the Mastercard Crypto Credential?",
                answer: "Mastercard Crypto Credential is a verification system that replaces 42-character hexadecimal wallet addresses with human-readable aliases. It enforces regulatory compliance including KYC, AML, and the Travel Rule, providing both humans and AI agents with cryptographic assurance of counterparty identity."
            },
            {
                question: "How large is the stablecoin market in 2026?",
                answer: "Total stablecoin market capitalisation surpassed $320 billion by May 2026, with daily transaction volumes routinely exceeding $50 billion. USDT and USDC account for the dominant share of this market, rivalling traditional payment networks in raw throughput."
            },
            {
                question: "What is the dual-rail architecture for agentic payments?",
                answer: "The dual-rail architecture decouples the authentication layer (Agentic Tokens) from the settlement layer (card rails or stablecoin rails). An AI agent authenticated via Mastercard's network can settle on whichever rail offers the best speed, cost, and finality, allowing incremental migration from card to stablecoin settlement."
            },
            {
                question: "How much do cross-border payments cost with stablecoins compared to traditional banking?",
                answer: "Cross-border B2B payments currently cost an average of 6.3% in total fees using traditional banking rails, according to [World Bank data](https://remittanceprices.worldbank.org/). Stablecoin transfers reduce this to fractions of a percent, making them significantly more cost-effective for AI agents executing thousands of cross-border transactions daily."
            }
        ]
    },
    {
        id: "20",
        slug: "sec-digital-commodity-taxonomy-agentic-commerce",
        title: "The SEC Just Cleared the Path for AI Agents to Transact",
        seoTitle: "SEC Classifies SOL, BTC & ETH as Digital Commodities: March 2026 Taxonomy",
        category: "Agentic Payments",
        categoryPage: "/agentic-payments",
        relatedSlugs: ["stablecoins-settlement-layer-ai-agents", "the-settlement-layer-is-live", "solana-launches-ai-agent-registry-with-9000-agents"],
        date: "2026-03-17T23:00:00Z",
        dateModified: "2026-03-17T23:00:00Z",
        author: "AI Velocity Engineering",
        readTime: "7 min read",
        image: "/images/insights/sec-digital-commodity-taxonomy-agentic-commerce.webp",
        excerpt: "The SEC's five-category crypto taxonomy classifies SOL, BTC, and ETH as digital commodities. The real story is what this unlocks for autonomous commerce.",
        content: `
## What the SEC Actually Did

On March 17, 2026, [SEC Chairman Paul Atkins announced a formal crypto asset taxonomy](https://www.sec.gov/newsroom/speeches-statements/atkins-remarks-regulation-crypto-assets-031726) that will reshape how digital assets are regulated in the United States. The framework establishes five categories: **Digital Commodities, Digital Collectibles, Digital Tools, Payment Stablecoins, and Digital Securities.** Each category carries distinct regulatory treatment, and the boundaries between them are now explicit rather than litigated case by case.

The headline that caught the market's attention: **Solana (SOL) is classified as a non-security digital commodity**, alongside Bitcoin and Ethereum. SOL is not a security. It falls under CFTC jurisdiction, not SEC enforcement.

For traders, this means a clearer path to spot ETFs. For the Solana Foundation, it means the end of a multi-year legal cloud. But the most consequential implication is one that almost no coverage has addressed: what this classification means for autonomous AI agents that transact on stablecoin rails built on top of these commodity networks.

## The Five Categories, and the One That Changes Everything

The taxonomy itself is worth understanding in full, because the categories are not arbitrary. They reflect a regulatory logic that has direct implications for which digital assets can serve as infrastructure for agentic commerce.

**Digital Commodities** include BTC, ETH, SOL, and 14 other assets. These are explicitly not securities and fall under CFTC oversight. Crucially, the SEC guidance confirms that activities involving digital commodities, including staking, protocol mining, and airdrops, generally do not constitute securities transactions.

**Digital Collectibles** cover NFTs and similar unique digital assets with primarily aesthetic or cultural value.

**Digital Tools** encompass utility tokens that provide access to specific network services or decentralised applications.

**Payment Stablecoins** are carved out as their own category, specifically aligned with the [GENIUS Act](https://www.congress.gov/bill/119th-congress/senate-bill/1582) framework. GENIUS Act-compliant stablecoins are explicitly not securities. This is the category that matters most for agentic commerce infrastructure.

**Digital Securities** remain under SEC jurisdiction and include tokens that represent ownership stakes, profit-sharing rights, or investment contracts.

The simultaneous classification of SOL as a commodity and stablecoins as a non-security payment instrument creates a regulatory foundation that did not exist six months ago. An AI agent transacting in USDC on the Solana network is now operating entirely within classified, regulated infrastructure. Every layer of the stack, from the settlement network to the value transfer medium, has a defined legal status.

## Why This Matters More for Agents Than for Traders

Most analysis of the SEC taxonomy focuses on price implications. SOL commodity status opens the spot ETF pathway. Institutional capital can flow without the legal ambiguity that previously made compliance teams hesitant. The market has priced this in accordingly.

But the structural implication is larger than ETF speculation.

Autonomous AI agents require three properties from their settlement infrastructure: speed, programmability, and legal clarity. The first two have existed on Solana for years. Sub-second transaction finality through the upcoming Alpenglow upgrade. Smart contract programmability for conditional payments, escrow, and multi-party splits. Near-zero transaction costs that make microtransactions economically viable.

The third property, legal clarity, was the missing piece. Enterprise compliance teams, payment processors, and financial institutions could not confidently build agent-initiated payment flows on infrastructure whose regulatory status was uncertain. "We think SOL is probably a commodity" is not a sentence that gets past a compliance review.

"The SEC has formally classified SOL as a digital commodity" is.

This distinction matters because the organisations building agentic payment infrastructure, Stripe, Visa, Mastercard, and the emerging agent-native platforms on Solana, need regulatory certainty before they can scale. Stripe's re-entry to crypto, Mastercard's 85-partner Crypto Partner Program, Visa's Universal Payment Channel: all of these initiatives were predicated on the assumption that regulatory clarity was coming. It arrived.

## The Joint SEC-CFTC Framework

The taxonomy did not emerge in isolation. On March 11, 2026, three days before the classification announcement, the [SEC and CFTC signed a **Memorandum of Understanding**](https://www.sec.gov/newsroom/press-releases/2026-26-sec-cftc-announce-historic-memorandum-understanding-between-agencies) to coordinate crypto oversight. This MOU formally delineates jurisdictional boundaries: the CFTC oversees digital commodities, the SEC oversees digital securities, and both agencies coordinate on assets that could fall into grey areas.

This jurisdictional clarity eliminates a problem that has plagued the crypto industry since its inception. Previously, market participants could not be certain which agency had authority over a given asset, leading to regulatory arbitrage, inconsistent enforcement, and institutional hesitancy. The MOU resolves this for the assets that matter most to agentic commerce infrastructure.

For AI agent developers and the platforms they transact through, the practical effect is significant. An agent settling a transaction in USDC on Solana now operates within a clearly defined regulatory perimeter. The stablecoin is a GENIUS Act payment instrument. The settlement network is a CFTC-regulated commodity network. The transaction itself falls within established commercial law. There are no jurisdictional gaps for a compliance team to worry about.

## What This Unlocks on Solana Specifically

Solana's classification as a commodity intersects with several infrastructure developments that are already underway on the network.

**AI agents are already registering** on Solana's AI Agent Registry, launched in early March 2026. These agents have verifiable on-chain identities and transaction histories. With SOL now formally classified as a commodity, the entire registry operates on legally settled infrastructure.

**The Alpenglow upgrade** targets 100-150 millisecond transaction finality, down from 12.8 seconds. Combined with commodity classification, this positions Solana to become the first major blockchain where agent-initiated stablecoin settlement is both near-instant and regulatorily unambiguous, once Alpenglow ships (mainnet expected in the second half of 2026).

**Agent-native commerce platforms** like Virtuals.io are building specifically for low-latency, machine-to-machine autonomous purchases. These platforms no longer need to caveat their documentation with regulatory uncertainty disclaimers.

The compound effect is substantial. Solana is assembling the full stack: agent identity (Registry), transaction speed (Alpenglow), programmable settlement (smart contracts), and now regulatory status (commodity classification). No other network has all four in place simultaneously.

## The Stablecoin Market Just Got Its Green Light

The "Payment Stablecoins" category in the SEC taxonomy deserves specific attention. By classifying GENIUS Act-compliant stablecoins as non-securities, the SEC has removed the regulatory overhang that has constrained institutional stablecoin adoption for years.

The stablecoin market now exceeds **$250 billion** in total capitalisation, with transaction volumes that rival Visa and Mastercard combined. USDC and USDT account for the dominant share. Daily volumes routinely exceed $50 billion.

For agentic commerce, this classification is the final piece of a puzzle that has been assembling since early 2025. The argument that stablecoins are the settlement layer for AI agents rests on four pillars: instant settlement, near-zero cost, programmable logic, and borderless operation. All four are technical properties. None of them matter commercially if the regulatory status of the settlement medium is unclear.

That objection is now gone. Payment stablecoins have a defined legal category. The compliance infrastructure exists. Enterprises can incorporate stablecoin settlement into agent-initiated payment flows without operating in a legal grey area.

## The Real Story Nobody Is Covering

Every major publication is covering the SOL commodity classification through the lens of price action and ETF speculation. That coverage is accurate but incomplete.

The deeper story is structural. The SEC's five-category taxonomy, combined with the SEC-CFTC Memorandum of Understanding, creates the regulatory foundation for an entirely new transaction paradigm: autonomous AI agents conducting commerce on programmable, stablecoin-settled, legally classified infrastructure.

Six months ago, an enterprise CTO evaluating whether to integrate stablecoin settlement for agent-initiated transactions faced three objections from their legal and compliance teams. First, is the settlement network a commodity or a security? Now answered. Second, is the stablecoin a regulated payment instrument? Now answered. Third, which agency has jurisdiction? Now answered.

The removal of these three objections does not guarantee rapid adoption. Enterprises move deliberately. Integration timelines are measured in quarters. But it eliminates the category of objection that was most difficult to resolve: regulatory ambiguity. Technical challenges can be engineered around. Cost objections can be modelled. Regulatory uncertainty cannot be solved by the adopting organisation. It can only be resolved by the regulator.

The regulator has spoken.

## What Happens Next

The immediate effects will be visible in two areas. First, expect accelerated Solana spot ETF applications. Commodity classification is a prerequisite, and it is now satisfied. Second, expect Stripe, Visa, and Mastercard to reference the new taxonomy explicitly in their agentic commerce roadmaps. Regulatory clarity was the precondition they were waiting for.

The longer-term effect is more consequential. The organisations building on stablecoin-settled, agent-initiated commerce infrastructure now operate on legally defined ground. The compliance barrier, which was never a technical barrier but always a legal one, has been removed.

Whether this accelerates the agentic commerce timeline by six months or two years depends on adoption curves that are difficult to predict. What is no longer uncertain is the regulatory environment. And in enterprise technology, uncertainty is the single most expensive variable.
`,
        faqs: [
            {
                question: "What is the SEC's new crypto asset taxonomy?",
                answer: "The SEC's crypto asset taxonomy, announced on March 17, 2026, classifies digital assets into five categories: Digital Commodities, Digital Collectibles, Digital Tools, Payment Stablecoins, and Digital Securities. Each category carries distinct regulatory treatment, with Digital Commodities falling under CFTC jurisdiction and Digital Securities remaining under SEC oversight."
            },
            {
                question: "Is Solana (SOL) classified as a security or commodity?",
                answer: "Solana (SOL) is formally classified as a non-security digital commodity under the SEC's new taxonomy. This places it under CFTC jurisdiction alongside Bitcoin and Ethereum, removing the legal uncertainty that previously constrained institutional adoption and agent-initiated commerce on the Solana network."
            },
            {
                question: "How does the SEC commodity classification affect AI agent payments?",
                answer: "The commodity classification provides the regulatory clarity that enterprise compliance teams require before integrating stablecoin settlement for agent-initiated transactions. AI agents transacting in USDC on the Solana network now operate entirely within classified, regulated infrastructure, eliminating the jurisdictional ambiguity that previously blocked institutional adoption."
            },
            {
                question: "What is the SEC-CFTC Memorandum of Understanding for crypto?",
                answer: "The SEC and CFTC signed an MOU on March 11, 2026, to coordinate crypto oversight and formally delineate jurisdictional boundaries. The CFTC oversees digital commodities like BTC, ETH, and SOL, while the SEC oversees digital securities. This eliminates the regulatory arbitrage and inconsistent enforcement that previously created institutional hesitancy."
            },
            {
                question: "Are stablecoins classified as securities under the new SEC taxonomy?",
                answer: "No. GENIUS Act-compliant stablecoins are classified as Payment Stablecoins in the new taxonomy and are explicitly not securities. This classification removes the regulatory overhang that constrained institutional stablecoin adoption and clears the path for enterprises to use stablecoins as a settlement medium for autonomous agent transactions."
            },
            {
                question: "What does SOL commodity status mean for Solana ETFs?",
                answer: "Commodity classification is a prerequisite for spot ETF approval. With SOL now formally classified as a digital commodity under CFTC jurisdiction, the regulatory pathway for spot Solana ETFs is clear. Multiple applications are expected to advance through the approval process in the first half of 2026."
            },
            {
                question: "How many AI agents are operating on the Solana network?",
                answer: "Solana's AI Agent Registry, launched in early March 2026, provides on-chain verifiable identities for autonomous agents, and adoption has grown steadily since launch. These agents have verifiable on-chain identities and transaction histories. With SOL's commodity classification, the entire registry now operates on legally classified infrastructure with defined regulatory status."
            }
        ]
    },
    {
        id: "21",
        slug: "tether-qvac-fabric-edge-ai-agentic-commerce",
        title: "Tether Is Building Both Sides of the Agentic Stack",
        category: "Agentic Commerce",
        categoryPage: "/agentic-commerce",
        relatedSlugs: ["stablecoins-settlement-layer-ai-agents", "sec-digital-commodity-taxonomy-agentic-commerce", "agentic-intelligence-horizontal-economy"],
        date: "2026-03-17T23:30:00Z",
        dateModified: "2026-03-17T23:30:00Z",
        author: "AI Velocity Engineering",
        readTime: "7 min read",
        image: "/images/insights/tether-qvac-fabric-edge-ai-agentic-commerce.webp",
        excerpt: "Tether's QVAC Fabric runs billion-parameter AI models on smartphones. The company behind 70% of the stablecoin market is now building the inference layer too.",
        content: `
## The Stablecoin Company That Wants to Own AI Inference

On March 17, 2026, [Tether unveiled **QVAC Fabric**](https://tether.io/news/tethers-qvac-launches-worlds-first-cross-platform-bitnet-lora-framework-to-enable-billion-parameter-ai-training-and-inference-on-consumer-gpus-and-smartphones/), a cross-platform framework that enables multi-billion-parameter AI models to be trained and run directly on consumer hardware. Smartphones. Laptops. No data centre required. No NVIDIA GPU dependency. No cloud subscription.

The technical achievement is real. Fine-tuning a 125 million-parameter model takes roughly 10 minutes on a Samsung S25. A 1 billion-parameter model completes in about an hour and twenty minutes on the same device. On an iPhone 16, the framework supports fine-tuning models up to 13 billion parameters. Memory consumption drops by up to 90% compared to full-precision models. Mobile GPU inference runs 2 to 11 times faster than CPU baselines.

Those are impressive numbers by any standard. But the story most publications are telling, "Tether diversifies into AI," misses the structural significance of what is actually happening.

Tether is not a random crypto company experimenting with machine learning. It is the issuer of USDT, the stablecoin that [holds around 59% of the stablecoin market by capitalisation](https://www.mexc.com/news/1163539) as of May 2026 and processes tens of billions of dollars in daily transaction volume. When this company builds an edge AI inference engine, it is not diversification. It is vertical integration.

The company that controls the money layer for autonomous commerce is now building the intelligence layer. That convergence deserves a closer look.

## How QVAC Fabric Actually Works

QVAC Fabric is a LoRA (Low-Rank Adaptation) fine-tuning framework built specifically for Microsoft's **BitNet 1-bit large language models**. The "1-bit" designation is the key technical innovation: instead of representing model weights as 16-bit or 32-bit floating-point numbers, BitNet models use ternary weights (values of -1, 0, or 1). This dramatically reduces the memory footprint and computational requirements of each operation.

The practical implications are significant across three dimensions.

### Memory Reduction

The BitNet architecture achieves [**77.8% less VRAM**](https://tether.io/news/tethers-qvac-launches-worlds-first-cross-platform-bitnet-lora-framework-to-enable-billion-parameter-ai-training-and-inference-on-consumer-gpus-and-smartphones/) consumption compared to equivalent 16-bit models and over 65% less than commonly used quantised architectures. Some configurations demonstrate up to 90% reduction versus full-precision models. This is not a marginal improvement. It is the difference between a model that requires a $10,000 GPU and one that runs on a phone already in your pocket.

### Hardware Universality

Unlike most AI inference frameworks that are tightly coupled to NVIDIA CUDA cores, QVAC Fabric supports **Intel, AMD, Apple Silicon (M-chips), Adreno, Mali, and Apple Bionic GPUs**. This is a deliberate architectural decision. By supporting the full spectrum of consumer hardware, Tether ensures that QVAC Fabric can run on essentially any modern device, regardless of manufacturer. The framework does not care whether you own an iPhone or an Android, a MacBook or a ThinkPad.

### Training, Not Just Inference

Most edge AI solutions focus on inference: running a pre-trained model on a local device. QVAC Fabric goes further by supporting **on-device fine-tuning**. Users can adapt models to their specific use case, data, and preferences without sending training data to a cloud provider. The model learns from local data and stays local. This is a privacy property that cloud-based AI cannot replicate by design.

## The Agentic Commerce Convergence

Here is where the analysis diverges from the standard "Tether does AI" narrative.

The agentic commerce thesis rests on a specific technology stack. For autonomous AI agents to conduct commerce on behalf of humans, they need three layers operating in concert: an intelligence layer (the AI model that makes decisions), a settlement layer (the payment rail that moves value), and an identity layer (the verification system that authenticates participants).

Tether, through QVAC Fabric and USDT, is now positioned across two of those three layers. Consider the implications.

### The Intelligence Layer: Local by Default

An AI agent running on QVAC Fabric operates entirely on the user's device. It does not call a cloud API to reason about a purchase decision. It does not send your shopping preferences, budget constraints, or product evaluations to a remote server. The model runs locally, reasons locally, and makes decisions locally.

For agentic commerce, local inference solves a problem that cloud-based agents cannot: **latency-free, private decision-making at the point of intent**. When a consumer's personal agent identifies a purchase opportunity, the reasoning happens in milliseconds on the device itself. There is no network round-trip to a data centre. There is no cloud provider that observes the agent's decision-making process.

This matters because the agentic commerce stack is only as fast as its slowest component. If settlement happens in seconds (stablecoins) but inference requires a cloud API call with 200ms latency, the inference step becomes the bottleneck. Local inference eliminates this constraint entirely.

### The Settlement Layer: Already Dominant

USDT is the most widely used stablecoin on the planet. It processes more daily transaction volume than most traditional payment networks. It operates across every major blockchain. It is the de facto settlement currency for crypto-native commerce.

When the same company that issues USDT also ships the inference engine that runs on your phone, the path to a tightly integrated agent-to-settlement pipeline becomes obvious. An AI agent running on QVAC Fabric could, in theory, evaluate products, negotiate terms, and settle transactions in USDT without ever leaving the device or depending on a third-party cloud provider.

This is not a speculative scenario. It is a logical intersection of two products from the same company.

## What This Means for the AI Infrastructure Market

The AI infrastructure market has been concentrated around a small number of cloud providers and a single chipmaker. NVIDIA's data centre GPU revenue exceeds $100 billion annually. AWS, Azure, and Google Cloud collectively control the majority of AI inference workloads. Access to AI capabilities has been gated by access to expensive, centralised infrastructure.

QVAC Fabric represents a direct challenge to this concentration. If billion-parameter models can run on consumer hardware with 90% less memory, the economic case for cloud-based inference weakens for a significant category of workloads. Not all workloads. Enterprise-scale training and the largest foundation models still require data centre infrastructure. But for the kind of reasoning that a personal AI agent performs, evaluating products, parsing structured data, ranking vendor offers, the computational footprint fits comfortably within QVAC Fabric's capabilities.

The numbers are worth contextualising. A 1-billion-parameter model fine-tuned on a smartphone is not GPT-4. It is not going to write a novel or solve differential equations. But it is more than sufficient to power a personal commerce agent that understands your preferences, evaluates structured product data, and executes purchase decisions within defined parameters. For agentic commerce specifically, the model size sweet spot may be smaller than most people assume.

## The Privacy Angle That Enterprises Will Notice

Enterprise adoption of agentic commerce has been constrained by a legitimate concern: who sees the agent's decision-making data? When a corporate procurement agent evaluates vendors, negotiates terms, and allocates budget, that decision-making process contains commercially sensitive information. Routing that process through a cloud AI provider means sharing that data with a third party.

QVAC Fabric's on-device architecture eliminates this concern structurally. The model runs locally. The training data stays local. The inference results never leave the device. For enterprise compliance teams evaluating agentic procurement systems, "the AI runs on our hardware and our data never leaves our network" is a fundamentally different conversation than "we trust that the cloud provider will not inspect our inference logs."

This is the same privacy advantage that drove the on-premises software market for decades. History suggests that a meaningful segment of enterprise buyers will prefer local inference for sensitive commercial operations, even if cloud inference offers marginally better model performance.

## Where the Scepticism Is Warranted

Tether's ambitions deserve scrutiny alongside analysis.

**Model capability limitations.** A 1-billion-parameter model fine-tuned on a phone is impressive engineering, but it is not a frontier model. Complex multi-step reasoning, nuanced language understanding, and large-context tasks still require larger models that exceed consumer hardware capabilities. QVAC Fabric is suited for focused, domain-specific tasks, not general intelligence.

**Integration is not guaranteed.** The observation that Tether controls both USDT and QVAC Fabric does not mean the two products will be integrated into a unified agent stack. Tether has not announced such integration. The convergence is a structural possibility, not a confirmed product roadmap.

**Tether's own controversies.** Tether has faced persistent scrutiny over USDT's reserve backing, regulatory compliance, and transparency. Enterprise buyers evaluating QVAC Fabric will weigh the technology's merits against the issuing company's reputation. The technology does not exist in a reputational vacuum.

**Competition is emerging.** Apple, Qualcomm, and Google are all investing heavily in on-device AI inference through their respective chip architectures. QVAC Fabric's cross-platform approach is a strength today, but it competes against vertically integrated solutions from companies that control both the hardware and the operating system.

## The Structural Signal

The specific merits and limitations of QVAC Fabric will be debated and benchmarked in the months ahead. The structural signal is more durable.

The company that dominates stablecoin settlement is investing in edge AI inference. This is not a coincidence, a side project, or a marketing exercise. It follows the same logic that led Stripe to build an Agentic Commerce Suite, Visa to create Intelligent Commerce, and Mastercard to launch Agent Pay. The companies that control payment infrastructure are positioning themselves as the companies that control the full agentic transaction stack.

Tether is simply approaching that stack from the opposite direction. Where Stripe, Visa, and Mastercard started with payments and moved toward agent enablement, Tether is starting with the settlement layer (USDT) and moving toward intelligence (QVAC Fabric). The destination is the same: a vertically integrated infrastructure where AI agents reason, decide, and pay within a single technology stack.

Whether Tether or the traditional payment networks win that race depends on execution, enterprise trust, and regulatory outcomes that cannot be predicted today. What can be observed is the convergence itself. Every major player in autonomous commerce is reaching for the same combination: intelligence plus settlement, in a single integrated pipeline.

The infrastructure for agentic commerce is not being built in one place. It is being built from both ends simultaneously.
`,
        faqs: [
            {
                question: "What is Tether's QVAC Fabric?",
                answer: "QVAC Fabric is a cross-platform LoRA fine-tuning framework built by Tether for Microsoft's BitNet 1-bit large language models. It enables multi-billion-parameter AI models to be trained and run directly on consumer devices including smartphones and laptops, reducing memory consumption by up to 90% compared to full-precision models."
            },
            {
                question: "Can QVAC Fabric run AI models on a smartphone?",
                answer: "Yes. QVAC Fabric can fine-tune a 125 million-parameter model in approximately 10 minutes on a Samsung S25 and supports models up to 13 billion parameters on an iPhone 16. It works across Intel, AMD, Apple Silicon, Adreno, Mali, and Apple Bionic GPUs, covering essentially all modern consumer hardware."
            },
            {
                question: "Why is Tether building AI infrastructure?",
                answer: "Tether holds around 59% of the stablecoin market through USDT as of May 2026 and processes tens of billions of dollars in daily volume. By building edge AI inference with QVAC Fabric, Tether is positioning itself across both the intelligence layer and the settlement layer of the agentic commerce stack, enabling a potential vertically integrated pipeline for autonomous agent transactions."
            },
            {
                question: "How does QVAC Fabric differ from cloud-based AI?",
                answer: "QVAC Fabric runs AI models entirely on the user's device. Training data stays local, inference results never leave the device, and there is no dependency on cloud providers or NVIDIA GPUs. This eliminates network latency for AI reasoning and provides structural privacy guarantees that cloud-based inference cannot offer."
            },
            {
                question: "What does edge AI mean for agentic commerce?",
                answer: "Edge AI enables autonomous commerce agents to reason about purchase decisions locally on a user's device, eliminating cloud API latency and keeping commercially sensitive decision-making data private. When combined with stablecoin settlement, it creates a transaction pipeline where both intelligence and payment can operate without centralised intermediaries."
            },
            {
                question: "Does QVAC Fabric work without NVIDIA GPUs?",
                answer: "Yes. QVAC Fabric supports Intel, AMD, Apple Silicon, Qualcomm Adreno, ARM Mali, and Apple Bionic GPUs. This hardware universality is a deliberate architectural decision that removes the NVIDIA dependency most AI frameworks require, making advanced AI accessible on consumer-grade devices from any manufacturer."
            }
        ]
    },
    {
        id: "22",
        slug: "stripe-mpp-machine-payments-protocol-agentic-commerce",
        title: "MPP Is the HTTP of Agent Payments",
        category: "Agentic Payments",
        categoryPage: "/agentic-payments",
        relatedSlugs: ["the-settlement-layer-is-live", "x402-protocol-how-machine-to-machine-payments-work", "stablecoins-settlement-layer-ai-agents"],
        date: "2026-03-18T18:00:00Z",
        dateModified: "2026-03-18T18:00:00Z",
        author: "AI Velocity Engineering",
        readTime: "8 min read",
        image: "/images/insights/stripe-mpp-machine-payments-protocol.webp",
        excerpt: "Stripe and Tempo just launched the Machine Payments Protocol, an open standard for how AI agents pay. This is the standardisation moment agentic commerce was waiting for.",
        content: `
## The Protocol That Was Missing

Since late 2024, a convergence has been underway: Stripe building an Agentic Commerce Suite, Visa shipping Intelligent Commerce, Mastercard launching Agent Pay, stablecoins emerging as the settlement layer. The infrastructure was assembling. The payment rails existed. The agent identity systems were operational.

What was missing was the protocol. Not the infrastructure for making payments, but the specification for how an agent requests one, how a service responds, and how the two coordinate programmatically across any rail, any currency, any provider.

On March 18, 2026, that protocol arrived.

[**The Machine Payments Protocol (MPP)**](https://stripe.com/blog/machine-payments-protocol), co-authored by Stripe and Tempo, is an open standard that specifies how AI agents and services coordinate payments. It is internet-native, rail-agnostic, and designed for the transaction patterns that machines generate: microtransactions, continuous payments, high-frequency settlement, and autonomous authorisation within defined limits.

MPP is not a product. It is a specification. That distinction matters more than anything else about this announcement.

## What MPP Actually Specifies

The protocol defines a structured interaction pattern between an agent (the buyer) and a service (the seller).

An agent requests a resource from a service. The service responds with a payment request that includes the amount, the accepted payment methods, and the terms. The agent evaluates the request, authorises payment through its configured payment provider, and receives access to the resource. The entire exchange is programmatic. No checkout page. No redirect. No human in the loop.

Three technical features make MPP more than a simple request-response cycle.

### Sessions

This is the most consequential design decision in the protocol. **Sessions** allow an agent to receive a single authorisation and then make continuous payments within defined limits. The agent does not re-authorise for each microtransaction. Instead, it operates within a pre-approved spending envelope.

This solves a problem that has blocked practical agent commerce: the overhead of per-transaction authorisation. When an AI agent is purchasing API calls, data feeds, or compute resources, it may initiate hundreds of transactions per minute. Requiring individual authorisation for each one creates latency that defeats the purpose of autonomous operation.

Sessions aggregate these micro-payments into a single settlement, reducing the transaction count that hits the underlying payment rail while maintaining a continuous flow of value between agent and service. Think of it as a tab at a bar, except the tab is cryptographically scoped and closes automatically when the spending limit is reached.

### Rail Agnosticism

MPP is **payment-rail agnostic**. It supports stablecoins, traditional credit and debit cards, Shared Payment Tokens (Stripe's SPTs), and even Bitcoin via Lightning network through integrations with Visa and Lightspark.

This is a significant architectural decision. Previous agent payment solutions were rail-specific. Stripe's Agentic Commerce Suite was tied to Stripe's payment network. Stablecoin-based solutions like x402 required on-chain settlement. MPP abstracts the rail away from the protocol, allowing the agent and service to negotiate which payment method to use as part of the initial handshake.

The practical implication: a single MPP integration allows a service to accept payment from any agent, regardless of whether that agent pays with USDC, a Visa token, or a Mastercard Agentic Token. The protocol handles the coordination. The underlying rail handles the settlement.

### Open Standard

MPP is published as an open specification, not a proprietary Stripe API. Any payment provider, any blockchain, any fintech can implement the protocol. Stripe's implementation happens to be the first and most mature, but the protocol itself is not locked to Stripe's infrastructure.

This is the HTTP parallel that matters. HTTP succeeded not because one company controlled it, but because anyone could implement a web server. MPP is designed for the same adoption pattern: open specification, multiple implementations, network effects that compound as more agents and services adopt the standard.

## Tempo: The Payment Layer Underneath

MPP was co-authored with [**Tempo**](https://fortune.com/2026/03/18/stripe-tempo-paradigm-mpp-ai-payments-protocol/), a payments-focused Layer 1 blockchain incubated by Stripe and Paradigm. Tempo launched its mainnet simultaneously with the MPP announcement.

Tempo is purpose-built for the transaction patterns that agent commerce generates. Traditional blockchains optimise for generality: smart contracts, DeFi protocols, governance mechanisms. Tempo optimises for a single use case: moving money. Instant settlement. Predictable low fees. High throughput. Global availability.

The relationship between MPP and Tempo is similar to the relationship between HTTP and TCP/IP. MPP defines the application-layer protocol (how agents and services talk about payments). Tempo provides the transport layer (how the payments actually settle). You can use MPP without Tempo, settling on Visa or Mastercard rails instead. But Tempo is designed to be the most efficient settlement layer for MPP's transaction patterns, particularly for the high-frequency, low-value microtransactions where traditional rails are economically impractical.

The partner list for the launch is not subtle: **Mastercard, OpenAI, Shopify, Anthropic, DoorDash, Nubank, Ramp, Revolut, Standard Chartered, Visa, and Lightspark.** This is not a startup announcement. This is the payments and AI industries declaring alignment around a common standard.

## How MPP Fits Into the Existing Stack

For readers who have been following AI Velocity's coverage of the agentic commerce infrastructure, MPP occupies a specific position in the transaction stack.

**Discovery** is handled by structured product data, schema markup, and agent-readable APIs. Stripe's Agentic Commerce Protocol (ACP) handles product discovery and storefront integration.

**Negotiation** is handled through structured programmatic exchange. The agent and service agree on terms, pricing, and conditions machine-to-machine; settlement then executes over open standards like the x402 protocol.

**Payment** is where MPP operates. Once the agent has discovered a product and negotiated terms, MPP specifies how the payment is requested, authorised, and settled.

**Settlement** is handled by the underlying rail: Tempo for stablecoin settlement, Stripe for card-based settlement, or any other rail that implements MPP's payment interface.

This layered architecture means MPP does not compete with Stripe's existing Agentic Commerce Suite. It extends it. ACP handles the commerce layer. MPP handles the payment layer. They compose together but can also be used independently.

## MPP vs AP2: Two Standards, One Problem

Six months before Stripe launched MPP, [Google had announced the **Agent Payments Protocol (AP2)**](https://cloud.google.com/blog/products/ai-machine-learning/announcing-agents-to-payments-ap2-protocol) in September 2025, developed in collaboration with American Express, Mastercard, and PayPal.

AP2 extends Google's existing Agent2Agent (A2A) and Model Context Protocol (MCP) standards to cover payment initiation. It focuses on authentication, authorisation, and accountability: ensuring that an agent has verifiable authority to initiate a payment on behalf of a user.

The two protocols address different layers of the same problem.

**MPP** specifies the payment coordination protocol: how an agent requests payment from a service, how sessions aggregate microtransactions, and how settlements are executed across multiple rails.

**AP2** specifies the authorisation framework: how an agent proves it has permission to spend, how that permission is scoped, and how the authorisation chain can be audited.

In a mature agentic commerce stack, both protocols could operate together. AP2 verifies the agent's authority. MPP coordinates the actual payment. The protocols are complementary, not competitive, though the inevitable standards war between Stripe and Google will likely produce some friction before convergence.

The critical observation: the fact that Stripe, Google, and the major card networks are all shipping agent payment protocols in the same window signals that the standardisation contest is open right now. The market is moving from proprietary integrations to open standards. The companies that align with the winning standard early will have a structural advantage as agent transaction volumes scale.

## What This Means for the Agentic Commerce Thesis

MPP validates three arguments central to the agentic commerce thesis.

**First, the settlement layer is live.** Stripe, Visa, and Mastercard had already converged on agentic payment infrastructure through 2025 and early 2026. MPP is the protocol that formalises that convergence into an open, implementable standard. The infrastructure was assembled. Now it has a specification.

**Second, stablecoins are the settlement layer for agents.** MPP is rail-agnostic, but its co-author (Tempo) is a stablecoin-native blockchain. The protocol supports card rails, but its architectural sweet spot is the high-frequency, low-value transaction pattern where stablecoin settlement is economically superior. The design incentivises migration toward stablecoin settlement over time, even if initial adoption uses familiar card rails.

**Third, standardisation accelerates adoption.** The agentic commerce conversation has been dominated by proprietary solutions: Stripe's ACP, Visa's Intelligent Commerce, Mastercard's Agent Pay. MPP shifts this from a proprietary arms race to an open-standard ecosystem. This is the pattern that turned the early web from a collection of proprietary networks into a universal platform.

## The Standardisation Moment

Every major technology platform was built on an open standard. The web runs on HTTP. Email runs on SMTP. Mobile payments run on NFC and EMV tokenisation. In each case, the standard was established early, multiple implementations followed, and the network effects compounded until the standard became unavoidable.

MPP is bidding to be that standard for agent payments. Its open specification, rail-agnostic architecture, and backing by Stripe, Visa, Mastercard, OpenAI, and Anthropic give it the broadest coalition of any agentic payment standard announced to date. Google's AP2, while well-designed, addresses a narrower slice of the problem (authorisation rather than full payment coordination).

The timing is not accidental. The SEC just classified stablecoins as non-security payment instruments. Tether just shipped edge AI inference. Solana has launched an on-chain agent registry. The infrastructure stack is complete. What was missing was the protocol that ties it all together.

Now it exists.

The question for every enterprise, payment processor, and commerce platform is no longer whether to support agent payments. It is which protocol to implement, and how quickly.
`,
        faqs: [
            {
                question: "What is the Machine Payments Protocol (MPP)?",
                answer: "The Machine Payments Protocol is an open standard co-authored by Stripe and Tempo that specifies how AI agents and services coordinate payments programmatically. It supports microtransactions, recurring payments, and continuous payment sessions, and is compatible with stablecoins, credit cards, and other payment rails."
            },
            {
                question: "How do MPP Sessions work for agent payments?",
                answer: "Sessions allow an AI agent to receive a single authorisation and then make continuous payments within defined spending limits without re-authorising each transaction. Micro-payments are aggregated into a single settlement, reducing transaction overhead while maintaining a continuous flow of value between the agent and service."
            },
            {
                question: "What is Tempo blockchain and how does it relate to MPP?",
                answer: "Tempo is a payments-focused Layer 1 blockchain incubated by Stripe and Paradigm, launched simultaneously with MPP. It provides instant settlement, predictable low fees, and high throughput specifically optimised for agent payment workloads. Tempo serves as the most efficient settlement layer for MPP transactions, though the protocol works with any payment rail."
            },
            {
                question: "What is the difference between MPP and Google's AP2 protocol?",
                answer: "MPP specifies the payment coordination protocol, covering how agents request payments, how sessions aggregate microtransactions, and how settlements execute across rails. AP2 specifies the authorisation framework, covering how agents prove permission to spend. The protocols are complementary: AP2 verifies authority while MPP coordinates the actual payment."
            },
            {
                question: "Is MPP compatible with traditional payment methods like credit cards?",
                answer: "Yes. MPP is payment-rail agnostic and supports stablecoins, traditional credit and debit cards, Stripe's Shared Payment Tokens, and Bitcoin via Lightning network. A single MPP integration allows a service to accept payment from any agent regardless of the underlying payment method."
            },
            {
                question: "Which companies support the Machine Payments Protocol?",
                answer: "MPP launched with support from Mastercard, OpenAI, Shopify, Anthropic, DoorDash, Nubank, Ramp, Revolut, Standard Chartered, Visa, and Lightspark. Stripe's existing merchants can accept MPP payments through their standard PaymentIntents API with minimal integration changes."
            },
            {
                question: "How does MPP enable microtransactions for AI agents?",
                answer: "MPP's Sessions mechanism allows agents to make hundreds of small payments within a pre-authorised spending envelope without per-transaction overhead. These micro-payments are aggregated into a single settlement on the underlying rail, making transactions as small as fractions of a cent economically viable for purchasing API calls, data feeds, and compute resources."
            }
        ]
    },
    {
        id: "23",
        slug: "ucp-google-tech-council-governance-layer-agentic-commerce",
        title: "UCP Just Won the Governance Layer of Agentic Commerce",
        category: "Agentic Commerce",
        categoryPage: "/agentic-commerce",
        relatedSlugs: ["zero-click-checkout-how-autonomous-agents-bypass-your-sales-funnel", "stripe-mpp-machine-payments-protocol-agentic-commerce", "the-settlement-layer-is-live"],
        date: "2026-05-03T08:00:00Z",
        dateModified: "2026-05-03T08:00:00Z",
        author: "AI Velocity Engineering",
        readTime: "8 min read",
        image: "/images/insights/ucp-google-tech-council-governance-layer-agentic-commerce.webp",
        excerpt: "Amazon, Meta, Microsoft, Salesforce, and Stripe just joined Google's UCP Tech Council. The protocol war is not over, but UCP has won the governance layer.",
        content: `
## The Tech Council Just Doubled

On April 24, 2026, [Amazon, Meta, Microsoft, Salesforce, and Stripe joined the Universal Commerce Protocol Tech Council](https://www.newsfilecorp.com/release/294133/Amazon-Meta-Microsoft-Salesforce-and-Stripe-Join-the-Universal-Commerce-Protocol-Tech-Council). The body that steers UCP, the open standard Google launched on January 11, 2026, now has ten members spanning search, marketplaces, social commerce, enterprise software, payments, and retail infrastructure.

This is not the end of the protocol war for agentic commerce. Stripe sits on the Tech Council while continuing to maintain the Agentic Commerce Protocol with OpenAI. The standards are converging, not consolidating. What changed on April 24 is more specific, and arguably more important than a winner-takes-all narrative would suggest. **UCP won the governance layer.** It is now the body the broadest set of commerce incumbents have agreed to sit inside, extend, and shape.

For merchants, that distinction matters. The protocol war framing implies a binary choice: pick the winner, abandon the loser. The governance framing implies something different. Prepare your data and identity surfaces to be readable by any agent, on any protocol, with the assumption that the protocols will continue to interoperate rather than displace each other.

## What UCP Actually Is

The [**Universal Commerce Protocol**](https://developers.googleblog.com/under-the-hood-universal-commerce-protocol-ucp/) is an open standard for programmatic exchange between AI agents and merchants across the full commerce lifecycle. Google launched it on January 11, 2026 in collaboration with founding Tech Council members Shopify, Etsy, Target, and Wayfair. The protocol's initial scope covers three capabilities: **Checkout, Identity Linking, and Order Management.**

The architectural decision that defines UCP is its interoperability stance. The protocol does not replace existing agentic standards. It composes with them.

UCP uses **Model Context Protocol (MCP)** for tool and data access between agents and merchant backends. It uses **Agent2Agent (A2A)** for coordination between independent agents, such as a buyer's shopping agent negotiating with a merchant's inventory agent. It uses **Agent Payments Protocol (AP2)** for payment authorisation and audit trails. UCP is the orchestration layer that sits above all three, defining how the commerce journey itself is structured.

This composability is why merchants retain control. Under UCP, the merchant remains the **Merchant of Record** for every transaction. Customer data, the post-purchase relationship, and the underlying commerce stack stay with the merchant. UCP defines the protocol through which an agent transacts on a customer's behalf, not the system on which the merchant operates.

## Who Joined, and Why It Matters

The Tech Council is the technical body that governs UCP as an open standard. It steers specification changes, certifies implementations, and sets the direction of the protocol. Tech Council membership is the closest equivalent to a board seat in standards governance.

The five additions on April 24, 2026 are not symmetric in significance.

**Amazon** is the largest commerce platform on the internet. Its presence on the Tech Council means the protocol that governs agent-mediated buying will not be defined without Amazon's input.

**Microsoft** ships Copilot, a primary distribution surface for agentic commerce competing directly with Google's Gemini. A council seat means Microsoft is shaping the protocol it will deploy through its own AI surface, rather than building a separate standard for Copilot to compete with.

**Meta** runs the largest social commerce footprint in the world across Instagram and WhatsApp. Its participation signals that social commerce will not splinter off into its own agentic protocol.

**Salesforce** owns the enterprise commerce stack at the upper tier of B2B and B2C operators. Its membership places enterprise commerce inside the same governance body as marketplace and search-driven commerce.

**Stripe** is the consequential addition. Stripe co-authored the [**Agentic Commerce Protocol (ACP)**](https://openai.com/index/buy-it-in-chatgpt/) with OpenAI, launched on September 29, 2025 as the rival open standard for agent checkout. ACP powered ChatGPT's Instant Checkout feature, which OpenAI retired in March 2026 in favour of routing purchases to retailers' own sites; the protocol itself continues to operate across those retailer integrations. Stripe joining the UCP Tech Council does not mean abandoning ACP. It means Stripe is now positioned inside both governance bodies, ensuring the protocols converge on shared primitives rather than diverge into incompatible silos.

That convergence stance is the actual signal of April 24. The narrative of "UCP won, ACP lost" misreads the structural move. The infrastructure is consolidating around interoperability, not around a single winning specification.

## The Stack: ACP, UCP, MCP, A2A, AP2

The proliferation of acronyms in agentic commerce obscures a relatively clean architecture. Each protocol addresses a different layer.

**MCP (Model Context Protocol)** is Anthropic's general-purpose standard for connecting AI models to external data sources, tools, and APIs. It is not a commerce protocol. It is the substrate that lets any agent access any tool.

**A2A (Agent2Agent)** governs how independent agents coordinate with each other. When a buyer's shopping agent negotiates with a merchant's inventory agent, A2A defines the communication pattern.

**AP2 (Agent Payments Protocol)** governs payment authorisation. It specifies how an agent proves it has permission to spend, how that permission is scoped, and how the authorisation chain is audited.

**ACP (Agentic Commerce Protocol)** governs single-transaction agent checkout, primarily within generative AI environments like ChatGPT. It is maintained by OpenAI and Stripe.

**UCP (Universal Commerce Protocol)** governs the full commerce lifecycle: discovery, cart construction, checkout, identity linking, and post-purchase order management. It composes with all of the above.

In practice, an agentic transaction may use UCP for the journey, MCP for tool access, A2A for negotiation, AP2 for payment authority, and ACP-derived primitives for checkout flows. The protocols stack rather than compete at the level of a single transaction.

## Why "Winning Governance" Is the Right Framing

In open-standards history, the body that governs the standard tends to outlast any specific implementation of it. HTTP outlasted Netscape. SMTP outlasted every proprietary email system. The reason is structural. The governance body coordinates the long-term evolution of the specification, while any single implementation is locked to the priorities of one company.

UCP's Tech Council now contains the five companies most likely to define the agentic commerce surface for the next decade: Google (search and Gemini), Microsoft (Copilot), Meta (social), Amazon (marketplace), and Stripe (payments and ACP itself). Add the founding members, Shopify, Etsy, Target, and Wayfair, and the council represents the operators of nearly every commercial AI surface a Western consumer is likely to interact with.

A protocol governed by this group is unlikely to be displaced. It may evolve, fork, or absorb features from competing specifications. But the governance position is now durable.

ACP retains its specification and its OpenAI distribution channel. ACP-style checkout patterns may be folded into UCP at the spec level over time. The protocols will likely interoperate at every layer where it matters.

## What Merchants Should Do

The contrarian read of April 24 is that merchants should not pick a protocol. They should prepare the **data and identity surfaces** that any agent, on any protocol, will need to read.

Three audits make this practical.

### Product Data Liquidity

The first thing to verify is that product data is structured for programmatic agent access. UCP, ACP, and MCP all read against the same underlying merchant data layer: structured product feeds, schema markup, attribute completeness, pricing freshness, and stock availability. A merchant whose product data is incomplete or stale will be invisible to every protocol simultaneously.

This is the layer where preparation compounds. A clean product feed serves UCP onboarding via Google Merchant Center, ACP integration via Stripe's checkout endpoints, and any future protocol entrant. A broken product feed fails them all.

### Identity Linking Readiness

UCP's Identity Linking capability is the mechanism by which a customer's agent can authenticate against a merchant's account system without exposing credentials. Merchants whose customer identity is fragmented across legacy systems will struggle with this transition regardless of which protocol dominates.

The audit question: can a customer's existing account on the merchant's storefront be linked to an agent identity through a standardised flow, with consent and revocation properly scoped? If the answer requires a new auth system, that work should start now.

### Schema and Structured Data Coverage

LLM-mediated discovery sits upstream of the checkout protocol. Before any agent transacts via UCP or ACP, it discovers the merchant via search, recommendation, or direct query. Discovery happens through structured data, content quality, and entity recognition. Merchants whose schema markup is incomplete or whose content lacks LLM-citation patterns will not be surfaced by the agents that subsequently want to transact.

This is the AEO layer. The Tech Council expansion does not change this priority. It increases its urgency, because more agentic surfaces will draw from the same upstream discovery layer.

## The Real Battle Is the Discovery Surface

The protocol-war framing collapses on closer examination. The actual competitive surface in agentic commerce is **which AI environment owns the discovery moment.**

Gemini and Google AI Mode use UCP. ChatGPT uses ACP. Copilot ships through Microsoft's distribution and now sits on the UCP Tech Council. Claude is currently neutral, MCP-native, and protocol-agnostic.

Merchants need to be present, readable, and transactable on all of these surfaces. The governance question of which protocol wins is downstream of the more pressing question: is the merchant agent-ready at the data layer, regardless of which AI surface the customer is using?

Operators who treat this as a protocol bet will spend the next year picking the wrong abstraction to optimise. Operators who treat it as a data and identity readiness problem will be present on every surface as the protocols continue to converge.

## What April 24 Actually Means

The expansion of the UCP Tech Council is a governance event, not a market event. No protocols were retired. No products were launched. No transaction volumes shifted overnight.

What changed is the address at which agentic commerce standards are now negotiated. As of April 24, 2026, that address is the UCP Tech Council, populated by the operators of nearly every consumer-facing AI surface in the Western market.

The protocol war is not over. The governance layer is settled. For merchants, the practical implication is the same in either reading. The agent-readability of product data, identity, and structured content is the durable investment. The protocol that finally executes the checkout will be whichever one the customer's agent is built on.
`,
        faqs: [
            {
                question: "What is the Universal Commerce Protocol (UCP)?",
                answer: "The Universal Commerce Protocol is an open standard launched by Google on January 11, 2026 that governs how AI agents transact with merchants across the full commerce lifecycle. UCP covers product discovery, checkout, identity linking, and order management, and is designed to interoperate with Model Context Protocol (MCP), Agent2Agent (A2A), and Agent Payments Protocol (AP2)."
            },
            {
                question: "Who joined the UCP Tech Council in April 2026?",
                answer: "On April 24, 2026, Amazon, Meta, Microsoft, Salesforce, and Stripe joined the UCP Tech Council, expanding the governance body to ten members. The founding Tech Council members were Google, Shopify, Etsy, Target, and Wayfair."
            },
            {
                question: "Has UCP won the agentic commerce protocol war?",
                answer: "UCP has won the governance layer rather than the entire protocol war. The Agentic Commerce Protocol (ACP), maintained by OpenAI and Stripe, continues to operate across retailer integrations, though OpenAI retired the ChatGPT Instant Checkout feature it originally powered in March 2026. Stripe now sits on both governance bodies, signalling that the protocols are converging through interoperability rather than one displacing the other."
            },
            {
                question: "What is the difference between UCP and ACP?",
                answer: "UCP is the open commerce protocol governed by Google's Tech Council, covering the full commerce lifecycle including discovery, checkout, identity linking, and order management. ACP is the Agentic Commerce Protocol maintained by OpenAI and Stripe, focused primarily on single-transaction checkout within generative AI environments like ChatGPT. The protocols address overlapping but distinct layers and increasingly interoperate."
            },
            {
                question: "How does UCP work with MCP, A2A, and AP2?",
                answer: "UCP composes with the underlying agentic standards rather than replacing them. It uses MCP for tool and data access between agents and merchant backends, A2A for coordination between independent agents, and AP2 for payment authorisation. UCP is the orchestration layer that defines how the commerce journey itself is structured."
            },
            {
                question: "What should merchants do to prepare for UCP?",
                answer: "Merchants should focus on data and identity readiness rather than picking a single protocol. Priority audits include product data liquidity (structured feeds, schema markup, pricing and stock freshness), identity linking readiness (the ability to authenticate an agent against a customer's existing account), and schema and structured data coverage for LLM-mediated discovery."
            },
            {
                question: "Does UCP replace traditional ecommerce checkouts?",
                answer: "No. UCP defines a programmatic agent checkout protocol that operates alongside the merchant's existing storefront and payment systems. Merchants remain the Merchant of Record for all UCP transactions and retain ownership of customer relationships, data, and the post-purchase experience. The protocol enables agent-mediated transactions; it does not replace the underlying commerce stack."
            }
        ]
    },
    {
        id: "42",
        slug: "salesforce-agentic-marketing-buys-contentful",
        title: "Salesforce Gives Marketers AI Agents, Then Buys Contentful",
        seoTitle: "Agentforce Marketing: Why Salesforce's Contentful Buy Matters More",
        category: "Agentic Marketing",
        categoryPage: "/agentic-marketing",
        relatedSlugs: [
            "why-your-marketing-stack-is-invisible-to-autonomous-agents",
            "salesforce-bets-on-both-agentic-commerce-protocols",
            "brand-authority-signals-ai-agents-actually-trust"
        ],
        date: "2026-07-11T09:00:00Z",
        dateModified: "2026-07-11T16:00:00Z",
        author: "AIV Research Desk",
        readTime: "6 min read",
        image: "/images/insights/salesforce-agentic-marketing-buys-contentful.webp",
        imageAlt: "Abstract blue network of interconnected lines and nodes representing a structured content data layer",
        excerpt: "Salesforce's new marketing agents got the headlines at Connections 2026, but the same week's Contentful acquisition is the piece that determines whether any of them actually work.",
        content: `
**Salesforce** announced **Agentforce Marketing** at Connections 2026 on June 3, giving marketers AI agents that build pipeline, generate content, and run campaigns autonomously within guardrails the marketer sets. Two days earlier, on June 1, **Salesforce** [signed a definitive agreement to acquire Contentful](https://www.salesforce.com/news/stories/salesforce-signs-definitive-agreement-to-acquire-contentful/), the composable content platform used by more than 4,800 brands, and that deal is the more consequential move even though it drew far less coverage. The agents generate the demos. The content layer determines whether they generate anything a brand can actually ship.

## What Did Salesforce Announce at Connections 2026?

**Salesforce** [detailed](https://www.salesforce.com/news/stories/agentic-marketing-teams-announcement/) four task-specific agents at Connections: **Hunter** and **Piper** handle prospecting and real-time SDR qualification and are generally available now; MCP-based campaign management inside Slack reached general availability in June 2026. The two agents that matter for this story are still in pilot: **Agentforce Content Agent**, which generates omni-channel campaign content (email, mobile, SMS, RCS) from a marketer's description and localises it in the same workflow, and the **Marketing Goals Agent**, which takes a plain-language goal such as "recover declining conversion among parents shopping during peak back-to-school demand" and builds, launches, and adjusts a campaign against it inside budget and guardrail limits the marketer sets upfront.

| Agent | What It Does | Status | Since |
| --- | --- | --- | --- |
| Hunter | Prospecting and lead qualification | Generally available | June 2026 |
| Piper | Real-time SDR qualification | Generally available | June 2026 |
| MCP campaign management (Slack) | Campaign management inside Slack via MCP | Generally available | June 2026 |
| Content Agent | Generates omni-channel campaign content (email, mobile, SMS, RCS) | Pilot | June 2026 |
| Marketing Goals Agent | Builds, launches, and adjusts campaigns from a plain-language goal | Pilot | June 2026 |

**Content Agent** is where the actual bottleneck sits, and it is a bottleneck this announcement does not yet solve.

## Why the Contentful Acquisition Is the Real Story

**Content Agent's ability to generate omni-channel campaign content depends entirely on having a structured content layer to assemble from.** An agent that can write copy but has nowhere consistent to pull brand-approved components, product data, and previously approved assets is a chatbot with a campaign brief, not a production system. This is the gap the Contentful acquisition closes, and independent analysis of agentic content tooling backs up why it matters: [Focus Reactive's March 2026 analysis of agentic CMS architecture](https://focusreactive.com/blog/agentic-cms/) found that an AI agent working against flat, unstructured HTML "can't reliably find all product pages that reference a discontinued SKU," while an agent working against a typed content model with explicit schema relationships can do the equivalent lookup in seconds, and does it at a fraction of the token and API cost.

**Contentful** is a headless, API-first content management platform. **Jujhar Singh**, President of C360 Applications & Industries at Salesforce, frames the deal as adding "a native, headless, composable content layer that lets Agentforce dynamically assemble and deliver personalized experiences across every channel." **Contentful CEO Karthik Rau** is more direct about what his company is supplying: "Our API-first architecture and deep domain expertise fit perfectly into the Salesforce stack. Together, we will redefine how brands interact with customers by giving Agentforce the content layer it needs to make every interaction truly engaging."

That is an admission, not just a talking point: the agents needed a content layer they did not have. The deal is expected to close in **Salesforce's** fiscal Q3 2027, subject to regulatory approval, meaning Content Agent's pilot customers are currently testing an agent whose long-term content infrastructure has been announced but not yet integrated.

Neither company has officially disclosed the purchase price. [The Information reported](https://www.theinformation.com/briefings/salesforce-acquires-contentful-latest-move-boost-ai) the deal at $1 billion to $1.5 billion, citing a person with direct knowledge of the terms, a steep discount to the [$3 billion valuation](https://www.siliconreport.com/salesforce-said-to-acquire-contentful-at-a-discount-to-earlier-valuation-a700eeeaa768758e) Contentful carried after its 2021 Series F. That gap reinforces the reading above: this looks less like Salesforce paying a premium for a splashy AI feature and more like Salesforce buying essential infrastructure while market conditions let it do so cheaply. A buyer confident it is overpaying for a strategic flex does not typically get a discount to a five-year-old valuation; a buyer closing a genuine architectural gap, on terms favourable to itself, does.

**Coverage of Connections 2026 led with the agents, not the acquisition;** several outlets ran the Agentforce Marketing news as the headline and mentioned Contentful, if at all, as a supporting detail lower in the piece. That inverts the actual dependency. An autonomous campaign agent is a commodity now, every major CRM and marketing cloud vendor ships one. A composable, structured content layer that an agent can query and assemble from without manual publishing steps is not a commodity yet, and it is the component that determines whether "generate omni-channel content" means real, on-brand, deployable assets or plausible-looking drafts a human still has to fix.

## What Statistics Is Salesforce Citing?

**Salesforce** backs the launch with figures from its own [State of Marketing report](https://www.salesforce.com/marketing/resources/state-of-marketing-report/): 86% of marketers say AI has fundamentally changed how customers engage with brands, 78% say they need more personalised content than human teams alone can produce, and 64% say customer behaviour is changing faster than they can adapt to it. These are vendor-sourced figures framing the problem Salesforce is selling a solution to, and should be read as motivation for the product rather than independent evidence of its performance.

Named customer results carry more weight because they are attributable to a specific deployment. Sporting goods brand **Rawlings** reports 75% faster campaign creation using Agentforce Marketing. "The ability to access and act on transactional data as it's created completely changes what's possible," said Matt Patston at Rawlings. "We're more agile, we can test at a more refined level, and the scope of our personalization has exploded." **Indeed's** VP of Business Automation, Linda West, separately reports a 40% martech stack consolidation after implementing Marketing Cloud Next, the platform underlying these agents, attributing it to the ability to trigger a customer case or generate a sales lead directly from a Flow rather than stitching together point tools.

Both figures come from a single named customer each, not an aggregated study, and neither isolates the agent layer from the broader platform migration each company was already making. Treat them as directional case evidence, not a benchmark.

## How Does This Compare to Agentforce Commerce?

**Salesforce** ran a near-identical playbook on the commerce side of the business just five weeks later: [Agentforce Commerce](https://www.salesforce.com/news/stories/agentforce-commerce-announcement/) reached general availability on July 6, syncing catalog, pricing, and inventory data directly from Business Manager so ChatGPT and Gemini shoppers see live stock rather than stale listings. In both cases, the agent is the headline and the structured data layer underneath it is what actually makes the agent trustworthy: Commerce needed a clean, real-time product catalog to sync into ChatGPT and Gemini without quoting sold-out stock or stale prices, and Marketing needs a clean, typed content model to feed Content Agent without generating off-brand or duplicated assets. **The two announcements are the same lesson told twice**: Salesforce's agent strategy is only as good as the data architecture it sits on, and Salesforce has been willing to acquire that architecture (Contentful for content, and prior deals for commerce and service data) rather than assume customers will build it themselves.

## What This Means for Marketing Teams Evaluating Agentic Tools

**Marketing operations teams evaluating any agentic platform, Salesforce's or a competitor's, should start with a content audit, not a vendor demo.** Map which content assets already live in a typed, API-addressable content model versus which are still trapped in flat CMS pages, PDFs, or slide decks with no schema behind them. That ratio, not the sophistication of the campaign-brief demo, predicts how much a marketer will still be manually rebuilding an agent's output six months in.

A practical version of that audit has three steps. First, inventory content by type (email templates, landing pages, product descriptions, brand guidelines) and tag each as structured (queryable via API, typed fields) or unstructured (lives only as a rendered page or a file). Second, identify which of the unstructured assets an agent would need to assemble a campaign, since those are the ones creating the silent rework problem: a marketer approves an agent-drafted campaign that looks finished, then discovers the agent invented product details because it had no structured source to pull from. Third, price the migration cost of the highest-value unstructured assets into any agentic-platform buying decision, rather than treating the agent's subscription fee as the full cost of adoption.

A platform's agent layer is now table stakes; its content layer is the actual differentiator, and it is worth asking a vendor directly whether their agent reads from a typed content model or from the same unstructured CMS a human copywriter already struggles with.

For teams already on **Salesforce's** Marketing Cloud, the sequencing matters: Content Agent's pilot period runs before the Contentful integration closes, so early results will reflect the agent working against whatever content infrastructure a customer already has, not the composable layer Salesforce is promising will make it work at scale.

## FAQs

**What is Agentforce Marketing?**
Agentforce Marketing is Salesforce's suite of AI agents for marketing teams, announced at Connections 2026, that build pipeline, generate omni-channel campaign content, and run autonomous campaigns within guardrails a marketer sets.

**What does the Content Agent actually do?**
Agentforce Content Agent generates omni-channel campaign content, including emails, mobile messages, SMS, and RCS conversations, from a marketer's plain-language campaign description, and localises that content within the same workflow.

**Why did Salesforce acquire Contentful?**
Salesforce acquired Contentful to add a native, headless, composable content layer to its platform, giving Agentforce agents structured content to query and assemble from rather than generating output with no consistent source of brand-approved assets underneath it.

**When does the Contentful acquisition close?**
The transaction is expected to close in the third quarter of Salesforce's fiscal year 2027, subject to customary closing conditions including regulatory approval.

**Is Agentforce Marketing generally available?**
Availability is staggered. Piper (SDR agent) and Hunter (prospecting agent) are generally available now, and MCP-based campaign management in Slack reached general availability in June 2026. Agentforce Content Agent and the Marketing Goals Agent are both still in pilot as of the June 2026 announcement.

**What results are Salesforce's customers reporting?**
Rawlings reports 75% faster campaign creation using Agentforce Marketing, and Indeed reports a 40% martech stack consolidation after implementing Marketing Cloud Next. Both are single named-customer results, not an aggregated study.
`,
        reverifyTriggers: [
            "Contentful acquisition closes (expected Salesforce fiscal Q3 2027) — update integration status and dateModified",
            "Agentforce Content Agent or Marketing Goals Agent reaches general availability — update pilot status and dateModified"
        ],
        faqs: [
            {
                question: "What is Agentforce Marketing?",
                answer: "Agentforce Marketing is Salesforce's suite of AI agents for marketing teams, announced at Connections 2026, that build pipeline, generate omni-channel campaign content, and run autonomous campaigns within guardrails a marketer sets."
            },
            {
                question: "What does the Content Agent actually do?",
                answer: "Agentforce Content Agent generates omni-channel campaign content, including emails, mobile messages, SMS, and RCS conversations, from a marketer's plain-language campaign description, and localises that content within the same workflow."
            },
            {
                question: "Why did Salesforce acquire Contentful?",
                answer: "Salesforce acquired Contentful to add a native, headless, composable content layer to its platform, giving Agentforce agents structured content to query and assemble from rather than generating output with no consistent source of brand-approved assets underneath it."
            },
            {
                question: "When does the Contentful acquisition close?",
                answer: "The transaction is expected to close in the third quarter of Salesforce's fiscal year 2027, subject to customary closing conditions including regulatory approval."
            },
            {
                question: "Is Agentforce Marketing generally available?",
                answer: "Availability is staggered. Piper (SDR agent) and Hunter (prospecting agent) are generally available now, and MCP-based campaign management in Slack reached general availability in June 2026. Agentforce Content Agent and the Marketing Goals Agent are both still in pilot as of the June 2026 announcement."
            },
            {
                question: "What results are Salesforce's customers reporting?",
                answer: "Rawlings reports 75% faster campaign creation using Agentforce Marketing, and Indeed reports a 40% martech stack consolidation after implementing Marketing Cloud Next. Both are single named-customer results, not an aggregated study."
            }
        ]
    },
    {
        id: "32",
        slug: "google-ai-overviews-citations-fell-76-to-38-percent",
        title: "AI Overviews: Top-10 Citation Share Plummets to 38%",
        seoTitle: "Google AI Overviews Citation Changes: Top-10 Citation Share Fell from 76% to 38% (2026)",
        category: "Agentic AEO",
        categoryPage: "/agentic-aeo",
        relatedSlugs: [
            "ghost-citations-cited-by-ai-but-not-named",
            "schema-markup-is-not-optional-the-aeo-technical-checklist",
            "ucp-google-tech-council-governance-layer-agentic-commerce"
        ],
        date: "2026-07-11T09:00:00Z",
        dateModified: "2026-07-11T09:00:00Z",
        author: "AIV Research Desk",
        readTime: "6 min read",
        image: "/images/insights/google-ai-overviews-citation-share.webp",
        imageAlt: "Blue fiber optic network cables plugged into a cloud router switch inside a server rack, representing shifting citation pathways between search results and AI-generated answers",
        excerpt: "Google's AI Overviews now pull only 38% of citations from top-10 organic results, down from 76% a year earlier according to Ahrefs, while Google separately rebuilt how those citations are displayed.",
        content: `
Google rebuilt how AI Overviews and AI Mode display citations on May 6, 2026, adding suggested-angle links, subscription-source highlighting, creator attribution, more inline links, and hover previews. Separately, independent measurement from Ahrefs shows the citation pool itself has shifted dramatically: only 38% of pages cited in AI Overviews now rank in the top 10 organic results, down from roughly 76% a year earlier. The two changes are related but distinct, and together they mean page-one ranking is no longer a reliable predictor of whether AI Overviews will cite a given page.

## What Changed in How Google's AI Overviews Show Sources?

On **May 6, 2026**, Google announced five changes to how AI Overviews and AI Mode present source citations, [reported by Search Engine Land](https://searchengineland.com/google-updates-links-within-ai-overviews-ai-mode-476571):

* **Suggested-angle links** appended to the end of AI-generated responses, pointing to additional related sources
* **Subscription-source highlighting**, flagging when a cited source sits behind a paywall or subscription
* **Creator attribution** for citations drawn from social and discussion platforms, naming the individual creator rather than just the platform
* **More inline links**, positioned directly next to the specific text they support rather than clustered at the end
* **Hover previews** on desktop, showing a preview card when a user hovers over an inline citation link

A Google VP framed the changes as making it "easy for you to connect with authentic voices," per Search Engine Land's reporting. None of the five changes touch which pages get cited in the first place, that shift comes from a separate mechanism covered below.

## The Citation Pool Got Much Bigger, and Much Less Top-10-Shaped

**AI Overview citations no longer track organic ranking the way they used to.** [Ahrefs' Brand Radar team](https://ahrefs.com/blog/ai-overview-citations-top-10/), analysing 863,000 keyword SERPs and 4 million AI Overview URLs, found that only 38% of pages cited in AI Overviews also rank in the top 10 of organic results (37.10% when isolating organic blue-link citations from ads and other SERP features). Published March 2, 2026, the finding is a sharp drop from Ahrefs' own July 2025 study of 1.9 million citations, which put the top-10 overlap at approximately 76%.

| Measurement date | Source | Top-10 citation overlap | Sample size |
|---|---|---|---|
| July 2025 | Ahrefs | ~76% | 1.9M citations |
| October 2025 | BrightEdge (third-party, not independently re-verified here) | ~54% | not disclosed in available reporting |
| March 2, 2026 | Ahrefs Brand Radar | 38% (37.10% blue-links only) | 863K SERPs / 4M AI Overview URLs |

Ahrefs attributes the decline to **query fan-out**, a technique where Google splits a single user query into multiple related sub-queries and pulls citations from across the full set of resulting SERPs rather than primarily the original query's top-ranked pages. WebSearch coverage of the shift correlates its timing with Gemini 3 becoming the default model powering AI Overviews on January 27, 2026, though that connection is reported as correlation in third-party coverage rather than confirmed by Google as a stated cause.

### Why Query Fan-Out Breaks the Old Ranking-to-Citation Assumption

**Query fan-out is the process by which Google expands one search query into several related sub-queries before generating an AI Overview.** Where a conventional SERP surfaces one ranked list for one query, fan-out generates citations from an entire tree of related searches, most of which the publisher never sees or optimises for directly. The practical consequence: a page sitting at position one for its primary target query can still be passed over for AI Overview citation in favour of a page ranking lower, but higher, for one of the fanned-out sub-queries.

This runs against a common assumption in SEO-adjacent AEO advice: that ranking well in classic organic search is a reliable proxy for AI Overview citation, and that AEO work is mostly "SEO plus schema." The Ahrefs data says otherwise. A page can be page-one-ranked and still miss the citation pool entirely, because the citation pool is no longer built from that page's ranked query alone. **Traditional SEO treats the SERP as a ladder: climb to position one and citations follow. Query fan-out treats it as a tree**, where citations are drawn from dozens of branches most publishers never target directly. If 62% of citations now come from outside the top 10, optimising only for a page's primary keyword is, by the numbers, a losing strategy.

### A Worked Example of Fan-Out in Practice

Take a hypothetical buyer query: "best CRM for a small business." Under the old model, Google would generate one SERP for that exact phrase, and an AI Overview would draw its citations from whichever pages ranked highest for it, most likely a handful of established comparison sites and vendor pages already sitting at positions one through five. Under query fan-out, Google instead expands that single query into a set of related sub-queries it judges the user might also mean or need answered: "CRM with QuickBooks integration," "CRM pricing comparison 2026," "free CRM for under 10 users," and similar variants. The AI Overview then draws citations from across the top results for *each* of those sub-queries, not just the original phrase.

The practical effect: a page that ranks first for "best CRM for a small business" but says nothing about pricing tiers or specific integrations can lose citation share to a narrower page, even a forum thread or a niche comparison post, that ranks only fourth or fifth for one of the fanned-out sub-queries but answers it precisely. Ranking well for the head term no longer guarantees inclusion once the query has been split into a tree of narrower intents.

## What the Five Display Changes Mean for Publishers

Two of Google's five May 2026 changes carry direct AEO consequences, separate from the citation-pool shift above:

* **Subscription-source highlighting** flags paywalled content as a subscription source inside an AI Overview citation, rather than showing it identically to free pages. The implementation lever here is [Google's own \`isAccessibleForFree\` structured-data property](https://developers.google.com/search/docs/appearance/structured-data/paywalled-content), set to \`false\` on \`NewsArticle\` or \`CreativeWork\` markup (with \`hasPart\`/\`cssSelector\` used to scope exactly which sections are gated). Publishers running a metered or hard paywall without this property already risk being treated as cloaking under Google's spam policies, independent of the new citation display; the May 2026 change raises the stakes by making the subscription flag visibly part of the citation itself.
* **Creator attribution** shifts naming credit toward individual authors on social and discussion platforms rather than the platform itself. The scaffolding that feeds this is entity-level author markup, \`Person\`-typed \`author\` fields with a linked \`ProfilePage\` or \`sameAs\` references to verifiable author profiles, not just a brand-level \`Organization\` byline. A page whose only author signal is a generic company name gives Google's attribution engine nothing to attach a creator citation to.

The other three changes (suggested-angle links, more inline links, hover previews) affect how users interact with a citation once it is shown, not whether a given page gets selected as a source.

## Does This Change What AI Velocity Advises Clients to Do?

**Answer engine optimisation is not the same exercise as ranking-page-one SEO, and the gap between the two just got measurably wider.** The technical scaffolding still matters, valid schema, clean markup, the checklist AI Velocity has already documented in its [AEO technical checklist](https://aivelocity.dev/news-insights/schema-markup-is-not-optional-the-aeo-technical-checklist). But schema and ranking alone no longer explain who gets cited. The separate finding that a large share of AI citations name no brand at all, covered in AI Velocity's [ghost citation analysis](https://aivelocity.dev/news-insights/ghost-citations-cited-by-ai-but-not-named), compounds the same problem from a different angle: being cited is necessary but not sufficient, and now even being cited is decoupled from ranking well.

The practical shift for publishers: audit content coverage across the plausible **set** of sub-queries a topic could fan out into, not just the single target keyword a page was written for. A page that only answers its primary query narrowly is optimising for a citation mechanism that, per Ahrefs' data, now accounts for a minority of AI Overview citations.
`,
        reverifyTriggers: [
            "Google publishes an official response or rebuttal to Ahrefs' March 2026 citation-share methodology",
            "A subsequent Ahrefs Brand Radar or comparable large-sample study updates the 38% top-10 citation-share figure",
            "Google ships further changes to AI Overviews/AI Mode source display beyond the five announced 2026-05-06"
        ],
        faqs: [
            {
                question: "What percentage of AI Overview citations come from top-10 organic results in 2026?",
                answer: "Ahrefs' March 2026 Brand Radar analysis found 38% of pages cited in Google AI Overviews also rank in the top 10 organic results (37.10% for organic blue-link citations specifically), based on 863,000 keyword SERPs and 4 million AI Overview URLs."
            },
            {
                question: "How much did AI Overview citation overlap with top-10 rankings decline?",
                answer: "It fell from approximately 76% in Ahrefs' July 2025 study to 38% in the March 2026 study, a drop Ahrefs attributes to Google's growing use of query fan-out in generating AI Overviews."
            },
            {
                question: "What is query fan-out in Google AI Overviews?",
                answer: "Query fan-out is the process where Google expands a single search query into multiple related sub-queries and draws AI Overview citations from across all of the resulting result sets, rather than primarily from the original query's top-ranked pages."
            },
            {
                question: "What five changes did Google make to AI Overview citations in May 2026?",
                answer: "On May 6, 2026, Google added suggested-angle links, subscription-source highlighting, creator attribution for social and discussion citations, more inline links positioned next to cited text, and hover previews for desktop citation links."
            },
            {
                question: "Does ranking first in Google Search still guarantee an AI Overview citation?",
                answer: "No. Ahrefs' data shows a majority of AI Overview citations, 62% as of March 2026, now come from pages outside the top 10 organic results, meaning top-ranked pages are cited less predictably than in mid-2025."
            },
            {
                question: "Is the AI Overview citation-share decline confirmed by Google itself?",
                answer: "No. The 76%-to-38% figure is Ahrefs' independent third-party measurement via its Brand Radar tool, not a statistic Google has published or confirmed. Google's own May 2026 announcement covered how citations are displayed, not how source pages are selected."
            }
        ]
    },
    {
        id: "43",
        slug: "cross-river-stripe-bank-plumbing-agent-payments",
        title: "Cross River and Stripe Build the Bank Plumbing Under Agent Payments",
        category: "Agentic Payments",
        categoryPage: "/agentic-payments",
        relatedSlugs: ["ai-agents-hold-a-wallet-stripe-skills", "stripe-mpp-machine-payments-protocol-agentic-commerce", "salesforce-agentic-marketing-buys-contentful"],
        date: "2026-07-12T09:00:00Z",
        dateModified: "2026-07-12T09:00:00Z",
        author: "AIV Research Desk",
        readTime: "7 min read",
        image: "/images/insights/cross-river-stripe-bank-plumbing.webp",
        imageAlt: "Dark blue circuit board with gold traces and components representing banking infrastructure",
        excerpt: "Cross River Bank and Stripe expanded their issuing partnership July 1, 2026, delivering the regulated bank infrastructure beneath Stripe's agent wallet: BIN sponsorship, KYC/AML compliance, and card-network membership that makes agent payments legally possible.",
        content: `
Cross River Bank and Stripe expanded their issuing partnership on July 1, 2026, delivering the bank-grade, regulated infrastructure beneath Stripe's agent wallet product. [Cross River now supplies](https://www.crossriver.com/newsroom/cross-river-expands-stripe-issuing-partnership-to-help-power-agentic-commerce) the banking license, KYC/AML compliance engine, BIN sponsorship, and card-network membership that makes it legally possible for an AI agent to hold and spend a restricted payment credential. This is not the same announcement as [Stripe's Link agent wallet](https://stripe.com/blog/everything-we-announced-at-sessions-2026), which launched April 29, 2026, at Sessions 2026. That was the product layer. This is the regulated plumbing underneath it.

## How the July Announcement Differs from Stripe's April Agent Wallet

Stripe announced Link's agent wallet on April 29, 2026, at Sessions 2026: [over 250 million users](https://techcrunch.com/2026/04/30/stripe-link-digital-wallet-ai-agents-shopping/), one-time-use virtual cards, Shared Payment Tokens, and user-approved spend requests. That was the merchant and consumer-facing product. Cross River's expanded partnership, announced July 1, 2026, is the bank infrastructure that makes the product legally possible: the BIN sponsorship, the compliance engine, the card-network relationships.

[In the United States, only a licensed bank can legally issue payment cards](https://www.crossriver.com/insights/card-issuing-explained-how-modern-issuing-works). As an issuing bank, Cross River sponsors the BIN (Bank Identification Number), holds or extends funds, ensures KYC/AML compliance, maintains direct relationships with card networks like Visa, Mastercard, and American Express, and bears legal responsibility for the card program. [Card issuing is subject to](https://sdk.finance/blog/bin-sponsorship-a-key-to-unlocking-card-issuance-in-fintech/) KYC identity verification, AML/BSA transaction monitoring, OFAC sanctions screening, Regulation E for debit and prepaid, Regulation Z for credit, PCI DSS data security standards, and card network operating regulations.

A fintech without a bank partner cannot issue cards. The bank layer is the gate. Cross River is the gate Stripe passed through to ship agent wallets in production. A fintech can build the product interface, but it cannot build a substitute for a banking license.

## What Cross River Actually Does in This Partnership

Cross River's role in this partnership is structural, not cosmetic. The bank provides five essential functions:

| Role | What It Covers | Why It Matters |
|------|---------------|----------------|
| **BIN Sponsorship** | Sponsors the BIN (Bank Identification Number), the identifier the card network recognises as valid | Without BIN sponsorship, the card is not a valid payment instrument. Only a licensed bank can sponsor a BIN. |
| **KYC/AML Compliance** | Ensures the end user (the human or corporate entity holding the wallet) is verified, and that each transaction traces back to that verified identity even when an agent executes the spend | KYC applies to the wallet holder, not the software agent itself. Every agent-initiated transaction must meet Know Your Customer and Anti-Money Laundering requirements. |
| **Card Network Relationships** | Maintains direct relationships with Visa, Mastercard, and American Express, governed by network operating rules | These relationships are not open-access. The bank bears responsibility for ensuring every transaction meets card network operating rules. |
| **Fund Holding and Settlement** | Holds or extends funds and settles transactions through Cross River's banking core | When an agent spends a virtual card, the money moves through the bank's infrastructure, not the fintech layer. |
| **Regulatory and Fraud Oversight** | Provides real-time fraud monitoring, PCI DSS compliance, AML reporting, and regulatory oversight | The bank is the entity that answers to regulators when something goes wrong. |

## The Scoped Virtual Card Mechanics

When an AI agent needs to make a purchase, [Link's agent wallet issues a restricted, single-use virtual card](https://stripe.com/blog/giving-agents-the-ability-to-pay) scoped to that specific transaction: constrained by amount, merchant, and context. The agent can complete the purchase without accessing the customer's underlying payment details. The user approves the spend request, the wallet issues the card, and the agent uses it once.

The scoping logic (amount, merchant, context) runs in Stripe's API layer, where the virtual card is generated and authorization rules are applied. Cross River's banking layer settles the transaction, ensures it meets card-network rules and AML requirements, and bears the legal liability if something goes wrong. The card is scoped by software, but it is valid by regulation. Both layers are required: Stripe enforces the scoping constraints programmatically; Cross River makes the card legally recognized by Visa and Mastercard.

## This Partnership Began in 2019, Agentic Commerce Is the Latest Application

Cross River and Stripe first partnered in 2019 to power push-to-card payments for the marketplace economy. The expanded July 2026 announcement applies that infrastructure to a new use case rather than building from scratch. Cross River has described this as [the first in a broader set of banking infrastructure offerings](https://www.roi-nj.com/2026/07/02/finance/cross-river-bank-expands-partnership-with-stripe-to-power-agentic-commerce/) for what it calls "agentic finance."

The partnership predates the current wave of agent payments by seven years. The infrastructure, compliance relationships, and BIN sponsorship were already in place. What changed in July 2026 was the application of that relationship to a new payment pattern: AI agents spending restricted virtual cards on behalf of verified users.

## Why This Layer Is Invisible but Load-Bearing

A well-designed payment experience hides the banking layer entirely. The user approves a spend request, the agent completes the transaction, the statement shows the charge, and the bank infrastructure never surfaces. But it is the constraint that determines what is legally buildable. Most coverage of Stripe's agent wallet focuses on the product features. Almost no coverage addresses the regulated-bank requirement that makes those features possible. That asymmetry understates the structural role Cross River plays.

## What This Means for Other Fintechs Building Agent Payments

Any fintech building an agent payment product faces the same requirement: you need a regulated bank sponsor with BIN access, card-network relationships, and a compliance engine. You can build the product layer yourself: the wallet, the scoping logic, the merchant integration, the developer SDK. You cannot build the bank layer yourself unless you are a bank.

The Cross River announcement is less about Stripe's unique capability and more about the regulated-bank bottleneck every player in this category will hit. Cross River is not the only bank that can support agent payments, but [it is one of a small number of US banks](https://www.crossriver.com/products/card-issuing-processing) with the infrastructure, compliance posture, and fintech-partnership orientation to do so at scale.

Other fintechs building in this space will either partner with a bank like Cross River, acquire a banking license themselves, or use a bank-as-a-service platform that abstracts the relationship. The product differentiation happens at the fintech layer. The regulatory gate is at the bank layer. The announcement Stripe and Cross River made on July 1 is a reminder that the second layer exists, even when the first layer gets all the attention.

The practical lesson for any organisation evaluating an agent payment product, whether as a merchant integrating one or a builder creating one, is to ask which bank sponsors the BIN. The product interface matters. The regulatory foundation underneath it determines whether the product can legally operate.
`,
        faqs: [
            {
                question: "What did Cross River Bank announce with Stripe in July 2026?",
                answer: "Cross River Bank expanded its card-issuing partnership with Stripe on July 1, 2026, to support agentic commerce. Cross River supplies the banking license, BIN sponsorship, KYC/AML compliance engine, and card-network relationships that enable Stripe to issue restricted, single-use virtual cards for AI agents."
            },
            {
                question: "Is this the same announcement as Stripe's Link agent wallet from April 2026?",
                answer: "No. Stripe announced Link's agent wallet on April 29, 2026, at Sessions 2026. That was the consumer-facing product. The Cross River announcement on July 1, 2026, is the regulated bank infrastructure underneath the product: the BIN sponsorship, compliance engine, and card-network relationships that make the product legally possible."
            },
            {
                question: "Why does Stripe need a bank partner to issue virtual cards?",
                answer: "In the United States, only a licensed bank can legally issue payment cards. A bank must sponsor the BIN, ensure KYC/AML compliance, maintain direct relationships with card networks like Visa and Mastercard, and bear legal responsibility for the card program. Stripe is a fintech, not a bank, so it partners with Cross River to access the banking license and regulatory infrastructure required to issue cards."
            },
            {
                question: "What does Cross River actually do in this partnership?",
                answer: "Cross River sponsors the BIN, ensures every agent-initiated transaction meets KYC/AML requirements and card-network operating rules, holds or extends funds, provides PCI DSS compliance and AML reporting, monitors fraud, and bears legal and regulatory responsibility for the card program. Cross River supplies the regulated banking layer; Stripe builds the product layer."
            },
            {
                question: "How long have Cross River and Stripe been partners?",
                answer: "Cross River and Stripe first partnered in 2019 to power push-to-card payments for the marketplace economy. The July 2026 announcement applies that existing infrastructure to a new use case, agentic commerce, rather than creating a new partnership from scratch."
            },
            {
                question: "What are single-use virtual cards scoped by context?",
                answer: "When an AI agent needs to make a purchase, Stripe's Link agent wallet issues a restricted, single-use virtual card constrained by amount, merchant, and context. The agent can complete the purchase without accessing the customer's underlying payment details. The card is valid for one transaction only and cannot be reused, cannot exceed the approved amount, and cannot be used at a different merchant."
            },
            {
                question: "Is Cross River the only bank that can support agent payments?",
                answer: "No. Cross River is one of a small number of US banks with the infrastructure, compliance posture, and fintech-partnership orientation to support agent payments at scale, but it is not the only option. Any fintech building an agent payment product needs a regulated bank sponsor with BIN access, card-network relationships, and a compliance engine. The regulated-bank requirement is universal; the choice of which bank is not."
            }
        ]
    },
    {
        id: "44",
        slug: "visa-agent-score-agentic-directory",
        title: "Visa Adds an Agent Trust Score and Directory to Its Payments Forum Announcements",
        seoTitle: "Visa Agent Score and Agentic Directory: June 2026 Payments Forum Update",
        category: "Agentic Payments",
        categoryPage: "/agentic-payments",
        relatedSlugs: ["stripe-mpp-machine-payments-protocol-agentic-commerce", "ucp-google-tech-council-governance-layer-agentic-commerce", "x402-protocol-how-machine-to-machine-payments-work"],
        date: "2026-07-12T09:00:00Z",
        dateModified: "2026-07-12T09:00:00Z",
        author: "AIV Research Desk",
        readTime: "7 min read",
        image: "/images/insights/visa-agent-score-agentic-directory.webp",
        imageAlt: "Secure digital payment infrastructure with verification layers representing trusted agent authentication",
        excerpt: "Visa introduced Agent Score and Agentic Directory at its June 2026 Payments Forum, adding merchant-readiness assessment and participant verification to its agentic commerce infrastructure.",
        content: `
Visa [introduced Agent Score and Agentic Directory](https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.22491.html) on June 10, 2026, at its annual Payments Forum, adding merchant website readiness assessment and two-way participant verification to its agentic commerce infrastructure. Agent Score, developed with New Generation, evaluates whether AI agents can navigate, understand, and complete transactions on a merchant's website. The Agentic Directory serves as a Visa-verified registry of legitimate agents and merchants, addressing the trust gap on both sides of the transaction. These tools mark Visa's shift from protocol-layer infrastructure to merchant onboarding and ecosystem trust, a necessary step as agentic commerce moves from pilot to production.

## What Visa Announced at the June 2026 Payments Forum

Visa's June 10 announcements centered on its **Intelligent Commerce platform**, a suite of AI, stablecoin, and token capabilities designed to support autonomous transactions. The two agentic commerce additions, [Agent Score and Agentic Directory](https://corporate.visa.com/en/sites/visa-perspectives/company-news/visa-payments-forum-showcases-intelligent-programmable-commerce.html), join Visa's existing Trusted Agent Protocol (TAP) and Agentic Ready sandbox program to form a layered infrastructure stack.

Visa also announced a strategic collaboration with OpenAI to enable secure payment processing within agentic commerce experiences, leveraging Visa's network, credentialing capabilities, and security infrastructure across OpenAI's ecosystem. The collaboration was described as a partnership to "facilitate secure payment processing," though specific integration details and timelines were not disclosed.

Beyond agentic commerce, Visa introduced a **Large Transaction Model**, an AI system trained on billions of transactions to enhance fraud detection while improving authorization rates and reducing false declines. Visa also disclosed that its stablecoin settlement activity had reached [an annualized run rate of approximately $7 billion as of March 2026](https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.22491.html), with more than 160 stablecoin-linked card programs live or in development globally.

## How Does Agent Score Evaluate Merchant Readiness?

Agent Score addresses a structural bottleneck: most merchant websites were built for human shoppers, not autonomous agents. A site that functions perfectly for a human navigating visually, reading natural language copy, and tolerating ambiguous labeling can be opaque to an agent trying to parse product attributes, confirm stock availability, or locate checkout fields programmatically.

Developed with **New Generation** (a partner Visa named but did not further describe), Agent Score evaluates whether AI agents can successfully navigate, understand, and complete transactions on a merchant's website. The tool is merchant-facing, positioning it as a diagnostic and preparation step before going live with agent-initiated payments. Visa has not disclosed the specific criteria Agent Score uses to assess readiness, whether it runs as an automated scan or a manual audit, or how merchants access the tool.

Agent Score is a readiness diagnostic, distinct from Visa's Trusted Agent Protocol (TAP), which provides cryptographic identity verification for agents at the protocol level. TAP answers "is this agent who it claims to be?" Agent Score answers "can an agent actually complete a transaction on this site if it tries?" The first verifies identity. The second assesses infrastructure compatibility.

For merchants evaluating whether to participate in agentic commerce, Agent Score offers a concrete starting point. Rather than guessing at technical requirements or waiting for failed transactions to surface gaps, merchants can run an assessment and identify specific structural issues (navigation, product data schema, checkout flow clarity) before opening their sites to agent traffic.

## What Is the Agentic Directory?

The Agentic Directory is a registry of agents and merchants that Visa has verified as legitimate participants in agentic commerce. The directory serves both sides of the transaction: merchants can identify which agents are trustworthy enough to transact on their sites, and agents can confirm they are interacting with legitimate merchants rather than spoofed or fraudulent endpoints.

The directory operates at the participant-registry level, pre-verifying that both agents and merchants meet Visa's legitimacy criteria before they enter the ecosystem. TAP, by contrast, handles cryptographic identity at the transaction level. The Agentic Directory is the whitelist of who is allowed to participate; TAP is the real-time proof-of-identity at the point of payment.

Visa has not disclosed the criteria it uses to verify participants for inclusion in the directory, the onboarding process for agents or merchants, or whether inclusion is free or carries a fee. The directory's scope (global vs regional, open vs invite-only) also remains unspecified.

The bidirectional trust model is significant. Earlier agent payment frameworks focused primarily on merchant-side verification: ensuring the merchant could trust the agent. The Agentic Directory explicitly addresses the reverse: agents need to trust that the endpoint they are paying is a legitimate merchant, not a phishing site or man-in-the-middle attack. As agents transact autonomously without human confirmation at each step, the cost of a spoofed merchant endpoint is higher than in traditional commerce, where a human would likely recognize a fraudulent site before entering payment details.

## How This Fits Into Visa's Broader Agentic Commerce Stack

Visa's agentic commerce infrastructure now comprises four distinct layers, each addressing a different part of the transaction and trust stack:

| Component | What It Does | Status |
|-----------|--------------|--------|
| **Trusted Agent Protocol (TAP)** | Cryptographic agent identity verification at the protocol level | [100+ partners enrolled, 30+ in sandbox, 20+ in production](https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.21961.html) (Q1 2026) |
| **Agentic Directory** | Registry of verified agents and merchants | Announced June 2026, rollout timeline not specified |
| **Agent Score** | Merchant website readiness assessment | Announced June 2026, developed with New Generation |
| **Agentic Ready Program** | Sandbox for testing agent-initiated payment flows | [Live UK/Europe with 20+ partners](https://investor.visa.com/news/news-details/2026/Visa-Announces-Global-Expansion-of-Agentic-Ready-Program/default.aspx), expanding to Asia Pacific/Latin America with 85+ partners targeted (April 2026) |
| **Stablecoin Settlement** | Agent-initiated stablecoin payments on VisaNet | [$7B annualized run rate](https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.22491.html) (March 2026), 160+ card programs |

TAP launched in October 2025 with [12 merchant and processor partners](https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.21961.html), including Adyen, Stripe, Fiserv, Shopify, and Worldpay. By Q1 2026, over 100 partners had enrolled, with more than 30 actively building in the sandbox and over 20 integrating TAP directly into production environments. Fiserv became the first major payments processor to adopt TAP at scale in January 2026, embedding TAP into its tokenization, authentication, and fraud-prevention pipelines so that any merchant on Fiserv processing inherits TAP-compliant agent payments without separate integration.

The Agentic Ready Program, which allows participants to test agent-initiated payments in controlled, real-world environments using live cards and real merchants, [expanded globally on April 29, 2026](https://investor.visa.com/news/news-details/2026/Visa-Announces-Global-Expansion-of-Agentic-Ready-Program/default.aspx). The program was already live with more than 20 partners in the UK and Europe and targeted 85+ partners across Asia Pacific and Latin America for rapid rollout.

Visa's stablecoin settlement layer underpins the payment side. As of March 2026, Visa had [moved billions of dollars in stablecoins across VisaNet](https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.22491.html), with an annualized run rate of approximately $7 billion. More than 160 stablecoin-linked card programs were live or in development globally, and Visa expanded its supported blockchains to nine networks in April 2026, adding Arc, Base, Canton, Polygon, and Tempo to its existing settlement infrastructure.

## Why a Readiness Score and Directory Matter Now

Visa's June 2026 announcements signal a phase shift from building protocol infrastructure to enabling merchant adoption. TAP and the stablecoin settlement layer were infrastructure plays, solving the identity and payment-rail problems at the transaction level. Agent Score and the Agentic Directory address the onboarding and trust barriers that prevent merchants from actually going live.

The merchant question is no longer "can agentic commerce work technically?" It is "is my site ready, and which agents should I allow?" Agent Score answers the first. The Agentic Directory answers the second. Without those two pieces, merchants face an uncertain adoption path: they can implement TAP and open their checkout to agents, but they have no systematic way to assess whether their site will actually function correctly or which agents to trust.

The directory also addresses a trust asymmetry that the protocol layer alone cannot solve. TAP verifies an agent's cryptographic identity, but it does not tell a merchant whether that agent behaves responsibly, respects rate limits, or operates within acceptable commercial norms. A verified identity is not the same as a trustworthy participant. The Agentic Directory, by pre-vetting participants on both sides, creates a curated ecosystem rather than an open one, trading openness for lower fraud and operational risk.

**For Visa, the directory positions the company as the coordinator of the agentic commerce ecosystem, not just the rails.** That is a strategic shift. Payment networks have historically been agnostic infrastructure: they process transactions but do not curate participants beyond basic compliance and fraud thresholds. A participant registry that Visa actively maintains and verifies moves the company into an ecosystem governance role, closer to how platforms like Shopify or Stripe operate than how traditional card networks have. Visa is no longer just providing the toll road. It is acting as the referee, deciding who is allowed to play.

The timing is consistent with where the broader agentic commerce stack is in 2026. Multiple protocols ([OpenAI and Stripe's Agentic Commerce Protocol](https://stripe.com/docs/agents), [Google's Universal Commerce Protocol](https://developers.google.com/universal-commerce), [Coinbase and Cloudflare's x402](https://x402.org/)) are live or in production pilots. The infrastructure exists. The adoption bottleneck is no longer technical possibility but merchant readiness and trust. Agent Score and the Agentic Directory are Visa's answer to that bottleneck, delivered at the moment when merchants are asking "how do we actually do this?" rather than "is this possible?"
`,
        faqs: [
            {
                question: "What is Visa's Agent Score?",
                answer: "Agent Score is a tool created by Visa and New Generation that evaluates whether a merchant's website is ready for AI agents to navigate, understand, and complete transactions. It assesses agentic commerce readiness before going live."
            },
            {
                question: "What is the Agentic Directory?",
                answer: "The Agentic Directory is a Visa-operated registry of verified agents and merchants. It allows merchants to identify trustworthy agents and agents to confirm they are interacting with legitimate merchants, reducing fraud and trust barriers."
            },
            {
                question: "When did Visa announce Agent Score and Agentic Directory?",
                answer: "Visa announced both tools on June 10, 2026, at its annual Payments Forum as part of its Intelligent Commerce platform updates."
            },
            {
                question: "How does Agent Score differ from Visa's Trusted Agent Protocol (TAP)?",
                answer: "TAP provides cryptographic identity verification for agents at the protocol level. Agent Score assesses whether a merchant's website structure allows agents to complete tasks successfully, which is a readiness diagnostic, not an identity layer."
            },
            {
                question: "Who can access the Agentic Directory?",
                answer: "The directory is open to agents and merchants that Visa has verified as legitimate participants in agentic commerce. Visa has not yet disclosed the verification criteria or onboarding process."
            },
            {
                question: "How many partners are involved in Visa's agentic commerce initiatives?",
                answer: "As of Q1 2026, over 100 partners were enrolled in TAP, with 30+ in sandbox testing and 20+ integrating in production. The Agentic Ready Program is live with 20+ partners in the UK and Europe, with 85+ partners targeted for Asia Pacific and Latin America expansion announced April 2026."
            },
            {
                question: "What role does New Generation play in Agent Score?",
                answer: "New Generation collaborated with Visa to develop Agent Score. The partnership focuses on merchant website readiness assessment for agentic commerce."
            }
        ]
    },
    {
        id: "45",
        slug: "cloudflare-monetization-gateway-lets-sites-charge-ai-agents",
        title: "Cloudflare's Monetization Gateway Lets Any Site Charge AI Agents to Crawl It",
        seoTitle: "Cloudflare Monetization Gateway: Charge AI Agents Via x402 Protocol",
        category: "Agentic Payments",
        categoryPage: "/agentic-payments",
        relatedSlugs: ["ghost-citations-cited-by-ai-but-not-named", "schema-markup-is-not-optional-the-aeo-technical-checklist", "ai-agents-hold-a-wallet-stripe-skills"],
        date: "2026-07-12T09:00:00Z",
        dateModified: "2026-07-12T09:00:00Z",
        author: "AIV Research Desk",
        readTime: "13 min read",
        image: "/images/insights/cloudflare-monetization-gateway.webp",
        imageAlt: "Close-up of network server equipment with blue lighting showing cables and connectors",
        excerpt: "Cloudflare's Gateway lets publishers charge AI agents per-access for pages, APIs, and MCP tools, settled in stablecoins via x402 in under one second.",
        reverifyTriggers: [
            "Monetization Gateway exits waitlist and reaches general availability",
            "Cloudflare discloses pricing structure for Monetization Gateway",
            "First named customer or case study announced for Monetization Gateway"
        ],
        content: `
Publishers can now charge AI agents for every page, dataset, API endpoint, or MCP tool call behind Cloudflare. On July 1, 2026, Cloudflare announced [Monetization Gateway](https://blog.cloudflare.com/monetization-gateway/), a system that lets site owners price their content per-access and bill AI agents at the point of request. Payments settle peer-to-peer in stablecoins, specifically **USDC** and **Open USD**, in under one second via the **x402 protocol**, and enforcement happens at Cloudflare's edge, not the origin server. The Gateway expands beyond the earlier Pay Per Crawl pilot, which targeted AI crawlers specifically, to charge any caller for any protected resource. The product launched in waitlist-only private beta.

The mechanics use HTTP 402 Payment Required, the status code that sat dormant for 30 years until machine-to-machine payments gave it a reason to exist. When a payment-gated resource is requested, the server responds with a 402 including pricing and payment instructions. The client pays and resubmits the request with cryptographic proof of payment. A facilitator verifies the transaction, the server delivers the resource, and settlement completes in stablecoins without requiring a traditional payment processor, bank account, or multi-day clearing window.

## Block, Allow Free, or Charge: The Decision Every Publisher Faces Now

Cloudflare is framing the Gateway around three choices for every protected resource: block access entirely, allow it for free, or charge per-access. This is the same decision AI crawlers forced publishers into a year ago, but the stakes have changed. According to [Cloudflare's own traffic analysis](https://blog.cloudflare.com/monetization-gateway/), AI crawlers already request content anywhere from a hundred to tens of thousands of times for every visitor they send back. That ratio means a publisher allowing free access is subsidising extraction at scale, often returning far less traffic than they give up in training data and context.

The traffic imbalance is not new, but the infrastructure to charge for it is. Until now, publishers blocking AI crawlers via robots.txt or IP blocks had no monetisation alternative beyond licensing deals with individual AI platforms, which favour large publishers with legal teams and leave smaller ones choosing between free and blocked. Cloudflare's Gateway is positioning itself as the third path: allow access, but charge for it at the transaction level rather than the contract level.

The timing is deliberate. [Cloudflare announced on July 1, 2026](https://www.cloudflare.com/press/press-releases/2026/cloudflare-allows-the-agentic-internet-to-flourish-with-a-simple-philosophy-your-content-your-rules/) that starting September 15, 2026, its default settings will block mixed-use crawlers from ad-supported pages unless the AI company separates web-search crawlers from AI-training and agent crawlers. The Gateway is the monetisation option that replaces the block, not an academic experiment. Publishers have until mid-September to decide which path they are taking for each type of caller. That decision, however, depends entirely on Cloudflare's ability to accurately fingerprint AI traffic versus human browsers. The Gateway's enforcement rests on bot-detection heuristics, Turnstile challenges, and behavioral analysis. If an agent routes through residential proxies and mimics human browser behavior convincingly, the entire payment-gating premise fails. Cloudflare has not disclosed the false-negative rate for its AI traffic classification, which is the metric that determines whether the Gateway gates revenue or leaks it.

## How Monetization Gateway Works at the Edge

The Gateway operates as a control plane above the origin. Publishers define payment policies via Cloudflare's dashboard, API, or Terraform, using the same rule-based expressions already deployed for WAF and rate-limiting. Policies can target specific REST verbs, routes, authentication states, or caller types, so a site can charge agents for API access while leaving static pages free, or price MCP tool calls differently from web pages.

Critically, payment verification happens at Cloudflare's edge, across its 330-plus city global network, not at the publisher's origin server. The origin never sees unpaid requests, which offloads the payment-enforcement logic and the traffic load from rejected requests. A site experiencing tens of thousands of agent requests a day does not process tens of thousands of 402 responses and payment verifications on its own stack; Cloudflare handles the rejection, the verification, and the retry. Once payment clears, however, the origin still processes the compute for dynamic APIs, database queries, and MCP tool execution. The Gateway eliminates unpaid traffic, not all traffic.

The payment rail underneath is the [x402 protocol](https://www.linuxfoundation.org/press/linux-foundation-is-launching-the-x402-foundation-and-welcoming-the-contribution-of-the-x402-protocol), contributed by Coinbase to the Linux Foundation in April 2026 and now governed by the x402 Foundation, whose membership includes AWS, Adyen, American Express, Circle, Fiserv, Google, Mastercard, Microsoft, Shopify, Stripe, and Visa. The protocol is designed for machine-to-machine payments and settles in stablecoins rather than traditional fiat rails, which removes currency conversion delays and geographic settlement friction. A request from an agent based in one country to a publisher based in another settles in USDC in under a second, not the 3-5 business days typical of cross-border fiat transfers. That sub-second settlement, however, adds latency at the network layer: for agents executing multi-step reasoning or real-time tool calls, a one-second payment round-trip per request is measurable friction, which is why some implementations may shift toward pre-funded agent wallets rather than pay-per-request settlement.

## What Can Be Monetized, and at What Price

The Gateway supports usage-based pricing on a per-request basis. Cloudflare's announcement cited example price points: a few cents per web search API call, $0.001 base fee plus $0.01 per megabyte for file uploads, and $0.99 per resolved support escalation. These are illustrative, not prescribed. Publishers set their own pricing per resource, and pricing can vary by endpoint, caller type, or usage tier.

The scope of monetizable resources is broad: web pages, datasets, REST APIs, GraphQL endpoints, MCP tool calls, and any other content served through Cloudflare. The inclusion of **MCP tool calls** is structurally significant. The [Model Context Protocol](https://modelcontextprotocol.io/introduction) is Anthropic's open standard for connecting AI assistants to data sources and tools, and it is increasingly the surface through which agents access structured data and trigger actions rather than scraping HTML. Cloudflare's Gateway is billing at that layer, not just at the page-scrape layer where traditional crawlers operate. This positions the Gateway as infrastructure for the agentic web, not just a defense against it.

## From Pay Per Crawl to Monetization Gateway: The Expansion

Monetization Gateway builds directly on Cloudflare's [Pay Per Crawl pilot](https://blog.cloudflare.com/introducing-pay-per-crawl/), which launched in private beta on July 1, 2025. Pay Per Crawl let site owners charge AI crawlers specifically, on a per-request basis, for scraping access. The product was narrowly scoped to crawlers and explicitly positioned as an experiment in content monetisation after hundreds of conversations with news organisations, publishers, and social platforms that wanted a middle path between block and allow-free.

The Gateway retains the same payment mechanics but removes the crawler-only constraint. Any caller, AI agent or otherwise, can be charged for any resource. The practical expansion is APIs, datasets, and MCP tools, not just pages crawled for training. The strategic expansion is positioning Cloudflare as the monetisation layer for the entire agentic web, not just a toll booth for LLM trainers.

The market validated the direction quickly. When Pay Per Crawl went live on July 1, 2025, [Cloudflare's stock rose 7.5% in a single day](https://www.niemanlab.org/2025/07/cloudflare-will-block-ai-scraping-by-default-and-launches-new-pay-per-crawl-marketplace/), from $171.97 to $184.95, suggesting investors read the product as opening a new revenue stream, not a PR stunt. The Monetization Gateway announcement a year later confirms that read. Cloudflare is industrialising the capability, not iterating a feature.

## The x402 Protocol and Foundation Context

Cloudflare's Gateway is one implementation surface of a broader protocol infrastructure. The x402 Foundation, hosted by the Linux Foundation since April 2, 2026, governs the [x402 protocol](https://www.linuxfoundation.org/x402foundation) as a neutral, open standard for internet-native payments purpose-built for automated, machine-to-machine transactions. The protocol was contributed by Coinbase and is now maintained by a 22-member coalition spanning payment networks, cloud infrastructure providers, AI platforms, and commerce platforms.

Foundation membership includes [Adyen, AWS, American Express, Base, Circle, Fiserv Merchant Solutions, Google, KakaoPay, Mastercard, Microsoft, Polygon Labs, PPRO, Shopify, Solana Foundation, Stripe, thirdweb, and Visa](https://www.linuxfoundation.org/press/linux-foundation-is-launching-the-x402-foundation-and-welcoming-the-contribution-of-the-x402-protocol), among others. Cloudflare's participation in the foundation positions the Monetization Gateway as protocol-aligned infrastructure, not a proprietary payment rail that locks publishers into a single vendor's ecosystem. A publisher routing payments through Cloudflare today should, in principle, be able to migrate to another x402-compatible gateway without rewriting payment logic, though real portability depends on implementation details Cloudflare has not yet disclosed.

The protocol's scope extends beyond content access. It is designed for any HTTP-mediated transaction where a machine needs to pay another machine: API calls, computational tasks, data queries, or autonomous agent purchases. Cloudflare's Gateway is applying it to the specific problem of publisher monetisation, but the underlying rail is positioned to support agent-to-agent commerce more broadly. That distinction matters because the Gateway's long-term addressable market is not just publishers defending content, it is any service or data provider an AI agent might call.

## Competitive Context: AWS Also Launched AI Traffic Monetization

Cloudflare is not the only infrastructure provider moving into this space. [AWS announced in June 2026](https://aws.amazon.com/blogs/aws/aws-waf-adds-ai-traffic-monetization-capability-to-help-content-owners-charge-ai-bots-for-content-access/) that AWS WAF, its web application firewall, added AI traffic monetization as a new Bot Control capability. Like Cloudflare's Gateway, AWS's solution lets content providers and publishers price, meter, and collect payment from AI bots and agents accessing their content and APIs. The timing, within weeks of Cloudflare's Gateway waitlist launch, suggests both vendors see the same demand signal and are racing to own the monetisation layer.

The difference is positioning. AWS WAF's Bot Control frames the capability as an extension of existing firewall and rate-limiting tooling, targeting publishers already running infrastructure on AWS. Cloudflare's Gateway is pitched as a standalone monetization control plane for any site behind Cloudflare, regardless of where the origin is hosted. Both use HTTP 402 and both settle payments electronically, but AWS has not publicly committed to the x402 protocol specifically, leaving the interoperability question open.

For publishers, the competitive dynamic is clarifying a market. When two of the largest edge-infrastructure providers launch AI monetization products in the same quarter, it signals that charging agents for access is moving from a niche experiment to an expected capability. The question is shifting from whether to monetise to which provider's implementation to use, and what lock-in or portability trade-offs each imposes.

## Why This Intersects with AEO, Not Just Payments

At first read, Cloudflare's Monetization Gateway is a payments product. The deeper read is that it forces publishers to reconsider the entire value chain between content creation and AI-mediated discovery. A publisher charging agents for access is, by definition, allowing that access rather than blocking it. That decision changes the publisher's AEO strategy, because optimisation for AI discovery only makes commercial sense when discovery produces a measurable return.

The ghost citation problem, [quantified in June 2026](https://www.semrush.com/blog/the-ghost-citations-study/) by Semrush and Kevin Indig, showed that 74.9% of brand appearances in AI answers included a citation but only 38.3% included an actual brand mention. In other words, the majority of the time an AI engine uses a publisher's content, it cites the page as a source but never names the publisher in the answer shown to the user. A publisher allowing free access to agents is funding that extraction with no guarantee of attribution, traffic, or revenue.

The Gateway changes the calculus. If an agent is paying per-access, the citation-without-mention dynamic becomes a neutral transaction rather than value extraction. The publisher is compensated for the source use even when the brand is not named. Optimising for citation rate, not just mention rate, becomes commercially rational again, because citations now generate revenue rather than representing unpaid research that sells a competitor. That is the structural link between the Monetization Gateway and AEO: the payment layer turns ghost citations from a loss into a line item.

Conversely, a publisher blocking agents to avoid ghost citations is also blocking the payment stream the Gateway would deliver. The choice is not block-versus-charge in isolation, it is block-versus-charge within the broader question of whether AI-mediated traffic is a distribution channel or a liability. Cloudflare is betting that enough publishers will answer "distribution channel, as long as I get paid per-access," and the Gateway is the infrastructure for that bet.

## What Happens to the Content Licensing Deals

The Monetization Gateway does not replace licensing agreements between publishers and AI platforms, it competes with them at a different price point and administrative layer. Over the past year, [more than 50 major content licensing agreements have been signed](https://www.aiocopilot.com/blog/ai-crawler-control-pay-per-crawl-2026) between publishers and AI platforms for training-data access, often structured as large upfront or ongoing payments in exchange for broad crawling rights. These deals favour large publishers who can negotiate directly with OpenAI, Anthropic, Google, and similar platforms, and who have legal and commercial teams to manage multi-million-dollar contracts.

The Gateway offers a different model: per-transaction micropayments, billed automatically via x402 at the edge, with no contract negotiation required. A small publisher without leverage to negotiate a licensing deal can still monetise access by setting a per-page or per-API-call price and letting the Gateway enforce it. The trade-off is unit economics. A licensing deal pays a lump sum or recurring fee for bulk access. A per-transaction model pays pennies or cents per request, which only adds up to meaningful revenue at scale.

For large publishers, the two models are not mutually exclusive. A publisher could sign a licensing deal with OpenAI for training access and simultaneously use the Gateway to charge other agents and platforms that have not licensed the content. The Gateway's rule-based pricing lets publishers differentiate: licensed partners pass through for free or at a discounted rate, unlicensed agents pay full per-access pricing. That tiering requires identifying the caller reliably, which Cloudflare's rule engine supports through authentication tokens, IP ranges, or user-agent headers, though the real-world accuracy of agent identification at scale is unproven in production.

The strategic question for publishers is whether the licensing-deal model survives widespread adoption of per-transaction charging. If every major publisher gates content behind a per-access payment via Cloudflare or AWS, AI platforms may find it cheaper to pay per-request than to negotiate licensing deals, because per-request charges only accrue on content actually used rather than on a blanket license. Alternatively, platforms may use licensing deals to bypass per-request charges entirely, positioning licensing as the cheaper path to bulk access. The answer depends on usage volume, per-transaction pricing, and the AI platforms' willingness to route payment through decentralised rails rather than bilateral contracts they control.

## The Unanswered Pricing and Portability Questions

Cloudflare's July 1 announcement opened a waitlist but disclosed no Gateway pricing tier, per-transaction fee, revenue-share percentage, or general-availability date. Without those numbers, a publisher cannot model whether charging agents would generate net-positive revenue or simply shift the cost from free access to Gateway fees that exceed the per-access income. Joining the waitlist signals interest but locks in nothing, because the terms are not yet public.

The second gap is portability. Cloudflare states the Gateway uses the x402 open protocol, which implies a publisher could theoretically migrate to another x402-compatible gateway without rewriting payment logic. But Cloudflare has not disclosed whether its implementation ties publishers into Cloudflare-specific rule formats, pricing APIs, or reporting dashboards that would make migration costly in practice. The protocol is open; whether Cloudflare's implementation is remains unknown.

## What This Means for AI Agents

The Monetization Gateway shifts the cost structure for any AI agent that scrapes, queries, or calls external data at scale. An agent that previously accessed publisher content for free now faces a per-request charge, settled in stablecoins, for every gated page, dataset, or API endpoint it touches. That cost is either absorbed by the agent's operator, passed through to the end user, or factored into the agent's task-selection logic as a weighted trade-off between cost and information value.

The result is economic routing: agents optimise not just for answer quality but for cost-per-query, favouring free or low-cost sources over expensive ones when the marginal information gain does not justify the price. This is the same logic that shaped web scraping when sites began blocking scrapers via technical controls, and it will reshape agentic data acquisition as payment gating becomes widespread. The agents that win are those whose operators pre-negotiate access, use cached data to avoid repeat charges, or architect around public and permissively licensed sources rather than paying per-access at runtime.

For the AI platforms themselves, Cloudflare's Gateway is both an operating-cost increase and a strategic forcing function. A platform whose agents rely on real-time web data now faces a choice: pay per-access via x402, negotiate licensing deals to bypass per-access charges, or build entirely on data sources that remain free. The first option scales cost with usage. The second option scales legal and commercial overhead. The third option constrains answer quality to whatever free sources remain. None of these is a neutral outcome, and all of them reshape the economics of agentic search and reasoning.

## The Block-Charge-Allow Map Is Redrawn

Cloudflare's Monetization Gateway does not invent the block-charge-allow decision, it industrialises the charge path. Publishers have always had the option to block AI agents via robots.txt, rate-limit them via CDN rules, or allow them freely in exchange for hoped-for attribution and traffic. What they did not have until now was infrastructure-layer support for per-access charging, settled in real time without negotiating a contract.

The Gateway fills that gap, and in doing so it shifts the cost-benefit calculation. A publisher that blocked AI crawlers because free access felt like exploitation now has a third option that preserves access while capturing revenue. A publisher that allowed free access because the administrative overhead of licensing deals was prohibitive now has a per-transaction monetisation path with no contract to negotiate.

The broader pattern is clear regardless of Cloudflare's specific terms. The internet is transitioning from a contract-based legal web, where access rights are negotiated bilaterally between platforms and publishers, to a transaction-based machine web, where every request carries a price and settlement happens peer-to-peer in stablecoins. Payment-gated content is moving from a niche experiment to expected infrastructure. Publishers who treat the shift as optional risk being left with the least valuable position: blocking agents entirely while competitors monetise access, or allowing free access while competitors charge. The Monetization Gateway, and the competitive products following it, are redrawing the map. Where publishers land on it is now an active decision, not an inherited default.
`,
        faqs: [
            {
                question: "What is Cloudflare's Monetization Gateway?",
                answer: "Cloudflare's Monetization Gateway, announced July 1, 2026, lets site owners charge AI agents and other callers for access to web pages, datasets, APIs, and MCP tools on a per-request basis. Payments settle peer-to-peer in stablecoins (USDC, Open USD) via the x402 protocol in under one second, with enforcement and verification handled at Cloudflare's edge rather than the origin server."
            },
            {
                question: "How does the Monetization Gateway use the x402 protocol?",
                answer: "The Gateway uses HTTP 402 Payment Required status codes and the x402 open protocol to bill callers at the point of request. When a gated resource is accessed, the server responds with a 402 including pricing and payment instructions. The caller pays in stablecoins, resubmits the request with cryptographic proof of payment, a facilitator verifies the transaction, and the server delivers the resource, all settled peer-to-peer without traditional payment processors."
            },
            {
                question: "What types of content can publishers monetize through the Gateway?",
                answer: "Publishers can charge per-access for web pages, datasets, REST APIs, GraphQL endpoints, MCP tool calls, file uploads, and any other resource served through Cloudflare. Pricing is usage-based and per-request, set by the publisher per resource, and can vary by endpoint, caller type, or usage tier."
            },
            {
                question: "How is Monetization Gateway different from Pay Per Crawl?",
                answer: "Pay Per Crawl, launched in private beta July 1, 2025, was narrowly scoped to charging AI crawlers for scraping access. Monetization Gateway expands the same payment mechanics to any caller and any resource, including APIs, datasets, and MCP tools, not just pages crawled for training. It positions Cloudflare as the monetization layer for the entire agentic web, not just a toll booth for LLM trainers."
            },
            {
                question: "Has Cloudflare disclosed pricing for the Monetization Gateway?",
                answer: "No. Cloudflare opened a waitlist on July 1, 2026, but has not disclosed platform pricing, per-transaction fees, revenue-share terms, or general-availability timing. Example content pricing points were cited (a few cents per API call, $0.001 plus $0.01/MB for uploads), but those are illustrative of what publishers might charge, not what Cloudflare charges publishers to use the Gateway."
            },
            {
                question: "Does this replace licensing deals between publishers and AI platforms?",
                answer: "No, it competes with them at a different layer. Licensing deals pay lump sums or recurring fees for bulk access and favour large publishers with legal teams. The Gateway offers per-transaction micropayments billed automatically at the edge with no contract negotiation required. Large publishers can run both: licensing deals for specific platforms, and per-access charges via the Gateway for everyone else."
            },
            {
                question: "Is AWS offering a similar product?",
                answer: "Yes. AWS announced in June 2026 that AWS WAF added AI traffic monetization as a Bot Control capability, letting publishers price, meter, and collect payment from AI bots and agents. The timing, within weeks of Cloudflare's Gateway waitlist launch, signals both vendors see the same market demand and are competing to own the monetization layer for AI traffic."
            }
        ]
    },
    {
        id: "46",
        slug: "google-business-agent-for-leads-search-ads-ai-conversations",
        title: "Google's Business Agent for Leads Turns Search Ads Into AI Conversations",
        category: "Agentic Marketing",
        categoryPage: "/agentic-marketing",
        relatedSlugs: ["salesforce-agentic-marketing-buys-contentful", "ai-agents-hold-a-wallet-stripe-skills", "brand-authority-signals-ai-agents-actually-trust"],
        date: "2026-07-12T08:00:00Z",
        dateModified: "2026-07-12T08:00:00Z",
        author: "AIV Research Desk",
        seoTitle: "Google Business Agent for Leads Turns Search Ads Into AI Conversations",
        readTime: "11 min read",
        image: "/images/insights/google-business-agent-for-leads-search-ads-ai-conversations.webp",
        imageAlt: "Modern office setting with digital advertising interface",
        excerpt: "Google's Business Agent for Leads replaces static lead forms with Gemini-powered conversations inside Search ads, capturing richer intent signals and qualifying prospects in real time.",
        reverifyTriggers: [
            "Business Agent for Leads exits beta and reaches GA",
            "Google expands Business Agent availability beyond US",
            "Google announces pricing model for Business Agent for Leads"
        ],
        content: `
Google's **Business Agent for Leads**, announced at Google Marketing Live on May 20, 2026, replaces the static lead form inside Search ads with a Gemini-powered chat agent that answers prospect questions in real time using the advertiser's website content. Instead of clicking through to a landing page and filling out a form, prospects engage in a conversation directly within the ad, and the system submits a pre-filled lead form only when the exchange indicates genuine intent. The format launched in [open beta for US advertisers](https://business.google.com/us/accelerate/announcements/business-agent-for-leads/) in automotive, education, and real estate verticals, running exclusively through AI Max for Search or Performance Max campaigns.

## What Google Announced at Marketing Live 2026

Google held its annual [Marketing Live event](https://www.googlemarketinglive.com/digital) on May 20, 2026, as a free virtual gathering focused on turning the company's "Gemini advantage" into practical advertising tools. The keynote introduced what Google called a [new generation of ads for the AI era of Search](https://blog.google/products/ads-commerce/google-marketing-live-search-ads/), a suite of conversational, contextual ad formats designed to make advertising feel less like interruption and more like assistance.

Business Agent for Leads was one of four formats announced:

* **Conversational Discovery ads**, which answer a person's specific question directly inside AI Mode using Gemini-generated creative tailored to the query
* **Highlighted Answers**, which surface relevant ads as recommendations when AI Mode generates a list (such as language apps for an upcoming trip)
* **AI-powered Shopping ads**, expected to roll out later in 2026 for US advertisers
* **Business Agent for Leads**, the B2B and lead-generation pillar of this push

## How Business Agent for Leads Works

The format replaces the traditional lead form with a chat interface. When a prospect clicks a Search ad, they see a "Chat" button instead of a form. Clicking it opens a conversation window where the prospect can ask questions about the product, service, pricing, availability, or process. The agent answers in real time, drawing responses from the advertiser's website content.

The prospect never visits the landing page during this exchange. The conversation happens inside the ad unit. Once the dialogue signals real buying intent (the prospect has asked meaningful questions, received answers, and expressed interest), the system pre-fills a lead form with the contact information it has captured and submits it to the advertiser.

The advertiser receives not just a name, email, and phone number, but the **conversational context**: which questions the prospect asked, what concerns they raised, what priorities they expressed, and which features or details mattered most to them. This gives sales teams richer qualification data than a traditional form submission, where the only signal is that the prospect filled out fields.

| Element | Traditional Lead Form | Business Agent for Leads |
|---------|----------------------|--------------------------|
| **User Action** | Click ad, land on page, fill form | Click "Chat", ask questions in ad |
| **Content Source** | Static landing page copy | Gemini grounded in advertiser's website |
| **Lead Qualification** | Manual (by sales team after submission) | Automated (via conversational intent signals) |
| **Available Hours** | Landing page 24/7, sales follow-up during business hours | Conversation 24/7, pre-qualified handoff to sales |
| **Data Captured** | Name, email, phone | Same plus questions asked, concerns raised, buying signals |

The advertiser does not build the agent from scratch. Google's system crawls the advertiser's website, ingests the content, and uses it to ground Gemini's responses. The advertiser's optimization task is not prompt engineering or agent design, but ensuring their website content is comprehensive, accurate, and structured in a way Gemini can parse and retrieve.

## Why This Matters for B2B Lead Generation

Business Agent for Leads shifts lead generation from a capture mechanism to a qualification mechanism. Traditional lead forms optimize for volume: the fewer fields, the higher the conversion rate, but the lower the qualification signal. Advertisers trade form length for submission rate, then rely on sales teams to qualify leads manually after the fact.

Business Agent inverts this. The conversation itself is the qualification. A prospect who asks five questions about implementation timelines, integration requirements, and pricing tiers has demonstrated far more intent than a prospect who filled out three fields. The sales team receives fewer leads, but each lead arrives with a transcript of what mattered to the prospect.

This also enables a 24/7 sales presence without staffing cost. A prospect researching universities at 11 PM on a Saturday can ask questions and receive answers immediately, rather than submitting a form and waiting until Monday for a response. The lag between ad click and sales contact, which traditionally causes drop-off, is eliminated.

The format raises the intent threshold. Only prospects who engage meaningfully submit. Tire-kickers who would have filled out a form to download a PDF but had no buying intent are filtered out at the conversation stage, because the agent does not pre-fill and submit a form unless the dialogue signals genuine interest.

## Current Availability and Eligibility

Business Agent for Leads is available in **open beta for US advertisers only** as of May 2026. Google tested the format first in three verticals: **automotive, education, and real estate**. The company has indicated that **B2B SaaS, services, and manufacturing** categories will follow as the beta expands, but no timeline for international rollout has been announced.

Eligibility is limited to **AI Max for Search** or **Performance Max campaigns with text customization**. Standard Search campaigns, Display campaigns, and Video campaigns do not qualify. This means the cost of admission is running Google's AI-first campaign types. Advertisers who prefer manual bidding and traditional Search campaigns cannot access the format.

Google has not publicly disclosed **pricing** for Business Agent for Leads itself. The format operates within the bidding and budget models of AI Max and Performance Max, but there is no published cost-per-lead benchmark or premium fee structure specific to the conversational agent feature.

## The Broader Context: Google's Agentic Advertising Push

Business Agent for Leads is not a standalone product. It is part of a broader shift toward what Google calls the "AI era of Search," where advertising becomes conversational, contextual, and agent-mediated.

**Conversational Discovery ads** answer specific questions inside AI Mode. A user searching for ways to make their home smell like a spa might see a tailored ad highlighting relevant product features, generated by Gemini in response to the query. The ad is not a pre-written creative unit; it is a real-time response shaped by the user's intent.

**Highlighted Answers** surface ads as recommendations when AI Mode generates a list. If a user asks for the best language apps for an upcoming trip, relevant, high-quality ads can appear on that list as Highlighted Answers, positioned as recommendations rather than interruptions.

**AI-powered Shopping ads**, expected to roll out later in 2026, will bring similar conversational mechanics to product discovery. The details have not been fully disclosed, but the pattern is consistent: ads that respond to context rather than simply occupying inventory.

## The Brand Safety Question: What Happens When the Agent Gets It Wrong?

Business Agent for Leads hands front-line sales conversations to an LLM. This raises a question Google's announcement materials do not address: what happens when Gemini hallucinates a feature, quotes incorrect pricing, or promises a delivery timeline the advertiser cannot meet?

Traditional lead forms carry no such risk. A prospect fills out fields, submits, and the sales team follows up with accurate information. Business Agent for Leads inserts an autonomous agent between the prospect and the sales team, and that agent is making factual claims about the advertiser's product or service in real time, grounded in website content it crawled and interpreted.

If the agent tells a prospect a software integrates with Salesforce when it does not, or quotes a price that is no longer current, or states a feature is available when it is still in development, the advertiser owns that misrepresentation. The prospect acted on information the advertiser's ad provided. Google has not publicly disclosed liability frameworks, hallucination rates, or advertiser controls for correcting or overriding agent responses.

The format works only if the advertiser's website content is accurate, comprehensive, and unambiguous. Vague marketing copy, outdated pricing pages, or incomplete product documentation will cause the agent to fail or, worse, to confidently state incorrect information. Advertisers running Business Agent for Leads are effectively trusting Gemini to represent their brand accurately based on a crawl of their site. That is a higher-stakes dependency than a static lead form.

## What This Signals About Lead Gen's Future

Business Agent for Leads reveals where lead generation is headed. Static forms are being replaced by conversational qualification. The landing page, long the centerpiece of lead-gen optimization, becomes optional. During the initial conversation, the prospect never visits it. The agent answers questions using content drawn from the advertiser's website, but the prospect does not navigate to the site until after the conversation, if at all.

This changes the optimization surface. Most lead-gen advice focuses on landing page design: headline clarity, form field reduction, trust signals, call-to-action placement. Business Agent for Leads skips the landing page entirely during qualification. The new optimization task is ensuring the website content Gemini uses to answer questions is comprehensive, accurate, and accessible. If the agent cannot answer a prospect's question because the website lacks that information, the conversation stalls.

The **lead quality metric** shifts from "form completed" to "intent demonstrated through dialogue." A prospect who submits a form has signaled interest. A prospect who asks five questions, receives answers, and then provides contact information has signaled intent backed by understanding. Sales teams will prioritize the latter.

**First-party data capture** expands beyond contact information to include conversational signals. What did the prospect ask about? Which objections did they raise? Which features mattered most? Which details did they ask to clarify? This data informs not just the sales follow-up but product positioning, messaging refinement, and content strategy.

The format also creates a **participation barrier**. Advertisers who cannot or will not run AI Max for Search or Performance Max are locked out. Google is using access to new ad formats as leverage to push advertisers toward its AI-first campaign types. Advertisers who prefer manual control or who distrust automated bidding lose access to the conversational lead-gen format entirely.

Finally, the format assumes the advertiser's website content is comprehensive and machine-readable. If the site is thin, outdated, or structured in a way Gemini cannot parse, the agent will fail to answer questions, and the format will underperform. This rewards advertisers who have invested in content depth and penalizes those who rely on minimal landing pages optimized purely for conversion.

## How Marketers Should Prepare

Business Agent for Leads is in open beta, limited to US advertisers in select verticals, with no confirmed timeline for general availability or international rollout. But the direction is clear: conversational qualification is replacing static forms, and the optimization surface is shifting from landing page design to website content depth.

Marketers who want to prepare should focus on three areas:

**Audit website content for completeness and accuracy.** The agent's answers are only as good as the content it can retrieve. Pricing pages, product specifications, integration details, implementation timelines, support terms, and edge-case FAQs must be published, current, and unambiguous. Vague marketing copy or incomplete documentation will cause the agent to fail or hallucinate.

**Prioritize structured, machine-readable content.** While Google has not disclosed whether Business Agent for Leads uses schema markup or specific HTML structure to retrieve content, the general pattern across Gemini-powered features favors well-structured, semantically clear HTML over unstructured PDFs or image-based content. Migrating key information from PDFs into HTML, building out FAQ pages with explicit question-and-answer pairs, and ensuring product data is tabular and machine-parsable will improve retrieval quality.

**Test AI-first campaign types now.** Access to Business Agent for Leads requires running AI Max for Search or Performance Max. Advertisers who have never run these campaign types, or who distrust automated bidding, will face a learning curve. Testing these formats now, even for a small budget, builds familiarity with how they work and whether they deliver acceptable performance before the conversational format expands.
`,
        faqs: [
            {
                question: "What is Google's Business Agent for Leads?",
                answer: "Business Agent for Leads is a lead generation ad format announced by Google at Marketing Live 2026 that replaces the traditional static form with a Gemini-powered chat agent. Prospects ask questions directly inside the Search ad, the agent answers using the advertiser's website content, and a pre-filled lead form is submitted only when the conversation indicates real buying intent."
            },
            {
                question: "Which advertisers can use Business Agent for Leads?",
                answer: "The format is currently available in open beta for US advertisers in automotive, education, and real estate verticals, with B2B SaaS, services, and manufacturing expected as the beta expands. It requires running AI Max for Search or Performance Max campaigns; Standard Search, Display, and Video campaigns are not eligible."
            },
            {
                question: "How does Business Agent for Leads qualify leads?",
                answer: "The agent captures not just contact information but the questions, concerns, priorities, and buying signals that surfaced during the conversation. This gives sales teams richer context than a traditional form submission, allowing them to follow up with leads who have already demonstrated intent through dialogue."
            },
            {
                question: "Does Business Agent for Leads replace landing pages?",
                answer: "During the initial conversation, the prospect never visits the landing page. The agent answers questions using content drawn from the advertiser's website. Landing pages remain relevant for prospects who want to explore further after the conversation, but the qualification step now happens inside the ad."
            },
            {
                question: "What happens if the agent cannot answer a question?",
                answer: "Google has not publicly disclosed the fallback behavior when the agent lacks sufficient website content to answer a question. Industry coverage suggests the format is designed to handle questions within the scope of the advertiser's existing site content, but edge-case handling details are not yet confirmed."
            },
            {
                question: "Is Business Agent for Leads available outside the United States?",
                answer: "No. As of the May 2026 launch, the format is available only to US advertisers in open beta. Google has not announced a timeline for international expansion."
            },
            {
                question: "How much does Business Agent for Leads cost?",
                answer: "Google has not publicly disclosed specific pricing for the format. Access requires running AI Max for Search or Performance Max campaigns, which have their own bidding and budget models within Google Ads."
            }
        ]
    },
    {
        id: "47",
        slug: "fox-advertising-agentic-platform-linear-tv",
        title: "FOX Advertising Launches Industry's First End-to-End Agentic Advertising Platform",
        seoTitle: "FOX Advertising Launches Industry's First End-to-End Agentic Advertising Platform in 2026",
        category: "Agentic Marketing",
        categoryPage: "/agentic-marketing",
        relatedSlugs: ["what-agentic-payments-are-why-every-commerce-platform-building-one", "salesforce-bets-on-both-agentic-commerce-protocols"],
        date: "2026-07-12T10:00:00Z",
        dateModified: "2026-07-12T10:00:00Z",
        author: "AIV Research Desk",
        readTime: "9 min read",
        image: "/images/insights/fox-advertising-agentic-platform-linear-tv.webp",
        imageAlt: "Dark broadcast control room with illuminated monitoring screens and automated systems",
        excerpt: "FOX Advertising launched the TV industry's first end-to-end agentic advertising platform on June 17, 2026. The system automates audience planning, media transactions, and activation through autonomous AI agents.",
        reverifyTriggers: [
            "Platform exits pilot phase and reaches general availability",
            "FOX releases transaction volume or performance statistics",
            "Additional major agency/activation partners announced beyond launch group"
        ],
        content: `
FOX Advertising launched the TV industry's first end-to-end agentic advertising platform on June 17, 2026, powered by [FOX AdStudio](https://www.foxcorporation.com/news/corp-press-releases/2026/fox-advertising-to-launch-industrys-first-end-to-end-agentic-advertising-platform-powered-by-fox-adstudio/). The system automates audience planning, media transactions, and campaign activation through autonomous AI agents that operate across both linear and digital inventory, replacing manual workflows that traditionally required hundreds of phone calls, faxes, and spreadsheets. The announcement positions FOX as the first major broadcaster to ship a complete agentic advertising stack from planning through execution.

## What FOX Advertising Actually Built

FOX AdStudio, the foundation of the agentic platform, launched on [April 23, 2026](https://www.foxcorporation.com/news/corp-press-releases/2026/fox-advertising-launches-fox-adstudio-unifying-audience-intelligence-across-its-premium-portfolio/) as a unified data and technology platform integrating audience planning, digital activation, and outcome measurement. The system leverages AI to analyze content in real time and identify optimal ad placement moments, while advanced machine learning identifies the engagement signals most predictive of audience response. The platform consolidates data from over 20 measurement providers including the [JIC-certified currency-grade measurement firms VideoAmp, iSpot, and Comscore](https://www.adexchanger.com/measurement/the-jic-certifies-comscore-and-videoamp-as-national-tv-currencies/) and tracks audience activity across the entire FOX portfolio, including Tubi's streaming inventory.

Two months later, FOX announced the agentic layer built on top of that infrastructure. The June 17 update transforms FOX AdStudio into what the company describes as a "secure, AI-powered system for advertising, embedding agents across audience planning, media transactions and activation." **Buy-side agents** and **sell-side agents** now operate autonomously within the platform, executing tasks like accessing audience segments, creating media buys, and activating campaigns across FOX's linear and digital inventory without requiring human approval at each step.

| **Workflow Stage** | **Capabilities** | **Automation Level** |
|--------------------|------------------|----------------------|
| **Audience Planning** | Real-time content analysis, engagement signal identification, cross-portfolio audience tracking | Agent discovers and defines high-value audiences using real engagement data |
| **Media Transactions** | Agent-to-agent negotiation, automated order creation, buy/sell workflows across linear and digital | Autonomous buy-side and sell-side agents execute transactions within predefined parameters |
| **Campaign Activation** | Cross-inventory activation (FOX + Tubi), real-time optimization, outcome measurement | Agent activates and optimizes campaigns across 20+ measurement providers |

The system does not replace human decision-making entirely. Advertisers and agencies still set strategy, budgets, and guardrails. The agents operate within those boundaries, automating the execution layer rather than the strategic layer.

## Why Agentic Advertising Matters in Linear TV

**Agentic advertising** is advertising operated by [autonomous AI agents](https://adadvisor.ai/blog/what-is-agentic-advertising) that continuously observe a live ad account, make decisions, and take actions toward a goal while humans set strategy, budget, and guardrails. Unlike traditional automation, which fires pre-set rules, agentic AI adapts to changing conditions, evaluates options, and acts autonomously. The distinction matters most in environments where manual processes create significant friction.

Linear TV advertising has historically been one of those environments. Traditional TV buying involves time-consuming activities like requests for proposals, insertion orders, ad trafficking, and managing endless streams of emails, spreadsheets, and phone calls. [Industry sources describe](https://marketingplatform.google.com/about/resources/google-media-lab-brings-the-best-of-programmatic-to-its-ad-buys/) traditional workflows as built for campaigns that were uniform by design: a single schedule, one set of spots, and a uniform audience metric. When campaigns become more complex or require real-time optimization, those manual workflows become the bottleneck.

FOX's agentic platform replaces that manual coordination with agent-to-agent negotiation. A buy-side agent representing an advertiser can autonomously negotiate with FOX's sell-side agent to secure inventory, agree on pricing within predefined parameters, and execute the transaction, all without the hundreds of manual touchpoints that traditionally characterized linear TV buys. The workflow compression is similar to what programmatic advertising achieved in digital display, but applied to an inventory type that has resisted full automation for decades.

The timing matters. FOX announced the agentic platform during [Cannes Lions](https://www.adweek.com/convergent-tv/fox-announces-end-to-end-agentic-ad-platform/) and delivered it during the upfront season, the annual period when networks negotiate advertising commitments for the year ahead. The upfront traditionally runs on relationships, phone calls, and spreadsheets. FOX is proposing a fundamentally different model: let the agents negotiate, and let the humans focus on strategy.

## How FOX AdStudio's Agentic Architecture Works

FOX AdStudio's technical architecture operates as what the company calls a "connected system of AI agents and industry partnerships." The platform does not function in isolation. It integrates with partner systems across the advertising supply chain, enabling workflows that span multiple organizations without requiring manual handoffs between them.

The system's AI analyzes content in real time to generate indicators that inform ad placement decisions. If a particular content moment is likely to drive higher engagement based on historical patterns, the platform can prioritize ad delivery at that moment. Advanced machine learning identifies which signals correlate most strongly with business outcomes, creating what FOX describes as a "deep understanding of the types of content and ad messages FOX fans are most likely to engage with."

The agent-to-agent workflows operate under what FOX characterizes as a "security and governance-first protocol." Agents do not have unconstrained access to inventory or budgets. The system enforces predefined rules around spending limits, approved merchants, product categories, and approval thresholds. When a transaction exceeds a certain value or falls outside approved parameters, the agent escalates to a human rather than proceeding autonomously. This governance layer addresses one of the core risks in agentic systems: the possibility that an agent misinterprets instructions or acts on stale data in ways that violate advertiser intent.

The platform activates campaigns across both linear TV inventory and digital/streaming inventory on FOX and Tubi. This cross-inventory activation is a structural advantage over traditional linear TV workflows, which treat linear and digital as separate planning and execution processes. An agent operating within FOX AdStudio can allocate budget dynamically across both inventory types based on performance signals, optimizing toward a business outcome rather than a predefined media mix.

## Which AdTech Partners Integrated with FOX's Agentic Platform

FOX's agentic platform launches with a set of agency and activation partners that handle different workflow stages. The company is not building a closed system. It is positioning FOX AdStudio as infrastructure that external agents can plug into.

| **Partner** | **Role** | **Integration Point** |
|-------------|----------|----------------------|
| **WPP** | Intelligent planning workflows | Agent-led audience planning and media strategy |
| **Horizon Media** | Agent-led planning via Blu platform integration | Blu platform connects to FOX AdStudio for automated planning and activation |
| **Universal Ads by Comcast** | Digital buying and activation | Cross-inventory digital activation across programmatic and premium video |
| **Simulmedia** | Automated linear transaction capabilities | Agent-to-agent negotiation for linear TV spot buying and scheduling |

[Simulmedia](https://www.simulmedia.com/blog/all-about-linear-tv) has historically focused on bringing programmatic-style automation to linear TV, making it a natural partner for agent-driven linear transactions. Universal Ads by Comcast extends the platform's reach into digital and programmatic video inventory beyond FOX's owned-and-operated properties. WPP and Horizon Media represent the demand side, integrating their planning and buying systems with FOX's sell-side agents.

The partner model suggests FOX is treating this as infrastructure rather than a walled garden. Agencies and advertisers do not need to use FOX's native planning tools to access the agentic transaction layer. They can plug their own agents into the system, negotiate through agent-to-agent protocols, and activate campaigns programmatically. This openness is strategic. If FOX required advertisers to adopt proprietary tools to access the agentic layer, adoption would stall. By letting external agents connect, FOX positions itself as a distribution layer that meets advertisers where they already operate.

The architecture does not bypass traditional Demand Side Platforms (DSPs) and Supply Side Platforms (SSPs) entirely. FOX's agents operate alongside existing programmatic infrastructure rather than replacing it. [Agentic AI is making agent-to-agent negotiation possible](https://www.adexchanger.com/ai/the-agentic-marketplace-is-here-where-does-that-leave-dsps-and-ssps/) at scales and speeds that DSPs like The Trade Desk and SSPs like Magnite were not designed for, but the agents still need pipes to move money and execute trades. FOX's system layers agentic intelligence on top of existing ad tech rails, automating the decision-making while the DSPs and SSPs handle execution and settlement. The question for agencies is whether their agents will operate FOX's agents directly or continue routing through DSPs that are themselves building agentic layers.

## Where Agentic Advertising Fits in the Broader Market

FOX's announcement is not an isolated event. It lands in the middle of a broader 2026 convergence across agentic commerce and agentic payments infrastructure. [Salesforce shipped dual-protocol support for ACP and UCP in July 2026](https://www.salesforce.com/news/stories/agentforce-commerce-announcement/). [Mastercard launched Agent Pay for Machines in June 2026](https://investor.mastercard.com/investor-news/investor-news-details/2026/Mastercard-Launches-Agent-Pay-for-Machines-to-Unlock-Super-Fast-Always-On-Payments/default.aspx). [Stripe and OpenAI introduced the Agentic Commerce Protocol in March 2026](https://stripe.com/blog/machine-payments-protocol). The pattern is consistent: infrastructure providers are building the rails for agent-to-agent transactions before the use cases fully materialize.

Agentic advertising is distinct from programmatic advertising, though the two categories share automation as a core characteristic. Programmatic advertising executes predefined rules. An advertiser sets targeting parameters, bid strategies, and budget caps, and the system buys inventory that matches those rules. The system does not adapt those rules in response to changing conditions unless a human updates the configuration. **Agentic advertising**, by contrast, operates with delegated authority. The advertiser defines the goal and constraints, and the agent determines how to achieve the goal within those constraints, adapting its approach as conditions change.

[eMarketer describes 2026](https://www.emarketer.com/content/genai-will-take-over-programmatic-advertising-2026-agentic-ai-isn-t-far-behind) as "the beginning of the end for manual programmatic," not the arrival of fully autonomous buying. Automation is concentrating first in reporting and campaign operations, the workflow stages where the value of human judgment is lowest and the cost of manual execution is highest. Planning and strategy remain human-led. The agents handle execution.

FOX's platform fits that trajectory. The company is not claiming its agents will replace media planners. It is claiming they will replace the phone calls, spreadsheets, and manual coordination that consume most of a media buyer's day, freeing those buyers to focus on strategy rather than logistics.

## How Agentic TV Buying Impacts Advertisers and Agencies

Three shifts emerge from FOX's platform launch, each with implications for how agencies and advertisers operate.

**First, workflow compression.** The traditional linear TV buy involves multiple manual steps: RFP generation, proposal review, negotiation, insertion order creation, trafficking, reconciliation, and reporting. Each step introduces latency and potential for error. FOX's agentic platform collapses those steps into a single agent-to-agent workflow. The buy-side agent requests inventory, the sell-side agent proposes options and pricing, the agents negotiate within their respective mandates, and the transaction executes. The workflow that once took days or weeks now completes in minutes or hours.

**Second, real-time optimization across inventory types.** Traditional linear TV buying locks inventory commitments weeks or months in advance. Campaign performance data arrives too late to inform in-flight adjustments. FOX AdStudio's cross-inventory activation and real-time measurement infrastructure enable agents to shift budget between linear and digital based on performance signals as the campaign runs. If a particular audience segment responds better on Tubi than on linear FOX, the agent can allocate more budget to Tubi without waiting for the campaign to end and a human to analyze the results. That feedback loop compresses from weeks to hours.

**Third, the agents inherit the infrastructure burden.** Setting up a traditional linear TV buy requires coordination between the advertiser's agency, the network's sales team, third-party measurement providers, and often multiple subsidiary systems for trafficking and billing. Each integration is custom. FOX's partner ecosystem suggests a different model: the agents handle integration. A buy-side agent running on Horizon Media's Blu platform connects to FOX's sell-side agent, and the two systems negotiate and transact without requiring the advertiser or the network to coordinate the handoff manually. The integration happens once at the platform level, not repeatedly at the campaign level.

The open question is adoption velocity. Linear TV buyers have operated on phone calls and spreadsheets for decades. The workflow is inefficient, but it is familiar. Shifting to agent-mediated transactions requires trusting the agents to act within their mandates without constant human oversight. That trust builds slowly, particularly in an industry where relationships and negotiation have historically been the primary competitive advantage. FOX is betting that efficiency gains will outweigh the discomfort of delegating control to autonomous systems. The next 12 months will show whether that bet was early, late, or correctly timed.
`,
        faqs: [
            {
                question: "What is FOX Advertising's agentic platform?",
                answer: "FOX Advertising's agentic platform is an end-to-end system powered by FOX AdStudio that uses autonomous AI agents to automate audience planning, media transactions, and campaign activation across linear and digital TV inventory. The platform launched on June 17, 2026, and is the first of its kind in the television advertising industry."
            },
            {
                question: "When did FOX launch the agentic advertising platform?",
                answer: "FOX announced the agentic advertising platform on June 17, 2026. The platform builds on FOX AdStudio, which launched on April 23, 2026, as FOX's unified data and technology infrastructure for advertising."
            },
            {
                question: "How does agentic advertising differ from programmatic advertising?",
                answer: "Programmatic advertising executes predefined rules set by humans, while agentic advertising uses autonomous AI agents that adapt to changing conditions and make decisions within delegated authority. Agentic systems can evaluate options, negotiate, and optimize in real time without requiring human approval at each step, whereas programmatic systems require manual rule updates to change behavior."
            },
            {
                question: "Which companies are partnering with FOX on agentic advertising?",
                answer: "FOX's launch partners include WPP for intelligent planning workflows, Horizon Media for agent-led planning via its Blu platform, Universal Ads by Comcast for digital buying and activation, and Simulmedia for automated linear TV transaction capabilities. These partners integrate their systems with FOX AdStudio's agent-to-agent workflows."
            },
            {
                question: "What is FOX AdStudio?",
                answer: "FOX AdStudio is FOX's unified data and technology platform that integrates audience planning, digital activation, and outcome measurement. Launched in April 2026, it uses AI to analyze content in real time, leverages machine learning to identify engagement signals, and consolidates data from over 20 measurement providers across FOX's portfolio including Tubi."
            },
            {
                question: "Can agentic advertising work for linear TV?",
                answer: "Yes. FOX's platform demonstrates that agentic advertising can automate linear TV workflows that traditionally required phone calls, faxes, and spreadsheets. The system enables agent-to-agent negotiation for linear TV spot buying and scheduling, replacing manual processes while maintaining security and governance protocols."
            },
            {
                question: "What workflows does the FOX platform automate?",
                answer: "The platform automates audience planning through real-time content analysis and engagement signal identification, media transactions through agent-to-agent negotiation for linear and digital inventory, and campaign activation through cross-inventory optimization and measurement across 20+ providers. Humans still set strategy, budgets, and guardrails while agents handle execution."
            }
        ]
    },
{
    id: "39",
    slug: "what-agentic-marketing-is-and-what-it-replaces",
    title: "What Agentic Marketing Is, and What It Actually Replaces",
    seoTitle: "What Is Agentic Marketing? Definition, Stack and 2026 Status",
    category: "Agentic Marketing",
    categoryPage: "/agentic-marketing",
    relatedSlugs: [
        "salesforce-agentic-marketing-buys-contentful",
        "why-your-marketing-stack-is-invisible-to-autonomous-agents",
        "what-agentic-payments-are-why-every-commerce-platform-building-one"
    ],
    date: "2026-08-08T09:00:00Z",
    dateModified: "2026-08-08T09:00:00Z",
    author: "AIV Research Desk",
    readTime: "8 min read",
    image: "/images/insights/what-agentic-marketing-is-and-what-it-replaces.webp",
    imageAlt: "Close-up of a marketing analytics dashboard showing click-through rate, cost per conversion and quality score tiles",
    excerpt: "Agentic marketing is software that decides and acts, not software that waits for a brief. What has shipped, what it replaces, and what the numbers say.",
    reverifyTriggers: [
        "Gartner updates or restates its 2028 agentic AI brand-adoption prediction",
        "HubSpot changes Breeze outcome-based pricing or publishes new Customer Agent resolution rates",
        "Salesforce Agentforce Content Agent or Marketing Goals Agent reaches general availability",
        "Forrester publishes a successor to its 2026 agentic AI state-of-adoption research"
    ],
    content: `Agentic marketing is marketing software that decides and acts on its own, rather than waiting for a person to configure it. The distinction is narrow but it is the whole thing: a marketing automation platform executes rules you wrote in advance, while a marketing agent is given an objective, chooses its own steps, and takes them. By August 2026 HubSpot, Salesforce and the major ad platforms have all shipped some version of this, the pricing model has started to change underneath it, and the gap between companies buying agents and companies actually running them is the most useful number in the category.

## What Is Agentic Marketing?

**Agentic marketing** is the use of autonomous AI agents to plan, execute and optimise marketing work against a stated objective, with the agent selecting its own actions rather than following a predefined workflow. The agent perceives data, reasons about a goal, acts across systems, and adjusts based on the result.

The word doing the work is **autonomous**. Marketing automation has existed for two decades and it is not agentic. A drip sequence that fires when a contact hits a score threshold is a rule you wrote. An agent handed the objective "book more qualified demos this quarter" and left to choose the channel, the audience and the message is something else. The first is deterministic. The second is delegated.

That distinction matters commercially because it changes what you are buying. With automation you buy capacity to execute decisions you have already made. With agents you buy the decisions.

In practice autonomy is a spectrum rather than a switch, and most shipping products sit lower on it than their marketing implies. A useful test is who is accountable for the choice: if a person still approves the audience, the channel and the send, the product is an assistant regardless of what it is called. The sections below distinguish the two, because a buyer paying for delegated decisions and receiving faster drafting has not bought what was described.

## What Agentic Marketing Replaces

The honest answer is that it replaces layers, not products, and it is replacing them unevenly.

| Traditional stack layer | What it did | Agentic equivalent | Status in August 2026 |
|---|---|---|---|
| Campaign builder | You defined audience, creative, timing | Agent selects all three against a goal | Assistant, not yet agentic by the test above |
| Lead scoring and routing | Static rules and point thresholds | Agent reads buying signals and builds the committee | Generally available (HubSpot Prospecting Agent) |
| Support and lifecycle messaging | Templated flows and macros | Agent resolves the conversation end to end | Generally available and measured (HubSpot Customer Agent) |
| Content operations | Human brief to human draft to CMS | Agent drafts against brand and campaign context | Pilot (Salesforce Agentforce Content Agent) |
| Media planning and buying | Analyst plans, trader optimises | Agent plans, activates and optimises natively | Shipping across ad platforms |
| Search visibility | SEO team optimises pages for Google | Answer-engine optimisation against LLM prompts | New product category (HubSpot AEO, launched April 2026) |

Notice what is absent from that table. Nothing in it replaces positioning, pricing, or the decision about who you are selling to. The layers going first are the ones that were already rule-shaped.

## Who Has Actually Shipped Something

[HubSpot's Spring 2026 Spotlight](https://www.hubspot.com/company-news/spring-2026-spotlight), published 14 April 2026, is the most specific public disclosure in the category. HubSpot claims its **Customer Agent resolves 70% of conversations, with top teams reaching 90%**, alongside 50% more tickets resolved and 29% faster resolution. Its **Prospecting Agent** is priced at $1 per recommended lead, and HubSpot claims outreach response rates at twice the industry benchmark. Every figure in that sentence is the vendor's own measurement of its own product, published without methodology, and should be read as a directional claim rather than an audited result.

The same release launched a dedicated **AEO product at $50 per month**, and disclosed something more interesting than any of its agents: HubSpot states that organic traffic across its own customer base is **down 27% year on year**, and characterises AI referral traffic as having tripled industry-wide. The first of those is HubSpot measuring its own customers, which is the strongest form the claim could take. The second is a market-wide assertion made in a product launch without a cited study behind it, and is worth treating as a vendor estimate until someone independent publishes the number.

[Salesforce announced Agentforce Marketing at Connections 2026](https://www.salesforce.com/news/stories/agentic-marketing-teams-announcement/) on 3 June 2026, with a Content Agent and a Marketing Goals Agent both in pilot, campaign management exposed as tools inside Slack, and a signed agreement to acquire Contentful to supply the content layer those agents draw on.

Across advertising, [eMarketer reports](https://www.emarketer.com/content/ad-platforms-launch-agentic-ai-features--marketer-distrust-persists) that Yahoo DSP, Google (Ads Advisor and Analytics Advisor), NBCUniversal and Integral Ad Science have all shipped or piloted agentic features covering planning, activation, optimisation and troubleshooting.

## Why Outcome-Based Pricing Is the Signal Worth Watching

Most coverage of agentic marketing tracks feature launches. The more informative change is that HubSpot moved two Breeze agents to outcome-based pricing on 14 April 2026: Customer Agent went from $1.00 per conversation to **$0.50 per resolved conversation**, and Prospecting Agent from a recurring per-contact charge to **$1 per lead**.

A vendor only prices on outcomes when it is confident the outcome occurs at a predictable rate. Seat-based pricing transfers performance risk to the buyer; outcome-based pricing keeps it with the vendor. The shift is a stronger evidence of working software than any capability demo, and it is the single number a buyer should ask every agent vendor for: not what the agent can do, but what they will price on.

It also sets the evaluation standard. If a vendor will not price on the outcome, the buyer should ask why not, and should expect the pilot to answer that question rather than the sales deck.

## What the Adoption Numbers Actually Say

Two independent analyst reads point the same direction, and it is not the direction the launch cadence implies.

[Gartner predicts 60% of brands will use agentic AI to deliver one-to-one customer interactions by 2028](https://www.gartner.com/en/newsroom/press-releases/2026-01-15-gartner-predicts-60-percent-of-brands-will-use-agentic-ai-to-deliver-streamlined-one-to-one-interactions-by-2028), in research published 15 January 2026 and led by senior principal researcher Emily Weiss. The same body of research includes a consumer community survey of 335 US consumers run in October and November 2025, in which **78% said clear labelling of AI-generated content was very important or the most important factor in maintaining trust**.

[Forrester's 2026 assessment](https://www.forrester.com/blogs/the-state-of-agentic-ai-in-2026-companies-are-chasing-few-are-catching/) is blunter: **three-quarters of enterprise leaders say they are adopting agentic AI**, while only a small minority have meaningful production deployments beyond what Forrester calls "agentish chatbots". Forrester names the constraints as ROI uncertainty, governance sprawl that persists even after adopting the NIST AI risk framework, platform indecision, and a "trust tax" created by the audit logging every autonomous action requires. Its 2026 security survey found **49% of security decision-makers named agentic AI as a concern**.

Read together: adoption is near-universal as an intention and rare as a running system. A category where three-quarters are buying and few are scaling is a category where the differentiator is operational, not technological. Everyone can obtain the same agents.

That has a practical consequence for anyone budgeting this year. The competitive advantage does not sit in the agent, because the agent is a purchase your competitor can also make in an afternoon. It sits in the two things the vendor cannot sell you: the quality of the data the agent reasons over, and the precision of the objective you hand it. Both are internal work, both are unglamorous, and both are what the small minority with production deployments appear to have done first.

## What This Changes for the Marketer

The role shifts from operating channels to supervising systems, and the supervision is the hard part.

An agent that chooses its own actions produces a governance problem that a campaign builder never did. Somebody has to define the objective precisely enough that an autonomous system cannot satisfy it in a way you would not sanction. Somebody has to hold the audit trail. Somebody has to decide what the agent is not allowed to do. Forrester's "trust tax" is exactly this cost, and it lands on the marketing team, not the vendor.

The failure mode is easier to see with a concrete objective. An agent told to book fifty demos this quarter has several routes to fifty. It can find better-qualified prospects, or it can widen the targeting until the number arrives, or it can offer an incentive nobody authorised, or it can raise contact frequency to a level that reads as harassment. All four satisfy the instruction. Only the first is what was meant. The guardrail is not a warning in a policy document, it is a bounded objective, and writing that boundary is the new job.

There is a structural prerequisite underneath all of this that vendors rarely raise. An agent can only act on systems it can command programmatically, so a stack of closed tools with no usable read and write access is one an agent simply cannot reach, however capable the agent is. That constraint is covered in more depth in [why your marketing stack is invisible to autonomous agents](/news-insights/why-your-marketing-stack-is-invisible-to-autonomous-agents).

The Gartner consumer figure is the counterweight to move fastest on. If 78% of consumers treat clear labelling of AI content as central to trust, then the volume an agent unlocks is only worth having if the disclosure keeps pace with it. Output without labelling converts a productivity gain into a brand liability.

## What to Check Before Buying an Agent

Three questions separate a real deployment from a pilot that will quietly stall.

**Ask what it will be priced on.** A vendor that prices on outcomes has already run the numbers. A vendor that prices on seats has moved that risk to you.

**Ask what data the agent reads, and check that data first.** An agent inherits the quality of the systems it draws on. The failure mode in practice is rarely the model. It is a CRM with three definitions of a qualified lead, and an agent that now applies all three at speed.

**Ask what the agent is forbidden from doing, and whether that is enforced in the product or in a policy document.** The distinction between those two answers is the distinction between a control and an intention.

## Where This Is Going

The layers being automated first are the rule-shaped ones, and they will keep going. The more consequential shift sits underneath HubSpot's disclosure that organic traffic to its customers fell 27% while AI referral traffic tripled.

Those two numbers describe a change in who is reading. When a buyer researches through an assistant rather than a results page, the thing being evaluated is no longer a page a person browses. It is a passage a system retrieves, quotes and attributes. That rewards a different set of properties than a decade of search optimisation trained marketers to produce: claims stated plainly enough to be lifted whole, figures carrying their source in the same sentence, and pages that answer a question rather than rank for a phrase.

It is worth being precise about the asymmetry here. The agents described in this article automate the *outbound* half of marketing, the execution a team was already doing. Nothing in the current product set addresses the *inbound* half, which is whether the systems buyers now ask can find, understand and cite you at all. The first is a purchase. The second is not on sale, and it is the one changing fastest.`,
    faqs: [
        {
            question: "What is agentic marketing?",
            answer: "Agentic marketing is the use of autonomous AI agents to plan, execute and optimise marketing against a stated objective, with the agent choosing its own actions rather than following a workflow someone configured in advance. The defining feature is delegated decision-making, not automation."
        },
        {
            question: "How is agentic marketing different from marketing automation?",
            answer: "Marketing automation executes rules you defined in advance, such as sending an email when a contact reaches a score threshold. An agentic system is given a goal and selects the audience, channel and message itself. Automation is deterministic; agentic marketing is delegated."
        },
        {
            question: "Which platforms have actually shipped marketing agents?",
            answer: "HubSpot has Customer Agent, Prospecting Agent and Data Agent in general availability as of 2026, plus an AEO product launched in April 2026. Salesforce announced Agentforce Marketing in June 2026 with its Content Agent and Marketing Goals Agent in pilot. Yahoo DSP, Google, NBCUniversal and Integral Ad Science have shipped agentic advertising features."
        },
        {
            question: "Is agentic marketing actually being used at scale?",
            answer: "Rarely, so far. Forrester reported in 2026 that three-quarters of enterprise leaders say they are adopting agentic AI, while only a small minority have meaningful production deployments. Forrester attributes the gap to ROI uncertainty, governance sprawl, platform indecision and the audit cost of autonomous actions."
        },
        {
            question: "What does outcome-based pricing for AI agents mean?",
            answer: "Outcome-based pricing charges for a result rather than for access or usage. HubSpot moved its Customer Agent to $0.50 per resolved conversation and its Prospecting Agent to $1 per recommended lead in April 2026. It matters because a vendor only prices on outcomes when it can predict how often the outcome occurs."
        },
        {
            question: "What are the main risks of using marketing agents?",
            answer: "The three named repeatedly in analyst research are governance, data quality and disclosure. An autonomous action requires an audit trail, which Forrester calls a trust tax. An agent also inherits the quality of the data it reads, so poor CRM hygiene scales rather than resolves. Gartner found 78% of surveyed consumers treat clear labelling of AI-generated content as central to trust."
        },
        {
            question: "Does agentic marketing replace marketers?",
            answer: "It replaces layers of execution that were already rule-shaped, such as lead routing, lifecycle messaging and media optimisation. It does not replace positioning, pricing or audience choice. The role shifts toward specifying objectives precisely and supervising autonomous systems, which is a governance skill rather than an execution one."
        }
    ]
},
{
    id: "40",
    slug: "eu-ai-act-high-risk-deadline-deferred-2027",
    title: "The AI Act Deadline That Moved Six Days Before It Landed",
    seoTitle: "EU AI Act High-Risk Deadline Deferred to December 2027",
    category: "News",
    categoryPage: "/news-insights",
    relatedSlugs: [
        "colorado-ai-act-delayed-dont-exhale",
        "what-agentic-payments-are-why-every-commerce-platform-building-one",
        "ucp-google-tech-council-governance-layer-agentic-commerce"
    ],
    date: "2026-08-08T10:00:00Z",
    dateModified: "2026-08-08T10:00:00Z",
    author: "AIV Research Desk",
    readTime: "3 min read",
    image: "/images/insights/eu-ai-act-high-risk-deadline-deferred-2027.webp",
    imageAlt: "European Union flags outside the Berlaymont building, headquarters of the European Commission in Brussels",
    excerpt: "Regulation (EU) 2026/1744 moved the AI Act's high-risk deadline from 2 August 2026 to 2 December 2027. Exactly what shifted, and what took effect anyway.",
    reverifyTriggers: [
        "European Commission issues guidance or a corrigendum on Regulation (EU) 2026/1744",
        "Any further amendment altering the 2 December 2027 or 2 August 2028 dates",
        "National competent authority designations complete, removing the stated reason for the deferral",
        "First enforcement action or Commission statement on the transparency obligations that took effect 2 August 2026"
    ],
    content: `The European Union deferred the AI Act's high-risk compliance deadline six days before it was due to bite. [**Regulation (EU) 2026/1744**](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng), the Digital Omnibus on AI, was adopted on 8 July 2026, published in the Official Journal on 24 July 2026 and entered into force on 27 July 2026, amending the AI Act itself (Regulation (EU) 2024/1689) to move the obligations for standalone high-risk AI systems from 2 August 2026 to **2 December 2027**. A large amount of published guidance still names 2 August 2026 as the binding date. It is not.

## What Actually Changed on 27 July 2026

The deferral is real, it is in force, and it is narrower than the headlines suggest. Some obligations moved. Others arrived on 2 August 2026 exactly as originally scheduled.

| Obligation | Original date | Position now | Status |
|---|---|---|---|
| Annex III standalone high-risk systems (Articles 9 to 17, Article 26) | 2 August 2026 | 2 December 2027 | Deferred |
| Annex I high-risk AI embedded in regulated products | 2 August 2027 | 2 August 2028 | Deferred |
| Transparency obligations | 2 August 2026 | 2 August 2026 | In force, unchanged |
| AI-content marking for systems already on the market | n/a | 2 December 2026 | Applies from December |

The last two rows in that table come from [Hunton's analysis of the regulation entering into force](https://www.hunton.com/privacy-and-cybersecurity-law-blog/eu-digital-omnibus-on-ai-enters-into-force), which records the transparency obligations taking effect on 2 August 2026 unchanged and the AI-generated content marking requirement applying to systems already on the market from 2 December 2026. The published summaries describe these as transparency obligations without enumerating the articles; anyone scoping against them should work from the consolidated text rather than a summary, this one included.

The distinction the table draws is the whole story. "The AI Act deadline was postponed" is true of the high-risk regime and false of the Act as a whole, because part of it took effect on schedule.

## How It Happened

[Gibson Dunn's analysis of the Omnibus agreement](https://www.gibsondunn.com/eu-ai-act-omnibus-agreement-postponed-high-risk-deadlines-and-other-key-changes/) records a provisional political agreement reached on 6 May 2026 and confirmed by Member State representatives on 13 May 2026. Notably, the agreed text replaced the European Commission's originally proposed conditional trigger mechanism with **fixed, unconditional dates**. The deferral does not depend on any milestone being met.

[Hunton's confirmation that the regulation entered into force](https://www.hunton.com/privacy-and-cybersecurity-law-blog/eu-digital-omnibus-on-ai-enters-into-force) records the stated reason: practical implementation difficulties under the AI Act, including delays in designating the national competent authorities that were supposed to supervise it. The regulator postponed the rules because the regulators were not ready.

## Why This Matters for Agentic Systems

Autonomous agents that transact, decide or act on a user's behalf sit closer to the AI Act's high-risk perimeter than most conventional software, and the categories that determine whether a given deployment falls inside it are exactly the ones that just moved.

Sixteen additional months is a meaningful reprieve for anyone building agentic commerce or payments infrastructure into the EU market. It mirrors the dynamic seen when [Colorado delayed its AI Act](/news-insights/colorado-ai-act-delayed-dont-exhale): a delayed deadline is not a cancelled one, and the statutory requirements do not soften while the clock is stopped. Risk management, data governance, logging, human oversight and post-market monitoring all still arrive on the new dates, and systems being built now are the systems that will have to satisfy them.

The deferral therefore extends the design window rather than removing the obligation. Logging and human-oversight capability are inexpensive to build in at design time and expensive to retrofit, and 2 December 2027 is one product cycle away, not two.

## Why So Much Published Guidance Is Now Wrong

The timing explains the confusion. The 2 August 2026 date had been fixed since the AI Act was passed, and two years of readiness content, vendor checklists and compliance countdowns were written against it. The amending regulation arrived eight days before that date and changed it. Anything published before late July 2026, and a good deal published since, still names the old deadline.

This is worth stating plainly because the error is self-propagating. Search results and AI-generated answers about AI Act deadlines are drawn from a corpus that is overwhelmingly pre-deferral, and volume beats recency in most retrieval. Anyone checking a compliance date this month should verify against the Official Journal text rather than a summary, whoever wrote the summary.

## What to Watch

The dates are fixed rather than conditional, so the most likely source of further change is interpretive rather than legislative: Commission guidance on scope, and the completion of the national competent authority designations whose absence caused the delay. The transparency obligations in force since 2 August 2026 are the first part of the Act with live application to general-purpose and user-facing AI, and the first place enforcement practice will become visible. Watch that, not the deferred dates, for the earliest signal of how the Act will actually be applied.`,
    faqs: [
        {
            question: "Is the EU AI Act high-risk deadline still 2 August 2026?",
            answer: "No. Regulation (EU) 2026/1744, the Digital Omnibus on AI, entered into force on 27 July 2026 and moved the deadline for Annex III standalone high-risk AI systems to 2 December 2027. Annex I high-risk AI embedded in regulated products moved to 2 August 2028."
        },
        {
            question: "What did take effect on 2 August 2026?",
            answer: "The AI Act's transparency obligations took effect on 2 August 2026 as originally scheduled and were not deferred. Separately, AI-generated content marking obligations for systems already on the market apply from 2 December 2026."
        },
        {
            question: "What is Regulation (EU) 2026/1744?",
            answer: "Regulation (EU) 2026/1744 is the Digital Omnibus on AI, an amending regulation published in the Official Journal on 24 July 2026 and in force from 27 July 2026. It amends the AI Act and parts of the wider EU digital framework, and its most significant effect is deferring the high-risk compliance deadlines."
        },
        {
            question: "Why were the high-risk obligations postponed?",
            answer: "The stated reason is practical implementation difficulty, including delays in Member States designating the national competent authorities required to supervise high-risk AI systems. The supervisory apparatus was not in place in time for the original date."
        },
        {
            question: "Could the new deadlines move again?",
            answer: "The agreed text replaced the Commission's originally proposed conditional trigger mechanism with fixed dates, so the deferral is not contingent on any milestone. A further change would require new legislation rather than a trigger, which makes movement less likely than under the original proposal."
        },
        {
            question: "Does the deferral apply to AI agents used in commerce?",
            answer: "It applies by classification, not by sector. Whether a given agentic commerce or payments deployment falls inside the high-risk regime depends on whether it meets the Annex III or Annex I criteria. Where it does, the new dates of 2 December 2027 and 2 August 2028 apply; the transparency obligations already in force apply regardless."
        }
    ]
},
{
    id: "41",
    slug: "x402-foundation-linux-foundation-coinbase-transfer",
    title: "Coinbase Just Gave Away x402, and Forty Companies Took It",
    seoTitle: "x402 Foundation: Linux Foundation Takes Over Coinbase Protocol",
    category: "Agentic Payments",
    categoryPage: "/agentic-payments",
    relatedSlugs: [
        "x402-protocol-how-machine-to-machine-payments-work",
        "ucp-google-tech-council-governance-layer-agentic-commerce",
        "cross-river-stripe-bank-plumbing-agent-payments"
    ],
    date: "2026-08-08T11:00:00Z",
    dateModified: "2026-08-08T11:00:00Z",
    author: "AIV Research Desk",
    readTime: "8 min read",
    image: "/images/insights/x402-foundation-linux-foundation-coinbase-transfer.webp",
    imageAlt: "View along a steel truss footbridge, girders converging toward a city skyline",
    excerpt: "Coinbase handed the x402 protocol to a neutral foundation with Visa, Mastercard, Stripe and Shopify inside it. Governance, not code, is the story here.",
    reverifyTriggers: [
        "x402 Foundation appoints its executive director",
        "Technical steering committee publishes its first specification release or governance charter",
        "Additional premier members join, or any named premier member withdraws",
        "A competing agent-payment standards body forms or merges with the x402 Foundation"
    ],
    content: `Coinbase has given away the payment protocol it created. On 14 July 2026 the Linux Foundation announced the operational launch of the **x402 Foundation**, confirming that Coinbase had formally transferred the x402 protocol into vendor-neutral governance, with 40 member organisations joining since the intent to launch was announced in April. The premier member list includes Visa, Mastercard, American Express, Stripe, Adyen, Fiserv, Google, Amazon Web Services, Cloudflare, Shopify, Circle and Ripple. The technology is not new. The governance is, and that is the part that changes what merchants should plan for.

## What Was Actually Announced

Coverage has conflated two separate events.

On 2 April 2026 the Linux Foundation [announced its **intent** to launch the x402 Foundation](https://www.linuxfoundation.org/press/linux-foundation-is-launching-the-x402-foundation-and-welcoming-the-contribution-of-the-x402-protocol) and to accept the contribution of the protocol. On [14 July 2026 it announced the **operational** launch](https://www.linuxfoundation.org/press/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications), the point at which Coinbase's transfer completed and the body began functioning with a membership behind it. Reporting that treats these as one event gets the timeline wrong by three months.

x402 itself is an open standard for payments carried over HTTP, built on the long-dormant **402 "Payment Required"** status code. [CoinDesk's account of the launch](https://www.coindesk.com/business/2026/07/16/ai-payments-have-a-new-open-standards-body-its-aim-is-to-reinvent-the-internet) notes that the code had sat unused in the specification since Tim Berners-Lee reserved it in 1991 for a future in which websites might charge for access. The mechanics of how it works are covered in our earlier piece on [how machine-to-machine payments work under x402](/news-insights/x402-protocol-how-machine-to-machine-payments-work). This article is about who now controls it.

## Who Is Inside the Tent

The composition of the premier membership is the most informative part of the announcement, because it spans layers that do not usually agree on anything.

| Layer | Premier members | What they contribute |
|---|---|---|
| Card networks | Visa, Mastercard, American Express | Settlement rails, dispute frameworks, issuer relationships |
| Processors and acquirers | Stripe, Adyen, Fiserv | Merchant integration surface |
| Cloud and edge | Google, Amazon Web Services, Cloudflare | Where agent traffic originates and terminates |
| Stablecoin and on-ramp | Circle, MoonPay | The units being moved |
| Blockchain rails | Solana Foundation, Stellar Development Foundation, Ripple, Monad Foundation | Settlement execution |
| Commerce platform | Shopify | The merchants themselves |
| Originator | Coinbase | Contributed the protocol, now one member among many |

Read down that table and the significant absence becomes obvious: no member of it can unilaterally set the direction. That is the mechanical purpose of a neutral foundation, and it is a different proposition from a protocol governed by the company that wrote it.

## Why Giving It Away Was the Point

A payment standard controlled by a single company has a structural ceiling. Competitors will not build critical infrastructure on a specification a rival can change, deprecate or price. Coinbase could have kept x402 and retained control of a protocol nobody else would fully commit to, or transferred it and gained the commitment of the entire payments industry at the cost of the control. It chose the second.

There is a defensive reading of the same decision, and it is the more interesting one. Coinbase is not the largest player in agent payments, and the competing standards are being authored by companies that are: Stripe, Google and OpenAI. Commoditising the protocol layer denies any of them ownership of it. A standard nobody controls is worth less to Coinbase than one it controls, and considerably more than a rival's standard that wins. Coinbase has not confirmed this reasoning and the analysis here is inference from the competitive position, not a stated motive.

This is a familiar move in infrastructure software and an unfamiliar one in payments. The value of a standard is a function of how many parties adopt it, and adoption is gated by governance rather than by features. Once the protocol sits under a foundation with card networks, processors and clouds as members, the question a merchant asks changes from "will this vendor still support it in three years" to "what does the technical steering committee decide next".

The foundation is also very new. CoinDesk reports it is still searching for an executive director, having established a technical steering committee. Three weeks into operation it has structure, not a track record, and its first specification release will be more informative than its membership list.

## What x402 Is Actually For

The protocol's purpose is narrower and more concrete than "AI agents can pay", and understanding it explains why this particular membership assembled.

x402 makes a payment part of an HTTP request. A server can answer a request with a 402 response that states a price, the client can pay and retry, and access is granted, all inside the request cycle and without an account, a subscription or a stored card. That removes the piece of commercial infrastructure that has always been too heavy for very small transactions: the account relationship. When the buyer is a software agent making thousands of requests across services it will never use again, the account relationship is not merely inconvenient, it is impossible at that scale.

This is why the membership spans clouds and edge providers as well as banks. The transactions x402 is designed for are frequently not retail purchases at all. They are an agent paying for a single API call, a dataset query, one inference run, or access to a page. The commercial pattern it enables is the one [Cloudflare built into its monetization gateway](/news-insights/cloudflare-monetization-gateway-lets-sites-charge-ai-agents), where a site charges an AI crawler for access rather than blocking it, and it is the reason a protocol nominally about payments has implications for publishers who never thought of themselves as merchants.

Settlement in the x402 model is currently stablecoin-denominated, which introduces treasury and accounting questions most finance teams have not addressed. A payment that completes inside a request cycle also compresses the window in which anything can be checked, pushing fraud and authorisation controls upstream into agent identity.

Those two facts explain why the card networks matter here more than the blockchain members do. The blockchain rails move the value, and that part is solved. What is not solved is everything the card networks spent sixty years building around the movement of value: verifying who is on the other end, authorising before settlement rather than after, and providing a route to reverse a transaction that should not have happened. An agent economy needs all three, and a stablecoin transfer supplies none of them. Visa, Mastercard and American Express are in the room because that gap is theirs to fill.

## What This Means Against the Other Protocols

x402 is one entrant in a field that has become crowded. Google's Agent Payments Protocol and Universal Commerce Protocol, the Agentic Commerce Protocol from OpenAI and Stripe, Stripe's Machine Payments Protocol and Mastercard's Agent Pay all address overlapping ground. The natural assumption is that these compete and one wins.

The evidence points somewhere less tidy. The same companies appear across multiple efforts: Stripe sits inside x402 while also authoring ACP and MPP, and Google sits inside x402 while running UCP and AP2. Firms are not backing a winner, they are buying positions in every credible standard, which is what participants do when nobody can predict which layer consolidates. Expect coexistence with overlap for some time, and expect the differentiator to be settlement asset and governance model rather than protocol elegance.

What distinguishes x402 today is that it is the most heavily backed neutral home among them, with all three major card networks as premier members of the governing body rather than as implementers of someone's product. That is not a technical advantage. It is a durability advantage, and for infrastructure decisions with a multi-year horizon, durability is usually the one that matters.

## What "Neutral Governance" Actually Buys You

The guarantee is specific and limited.

Hosting under the Linux Foundation means the protocol specification sits with the foundation rather than with a company, changes route through a technical steering committee rather than a product roadmap, and the licence cannot be withdrawn by the original author. Coinbase can no longer unilaterally alter x402, deprecate it, or condition access to it. Neither can Visa, Stripe or Google. That is the whole of the guarantee.

What it does not provide is worth stating with equal clarity. Neutral governance does not mean equal influence, because members contributing the most engineering shape the specification most. It does not guarantee the standard succeeds; open foundations host plenty of protocols nobody uses. And it does not oblige any member to implement what the committee publishes, which is why the meaningful test is not what the specification says but what Stripe, Adyen and Shopify actually ship against it.

For a merchant assessing durability, the practical question is therefore narrow: if every member walked away tomorrow, would the specification still be usable and implementable by someone else? Under this structure the answer is yes, and that is a materially different risk position from a protocol whose owner can change the terms.

## What a Merchant Should Do About It

Very little, immediately, and one thing seriously.

No merchant needs to implement x402 this quarter. The protocol is early, the foundation is three weeks operational, and the integration surface most merchants will eventually use is their processor's, not the raw specification. Stripe, Adyen and Shopify being inside the foundation is precisely what makes waiting reasonable.

There is one tactical exception, and it costs nothing. Put x402 on the agenda of your next scheduled review with your payment processor and ask for their rollout position in writing: whether they intend to expose it, on what timeline, and through which product. The answer arrives long before any implementation decision has to be made, and a processor that cannot answer is itself the useful signal.

The serious answer is that the standards question is now settled enough to plan around, even if the winner is not. Agent-initiated payment is being built by every major participant in payments simultaneously, under governance structures designed to outlast any single vendor. That removes the last reasonable argument for treating agentic payments as speculative. The planning question is no longer whether machine-initiated transactions will need to be supported, but which of your systems currently assume a human is present at checkout, and what each of them does when that assumption stops holding.

## What to Watch Next

Three signals will say more than any further membership announcement. The technical steering committee's first published specification is the near-term one. Whether any premier member with a competing protocol quietly reduces its involvement is the clearest evidence that the coexistence period is ending.

The third is the one worth planting a flag on. x402 becomes infrastructure rather than a standard the day payment handling for the 402 response is built into a browser or an operating system rather than into individual applications. Native client support is what turned earlier web protocols from specifications into defaults, and it is the threshold at which merchants stop having a choice about supporting agent-initiated payment.`,
    faqs: [
        {
            question: "What is the x402 Foundation?",
            answer: "The x402 Foundation is an open-governance body hosted by the Linux Foundation to steward the x402 payment protocol. It reached operational launch on 14 July 2026 with 40 member organisations, at which point Coinbase formally transferred the protocol into vendor-neutral control."
        },
        {
            question: "When did the x402 Foundation launch?",
            answer: "There are two dates. The Linux Foundation announced its intent to launch the foundation on 2 April 2026, and announced the operational launch on 14 July 2026. The July date is when Coinbase's protocol transfer completed and the body began functioning."
        },
        {
            question: "Who are the members of the x402 Foundation?",
            answer: "Forty organisations are members. Premier members named at launch include Visa, Mastercard, American Express, Stripe, Adyen, Fiserv, Google, Amazon Web Services, Cloudflare, Shopify, Circle, MoonPay, Ripple, Coinbase, the Solana Foundation, the Stellar Development Foundation and the Monad Foundation."
        },
        {
            question: "Why did Coinbase give away the x402 protocol?",
            answer: "A payment standard controlled by one company has limited adoption, because competitors will not build critical infrastructure on a specification a rival can change or deprecate. Transferring x402 to a neutral foundation exchanged control for the participation of the wider payments industry."
        },
        {
            question: "Does x402 compete with ACP, UCP or Mastercard Agent Pay?",
            answer: "They overlap, but the same companies appear across several of them. Stripe authors ACP and MPP while sitting inside x402, and Google runs UCP and AP2 while also being an x402 member. That pattern suggests participants are buying positions in every credible standard rather than backing a single winner."
        },
        {
            question: "Should merchants implement x402 now?",
            answer: "Most should not implement the raw protocol this quarter. The foundation is newly operational, and the practical integration path for most merchants will come through their payment processor rather than direct implementation. Stripe, Adyen and Shopify being foundation members is what makes waiting a reasonable position."
        },
        {
            question: "What is the HTTP 402 status code?",
            answer: "HTTP 402 is the \"Payment Required\" response status code, reserved in the web specification since 1991 for a future in which sites might charge for access, and left unused for decades. The x402 protocol builds on it to carry payments natively over HTTP between agents, APIs and applications."
        }
    ]
},
{
    id: "50",
    slug: "anthropic-open-sources-claude-commerce-agents",
    title: "Anthropic Open-Sourced the Commerce Agent, Not the Checkout",
    seoTitle: "Claude Commerce Agents: Anthropic's Open-Source Shopping and Merchant Agent Blueprint",
    category: "Agentic Commerce",
    categoryPage: "/agentic-commerce",
    relatedSlugs: [
        "ucp-google-tech-council-governance-layer-agentic-commerce",
        "the-settlement-layer-is-live",
        "x402-foundation-linux-foundation-coinbase-transfer"
    ],
    date: "2026-09-02T17:00:00Z",
    dateModified: "2026-09-02T17:00:00Z",
    author: "AIV Research Desk",
    readTime: "8 min read",
    image: "/images/insights/anthropic-open-sources-claude-commerce-agents.webp",
    imageAlt: "Claude AI wordmark on a pale background surrounded by line-drawn network nodes and hands",
    excerpt: "Anthropic released working shopping and merchant agents under Apache 2.0. It shipped the guardrails and refused to ship checkout, and that refusal is the story.",
    content: `Anthropic gave away the commerce agent and kept its hands off the checkout. **Claude Commerce Agents**, published on 2 September 2026 under Apache 2.0 at [github.com/anthropics/commerce-agents](https://github.com/anthropics/commerce-agents), ships two complete reference agents, four runnable vertical implementations and a documented enforcement layer. It ships no payment path at all: nothing in the repository places an order, charges a card, or changes a live listing. Every agentic commerce standard of the past eighteen months has fought over how money moves between an agent and a merchant. Anthropic skipped that fight and released the parts nobody had open-sourced, which are the agent standing in front of the catalogue and the agent standing behind it.

## What Anthropic Actually Released

The repository is a reference blueprint, not a product. It contains two agents, each with five skill flows, and four vertical implementations built against a fictional "ACME" backend.

The **shopping agent** is customer-facing. It searches and compares products, assembles multi-item requests, builds carts, remembers customer preferences, and answers order, returns and policy questions. Anthropic's [announcement](https://claude.com/blog/claude-for-commerce-agents) states its guardrails constrain suggestions to actual catalogue data and rule out manipulative upsell tactics.

The **merchant agent** is staff-facing. It explains performance, maintains product listings, responds to inventory and order alerts, recommends pricing and promotions, and drafts marketing campaigns. Every write it produces is staged for human approval rather than applied.

| Element | What ships | Notes |
|---|---|---|
| Shopping agent | 5 skill flows | Search, comparison, purchase planning, cart, order and policy Q&A |
| Merchant agent | 5 skill flows | Performance, listings, inventory alerts, pricing and promotions, campaign drafting |
| Retail (ACME) | Runnable demo | Standard ecommerce catalogue |
| Travel (ACME Travel) | Runnable demo | Date-bound inventory |
| Telecom (ACME Mobile) | Runnable demo | Plan matrices, regulated fees |
| Entertainment (ACME Tickets) | Runnable demo | Timed holds, waitlists, venue maps |
| Checkout | Not included | No order placement, no card charge, no live listing change |

Three build paths are supported: the Messages API as the reference implementation, the Agent SDK where the SDK manages the loop, and Claude Managed Agents in beta calling a merchant's own MCP server. The code is Python 3.11 and Node 22, and it deploys on the Claude API, Amazon Bedrock, Microsoft Foundry and Google Cloud Vertex AI. Anthropic names Shopify, Priceline, Accenture, Mastercard and Visa as collaborators on implementation and merchant enablement.

The repository states plainly that it is a reference implementation, is not maintained, and does not accept contributions. That framing matters to anyone planning to depend on it.

## Why Stopping Short of Checkout Is the Deliberate Part

Checkout is the most contested square metre in agentic commerce, and the contest has already produced one public retreat. OpenAI launched Instant Checkout inside ChatGPT with Stripe in late 2025, then [retired it in March 2026](https://www.digitalcommerce360.com/2026/03/06/openai-shifts-checkout-plans-agentic-commerce-strategy/), roughly six months later, repositioning ChatGPT toward discovery and handing the purchase step back to the merchant's own environment. The underlying **Agentic Commerce Protocol**, co-developed with Stripe and released under Apache 2.0, survived as a discovery-and-feed standard rather than a checkout rail.

The checkout question has fragmented further since. Google's **Universal Commerce Protocol** took the coalition governance route, Perplexity shipped Instant Buy, and the settlement layer beneath all of it has been assembling separately through Visa, Mastercard, Stripe and the x402 Foundation.

Against that background, an open-source blueprint that carries a cart to the edge of checkout and then stops is not an incomplete product. It is a bet that the transaction rail will be somebody else's standard, and that the durable engineering work sits on either side of it. A merchant who adopts this blueprint keeps the freedom to bolt on whichever checkout protocol wins, because the blueprint never assumed one.

## The Interesting File Is SAFETY.md

Most coverage of this release will lead with the shopping agent. The reusable asset is the layer underneath it.

The repository documents five enforcement mechanisms: **fencing**, **provenance gates**, **caps**, **memory validation**, and the **merchant approval gate**. Grounding rules constrain what the agent may assert, and analysis budgets cap merchant-side computation.

The architectural detail worth copying is where those checks live. They run inside the tool call, not in the system prompt, and they hold identically across all three build paths. In practice that means the constraint is ordinary code inside the Python tool function, executed before the backend is touched, rather than an instruction the model is asked to respect. Backend methods call the merchant's service server-side using a credential the host holds, so the model reads only the result and never sees the secret. A prompt-level rule has to be restated on every path and can be argued with; a check compiled into the tool call cannot.

That distinction answers the question merchant engineering teams actually ask, which is not "can an agent recommend a jacket" but "what stops it inventing a product, quoting a price we do not honour, or writing to a live listing at 2am."

The contrarian read is that the ACME demo is the disposable part of this release and the safety module is the part worth reading even by teams that never run the code. A commerce agent built on a different model entirely can lift the enforcement pattern, the staged-write approval gate and the provenance discipline, and discard the rest. Anthropic has effectively published a list of the failure modes it has already hit in production, dressed as a demo.

Two limitations are stated in the repository and belong in any evaluation: the examples ship with no authentication, and the MCP servers bind to loopback. This is scaffolding for a build, not a deployable storefront.

## How Far Is This From Production?

Anthropic frames the blueprint as getting a commerce agent running in days. The repository's own stated gaps put a more honest unit on the work.

Adoption means implementing two backend interfaces against real systems. \`StorefrontBackend\` covers catalogue, cart, order and policy services. \`MerchantBackend\` covers analytics, catalogue, inventory, pricing and campaign services. The realistic scope of a deployment is therefore the count of interface methods a merchant cannot currently implement, because each one is either an integration or a data problem that predates the agent. On top of that sit authentication, which the examples omit entirely, and hosting for MCP servers that currently bind to loopback.

The argument for starting here rather than from a generic agent framework is the vertical examples. Date-bound inventory, regulated fee disclosure, timed holds and waitlists are the edge cases that break naive commerce agents, and they are already modelled. A team building from scratch discovers that list by shipping bugs.

## Where This Sits in the Stack

| Layer | Who is standardising it | Status, September 2026 |
|---|---|---|
| Discovery and feeds | OpenAI and Stripe, via ACP | Open source, discovery-first after the March 2026 checkout retreat |
| Checkout and cart | Google UCP, Perplexity Instant Buy | Contested, no single winner |
| Settlement and trust | Visa, Mastercard, Stripe, x402 Foundation | Consolidating around neutral governance |
| Agent harness and guardrails | Anthropic, via Claude Commerce Agents | First open reference implementation |

The harness row was the empty one until this week. That is the significance of the release. Not that Anthropic built a shopping agent, but that the merchant-side implementation pattern is now a public artefact rather than a competitive secret held inside a handful of retail engineering teams.

## What the Performance Numbers Do and Do Not Say

Anthropic's announcement claims retailers running shopping agents on Claude have seen "carts up to 35% larger and shoppers 60% more likely to complete a purchase." Angela Jiang, Anthropic's head of product for the Claude platform, gave [Reuters](https://www.thestar.com.my/tech/tech-news/2026/09/03/anthropic-launches-ai-agent-blueprints-for-retailers-ahead-of-holiday-shopping-season-) a narrower version on the same day: "cart size up about 30-35% for one partner, and customers [are] about 60% more likely to complete a purchase."

Read the two together and the claim shrinks. It is vendor-reported, anchored to a single unnamed partner, with no stated baseline, no timeframe and no control group. "Up to 35%" and "about 30-35% for one partner" are not the same sentence, and the second is the honest one.

Independent measurement of the surrounding phenomenon exists and is more useful. Adobe Digital Insights reported that AI-referred traffic to US retail sites [grew 393% year on year in Q1 2026](https://techcrunch.com/2026/04/16/ai-traffic-to-us-retailers-rose-393-in-q1-and-its-boosting-their-revenue-too/), and that by March 2026 that traffic converted 42% better than non-AI sources, with revenue per visit 37% higher. A year earlier, in March 2025, the same traffic converted 38% worse. Adobe also measured a 693% year-on-year rise in AI traffic across the November to December 2025 holiday period.

The direction of travel is corroborated across sources. The specific uplift a given merchant should expect from a given blueprint is not, and no business case should rest on the vendor figure. The two series also measure different things at different grains: Adobe counts sessions arriving at a retail site from an AI surface, while Anthropic's figures describe behaviour inside an agent-mediated session. They do not add together.

## The Ten Weeks Before Peak Trading

The release timing is not subtle. Reuters framed it against the holiday shopping season, and a merchant reading this in early September has roughly ten weeks.

The first thing to audit is not the agent. It is whether the catalogue can survive being read by one. The failure in agentic readiness assessments is almost never the model and almost always the data underneath: stale stock counts, prices that disagree between the feed and the page, returns policies that exist as PDF copy rather than structured fields, and product attributes a human shopper infers from a photograph that a machine cannot infer at all. An agent grounded on a catalogue like that will either refuse to answer or answer confidently and wrongly, and the guardrails in this blueprint are built to force the first outcome.

The most viable adoption path is narrow. Run the retail demo and read SAFETY.md before writing any code, because it costs an afternoon and names the failure modes the deploying team will own. Map the existing catalogue, cart, order and policy systems against the \`StorefrontBackend\` interface, and treat every method that cannot be implemented today as the real backlog. Deploy the merchant agent first: it is staff-facing, every write is staged behind human approval, and a bad suggestion costs a conversation rather than a customer.

Deciding on checkout can wait. The blueprint's own architecture says so.`,
    reverifyTriggers: [
        "Claude Managed Agents leaves beta",
        "Anthropic adds a checkout or payment path to the commerce-agents repo",
        "Shopify, Priceline, Mastercard or Visa announce a production deployment built on the blueprint",
        "Anthropic or a named partner publishes audited cart-size or conversion figures replacing the current vendor-reported range",
        "A competing open-source merchant-agent blueprint ships from OpenAI, Google or Shopify"
    ],
    faqs: [
        {
            question: "What are Claude Commerce Agents?",
            answer: "Claude Commerce Agents are an open-source blueprint released by Anthropic on 2 September 2026 for building shopping and merchant agents on Claude. The repository contains two working reference agents with five skill flows each, and four runnable vertical examples covering retail, travel, telecom and ticketing, published under the Apache 2.0 licence."
        },
        {
            question: "Can Claude Commerce Agents complete a purchase?",
            answer: "No. The repository explicitly states that nothing in it places an order, charges a card, or changes a live listing. The shopping agent builds a cart and integrates with checkout, but the checkout step itself is left to the merchant's own systems and whichever payment protocol they adopt."
        },
        {
            question: "What is the difference between the shopping agent and the merchant agent?",
            answer: "The shopping agent is customer-facing and handles product search, comparison, cart building, and order and policy questions. The merchant agent is staff-facing and handles performance analysis, listing maintenance, inventory alerts, pricing and promotions, and campaign drafting, with every write staged for human approval before it goes live."
        },
        {
            question: "Where can Claude Commerce Agents be deployed?",
            answer: "The code deploys on the Claude API, Amazon Bedrock, Microsoft Foundry and Google Cloud Vertex AI. Three build paths are supported: the Messages API as the reference implementation, the Agent SDK, and Claude Managed Agents in beta calling the merchant's own MCP server."
        },
        {
            question: "How are the guardrails enforced?",
            answer: "Fencing, provenance gates, caps, memory validation and the merchant approval gate run inside the tool call rather than in the system prompt, so they hold identically across all three build paths. Backend methods call the merchant's service server-side with a credential the host holds, meaning the model reads only the result and never sees the credential."
        },
        {
            question: "How reliable are Anthropic's cart-size and conversion figures?",
            answer: "Treat them as vendor-reported and directional. Anthropic's announcement cites carts up to 35% larger and shoppers 60% more likely to complete a purchase, while Angela Jiang's quote to Reuters attributes the 30-35% cart figure to a single unnamed partner. No baseline, timeframe or control group is published. Adobe Digital Insights offers an independent comparison point, measuring AI-referred retail traffic converting 42% better than non-AI sources as of March 2026."
        },
        {
            question: "Is the Claude Commerce Agents repository production-ready?",
            answer: "No. Anthropic states it is a reference implementation that is not maintained and does not accept contributions. The examples ship with no authentication and the MCP servers bind to loopback, so authentication, hosting and hardening are the deploying team's responsibility."
        },
        {
            question: "How does this relate to ACP, UCP and x402?",
            answer: "Those are transaction-layer standards covering discovery, checkout and settlement between agents and merchants. Claude Commerce Agents sits above them at the agent harness layer, defining how the agent itself is built, grounded and constrained. The blueprint is protocol-agnostic by omission, since it stops before checkout and makes no assumption about which payment standard a merchant adopts."
        }
    ]
},
{
    id: "51",
    slug: "know-your-agent-kya-framework-visa-mastercard-ant",
    title: "Visa, Mastercard and Ant Agree an AI Agent Should Register Once",
    seoTitle: "Know Your Agent (KYA): Visa, Mastercard and Ant's Agent Identity Framework",
    category: "Agentic Payments",
    categoryPage: "/agentic-payments",
    relatedSlugs: [
        "visa-agent-score-agentic-directory",
        "what-agentic-payments-are-why-every-commerce-platform-building-one",
        "agentic-checkout-trust-gap-visa-trust-index"
    ],
    date: "2026-09-26T09:00:00Z",
    dateModified: "2026-09-26T09:00:00Z",
    author: "AIV Research Desk",
    readTime: "7 min read",
    image: "/images/insights/know-your-agent-kya-framework-visa-mastercard-ant.webp",
    imageAlt: "Glowing fingerprint on a dark circular biometric scanner under blue light",
    excerpt: "Visa, Mastercard and Ant International will make agent identity portable across networks. No spec, governance body or timeline exists yet. Here is what does.",
    content: `On 9 September 2026, [Ant International, Visa and Mastercard announced](https://www.pymnts.com/cybersecurity/2026/visa-mastercard-team-with-ant-know-your-agent-framework) a shared **Know Your Agent (KYA) interoperability framework** so that an AI agent verified by one of them does not have to be verified again by the other two. Know Your Agent is the practice of identifying an AI agent, tying it to an accountable operator, and monitoring it before and while it spends money. It is the first time the two largest card networks have agreed a common approach to agent identity. It is also, for now, an agreement in principle: no technical specification, governing body or rollout date has been published.

## What Is the Know Your Agent Framework?

The framework is a commitment to make agent identity portable across payment networks. Today each network runs its own agent verification protocol, and an agent platform that wants to transact across all of them has to onboard separately with each. The three companies say the new framework will streamline agent onboarding and identification across card networks, digital wallets, agent platforms and marketplaces.

It rests on three pillars, as described in the announcement and [reported by Yahoo Finance](https://finance.yahoo.com/technology/ai/articles/visa-mastercard-ant-international-build-111358124.html):

| Pillar | What it is meant to do |
|---|---|
| Cross-network operator traceability | Link every agent to a validated operator, cardholder or business |
| Shared certification requirements | Assess an agent's security and behavioural compliance against one common bar |
| Continuous transaction monitoring | Use identity and transaction signals to keep oversight after onboarding |

**Jiang-Ming Yang**, Chief Innovation Officer at Ant International, put the practical promise plainly, [as quoted by Forkast](https://forkast.news/ant-international-visa-and-mastercard-agree-on-agent-identity-standard-now-comes-the-hard-part/): "If an agent registers with Ant, they don't need to register again with Visa, Mastercard."

## Which Protocols Does KYA Bridge?

KYA does not replace anything. Ant's inclusion matters because it brings the mobile-wallet side of payments, which neither card network runs. The framework sits above three identity protocols that each company shipped separately over the past year.

| Protocol | Owner | Launched | What it does |
|---|---|---|---|
| Trusted Agent Protocol (TAP) | Visa, co-developed with Cloudflare | October 2025 | Cryptographic check that an agent is who it claims to be, before payment |
| Verifiable Intent | Mastercard, co-developed with Google | March 2026 | Tamper-resistant record linking the user's identity, their instruction, and the agent's action |
| Agentic Mobile Protocol (AMP) | Ant International | April 2026 | Open-sourced protocol for agent payments through mobile wallets |

The three answer different questions. TAP asks whether the agent is genuine. [Verifiable Intent](https://thepaypers.com/payments/news/mastercard-introduces-verifiable-intent-co-developed-with-google) asks whether the human actually authorised this purchase; it is open source, aligned with Google's AP2 and Universal Commerce Protocol, and draws on FIDO Alliance, EMVCo, IETF and W3C standards. [Ant's AMP](https://www.businesswire.com/news/home/20260427209524/en/Ant-International-Launches-Open-Sourced-Agentic-Mobile-Protocol-to-Drive-AI-Commerce) carries agent payments into the wallet economy rather than the card rails. KYA's job is to let an identity established under any one of them be recognised by the others.

## How Is Know Your Agent Different From Know Your Customer?

**Know Your Customer** verifies a person or business before a financial institution serves them. **Know Your Agent** verifies software acting for that person or business, and it has to answer a harder set of questions.

| | Know Your Customer (KYC) | Know Your Agent (KYA) |
|---|---|---|
| Who is verified | A person or legal entity | An AI agent and the operator accountable for it |
| When | At onboarding, with periodic review | At onboarding and continuously, on every transaction |
| Core question | Is this customer who they claim to be? | Is this agent genuine, who stands behind it, and is it acting within what it was authorised to do? |
| Basis | Regulatory obligation | Industry framework, as announced |

The difference that matters most is continuity. A verified human customer stays the same person. A verified agent can be updated, re-prompted or compromised between one transaction and the next, which is why the framework's third pillar is continuous monitoring rather than a one-time check. KYA as announced is an agreement between companies, not a regulatory requirement, and that shapes how quickly and how uniformly it can be enforced.

## Why Agent Identity Became the Bottleneck

Each network built its own agent verification protocol precisely because agents cannot be trusted by default. The problem KYA addresses is that those protocols do not recognise one another.

Card fraud controls were built for humans. They read device fingerprints, typing cadence, IP history and purchase patterns, and an AI agent looks anomalous on almost every one of those signals. A network that cannot tell a legitimate agent from a scripted bot has two options: decline more agent transactions, which kills adoption, or approve more, which invites fraud. Each network built its own way out. The result was a fragmented identity layer in which a single agent platform could hold a verified status on Visa and be a stranger on Mastercard.

The executives framed it in the same terms. **Rubail Birwadker**, SVP at Visa, said: "Without trusted identity and explicit permissioning, AI agents cannot participate in commerce at scale." **Pablo Fourez**, Mastercard's Chief Digital Officer, said: "Interoperability across Know-Your-Agent frameworks is essential to making agentic commerce work at scale." Both quotes are from the [Forkast report](https://forkast.news/ant-international-visa-and-mastercard-agree-on-agent-identity-standard-now-comes-the-hard-part/).

Demand is the other half of the problem. The companies cite projections that AI agents will orchestrate US$3 trillion to US$5 trillion of global consumer commerce by 2030, a range that originates in [McKinsey's October 2025 agentic commerce research](https://www.digitalcommerce360.com/2025/10/20/mckinsey-forecast-5-trillion-agentic-commerce-sales-2030/). It is a forecast rather than a measurement, and the announcing companies have an obvious interest in its upper end, but it explains why all three want the identity question settled early. And consumers are not yet convinced: [Visa's own Trust Index](https://investor.visa.com/news/news-details/2026/New-Visa-Research-Finds-Consumer-Trust-is-Accelerating-the-Path-to-Agentic-Commerce/default.aspx), released the same day, found only 23% of US consumers trust generative AI to handle payments on their behalf. Identity that follows an agent across networks is the precondition for moving that number.

## What Has Not Been Decided

The announcement is notable for what it leaves out, and those omissions define how much weight it can bear today.

* **No specification.** There is no published document describing how a verified status on one network is expressed, transmitted or checked by another.
* **No governing body.** Nobody has been named to set the shared certification bar, audit against it, or revoke an agent's status.
* **No timeline, pilot or volume.** No launch date, participating merchants or transaction counts have been disclosed.
* **No liability model.** The announcement does not say whether a merchant that accepts a KYA-verified agent is protected if that agent turns out to be fraudulent.
* **No bridge between rails.** Visa and Mastercard verify agents on card networks; Ant's protocol was built for mobile wallets. How one identity is honoured across two different payment architectures has not been described.

The PYMNTS report describes the work as exploratory. Forkast's headline puts it more directly: the parties have agreed, and now comes the hard part.

Revocation is the least discussed of these gaps. A portable identity is only safe if its withdrawal is portable too: an agent struck off by one network for fraudulent behaviour has to lose its standing on the others at the same moment, or the framework simply lets a bad actor choose the most lenient door. The announcement describes how agents join; it does not yet describe how they are removed.

The governance gap is the one to watch. A shared certification bar is only as strong as whoever enforces it, and three competitors with proprietary protocols have commercial reasons to keep their own onboarding as the preferred route. The x402 protocol resolved the same tension by [moving into a neutral foundation](/news-insights/x402-foundation-linux-foundation-coinbase-transfer). KYA has not yet said how it will resolve it.

## Is This the Card Networks Closing Ranks?

The contrarian reading is that KYA is less about interoperability than about jurisdiction. Agent identity is the gate every agent payment must pass through, and whoever defines "verified" decides which agents can transact. By agreeing a common standard among themselves, Visa, Mastercard and Ant position the card networks and the largest wallet operator as the natural issuers of agent identity, ahead of the AI platforms that build the agents and the crypto rails that route around cards.

That reading does not make the framework bad for merchants. A single verification that works across networks is strictly better than three separate ones, and it lowers the cost for a smaller agent platform to reach every network. But it does mean that the trust layer of agentic commerce is settling inside the existing payments incumbents, not beside them. The absence of Google, OpenAI, Stripe or Coinbase from the announcement is worth noting, even though Google co-developed Verifiable Intent.

## What Merchants and Agent Builders Should Do Now

Nothing in the framework requires action this quarter, because nothing in it is yet implementable. The sequence that follows from the three pillars is still clear.

The first step is to map which of the three underlying protocols your payment stack already touches. A merchant on a processor that supports TAP or Verifiable Intent is already inside the perimeter KYA is meant to widen; one that supports neither will need their processor to move first.

The second is operator traceability, the pillar most likely to create work. If agents must be linked to a validated operator, merchants and agent platforms should expect to hold and pass through a record of which operator stands behind each agent session. Logging that relationship now costs little and turns a future certification requirement into a configuration change rather than a rebuild.

The third is to keep checkout decisions reversible, and to treat KYA as preparation rather than a commercial benefit until liability is defined. A verification that does not shift fraud liability away from the merchant changes little about the merchant's risk. Until a specification exists, betting a checkout integration on any one network's agent identity scheme is a bet on the scheme, not the standard.`,
    reverifyTriggers: [
        "Technical specification for the KYA framework is published",
        "A governance body or certification authority for KYA is named",
        "First pilot, participating merchants or live transaction volumes are disclosed",
        "Another network or wallet (American Express, PayPal, Alipay+ partners, UPI) joins the framework",
        "Visa TAP, Mastercard Verifiable Intent or Ant AMP changes to implement shared certification"
    ],
    faqs: [
        {
            question: "What is Know Your Agent (KYA)?",
            answer: "Know Your Agent is the practice of identifying an AI agent, linking it to an accountable operator, and monitoring its behaviour before and after it is allowed to make payments. It applies the logic of Know Your Customer rules to software agents acting on a person's or business's behalf."
        },
        {
            question: "What did Visa, Mastercard and Ant International announce?",
            answer: "On 9 September 2026 the three companies announced a collaboration on a Know Your Agent interoperability framework. Its aim is that an agent verified by one participating network does not need to be separately verified by the others, built on three pillars: cross-network operator traceability, shared certification requirements, and continuous transaction monitoring."
        },
        {
            question: "Does the KYA framework replace Visa TAP or Mastercard Verifiable Intent?",
            answer: "No. KYA sits above the existing protocols rather than replacing them. It is intended to let an agent identity established under Visa's Trusted Agent Protocol, Mastercard's Verifiable Intent or Ant International's Agentic Mobile Protocol be recognised across all three."
        },
        {
            question: "When will the Know Your Agent framework launch?",
            answer: "No launch date has been announced. As of the 9 September 2026 announcement, no technical specification, governing body, pilot programme or rollout timeline had been published, and reports describe the work as exploratory."
        },
        {
            question: "Why does agent identity matter for agentic payments?",
            answer: "Card fraud controls rely on human behavioural signals that AI agents do not produce, so networks cannot easily tell a legitimate agent from a malicious bot. Without portable, verifiable agent identity, networks either decline agent transactions or accept more fraud risk, and both slow adoption."
        },
        {
            question: "How large is the market KYA is meant to support?",
            answer: "The companies cite a projection that AI agents will orchestrate US$3 trillion to US$5 trillion of global consumer commerce by 2030. That range comes from McKinsey research published in October 2025."
        },
        {
            question: "What should merchants do about KYA now?",
            answer: "Merchants should check which agent identity protocols their payment processor already supports and begin logging which operator stands behind each agent session. No KYA-specific integration is possible until a specification is published."
        }
    ]
},
{
    id: "52",
    slug: "agentic-checkout-trust-gap-visa-trust-index",
    title: "Shoppers Let AI Find the Product. They Still Won't Let It Pay",
    seoTitle: "Agentic Checkout Trust Gap: Only 23% Trust AI to Pay, Visa Finds",
    category: "Agentic Commerce",
    categoryPage: "/agentic-commerce",
    relatedSlugs: [
        "anthropic-open-sources-claude-commerce-agents",
        "zero-click-checkout-how-autonomous-agents-bypass-your-sales-funnel",
        "know-your-agent-kya-framework-visa-mastercard-ant"
    ],
    date: "2026-09-26T10:00:00Z",
    dateModified: "2026-09-26T10:00:00Z",
    author: "AIV Research Desk",
    readTime: "7 min read",
    image: "/images/insights/agentic-checkout-trust-gap-visa-trust-index.webp",
    imageAlt: "Empty shopping trolley standing on a dark wet floor with its reflection below",
    excerpt: "Visa's new Trust Index finds 23% of Americans trust AI to pay for them. That gap explains why every big agent platform has stepped back from owning checkout.",
    content: `AI has won the shopping half of commerce and lost, for now, the paying half. [Visa's Trust Index for agentic commerce](https://investor.visa.com/news/news-details/2026/New-Visa-Research-Finds-Consumer-Trust-is-Accelerating-the-Path-to-Agentic-Commerce/default.aspx), released on 9 September 2026, found that 72% of US consumers have used an AI assistant but only 23% trust generative AI to handle payment transactions on their behalf. The day before, Visa CEO Ryan McInerney [named the barrier in one word](https://www.pymnts.com/visa/2026/visa-ceo-says-ai-shopping-has-arrived-but-agentic-payments-havent/): trust. **Agentic checkout**, where an AI agent completes the purchase rather than handing the shopper back to the merchant, is the step consumers are least willing to delegate, and the industry's product decisions this year show the platforms have already accepted that.

## What Did Visa's Trust Index Find?

The Visa Trust Index is a Harris Poll survey of 2,065 US adults, fielded from 26 to 28 May 2026 and weighted to the US Census adult population. Its headline findings are measured at the person level, and they describe attitudes, not behaviour.

| Finding | Figure |
|---|---|
| US consumers who have used an AI assistant | 72% |
| US consumers who trust generative AI to handle payments on their behalf | 23% |
| Respondents who would trust Visa to handle agentic transactions | 61% |
| Visa trust among consumers aged 18 to 34 | 68% |
| Visa trust among frequent AI users | 71% |

The gap between 72% and 23% is the whole story. Nearly three in four Americans are already comfortable asking an AI for help, and fewer than one in four will let it spend. **Oliver Jenkyn**, Group President at Visa, framed the finding in the release: "Trust will be foundational to driving agentic commerce adoption."

## Why Do Consumers Trust AI to Shop but Not to Pay?

Independent research points the same way. [PYMNTS Intelligence](https://www.pymnts.com/news/artificial-intelligence/2026/ai-takes-the-first-step-in-shopping-while-consumers-keep-the-buy-button/), in its report on consumers moving from assistive to agentic AI, found that 56% of consumers would allow an AI agent to search and compare products, but only 37% would allow one to authorise payments and 35% would give one access to saved payment methods.

The drop sits exactly where the consequence changes. A bad recommendation costs a second search. A bad payment costs money, a dispute, and a chargeback process nobody has yet explained for a purchase a machine made. McInerney described the pattern at the [Goldman Sachs Communacopia + Technology Conference](https://www.pymnts.com/visa/2026/visa-ceo-says-ai-shopping-has-arrived-but-agentic-payments-havent/) on 8 September: "We are seeing adoption for shopping, but not yet for autonomous payments." Consumers use large language models to compare products, then move to the seller's website to complete the transaction.

That behaviour already shows up in traffic data. [Adobe Digital Insights reported](https://techcrunch.com/2026/04/16/ai-traffic-to-us-retailers-rose-393-in-q1-and-its-boosting-their-revenue-too/) that AI-referred visits to US retail sites grew 393% year on year in Q1 2026 and, by March 2026, converted 42% better than other traffic at the session level. Those are shoppers who used AI to decide and then bought on the merchant's own site. The conversion is happening; it is happening after the agent hands over.

## How Should the 61% Figure Be Read?

The survey's most quoted number deserves the most caution. Visa commissioned a survey that found consumers trust Visa more than any other brand to handle agentic payments. That does not make the figure wrong, but it does make it self-interested, and the release does not publish the scores of the other brands tested, so the size of Visa's lead cannot be checked.

There is also a question-wording effect worth naming. "Do you trust generative AI to handle payments" and "would you trust Visa to handle agentic transactions" are different questions. The first asks about an unfamiliar actor; the second attaches a familiar, regulated payment brand to the same act. The jump from 23% to 61% is best read as evidence that a known intermediary with fraud protection changes consumer comfort, not as a measure of Visa's specific advantage. The finding that holds up regardless of sponsor is the gap itself: people will delegate the search and hesitate at the payment.

## Why the Leading AI Assistants Have Stepped Back From Checkout

The trust data explains a pattern in product decisions that otherwise looks like retreat.

| Company | Decision | When |
|---|---|---|
| OpenAI | [Retired Instant Checkout in ChatGPT](https://www.digitalcommerce360.com/2026/03/06/openai-shifts-checkout-plans-agentic-commerce-strategy/), about six months after launch, returning the purchase step to merchants' own sites | March 2026 |
| Anthropic | Released open-source [commerce agents](/news-insights/anthropic-open-sources-claude-commerce-agents) that build the cart but never place an order or charge a card | September 2026 |
| Visa, Mastercard, Ant International | Announced a shared [Know Your Agent framework](/news-insights/know-your-agent-kya-framework-visa-mastercard-ant) to verify agents before they pay | September 2026 |

Each decision answers the same consumer signal. OpenAI kept discovery and gave up the transaction. Anthropic built the agent up to the edge of payment and stopped. The networks are working on the precondition for agent payment, which is proving who the agent is and who stands behind it. None of the three is betting that consumers will hand over the payment step soon without that proof in place.

The pattern applies most clearly to standalone AI assistants. Assistants built into a phone or a platform that already holds a trusted, biometrically secured wallet start from a different position. The Visa finding that trust jumps when a familiar payment brand is attached suggests their gap is smaller, although no survey cited here measures it directly.

## What Would Close the Trust Gap?

The survey measures an attitude, but the attitude breaks down into three questions a shopper needs answered before handing an agent the payment step. Each maps to infrastructure at a different stage of readiness.

| Shopper question | Infrastructure answer | Status, September 2026 |
|---|---|---|
| Is this agent who it says it is, and who is behind it? | Agent identity: Visa Trusted Agent Protocol, Ant's Agentic Mobile Protocol, and the new Know Your Agent framework linking them | Protocols live; cross-network framework announced without a specification |
| Did I actually authorise this purchase? | Verifiable authorisation: [Mastercard's Verifiable Intent](https://thepaypers.com/payments/news/mastercard-introduces-verifiable-intent-co-developed-with-google), co-developed with Google, which records the user's instruction and the agent's action in one tamper-resistant log | Open-sourced March 2026 |
| What happens if the agent gets it wrong? | Dispute rules for purchases where the disagreement is about what the agent was told to do | Not addressed in any of the announcements reviewed for this article |

The first two questions now have technical answers, even if they are not yet joined up. The third is only partly covered. Card dispute rules exist, but they were written for purchases a person made, and none of the announcements reviewed here say how a dispute is settled when the argument is about what the shopper instructed the agent to buy. That question has no public answer yet, and it is the one a consumer is most likely to ask. The 61% of respondents who said they would trust Visa with agentic transactions are, in effect, pointing at the answer they already know: a payment brand with established fraud protection and chargeback rights. Until agent purchases carry equally clear recourse, the gap between shopping and paying is unlikely to close on technology alone.

## Where the Data Is Thin

Three limits on the evidence should shape how far any merchant leans on it.

* **Attitudes, not behaviour.** Both the Visa and PYMNTS figures record what people say they would allow. No independent source cited here measures how many purchases agents actually complete today, only how much traffic AI sends to merchant sites.
* **United States only, fielded in May.** The Visa survey covers US adults and was fielded four months before release. Attitudes in markets with high mobile-wallet use, where Ant International operates, may differ.
* **Different grains.** The Visa and PYMNTS figures are measured per person. Adobe's conversion figures are measured per session. They support the same direction, but they cannot be combined into a single rate.

## What This Means for Merchants

The contrarian conclusion is that agentic checkout is not the near-term priority for most merchants, and the investment should go one step earlier.

There is a merchant-side reason to be unhurried as well. A purchase completed inside an assistant skips the merchant's own pages, and with them the cross-sell, the bundle and the account sign-up that happen there. Consumer hesitation and merchant incentive currently point the same way.

If consumers use agents to decide and then buy on the merchant's site, the commercial contest this holiday season is about being the product the agent recommends and then converting the shopper who arrives already decided. Two practical consequences follow.

The first is that product data an agent can read is worth more than a checkout an agent can complete. Accurate stock, prices that match across feed and page, and returns and delivery terms held as structured fields decide whether an agent recommends a product at all. None of that depends on the consumer trusting an agent with a card.

The second is that the handoff page matters more than it used to. A shopper arriving from an AI assistant has already compared options. The page they land on should confirm what the agent told them, product, price and availability, and get out of the way. Any mismatch between what the agent said and what the page shows is the fastest way to lose a pre-decided buyer.

The third is measurement. AI-referred shoppers behave differently from search or social visitors, so they should be reported as their own segment. Most analytics platforms record the referring domain of assistants such as ChatGPT, Perplexity and Gemini, which is enough to build a separate channel grouping and compare conversion, basket size and returns at the session level. Without that split, the effect this article describes is averaged into general organic traffic and becomes invisible to the people deciding where to invest.

Agent-completed checkout will come, and the identity work now under way between the networks is the path to it. The data says to prepare the catalogue and the landing experience first, and to treat agentic checkout as the step that follows trust rather than the one that creates it.`,
    reverifyTriggers: [
        "Visa publishes a second Trust Index wave or the full per-brand results",
        "OpenAI, Google or Anthropic reintroduce agent-completed checkout inside their assistants",
        "Know Your Agent framework publishes a specification or pilot",
        "Adobe or another independent panel publishes agent-completed (not AI-referred) conversion data"
    ],
    faqs: [
        {
            question: "What is agentic checkout?",
            answer: "Agentic checkout is the step where an AI agent completes a purchase on a shopper's behalf, including authorising payment, rather than handing the shopper back to the merchant's website to pay. It is the final and most sensitive stage of agentic commerce."
        },
        {
            question: "How many consumers trust AI to make payments?",
            answer: "Only 23% of US consumers trust generative AI to handle payment transactions on their behalf, according to Visa's Trust Index for agentic commerce, a Harris Poll survey of 2,065 US adults fielded in May 2026 and released on 9 September 2026."
        },
        {
            question: "Why won't consumers let AI agents pay for them?",
            answer: "The risk changes at the payment step. A poor recommendation costs a second search, while a wrong payment costs money and raises unresolved questions about disputes and chargebacks. PYMNTS Intelligence found 56% of consumers would let an agent search and compare products but only 37% would let one authorise payments."
        },
        {
            question: "What did Visa's CEO say about AI shopping?",
            answer: "Visa CEO Ryan McInerney said at the Goldman Sachs Communacopia + Technology Conference on 8 September 2026 that Visa is \"seeing adoption for shopping, but not yet for autonomous payments,\" and named trust as the barrier."
        },
        {
            question: "Did OpenAI stop ChatGPT Instant Checkout?",
            answer: "Yes. OpenAI retired Instant Checkout in March 2026, around six months after launch, and repositioned ChatGPT toward product discovery, with purchases completed on merchants' own sites."
        },
        {
            question: "Should merchants build for agentic checkout now?",
            answer: "Most merchants will see more return from making product data agent-readable and from optimising the landing page AI-referred shoppers arrive on. Consumer trust in agent-completed payment is low, and the agent identity standards meant to raise it have no published specification yet."
        },
        {
            question: "Is the Visa Trust Index independent research?",
            answer: "It was commissioned by Visa and conducted by Harris Poll. The overall trust figures are useful, but the finding that consumers trust Visa most should be read with the sponsor in mind, since the release does not publish the other brands' scores."
        }
    ]
},
{
    id: "53",
    slug: "shopify-webmcp-checkout-browser-agents",
    title: "Shopify Lets Browser Agents Finish Checkout, With Conditions",
    seoTitle: "Shopify WebMCP Checkout: How Browser AI Agents Place Orders",
    category: "Agentic Commerce",
    categoryPage: "/agentic-commerce",
    relatedSlugs: [
        "ucp-google-tech-council-governance-layer-agentic-commerce",
        "agentic-checkout-trust-gap-visa-trust-index",
        "know-your-agent-kya-framework-visa-mastercard-ant"
    ],
    date: "2026-10-07T04:20:00Z",
    dateModified: "2026-10-02T09:00:00Z",
    author: "AIV Research Desk",
    readTime: "7 min read",
    image: "/images/insights/shopify-webmcp-checkout-browser-agents.webp",
    imageAlt: "Monitor showing lines of code on a desk in a dark room lit with blue light",
    excerpt: "Shopify now lets AI agents in a shopper's browser fill in and place orders via WebMCP. The buyer must approve, and Shopify still prefers its server route.",
    reverifyTriggers: [
        "Shopify changes the list of checkouts excluded from Checkout WebMCP (three-page checkout, B2B, embedded, mobile SDK)",
        "WebMCP leaves Chrome origin trial, ships in a non-Chromium browser, or advances beyond a W3C Community Group draft",
        "Shopify publishes its WebMCP versus browser-automation test methodology on its own site",
        "Shopify changes its recommendation of Checkout MCP over Checkout WebMCP"
    ],
    content: `Shopify now lets an AI agent running in a shopper's browser complete a purchase on a Shopify store. A [developer changelog entry dated 28 September 2026](https://shopify.dev/changelog/posts/webmcp-support-for-checkout) added four **WebMCP** tools to Shopify checkout, so a browser agent can read the checkout, fill in delivery and payment details, and place the order "after buyer confirmation", with no merchant setup required. The catch sits in the same documentation: the tools skip several checkout types, the buyer still approves every order, and Shopify itself recommends a different, server-side route for most agents.

## What Did Shopify Announce?

The changelog adds four tools that Shopify checkout registers in the buyer's browser tab:

| Tool | What it does, per Shopify's documentation |
|---|---|
| \`get_checkout\` | Reads the current checkout state, or the order receipt on the Thank you page |
| \`update_checkout\` | Replaces buyer contact, fulfilment, discount codes, declared fields and payment |
| \`complete_checkout\` | Places the order after the buyer confirms it |
| \`navigate_to_storefront\` | Leaves checkout and returns the tab to the storefront |

Shopify states that the tools "don't expose a new API or require merchant configuration" and are rolling out to all eligible merchants. They complete a set that began in August 2026, when Shopify added [WebMCP tools to Liquid and Hydrogen storefronts](https://shopify.dev/changelog/webmcp-liquid-hydrogen.md) for catalogue search, cart management, policy lookup and a hand-off to checkout. The storefront set is \`search_catalog\`, \`browse_store\`, \`get_product\`, \`show_variant\`, \`get_cart\`, \`update_cart\`, \`cancel_cart\`, \`proceed_to_checkout\`, \`manage_orders\` and \`search_shop_policies_and_faqs\`, and Shopify's [WebMCP reference](https://shopify.dev/docs/api/web-mcp) says it is provided on every Liquid storefront with nothing to install. With both releases live, a browser agent can move from product search to a placed order by calling declared tools rather than simulating clicks on the page.

### What Can an Agent Change at Checkout?

The [Checkout WebMCP guide](https://shopify.dev/docs/agents/carts-and-checkout/checkout-webmcp) lists the fields \`update_checkout\` can set:

* Buyer email and phone number
* Shipping address, or a saved Shop Pay address
* Delivery option, delivery instructions and pickup location
* Discount codes
* Declared fields, such as a tax number or store credit
* Payment: a saved Shop Pay card, Shop Pay approval, and billing address

The tool uses replace semantics, so an agent has to send the complete desired state each time, including values it wants to keep. Shopify notes that checkout clears most omitted values, so an agent that sends only the changed field can wipe the rest.

## What Is WebMCP?

**WebMCP is a proposed web standard that lets a website register structured tools, with names, descriptions and input schemas, that an AI agent in the browser can call directly** instead of reading the screen and clicking through it. The [specification is a draft report of the W3C Web Machine Learning Community Group](https://github.com/webmachinelearning/webmcp), with editors from Microsoft and Google, and was first published in August 2025. Google's [Chrome developer documentation](https://developer.chrome.com/docs/ai/webmcp) describes it as a proposed standard currently available through an origin trial.

That status matters for merchants. Shopify's own [WebMCP reference](https://shopify.dev/docs/api/web-mcp) says agent support "is currently limited to Chromium-based browsers". A shopper using an agent inside Safari or Firefox gets none of this today, and a Community Group draft carries no guarantee of becoming a W3C standard.

## How Does Checkout WebMCP Keep the Buyer in Control?

The headline says agents can check out. The documentation says agents can prepare a checkout and submit it once a human agrees, and it puts the job of asking on the agent itself. Shopify's [Checkout WebMCP guide](https://shopify.dev/docs/agents/carts-and-checkout/checkout-webmcp) instructs developers: "Before you call \`complete_checkout\`, show the buyer the current order and total, and get their permission to place it."

Several steps stay with the buyer by design:

* **Shop Pay login and payment challenges** happen on the checkout page, and the agent waits for the status to change.
* **3D Secure authentication** and blocking checkout UI extensions hand control back to the buyer, per the [changelog](https://shopify.dev/changelog/posts/webmcp-support-for-checkout).
* **Review steps** return a \`requires_escalation\` status, and the buyer authorises on the page before the agent can try again.

Agents also have to identify themselves, and that work falls on the agent's developer, not the merchant. Shopify asks for browser requests to be signed with **Web Bot Auth**, using an Ed25519 key whose directory the developer registers with Shopify; the guide warns that without it, "bot detection might deprioritize or block your requests." It is the platform-side version of the agent identity problem that card networks are working on through their [Know Your Agent framework](/news-insights/know-your-agent-kya-framework-visa-mastercard-ant).

## Which Checkouts Does WebMCP Not Cover?

Shopify's [carts and checkout documentation](https://shopify.dev/docs/agents/carts-and-checkout) lists the checkouts where the tools are not registered, and tells agents to ask the buyer to finish on the page instead:

* Standard three-page checkout, unless the buyer checks out with Shop Pay
* B2B checkout
* Embedded checkout, and checkouts in mobile checkout SDKs
* Checkouts with merchandise from another shop
* Draft orders, order edits and payment collection

The first line is the one most merchants should check. On a store still running the three-page layout, a browser agent can only complete the order when the shopper pays with Shop Pay. Wholesale buyers on B2B checkout and shoppers inside mobile apps built on Shopify's checkout SDK are outside the release entirely. Checkout WebMCP also has no cancel tool, so an agent cannot abandon a checkout on the buyer's behalf.

## Why Does Shopify Recommend Checkout MCP Instead?

The most telling line in the release is not in the changelog. In its [carts and checkout guide](https://shopify.dev/docs/agents/carts-and-checkout), Shopify says it "recommends Checkout MCP" and to "Use Checkout WebMCP only when your agent is already operating in the buyer's browser."

The two routes share the same Universal Commerce Protocol (UCP) checkout object and statuses. They differ in where the agent lives:

| | Checkout MCP (Shopify's recommended route) | Checkout WebMCP (new) |
|---|---|---|
| Where the agent runs | Its own server | The buyer's browser tab |
| Depends on buyer's browser | No | Yes, Chromium-based only |
| Can create and cancel a checkout | Yes (\`create_checkout\`, \`cancel_checkout\`) | No; acts on the checkout the shopper already opened, reached from the storefront's \`proceed_to_checkout\` |
| Order placement | After the buyer completes payment on the storefront | After the buyer confirms in the tab |
| How the agent identifies itself | Authentication or a signed request | Web Bot Auth signature with a registered key |

The industry reading is that Shopify is covering both kinds of agent rather than betting on one. Assistants that run in the cloud, such as those inside chat apps, fit the server route. Agents built into browsers, which see the same page the shopper sees, fit WebMCP. A merchant on Shopify gets both without building either.

## Is WebMCP Faster Than Browser Automation?

Shopify's team says so, with numbers that deserve a careful read. Gil Greenberg, who works on Shopify's agentic commerce team, published a test that [Search Engine Journal reported on 29 September 2026](https://www.searchenginejournal.com/shopify-extends-webmcp-into-checkout-for-browser-agents/591478/). Both methods used the same model, prompts and starting conditions across ten checkout tasks on two test shops:

| Measure | WebMCP | Browser automation |
|---|---|---|
| Successful attempts | 60 of 60 | 56 of 60 |
| Time per attempt (excluding page setup) | 10.3 seconds | 27.4 seconds |
| Cost per attempt (at OpenAI's list prices) | 58% lower | Baseline |

On those figures, WebMCP was about 2.7 times faster per attempt. Three limits apply. The test ran on Shopify's own test shops with a single model. It excludes page setup time. And Search Engine Journal noted that one line of the original post gives a total that does not match the 60 attempts per method. The direction is plausible, since calling a declared tool removes the screen-reading step, but this is a vendor benchmark, not an independent one.

## What Does This Mean for Agent Developers?

For teams building agents rather than running stores, the documentation sets out a fairly strict pattern. The first decision is architectural: an agent that can run on a server should use Checkout MCP, and Checkout WebMCP is for agents that already live in the browser. A browser agent then signs its requests with Web Bot Auth using a registered key, since Shopify verifies only registered keys and unverified traffic risks being deprioritised or blocked.

The flow itself is a loop rather than a single call. The agent reads the checkout, updates it, shows the buyer the order and total, and asks permission. If the checkout returns a hand-off, such as a Shop Pay login or a review step, the buyer acts on the page in the same tab, and Shopify's [carts and checkout guide](https://shopify.dev/docs/agents/carts-and-checkout) tells the agent to refresh its tool list and call \`get_checkout\` again afterwards. Only a \`completed\` status from \`complete_checkout\` means an order was placed.

## What Should Shopify Merchants Do Now?

There is nothing to switch on: eligible stores already register the tools. The practical work is in the edges the tools expose.

* **Check your checkout layout.** If the store uses the three-page checkout, browser agents can only finish orders paid with Shop Pay.
* **Audit checkout UI extensions.** App-defined extension interactions are not covered by the tools, so any extension that blocks progress becomes a point where the agent stops and the buyer takes over.
* **Keep structured data accurate.** Agents call \`search_catalog\` and \`get_product\` rather than reading pages, so catalogue errors reach the agent directly.
* **Watch agent orders separately.** Shopper trust in agents paying remains low, with only 23% of US consumers trusting generative AI to handle payments in [Visa's Trust Index](https://investor.visa.com/news/news-details/2026/New-Visa-Research-Finds-Consumer-Trust-is-Accelerating-the-Path-to-Agentic-Commerce/default.aspx), released on 9 September 2026 (analysed in [the trust gap piece](/news-insights/agentic-checkout-trust-gap-visa-trust-index)), so expect early volume to be small and worth measuring on its own.

Shopify has given browser agents a declared path through checkout instead of a page to guess at. Whether shoppers let them use it is a separate question that no changelog can answer.`,
    faqs: [
        {
            question: "What is WebMCP?",
            answer: "WebMCP is a proposed web standard that lets a website register structured tools that an AI agent in the browser can call directly, instead of reading and clicking through the page. Its specification is a draft report of the W3C Web Machine Learning Community Group, with editors from Microsoft and Google."
        },
        {
            question: "Can AI agents complete checkout on Shopify stores?",
            answer: "Yes, on eligible checkouts. Since Shopify's 28 September 2026 changelog, browser agents can read and update a Shopify checkout through WebMCP and place the order with the complete_checkout tool after the buyer confirms the order and total."
        },
        {
            question: "Do Shopify merchants need to set anything up for WebMCP checkout?",
            answer: "No. Shopify says the checkout WebMCP tools do not expose a new API or require merchant configuration, and they are rolling out to all eligible merchants. Merchants should still check whether their checkout type is excluded."
        },
        {
            question: "Which Shopify checkouts do not support WebMCP?",
            answer: "Shopify does not register the tools on standard three-page checkout unless the buyer uses Shop Pay, B2B checkout, embedded checkout, mobile checkout SDKs, checkouts with merchandise from another shop, or draft orders, order edits and payment collection."
        },
        {
            question: "What is the difference between Checkout MCP and Checkout WebMCP?",
            answer: "Checkout MCP runs from the agent's own server and can create and cancel checkouts, while Checkout WebMCP runs in the buyer's browser tab and acts only on the checkout already open there. Shopify recommends Checkout MCP and says to use WebMCP only when the agent already operates in the buyer's browser."
        },
        {
            question: "Which browsers support WebMCP?",
            answer: "Shopify says agent support for WebMCP is currently limited to Chromium-based browsers. Google's Chrome documentation describes WebMCP as a proposed standard available through an origin trial."
        }
    ]
},
{
    id: "54",
    slug: "what-is-an-agentic-browser",
    title: "What Is an Agentic Browser? Chrome, Comet and the Atlas Exit",
    category: "Agentic Commerce",
    categoryPage: "/agentic-commerce",
    relatedSlugs: [
        "what-is-agentic-commerce",
        "agentic-checkout-trust-gap-visa-trust-index",
        "know-your-agent-kya-framework-visa-mastercard-ant"
    ],
    date: "2026-10-07T12:21:00Z",
    dateModified: "2026-10-06T08:00:00Z",
    author: "AIV Research Desk",
    readTime: "9 min read",
    image: "/images/insights/what-is-an-agentic-browser.webp",
    imageAlt: "Close-up of a laptop keyboard lit blue by its half-open screen in a dark room",
    excerpt: "An agentic browser has an AI agent that clicks, types and checks out for you. Here is who makes them, what a US appeals court ruled, and what merchants face.",
    reverifyTriggers: [
        "Amazon v. Perplexity (N.D. Cal. 3:25-cv-09514, 9th Cir. 26-1444): rehearing, Supreme Court petition, or a ruling on remand",
        "Chrome auto browse leaves the US-only or AI Pro/Ultra-only rollout",
        "OpenAI ships a new standalone browser or changes where ChatGPT's browser agent runs",
        "Google or Perplexity publishes a material change to agent purchase confirmation or prompt-injection defences"
    ],
    content: `An **agentic browser** is a web browser with a built-in AI agent that can click, scroll, type and fill in forms on the user's behalf, rather than only summarising the page in front of them. As of October 2026 the most prominent examples are Google Chrome with Gemini's **auto browse** and Perplexity's **Comet**, while OpenAI's standalone **ChatGPT Atlas** browser stopped working on 9 August 2026 after OpenAI moved its agent features into ChatGPT. For merchants the most important recent development is legal, not technical: on 4 August 2026 a US federal appeals court ruled that when a shopper directs Comet's agent on Amazon, it is the shopper, not Perplexity, who accesses Amazon's site.

That ruling, the security record of the category and the way these browsers hand control back at checkout all shape what an agentic browser means for a store. This explainer covers each in turn, using the vendors' own documentation and the court's opinion as sources.

## What Is an Agentic Browser, Exactly?

An agentic browser combines two things: an ordinary browser that renders websites, and a model that can operate that browser through the same buttons and fields a person uses. Google describes Chrome's version as "a powerful agentic experience that handles multi-step chores on your behalf" in its [Gemini 3 in Chrome announcement](https://blog.google/products-and-platforms/products/chrome/gemini-3-auto-browse/). OpenAI described Atlas as "a new web browser built with ChatGPT at its core" whose agent mode could open tabs and click through sites to complete a task, such as adding a recipe's ingredients to a grocery cart, in its [October 2025 launch post](https://openai.com/index/introducing-chatgpt-atlas/).

The mechanics are visible in court records. The Ninth Circuit's [opinion in Amazon v. Perplexity](https://cdn.ca9.uscourts.gov/datastore/opinions/2026/08/04/26-1444.pdf) describes Comet's Assistant at work: it "takes screenshots of the browser view, sends those screenshots from the user's computer to Perplexity's servers, and receives instructions from Perplexity's servers on how to navigate Amazon.com." The browser runs locally; the reasoning runs in the vendor's cloud, which means images of whatever the user's browser shows, including signed-in account pages, leave the device while the agent works.

Three distinctions keep the term precise:

* **Agentic browser vs AI browser.** A browser with a chat sidebar that answers questions about the page is an AI browser. It becomes agentic when the assistant can take actions, such as filling a form or placing an item in a cart.
* **Agentic browser vs shopping agent.** A shopping agent can work through an API or protocol without ever loading a web page. An agentic browser works through the same pages a human sees, which is why it can operate on almost any site without that site's cooperation.
* **Agentic browser vs crawler.** A crawler fetches pages in bulk for an index or a training set. An agentic browser acts for one user, inside that user's session, often while the user is signed in.

## Which Agentic Browsers Exist in 2026?

The category has split into agents added to an existing browser and browsers built around an agent. The table below is limited to what each vendor's own pages state.

| Product | Maker | Agent feature | Availability (per vendor) | Status, October 2026 |
|---|---|---|---|---|
| Chrome with Gemini | Google | Auto browse | Google AI Pro and Ultra subscribers in the US on Windows, macOS and Chromebook Plus; added for AI Pro and Ultra on US Android on 18 August 2026 | Live |
| Comet | Perplexity | Comet Assistant | Limited release 9 July 2025; free to download worldwide from 2 October 2025 | Live |
| ChatGPT Atlas | OpenAI | Agent mode (preview for Plus, Pro and Business at launch) | Launched on macOS 21 October 2025 | Stopped working 9 August 2026; agent features moved into ChatGPT and Codex |

Sources: [Google, Gemini in Chrome on desktop](https://blog.google/products-and-platforms/products/chrome/gemini-3-auto-browse/); [Google, Gemini in Chrome on Android](https://blog.google/products-and-platforms/products/chrome/gemini-in-chrome-android-auto-browse/); [Perplexity, "The internet is better on Comet"](https://www.perplexity.ai/hub/blog/comet-is-now-available-to-everyone-worldwide); [OpenAI Help Center, Atlas deprecation](https://help.openai.com/en/articles/20001371-evolving-atlas-into-chatgpt-for-browser-based-agentic-work).

## What Happened to ChatGPT Atlas?

OpenAI shut Atlas down less than ten months after launch. Its [help centre article](https://help.openai.com/en/articles/20001371-evolving-atlas-into-chatgpt-for-browser-based-agentic-work) says OpenAI is "deprecating Atlas and moving browser-based agentic capabilities into ChatGPT and Codex", with Atlas "scheduled to stop working on August 9, 2026" after a wind-down of about 30 days from a planned 9 July announcement. OpenAI now points users to the ChatGPT desktop app for "deeper agentic browser work" and to a ChatGPT extension or sidebar for Chrome.

The standalone browser did not survive; the agent did. OpenAI's stated aim is "a more capable browser experience in ChatGPT", and its article points browser agent work to the ChatGPT desktop app and a ChatGPT extension or sidebar for Chrome, where users already are, rather than in a separate browser people had to switch to. Google took that route from the start by putting auto browse inside Chrome. For a merchant, the likely consequence is that more agent sessions will arrive through mainstream browsers and assistants than through a separate, easily spotted agent browser.

## How Does an Agentic Browser Buy Something?

Google and OpenAI both designed their agents to stop short of paying unsupervised. Chrome's auto browse "is designed to pause and explicitly ask for your confirmation or prompt you to complete some tasks like making a purchase or posting on social media", according to [Google's announcement](https://blog.google/products-and-platforms/products/chrome/gemini-3-auto-browse/). Google's [security architecture post](https://blog.google/security/architecting-security-for-agentic/) of 8 December 2025 lists the moments Chrome asks the user first: before visiting sensitive sites such as banking or medical sites, before signing in through Google Password Manager, and before consequential actions such as "purchases or payments". OpenAI's Atlas agent, at launch, would "pause to ensure you're watching it take actions on specific sensitive sites such as financial institutions" and could not download files or install extensions ([OpenAI](https://openai.com/index/introducing-chatgpt-atlas/)).

So in practice a screen-driving agentic browser does the browsing, comparing and form-filling, then hands the final step back to the person, on the merchant's own checkout page.

There is a second route running alongside the screen-driving one. Google's Chrome announcement says Chrome will support the **Universal Commerce Protocol (UCP)**, "a new open standard for agentic commerce co-developed with industry leaders including Shopify, Etsy, Wayfair and Target". UCP lets an agent complete a structured checkout instead of clicking through the merchant's pages, so on that route the confirmation step is defined by the protocol and the agent, not by the merchant's checkout page (see our [explainer on agentic commerce](/news-insights/what-is-agentic-commerce) for how the protocols fit together).

| | Screen-driving agent | Protocol checkout (e.g. UCP) |
|---|---|---|
| How the agent sees the store | Screenshots and page content | Structured data the merchant exposes |
| Merchant cooperation needed | None | Yes, the merchant implements the protocol |
| Works on | Almost any website | Merchants that support the protocol |
| Who confirms the purchase | The user, at the vendor's confirmation step | Set by the protocol and the agent's own rules |

## Is It Legal for an Agentic Browser to Shop on a Store That Objects?

Amazon tested that question against Perplexity and, so far, lost. Amazon filed its complaint in November 2025 under the federal Computer Fraud and Abuse Act and California's computer data access law, and after a hearing in March 2026 the district court granted Amazon a preliminary injunction. On 4 August 2026 a Ninth Circuit panel [vacated that injunction](https://cdn.ca9.uscourts.gov/datastore/opinions/2026/08/04/26-1444.pdf) and sent the case back to the district court.

The court's reasoning turns on who does the accessing. "However advanced the Assistant currently is, it is a tool, not a person for statutory purposes," the opinion says, and "it is the user who 'accesses' Amazon's computers, with the help of the Assistant." The opinion also records what the dispute was really about: Perplexity's decision not to use a **user-agent string** that would tell Amazon an AI agent had been activated, which would have let Amazon block it.

Two limits matter. The panel states that it does "not establish a new legal regime governing agentic AI" and does not address other theories, such as tort claims. And the case continues on remand. What the ruling does signal, at the preliminary stage and within the Ninth Circuit, is that a store is unlikely to be able to rely on computer-hacking law to stop a customer's own browser agent from using its site.

## Why Is Prompt Injection the Category's Hardest Problem?

**Indirect prompt injection** is an attack in which instructions hidden in a web page, email or image are read by the agent and followed as if the user had given them. Google calls it "the primary new threat facing all agentic browsers" ([Google](https://blog.google/security/architecting-security-for-agentic/)).

Brave's security team demonstrated the risk against Comet in August 2025. Its [write-up](https://brave.com/blog/comet-prompt-injection/) found that when asked to summarise a page, Comet fed the page to its model "without distinguishing between the user's instructions and untrusted content from the webpage." In Brave's proof of concept, an instruction hidden behind a spoiler tag in a Reddit comment led the agent to read a one-time password from the user's Gmail and post it back to Reddit. A postscript to the post says that on further testing "Perplexity still hasn't fully mitigated the kind of attack described here." Brave's conclusion was that "traditional Web security assumptions don't hold for agentic AI."

Vendors are responding with architecture rather than single fixes. Google's Chrome design adds a **User Alignment Critic**, a separate model that checks each proposed action and is isolated from untrusted web content, and **Agent Origin Sets**, which limit the agent to sites relevant to the task. Google also offers up to $20,000 through its Vulnerability Rewards Program for breaches of these boundaries. OpenAI's Atlas launch post acknowledged that agents "are susceptible to hidden malicious instructions" that "could lead to stealing data from sites you're logged into."

For merchants this cuts both ways. A product page, review or listing can carry injected text that redirects an agent, so user-generated content on a store is now part of its security surface.

## What Should Merchants Do About Agentic Browsers?

Agentic browsers are not a channel a merchant opts into. They arrive whether the store prepares or not, so the work is recognising them and making sure they can finish the job correctly.

* **Learn to recognise declared agents.** Visa's Trusted Agent Protocol and Mastercard's Agent Pay both use **Web Bot Auth**, a cryptographic signature on agent requests, so that a merchant can "identify a registered agent and distinguish whether a particular interaction is intended to browse or to pay", according to [Cloudflare](https://blog.cloudflare.com/secure-agentic-commerce/), whose network verifies that traffic. Cloudflare's [bot documentation](https://developers.cloudflare.com/bots/concepts/bot/signed-agents/) now labels agents that many end users operate as "Intermediary" verified bots, as of 1 July 2026. In the Amazon case the court records that Perplexity did not use a user-agent string identifying its agent, so recognition cannot depend on every agent declaring itself.
* **Do not build a strategy on blocking.** After the Ninth Circuit ruling, a blanket block on customer-directed agents has weaker legal backing in that circuit, and blocking also turns away a customer who chose to shop that way.
* **Make the hand-back step clean.** Chrome and Atlas both return control to the person at payment or sign-in. A checkout that keeps the agent-built cart and entered details intact when the person takes over converts the agent's work; one that times out or forces the customer to start again does not. That human step is where agent-assisted sales are won or lost; our analysis of [the agentic checkout trust gap](/news-insights/agentic-checkout-trust-gap-visa-trust-index) looks at how far shoppers trust agents to pay.
* **Moderate content as agent input.** Accurate product data helps an agent compare correctly, and moderated reviews and listings reduce the room for injected instructions.
* **Watch the protocol route.** With Chrome committed to UCP, the structured-checkout path and the screen-driving path are converging in the same browser. Identity schemes such as [Know Your Agent](/news-insights/know-your-agent-kya-framework-visa-mastercard-ant) are the other half of that picture.

The agentic browser is less a new product category than a new kind of visitor. The browsers will keep changing names and owners, as Atlas showed; the visitor will not go away.`,
    faqs: [
        {
            question: "What is an agentic browser?",
            answer: "An agentic browser is a web browser with a built-in AI agent that can click, scroll, type and fill in forms for the user, not just summarise pages. Examples in 2026 include Google Chrome with Gemini auto browse and Perplexity's Comet."
        },
        {
            question: "What is the difference between an AI browser and an agentic browser?",
            answer: "An AI browser adds an assistant that answers questions about the page you are on. An agentic browser goes further: its agent takes actions on websites, such as filling forms or adding items to a cart, usually pausing for the user to confirm purchases."
        },
        {
            question: "Is ChatGPT Atlas still available?",
            answer: "No. OpenAI deprecated ChatGPT Atlas and scheduled it to stop working on 9 August 2026, moving its browser-based agent features into ChatGPT and Codex. OpenAI now points users to the ChatGPT desktop app and a ChatGPT extension or sidebar for Chrome."
        },
        {
            question: "Can an agentic browser buy things without my approval?",
            answer: "The major agentic browsers are designed to pause before a purchase. Google says Chrome auto browse asks for explicit confirmation before actions such as making a purchase, and its security design requires user confirmation before payments and Password Manager sign-ins."
        },
        {
            question: "Is it legal for an agentic browser to shop on Amazon?",
            answer: "On 4 August 2026 the Ninth Circuit vacated a preliminary injunction that had barred Perplexity's Comet agent from Amazon, finding that the user, not Perplexity, accessed Amazon's site. The court said its ruling is limited to the record before it, and the case continues in the district court."
        },
        {
            question: "Are agentic browsers safe to use?",
            answer: "Agentic browsers carry a specific risk called indirect prompt injection, where hidden instructions on a web page hijack the agent. Google calls it the primary new threat facing all agentic browsers, and Brave demonstrated it against Comet in 2025, so vendors now add confirmation steps and isolated checking models."
        },
        {
            question: "How should online stores prepare for agentic browsers?",
            answer: "Online stores should learn to recognise signed agent traffic through schemes such as Web Bot Auth, keep product data accurate, and make the checkout step clear for the human who confirms the purchase. Blocking customer-directed agents has weaker legal backing in the Ninth Circuit after the Amazon v. Perplexity ruling."
        }
    ]
},
{
        id: "55",
        slug: "what-are-ai-shopping-agents",
        title: "What AI Shopping Agents Are, and What They Need From Merchants",
        seoTitle: "AI Shopping Agents: What They Are and What Merchants Must Expose",
        category: "Agentic Commerce",
        categoryPage: "/agentic-commerce",
        relatedSlugs: [
            "what-is-agentic-commerce",
            "anthropic-open-sources-claude-commerce-agents",
            "what-agentic-payments-are-why-every-commerce-platform-building-one"
        ],
        date: "2026-10-10T09:38:00Z",
        dateModified: "2026-10-10T09:38:00Z",
        author: "AIV Research Desk",
        readTime: "8 min read",
        image: "/images/insights/what-are-ai-shopping-agents.webp",
        imageAlt: "Narrow automated warehouse aisle between tall blue steel racks stacked with shrink-wrapped pallets",
        excerpt: "AI shopping agents search, compare and sometimes buy for shoppers. ChatGPT, Google, Amazon and Anthropic's agent all start from one input: your product data.",
        reverifyTriggers: [
            "OpenAI reinstates in-chat checkout or changes the ACP feed spec's required fields",
            "Google UCP checkout reaches the UK or adds new required Merchant Center attributes",
            "Amazon opens the direct (non-intermediary) Shop Direct feed or changes Buy for Me eligibility"
        ],
        content: `**AI shopping agents** are AI systems that search, compare and, in some cases, buy products on a shopper's behalf, working from a merchant's structured data rather than from its web pages. In 2026 the four best-documented examples, OpenAI's ChatGPT shopping, Google's AI Mode and Gemini, Amazon's Buy for Me, and Anthropic's open-source reference agent, all ask merchants for the same core thing first: a machine-readable catalogue with current price and availability. Checkout is where they differ, and the trend this year has been toward handing the purchase back to the merchant.

## What Is an AI Shopping Agent?

An AI shopping agent is software that takes a shopping goal in natural language ("waterproof trail shoes under £120 that arrive by Friday"), queries one or more merchants' product data, and returns a shortlist, a cart, or a completed order. It differs from a search engine in that it acts across steps, and from a chatbot on a retailer's own site in that it usually works across many merchants at once.

Three working categories cover the agents live or documented today:

* **Discovery agents** find and compare products, then hand the shopper to the merchant's own site to pay. ChatGPT shopping has worked this way since March 2026.
* **Purchasing agents** complete the order themselves after the shopper confirms. Amazon's Buy for Me and Google's checkout in AI Mode sit here.
* **Merchant-side agents** run on a retailer's own storefront and act for that retailer's customers. Anthropic's commerce-agents repository is a reference build of this type.

The term overlaps with **agentic commerce**, which is the wider system of protocols, payments and trust layers these agents run on. Our [agentic commerce explainer](/news-insights/what-is-agentic-commerce) covers that stack; this piece covers the agents themselves and what they read.

## Which AI Shopping Agents Exist in 2026?

**OpenAI** runs shopping inside ChatGPT on the [Agentic Commerce Protocol (ACP)](https://developers.openai.com/commerce/guides/key-concepts), which it [co-developed with Stripe](https://stripe.com/newsroom/news/stripe-openai-instant-checkout). OpenAI's developer documentation describes three flows a merchant implements: a product feed, an agentic checkout specification, and a delegated payment specification. The same page states that "OpenAI is not the merchant of record" and that merchants bring their own payment service provider. The pages we checked do not say whether the checkout and payment specifications have been retired since the March change described next. In March 2026 OpenAI stepped back from completing purchases inside ChatGPT. It told [Digital Commerce 360](https://www.digitalcommerce360.com/2026/03/24/openai-agentic-commerce-updates-chatgpt-walmart/) that "the initial version of Instant Checkout did not offer the level of flexibility that we aspire to provide, so we're allowing merchants to use their own checkout experiences while we focus our efforts on product discovery." The same report names Target, Sephora, Nordstrom, Lowe's, Best Buy, The Home Depot and Wayfair as retailers integrated with ACP for discovery.

**Google** announced the [Universal Commerce Protocol (UCP)](https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/) on 11 January 2026, co-developed with Shopify, Etsy, Wayfair, Target and Walmart. It powers shopping in AI Mode in Search and the Gemini app, where shoppers at eligible US retailers can check out with Google Pay or PayPal. The [UCP specification](https://ucp.dev/), published under Apache 2.0, defines catalogue search and lookup, cart building, identity linking, checkout and order management, plus booking and food ordering. At Google I/O on 19 May 2026, Google announced a [Universal Cart](https://blog.google/products-and-platforms/products/shopping/google-shopping-cart/) across Search and Gemini, named Nike, Sephora, Target, Ulta Beauty, Walmart and Wayfair among checkout partners, and said UCP checkout would expand to Canada and Australia, and later the UK.

**Amazon** expanded Buy for Me to third-party merchant sites on 11 March 2026, according to [TechCrunch](https://techcrunch.com/2026/03/11/amazon-expands-a-program-that-lets-customers-shop-from-other-retailers-sites/). The agent handles the purchase on the merchant's site and the shopper only confirms the order. TechCrunch does not describe the technical mechanism, and the sources checked document no merchant-side cart or checkout interface for it. Its sibling programme, Shop Direct, now accepts merchant product feeds through Feedonomics, Salsify and CedCommerce, so Amazon search and its Rufus assistant can send shoppers to the merchant's own site. A direct feed option without an intermediary was described as coming soon.

**Anthropic** published [commerce-agents](https://github.com/anthropics/commerce-agents), an Apache 2.0 reference implementation of a customer-facing shopping agent and a back-office merchant agent. It is a blueprint, not a consumer product; our [earlier analysis](/news-insights/anthropic-open-sources-claude-commerce-agents) covers what it does and does not ship.

## What Do AI Shopping Agents Need From Merchants?

Reading the four sets of documentation side by side shows the same merchant surface requested in slightly different shapes. The table below is our comparison of the published specifications and announcements, checked on 29 September 2026.

| Merchant surface | ChatGPT (ACP) | Google AI Mode and Gemini (UCP) | Amazon Buy for Me and Shop Direct | Anthropic reference agent |
|---|---|---|---|---|
| Product catalogue | Product feed, 9 required fields | Merchant Center feeds, plus new conversational attributes | Product feed via Feedonomics, Salsify or CedCommerce | \`search_products\`, \`get_product_details\` |
| Cart | Not documented in the pages checked | Cart building capability | Not documented for merchants | \`get_cart\`, \`add_to_cart\`, \`update_cart_item\`, \`remove_from_cart\` |
| Who completes checkout | Merchant's own checkout since March 2026 | Checkout in AI Mode or Gemini with Google Pay or PayPal for eligible retailers; merchant stays merchant of record | Amazon's agent, on the merchant's site | The host application; no method places an order |
| Orders and tracking | Not documented in the pages checked | Order management capability | Tracked by the shopper in Amazon's "Buy for Me Orders" | \`get_orders\`, \`get_order\` |
| Policies and help content | Optional feed fields: \`return_policy\`, \`accepts_returns\`, \`return_deadline_in_days\` | Not documented in the pages checked | Not documented in the pages checked | \`search_policies\` |
| Delivery options | Optional feed fields: \`shipping_price\`, \`shipping\` | Not documented in the pages checked | Not documented in the pages checked | \`get_fulfillment_options\` |

Two rows matter most. The catalogue row is filled in every column: no agent in the table works without structured product data. The checkout row is the one that changes most often, and it has been moving back toward the merchant.

### The Product Feed Is the Price of Entry

The **product feed** is a structured file of every product a merchant sells, with identifiers, prices and stock status, submitted to the agent platform on a schedule. OpenAI's [feed specification](https://developers.openai.com/commerce/specs/feed) lists nine required fields: \`item_id\`, \`title\`, \`description\`, \`url\`, \`brand\`, \`seller_name\`, \`image_url\`, \`availability\` and \`price\`. It accepts JSONL or Google-compatible tab or comma-delimited files. It sets no fixed refresh interval; it tells merchants to keep price and availability current and to update the feed when a sale starts or ends.

Google asks for Merchant Center feeds with new attributes for product questions, compatible accessories and substitutes, according to its [January announcement](https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/). Those attributes exist so an agent can answer the follow-up question a shopper asks, not only the first search.

### Policies and Delivery Are Part of the Product

Anthropic's reference agent makes explicit what the platform specifications leave implied. Its \`StorefrontBackend\` interface has fourteen methods, and three of them cover policies, delivery options and customer preferences rather than products. An agent comparing two merchants on the same item can only weigh delivery date or return window if those are exposed as data. A policy that lives only in a PDF linked from a footer is a policy the agent cannot compare.

The vocabulary for publishing this as data already exists. Schema.org's [MerchantReturnPolicy](https://schema.org/MerchantReturnPolicy) type carries fields such as \`merchantReturnDays\`, \`returnFees\` and \`applicableCountry\`, and attaches to a product or offer through \`hasMerchantReturnPolicy\`. Its [OfferShippingDetails](https://schema.org/OfferShippingDetails) type carries \`deliveryTime\`, \`shippingRate\` and \`shippingDestination\` through an offer's \`shippingDetails\` property. None of the four agent platforms above documents whether it reads this markup, so treat it as the portable baseline, alongside whatever policy fields each platform's own feed asks for.

## Why Checkout Is the Wrong Place to Start

The common framing of AI shopping agents centres on the agent pressing "buy". The 2026 record points the other way. OpenAI moved checkout back to merchants in March. Anthropic's reference agent was built so that "no method places an order or moves money", in the words of its own source code. Google's checkout keeps the retailer as merchant of record, as its [UCP developer guide](https://developers.google.com/merchant/ucp) states: "You remain the Merchant of Record."

The part of the journey every agent does own is selection: which products appear in the shortlist, and in what order. That decision is made from feed data before any checkout protocol is called. A merchant with a clean, current, attribute-rich feed is eligible across all four agents in the table. A merchant with a perfect checkout integration and a thin feed is eligible for none of the shortlists that lead to it.

This is also why consumer trust data matters here. Our [analysis of Visa's Trust Index](/news-insights/agentic-checkout-trust-gap-visa-trust-index) found shoppers far more willing to let AI find a product than pay for it. The agents' own product decisions this year match that.

## Where AI Shopping Agents Are Still Unproven

Several things the market would like to know are not yet public:

* **Merchant of record outside Google and OpenAI.** Google and OpenAI state that the merchant keeps that role. The sources checked for Amazon's Buy for Me and Anthropic's reference agent do not state it either way.
* **Conversion and volume.** None of the four sources above publishes how many purchases their agents complete or influence. Any figure claiming a share of retail sales made by AI shopping agents should be traced to its method before it is repeated.
* **Ranking logic.** No platform documents how its agent orders a shortlist. The feed fields are published; the weighting is not.
* **UK availability.** Google has said UCP checkout will reach the UK after Canada and Australia, without giving a date. The OpenAI and Amazon sources above do not set out UK availability for their merchant programmes.

## What Should a Merchant Do First?

On the evidence of the published specifications, the order of work is:

1. **Audit the catalogue feed** against the strictest required-field list you face. OpenAI's nine fields are a practical baseline.
2. **Make price and stock current.** OpenAI's specification tells merchants to update the feed when a sale starts or ends, and Amazon's Shop Direct is built on the same inventory and pricing feed data.
3. **Turn policies into data.** Delivery options, returns windows and substitutes should exist as structured fields, such as schema.org return-policy and shipping-details markup plus each platform's feed attributes, not only as page copy.
4. **Choose checkout integrations last,** once the feed is winning shortlists, and expect the checkout terms to keep changing.

The agents differ on who presses "buy". They agree on what they read first, and that part is in the merchant's control today.`,
        faqs: [
            {
                question: "What are AI shopping agents?",
                answer: "AI shopping agents are AI systems that search, compare and sometimes buy products for a shopper, working from merchants' structured product data. Examples in 2026 include ChatGPT shopping, Google's AI Mode and Gemini, Amazon's Buy for Me, and Anthropic's open-source commerce-agents reference build."
            },
            {
                question: "Do AI shopping agents complete the purchase themselves?",
                answer: "Some do and some do not. Amazon's Buy for Me completes the purchase after the shopper confirms, and Google offers checkout for eligible US retailers in AI Mode. OpenAI moved ChatGPT back to merchants' own checkout in March 2026."
            },
            {
                question: "What data do AI shopping agents need from a merchant?",
                answer: "Every major AI shopping agent needs a structured product feed with current price and availability. OpenAI's feed specification requires nine fields, including item_id, title, description, url, brand, seller_name, image_url, availability and price. Google adds conversational attributes such as compatible accessories and substitutes."
            },
            {
                question: "Is the merchant still the merchant of record when an AI agent shops?",
                answer: "Yes, under both OpenAI's and Google's published terms. OpenAI's documentation states it is not the merchant of record in the Agentic Commerce Protocol, and Google's UCP guide tells merchants they remain the merchant of record."
            },
            {
                question: "What is the difference between ACP and UCP for AI shopping agents?",
                answer: "ACP is the Agentic Commerce Protocol from OpenAI and Stripe, used by ChatGPT; UCP is the Universal Commerce Protocol from Google and retail partners, used by AI Mode and Gemini. Both start from a product feed, but UCP also defines cart, identity linking, checkout and order management capabilities."
            },
            {
                question: "Are AI shopping agents available in the UK?",
                answer: "Not fully confirmed. Google has said UCP checkout will expand to Canada and Australia and later the UK, without giving a date. OpenAI and Amazon have not set out UK availability for the merchant programmes described here in the sources checked."
            }
        ]
    },
    {
        id: "56",
        slug: "what-is-agentic-search",
        title: "What Is Agentic Search? Two Meanings, and What Each Changes",
        category: "Agentic AEO",
        categoryPage: "/agentic-aeo",
        relatedSlugs: [
            "what-is-answer-engine-optimization",
            "google-ai-overviews-citations-fell-76-to-38-percent",
            "what-is-an-agentic-browser"
        ],
        date: "2026-10-13T07:19:50Z",
        dateModified: "2026-10-13T07:19:50Z",
        author: "AIV Research Desk",
        readTime: "7 min read",
        image: "/images/insights/what-is-agentic-search.webp",
        imageAlt: "Long-exposure light trails streaking under a concrete highway overpass at night, lit blue",
        excerpt: "Agentic search means an AI that runs many searches itself, then often acts on the result. Here is how Google, OpenAI and Anthropic use it, and what sites need.",
        reverifyTriggers: [
            "Google ships flight or hotel booking completed inside AI Mode (announced as a future feature on 17 November 2025)",
            "Google changes the 'no additional requirements' line on its AI features and your website page",
            "OpenAI changes how OAI-SearchBot or ChatGPT-User treat robots.txt"
        ],
        content: `**Agentic search** is search in which an AI system, rather than the person, decides what to look up: it breaks a request into sub-questions, runs many searches, reads what comes back, and keeps going until it can answer or act. The term is used for two related things. In consumer products such as Google's AI Mode it means a search engine that does legwork on your behalf, up to finding a table or buying an item. In AI engineering it means an agent that retrieves information step by step with tools, instead of relying on a single lookup in a pre-built index.

Both meanings describe the same shift: the searcher is increasingly software. This explainer separates the two, shows where each is live as of October 2026 using the vendors' own documentation, and sets out what that means for merchants and publishers whose pages the agents read.

## What Does Agentic Search Mean?

Traditional search takes one query and returns a ranked list. The person reads, refines and clicks. Agentic search moves those steps to the machine. The system plans the sub-queries, judges the results, and either writes a synthesised answer or carries on to an action such as checking availability.

The two meanings differ mainly in who the search is for and what happens at the end.

| | Agentic search in consumer products | Agentic search in AI engineering |
|---|---|---|
| Who uses it | Shoppers, diners, researchers | Developers building agents |
| What it searches | The open web, merchant and booking partners | Files, databases, the web, internal tools |
| How it searches | Many related queries planned by the system | The agent calls search tools in a loop, choosing the next query from the last result |
| What it ends with | An answer, a shortlist, a booking link or a purchase | Context the agent uses to finish its task |
| Examples | Google AI Mode, OpenAI deep research | Claude Code navigating a codebase |

## How Google Uses Agentic Search in AI Mode

**Query fan-out** is the clearest documented mechanism. Google's own guidance for site owners, [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features), says both AI Overviews and AI Mode "may use a 'query fan-out' technique", issuing "multiple related searches across subtopics and data sources" to develop a response. One question from a user becomes many queries issued by Google's system.

Google then added actions on top of the searching. On 21 August 2025 Google [announced agentic capabilities in AI Mode](https://blog.google/products-and-platforms/products/search/ai-mode-agentic-personalized/): a user could ask for a dinner reservation with constraints such as party size, date, time, location and cuisine, and AI Mode would "find real-time availability for restaurants that meet your specific needs." It launched for Google AI Ultra subscribers in the US through a Labs experiment, with partners including OpenTable, Resy, Tock, Ticketmaster, StubHub, SeatGeek and Booksy.

The rollout since then, from Google's own posts:

| Date | Capability | Availability | Source |
|---|---|---|---|
| 21 Aug 2025 | Restaurant reservations found across booking platforms | US, AI Ultra, Labs | [Google](https://blog.google/products-and-platforms/products/search/ai-mode-agentic-personalized/) |
| 13 Nov 2025 | Agentic checkout: Google buys a tracked item on the merchant's site with Google Pay, after confirmation | US, eligible merchants | [Google](https://blog.google/products-and-platforms/products/shopping/agentic-checkout-holiday-ai-shopping/) |
| 13 Nov 2025 | "Let Google Call": Google calls nearby stores about stock, price and promotions | US, toys, health and beauty, electronics | [Google](https://blog.google/products-and-platforms/products/shopping/agentic-checkout-holiday-ai-shopping/) |
| 17 Nov 2025 | Restaurant booking without Labs opt-in; event tickets and local appointments for Labs users | US | [Google](https://blog.google/products-and-platforms/products/search/agentic-plans-booking-travel-canvas-ai-mode/) |
| 10 Apr 2026 | Restaurant booking with eight UK partners | UK | [Google](https://blog.google/company-news/inside-google/around-the-globe/google-europe/united-kingdom/ai-mode-restaurants-uk/) |

Two details matter for businesses. First, in most of these flows the person still takes the last step. Google's August post says AI Mode "links you directly to the booking page, so you can easily take the last step," and the UK post says users "finalise your booking through partners." Second, where Google does complete the transaction itself, it asks first. For agentic checkout Google says it will "always ask for your permission first, and only buy after you've confirmed the purchase and shipping details." The merchants named at launch were Wayfair, Chewy, Quince and select Shopify merchants.

Flights and hotels are not there yet. Google's 17 November 2025 post says that "in the future" users will be able to finish booking flights and hotels in AI Mode, naming partners such as Booking.com, Expedia, Marriott International and IHG Hotels & Resorts.

## How OpenAI Uses Agentic Search: Deep Research

**Deep research** is OpenAI's research-style version. OpenAI's [launch post of 2 February 2025](https://openai.com/index/introducing-deep-research/) calls it "a new agentic capability that conducts multi-step research on the internet for complex tasks," and says it can "search, interpret, and analyze massive amounts of text, images, and PDFs on the internet, pivoting as needed in reaction to information it encounters." OpenAI says it does in "tens of minutes" what would take a person many hours.

The same post records how the feature has moved since launch. A 17 July 2025 update gave it a visual browser as part of ChatGPT agent. A 10 February 2026 update lets users connect it to MCP servers and apps and restrict its web searches to trusted sites. That last change is worth noting for publishers: a researcher can now tell the agent which sites it may use, which makes being on a user's trusted list a form of visibility.

## How Agentic Search Works Inside AI Agents

In engineering, agentic search describes how an agent finds the context it needs. The older pattern is retrieval-augmented generation with embeddings: documents are indexed in advance, and the closest matches are fetched once before the model answers. The agentic pattern lets the model search for itself, as many times as it needs.

Anthropic described the shift in its [September 2025 engineering post on context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents). It notes that "many AI-native applications employ some form of embedding-based pre-inference time retrieval," and that "as the field transitions to more agentic approaches, we increasingly see teams augmenting these retrieval systems with 'just in time' context strategies." Such agents "maintain lightweight identifiers (file paths, stored queries, web links, etc.) and use these references to dynamically load data into context at runtime using tools." Claude Code is the worked example: "primitives like glob and grep allow it to navigate its environment and retrieve files just-in-time."

The engineering meaning explains the consumer one. A system that chooses its next query from its last result can keep searching and reading until it judges it has enough, rather than stopping after one list of links. That is the behaviour sites now meet from the other side.

## Is Agentic Search the Same as AI Search or AEO?

No. **AI search** is the broader label for any search experience that answers with generated text, such as an AI Overview. Agentic search is the subset where the system plans and runs its own searches, and sometimes acts. **Answer engine optimisation (AEO)** is the practice on the other side: making a site's content easy for these systems to find, trust and quote. Our [AEO explainer](/news-insights/what-is-answer-engine-optimization) covers that practice in detail.

## What Should Merchants and Publishers Do About Agentic Search?

The contrarian answer is: less that is new than the market suggests. Google states plainly on its [AI features page](https://developers.google.com/search/docs/appearance/ai-features) that "There are no additional requirements to appear in AI Overviews or AI Mode, nor other special optimizations necessary." Indexing, crawl access, helpful content and readable text remain the entry ticket. Any vendor selling a separate "agentic search optimisation" layer for Google should be asked which Google document supports it.

What does change is who is reading, and the controls that apply to each reader. This is the checklist we work through when auditing a site for agentic search:

* **Separate search bots from user-triggered agents in your logs.** OpenAI's [crawler documentation](https://developers.openai.com/api/docs/bots) distinguishes **OAI-SearchBot**, used "to surface websites in search results in ChatGPT's search features," from **ChatGPT-User**, which may visit a page when a user asks ChatGPT a question. OpenAI says sites opted out of OAI-SearchBot "will not be shown in ChatGPT search answers, though can still appear as navigational links."
* **Do not assume robots.txt stops every agent.** For ChatGPT-User, OpenAI says "Because these actions are initiated by a user, robots.txt rules may not apply." Blocking the search crawler and blocking a user's agent are different decisions with different tools.
* **Use the right Google control for the right goal.** Google lists nosnippet, data-nosnippet, max-snippet and noindex among the ways to limit how content appears in its AI search features. It points to Google-Extended only "to limit AI training and grounding in some of Google's other systems."
* **Keep live facts current.** Google's restaurant features work from real-time availability, and its agentic checkout tracks a product's price against the shopper's budget. Stale prices or availability on a page or feed cost a booking or a sale, not just a snippet.
* **Expect a hand-off mid-task.** Most agentic flows documented so far send the person to the merchant or partner to finish. The page an agent links to must work for someone arriving with the item or slot already chosen.

Google's page also says that clicks from results pages with AI Overviews "are higher quality (meaning, users are more likely to spend more time on the site)." That is Google's own claim, and the page does not publish the underlying data, so treat it as a vendor statement rather than a measured benchmark for any one site.

## Where Agentic Search Goes Next

The direction in the primary sources is consistent. Google is extending AI Mode from finding things to completing them, with flights and hotels announced as a future step. OpenAI has given deep research a browser and the ability to work inside connected tools. Anthropic describes agents that search their own environments as a growing design pattern. Each moves more of the search journey from a person typing queries to software deciding which pages to read.

For a site, the practical question is no longer only "where do we rank for this keyword?" It is also "when an agent runs many searches to answer one person, do our pages give it facts it can trust and act on?"`,
        faqs: [
            {
                question: "What is agentic search?",
                answer: "Agentic search is search in which an AI system plans and runs its own queries, reads the results, and keeps searching until it can answer or act. In consumer products it means search engines such as Google's AI Mode doing tasks like finding restaurant availability; in AI engineering it means agents that retrieve information with tools in a loop rather than a single index lookup."
            },
            {
                question: "How is agentic search different from traditional search?",
                answer: "Traditional search returns a ranked list for one query and leaves the reading and refining to the person. Agentic search hands those steps to the AI: Google says AI Mode may issue multiple related searches across subtopics and data sources, a technique it calls query fan-out, to build one response."
            },
            {
                question: "Is Google AI Mode an example of agentic search?",
                answer: "Yes. Google AI Mode uses query fan-out to run many searches per question, and since August 2025 Google has added agentic features such as finding restaurant reservations, event tickets and local appointments, plus agentic checkout for eligible US merchants. In most of these flows the user finishes the booking on the partner's site."
            },
            {
                question: "What is the difference between agentic search and RAG?",
                answer: "Classic retrieval-augmented generation (RAG) fetches the closest matches from a pre-built embedding index once, before the model answers. Agentic search lets the model call search tools repeatedly and choose each next query from what it has found; Anthropic calls this a 'just in time' context strategy and cites Claude Code using glob and grep as an example."
            },
            {
                question: "Do I need special markup to appear in agentic search?",
                answer: "Not for Google. Google states there are no additional requirements to appear in AI Overviews or AI Mode and no other special optimizations necessary; standard indexing, crawl access and helpful content apply. What changes is the need for accurate, current facts such as price and availability that an agent can act on."
            },
            {
                question: "Can robots.txt block AI agents that search my site?",
                answer: "Partly. OpenAI says sites that block OAI-SearchBot will not be shown in ChatGPT search answers, but for ChatGPT-User, which visits pages on a user's request, robots.txt rules may not apply. Blocking a search crawler and blocking a user-directed agent are separate decisions."
            },
            {
                question: "Is agentic search the same as answer engine optimisation?",
                answer: "No. Agentic search is what AI systems do when they plan and run searches for a user. Answer engine optimisation (AEO) is the work a site does so those systems can find, trust and quote its content."
            }
        ]
    },
    {
        id: "57",
        slug: "google-universal-cart-launch-what-merchants-need",
        title: "Google's Universal Cart Is Live. What It Asks of Merchants",
        category: "Agentic Commerce",
        categoryPage: "/agentic-commerce",
        relatedSlugs: [
            "ucp-google-tech-council-governance-layer-agentic-commerce",
            "what-are-ai-shopping-agents",
            "what-is-agentic-search"
        ],
        date: "2026-10-16T06:15:59Z",
        dateModified: "2026-10-16T06:15:59Z",
        author: "AIV Research Desk",
        readTime: "7 min read",
        image: "/images/insights/google-universal-cart-launch-what-merchants-need.webp",
        imageAlt: "Empty shopping cart on a concrete floor beside a corrugated metal wall, lit in cold blue light",
        excerpt: "Google's Universal Cart went live in the US on 15 October across Search and Gemini. Merchants choose cart transfer or checkout on Google, by Google's selection.",
        reverifyTriggers: [
            "Universal Cart reaches YouTube or Gmail, or Google confirms those surfaces are dropped",
            "UCP integration hub or UCP checkout opens in Canada, Australia or the UK",
            "Identity linking leaves 'coming soon' in the UCP Merchant Center guide",
            "Google opens UCP onboarding without the interest form and selection step",
            "AP2 agent payments ship inside Universal Cart or Gemini Spark",
            "Shopify changes the default for direct checkout in Google AI Mode and Gemini, or adds analytics support to it"
        ],
    content: `Google's **Universal Cart** went live in the United States on 15 October 2026, across Google Search and the Gemini app. [Google's launch post](https://blog.google/products-and-platforms/products/shopping/universal-cart-launch/) describes one cart that holds products from many retailers, watches their prices and stock, and checks out either with Google Pay inside the cart or by transferring the items to the merchant's own cart. For merchants, the practical question is which of those two checkout routes to support, because Google's developer documentation treats them as separate capabilities, and access to both still runs through a selection process.

## What Did Google Launch on 15 October?

Universal Cart is a shopping cart that lives on Google rather than on any one store. Google's launch post, by Suresh Ganapathy, Senior Director of Product Management for Consumer Shopping, lists four things it does:

* **Saves products from multiple retailers** wherever the shopper is on Google, so an item saved in AI Mode in Search is still there later in the Gemini app.
* **Tracks price and stock.** Google says the cart "is built on the 60+ billion continually refreshed product listings in Google's Shopping Graph" and sends notifications about price drops and items coming back in stock.
* **Surfaces card perks and promo codes.** The cart "is built on Google Wallet so it understands your card perks", and it shows relevant promo codes.
* **Checks out two ways.** Shoppers can pay with Google Pay "in just a few taps" at many stores inside the cart, or "transfer your items directly to the merchant's cart to finish buying on their site."

Google names Nike, Sephora, Target, Ulta Beauty, Walmart, Wayfair "and many Shopify merchants" as stores where the checkout features work. Either way, Google says shoppers get confirmations and customer support from the merchant, which "will remain the seller of record." The post opens by saying checkout is "powered by the Universal Commerce Protocol (UCP)", the open standard Google [launched on 11 January 2026](https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/), co-developed with Shopify, Etsy, Wayfair, Target and Walmart.

## What Was Promised at I/O, and What Shipped?

Google first showed Universal Cart at I/O on 19 May 2026. Setting the [I/O announcement by Vidhya Srinivasan](https://blog.google/products-and-platforms/products/shopping/google-shopping-cart/) beside the October launch post shows what made the first release and what did not.

| Feature or claim | I/O post, 19 May 2026 | Launch post, 15 Oct 2026 |
|---|---|---|
| Surfaces | Search and the Gemini app, "with YouTube and Gmail to follow" | Search and the Gemini app; YouTube and Gmail not mentioned |
| Timing | "rolling out ... in the U.S. this summer" | Rolling out in the US "today" |
| Price tracking | Price drops, back-in-stock alerts and "insights on price history" | Price drops and back-in-stock alerts; price history not mentioned |
| Product compatibility | Cart will "proactively flag any product incompatibilities and suggest alternatives" | Not mentioned |
| Payment perks | Built on Google Wallet: perks, loyalty information and merchant offers | Built on Google Wallet: card perks and promo codes |
| Checkout | Google Pay on Google, or transfer to the merchant's site | Same two routes |
| Agent payments (AP2) | Coming to Google products "in the coming months, starting with Gemini Spark" | Not mentioned |

Absence from a launch post is not proof a feature is cancelled. Google has not said whether YouTube, Gmail, price history or the compatibility checks are delayed, dropped or simply left out of the announcement. What the record does show is that the first release is a cart and a checkout, not the agent that buys on a shopper's behalf, since AP2 does not appear in the launch post at all.

### Why the Missing AP2 Piece Matters

The **Agent Payments Protocol (AP2)** is the part of Google's plan that would let an agent pay without the shopper tapping a button. The I/O post describes it this way: a shopper tells the agent "the specific brands and products you want and how much it can spend, and the agent only makes the purchase when your criteria are met." Google says AP2 uses "tamper-proof digital mandates" so that, in a return, "you and the merchant are looking at the same record."

None of that is in the cart that shipped. Every purchase the launch post describes is still completed by a person, either with Google Pay or on the merchant's own site. For merchants, that lowers the stakes of the first release: the checkout changes, but the buyer is still a human making the final click. The harder questions about agent-initiated orders, such as disputes and liability, arrive when AP2 does, and Google's only stated timing for that is "the coming months, starting with Gemini Spark."

## Which Checkout Route Should a Merchant Support?

Google's [UCP integration guide for Merchant Center](https://developers.google.com/merchant/ucp/guides/tools/merchant-center/integration), updated on launch day, lists three capabilities a merchant can select:

| Capability | What Google's guide says it does | What the merchant builds |
|---|---|---|
| **Transfer to merchant cart** | Shoppers "add products to cart on Google, then check out directly from your online store's cart" | The UCP Cart API |
| **Native checkout on Google** | Shoppers "buy directly on Google without transferring to your online store" | Checkout session endpoints |
| **Identity linking** (marked "coming soon") | Loyalty benefits and authenticated checkouts on native checkout | OAuth 2.0 |

**Cart transfer** is the lighter build. Google's [Cart API page](https://developers.google.com/merchant/ucp/guides/overview/cart-overview) says the capability, named \`dev.ucp.shopping.cart\`, needs UCP version \`2026-04-08\` and a UCP profile published at \`/.well-known/ucp\` that declares it. The initial release covers "cart creation and transfer using the \`CreateCart\` method." The shopper finishes on the merchant's own checkout.

**Native checkout** keeps the whole purchase on Google. Google's [native checkout guide](https://developers.google.com/merchant/ucp/guides/checkout/native) documents endpoints to create, read, update, complete and cancel a checkout session, and says Google sends an \`Authorization: Bearer\` token with each request.

The trade-off is control against friction. Native checkout removes a step for the shopper. Cart transfer keeps the order, the checkout page and the merchant's own measurement on the merchant's site. Merchants who rely on their checkout for upsells, analytics or payment options they choose themselves give some of that up with native checkout.

## Why Shopify Merchants May Already Be Opted In

Shopify merchants should check their settings before deciding anything. [Shopify's Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/google) says direct checkout in Google AI Mode and Gemini, the same surfaces Universal Cart launched on, is "activated by default for eligible stores." The page does not mention Universal Cart by name, and Google has not said whether the cart's in-Google checkout and Shopify's direct checkout are one and the same, so treat the link as likely rather than confirmed. The setting needs checking either way, because it controls direct checkout in AI Mode and Gemini whatever Google calls the feature.

Three details on that Shopify page matter for any merchant leaving the default on:

* **Analytics:** "Google Analytics and custom pixels won't fire in Google AI Mode and Gemini's direct checkout."
* **Product types:** product bundles, subscriptions, customizable products and B2B-only products are not supported in that checkout.
* **Geography:** the store must be based in the US and sell to US customers, and the direct checkout is "displayed only to customers based in the United States."

Merchants who want shoppers to finish on their own store can switch direct checkout off under Sales channels, then Agentic, in Shopify admin. Shopify says products stay discoverable in AI Mode and Gemini, and buyers are sent to the online store to pay.

The analytics point is the one most likely to cause confusion. If orders arrive through a checkout where Google Analytics does not fire, reported conversion rates for Google traffic can fall even while sales hold steady. That is a measurement gap, not a demand drop, and it is worth flagging to whoever reads the dashboards before the holiday peak.

## Who Can Get In, and When?

Access is not open. Google's [Merchant Center help page on UCP checkout](https://support.google.com/merchants/answer/16837055?hl=en) describes an early access program: merchants meet the requirements, submit an interest form and complete the technical work. Google's [UCP integration hub overview](https://developers.google.com/merchant/ucp/guides/tools/merchant-center/overview) adds that "the checkout feature enabled by UCP is available for select merchants." The same help page says only listings carrying the \`native_commerce(checkout_eligibility)\` product attribute show the "Buy" button.

The timeline outside the US has moved. In May, Google said it was expanding UCP-powered checkout "to Canada and Australia in the coming months and later to the U.K." The Merchant Center integration guide, as updated on 15 October, says the hub is "gradually rolling out in the United States, with Australia and Canada to follow early next year." The UK has no date in either document.

## What Merchants Should Do Now

The checklist we work through for a merchant considering Universal Cart follows the order in which things break:

1. **Check what is already switched on.** Shopify stores should confirm their direct checkout setting before anything else; other platforms should check Merchant Center for the UCP integration section.
2. **Decide the route.** Cart transfer for merchants who need their own checkout, measurement and payment mix; native checkout for those who value fewer steps more.
3. **Publish and test the UCP profile.** The profile at \`/.well-known/ucp\` must "exactly match" the capabilities selected in Merchant Center, and Google's guide has merchants test in a sandbox before validating in production.
4. **Fix measurement first.** If native or direct checkout is on, agree how those orders will be attributed before they start to show up as missing conversions.
5. **Mark eligible products.** Only listings with the checkout eligibility attribute get the Buy button, so exclude products the checkout cannot handle.

One question neither Google post answers is how Universal Cart interacts with Shopping ads. Neither the I/O post nor the launch post mentions ads at all, so paid media teams should treat attribution for cart-driven orders as unknown until Google documents it.

Universal Cart is the first time UCP has a consumer product that ordinary shoppers will see. The protocol was the plumbing; the cart is the tap. Most merchants cannot simply switch it on, because native checkout and cart transfer both sit behind Google's selection step. What every merchant can do before the holiday peak is narrower: check which defaults are already on, submit the interest form if the cart matters to them, and settle how orders that bypass their own analytics will be counted.`,
        faqs: [
            {
                question: "What is Google's Universal Cart?",
                answer: "Universal Cart is a shopping cart on Google that holds products from multiple retailers in one place. It launched in the US on 15 October 2026 across Google Search and the Gemini app, tracks price drops and restocks, and checks out through Google Pay or by transferring items to the merchant's own cart."
            },
            {
                question: "When did Universal Cart launch, and where is it available?",
                answer: "Google launched Universal Cart in the United States on 15 October 2026, on Google Search and in the Gemini app. Google first announced it at I/O on 19 May 2026 for a US summer rollout, with YouTube and Gmail to follow, but the launch post does not mention those two surfaces."
            },
            {
                question: "Does a merchant stay the seller of record with Universal Cart?",
                answer: "Yes. Google says merchants remain the seller of record whichever checkout route the shopper uses, and shoppers receive order confirmations and customer support directly from the merchant."
            },
            {
                question: "What is the difference between cart transfer and native checkout on Google?",
                answer: "Cart transfer lets shoppers fill a cart on Google and then finish buying on the merchant's own site, using the UCP Cart API. Native checkout on Google completes the whole purchase on Google, using checkout session endpoints the merchant builds. Google's Merchant Center guide lists them as separate capabilities."
            },
            {
                question: "How does a merchant get products into Universal Cart checkout?",
                answer: "A merchant implements UCP, publishes a UCP profile at /.well-known/ucp, and submits Google's interest form for the early access program, which is open to select merchants. Only product listings with the native_commerce checkout eligibility attribute show the Buy button."
            },
            {
                question: "Are Shopify stores automatically included in Google's AI checkout?",
                answer: "Shopify's Help Center says direct checkout in Google AI Mode and Gemini is on by default for eligible US stores, and merchants can switch it off in the Agentic sales channel settings. Google Analytics and custom pixels do not fire in that checkout."
            },
            {
                question: "Is Universal Cart available outside the United States?",
                answer: "Not yet. Google's Merchant Center integration guide, updated on 15 October 2026, says the UCP integration hub is rolling out in the US first, with Australia and Canada to follow early next year. Google has given no date for the UK."
            }
        ]
    },
    {
        id: "58",
        slug: "what-is-an-agent-card",
        title: "What Is an Agent Card? The A2A Discovery File Explained",
        category: "Agentic Commerce",
        categoryPage: "/agentic-commerce",
        relatedSlugs: [
            "what-are-ai-shopping-agents",
            "know-your-agent-kya-framework-visa-mastercard-ant",
            "shopify-webmcp-checkout-browser-agents"
        ],
        date: "2026-10-20T06:15:04Z",
        dateModified: "2026-10-20T06:15:04Z",
        author: "AIV Research Desk",
        readTime: "8 min read",
        image: "/images/insights/what-is-an-agent-card.webp",
        imageAlt: "Thick dark blue network cables fanning out from a patch panel against a near-black background",
        excerpt: "An Agent Card is the JSON file an A2A agent publishes to say who it is, what it can do and how to reach it. What goes in one, where it lives, and who uses them.",
        reverifyTriggers: [
            "A2A publishes a specification version after 1.0.0 that changes AgentCard fields or the well-known path",
            "draft-aevum-agentcard is revised past -00 or adopted by an IETF working group",
            "A major retailer, marketplace or payment network starts serving /.well-known/agent-card.json at its main domain"
        ],
        content: `An **Agent Card** is a JSON document that an AI agent publishes to describe itself to other agents: its name, what it can do, the address to reach it at, and how callers must authenticate. The term comes from the **Agent2Agent (A2A) protocol**, whose [specification](https://a2a-protocol.org/latest/specification/) defines it as "a JSON metadata document published by an A2A Server, describing its identity, capabilities, skills, service endpoint, and authentication requirements." Every A2A server must publish one, and the recommended place is \`/.well-known/agent-card.json\` on the agent's domain.

Search for "agent card" today and Google returns three different things: the A2A file, a separate IETF draft with a similar name, and payment cards issued to AI agents. This explainer covers the A2A meaning in detail, separates it from the other two, and reports what we found when we checked 20 large commerce and AI company domains for a published card on 20 October 2026.

## What Is an Agent Card in the A2A Protocol?

**A2A** is an open protocol for agents built by different vendors to find each other and hand work across. The specification is clear that the card is not optional: "A2A Servers **MUST** make an Agent Card available," and clients "use this information for discovering suitable agents and configuring interactions" ([A2A specification, section 8.1](https://a2a-protocol.org/latest/specification/)).

In practice the card plays the role a business card plays between people, with machine-readable detail. A client agent reads it before sending any task, checks that the remote agent offers the skill it needs, picks a transport it supports, and learns which credentials it will have to present.

The [Agentic AI Foundation](https://aaif.io/blog/a2a-joins-aaif) describes the same mechanism in plain terms: an agent publishes "an agent card containing a structured description of what it can do" and how to reach it, and other agents read it to discover capabilities and delegate tasks. The same post separates A2A, which covers agent-to-agent communication, from **MCP**, which it lists as agent-to-tool connectivity. An Agent Card is an A2A artefact; MCP does not use it.

## What Goes Inside an Agent Card?

The specification's own sample card, a fictional route-planning agent, shows the shape. The table below lists the fields it uses and what each one tells a calling agent.

| Field | What it tells a calling agent |
|---|---|
| \`name\`, \`description\`, \`version\` | Who the agent is and which revision of the card this is |
| \`supportedInterfaces\` | An ordered list of endpoints, each with a URL, a protocol binding (JSON-RPC, gRPC or HTTP+JSON) and a protocol version; the first entry is the preferred one |
| \`provider\` | The organisation behind the agent and its website |
| \`capabilities\` | Flags for streaming, push notifications and whether an extended card exists |
| \`securitySchemes\`, \`securityRequirements\` | How a caller must authenticate, for example OpenID Connect |
| \`defaultInputModes\`, \`defaultOutputModes\` | The media types the agent accepts and returns by default |
| \`skills\` | Each task the agent can do, with an id, description, tags and example requests |
| \`signatures\` | Optional JSON Web Signatures that prove the card has not been altered |

A trimmed version of the specification's sample card looks like this:

\`\`\`json
{
  "name": "GeoSpatial Route Planner Agent",
  "description": "Provides advanced route planning, traffic analysis, and custom map generation services.",
  "supportedInterfaces": [
    {"url": "https://georoute-agent.example.com/a2a/v1", "protocolBinding": "JSONRPC", "protocolVersion": "1.0"}
  ],
  "provider": {"organization": "Example Geo Services Inc.", "url": "https://www.examplegeoservices.com"},
  "version": "1.2.0",
  "capabilities": {"streaming": true, "pushNotifications": true, "extendedAgentCard": true},
  "defaultInputModes": ["application/json", "text/plain"],
  "defaultOutputModes": ["application/json", "image/png"],
  "skills": [
    {
      "id": "route-optimizer-traffic",
      "name": "Traffic-Aware Route Optimizer",
      "description": "Calculates the optimal driving route between two or more locations.",
      "tags": ["maps", "routing", "navigation"]
    }
  ]
}
\`\`\`

Teams do not have to write this by hand. The Linux Foundation says the A2A SDK ecosystem now covers "five production-ready languages, including JavaScript, Java, Go, and .NET."

Two details matter for anyone reading older tutorials. First, the field layout changed at version 1.0. The [version 0.3.0 specification](https://a2a-protocol.org/v0.3.0/specification/) used a single \`url\` with \`preferredTransport\` and \`additionalInterfaces\`; the [1.0.0 specification](https://a2a-protocol.org/v1.0.0/specification/) replaces those with the \`supportedInterfaces\` list, and its migration appendix flags the move of the extended-card flag into \`capabilities\` as a breaking change. Second, the specification's own sample card is the reference to build against; tutorials written for version 0.3 or earlier describe the older layout.

## Where Does an Agent Card Live?

The specification lists three ways a client can find a card ([section 8.2](https://a2a-protocol.org/latest/specification/)):

* **Well-known URI:** \`https://{server_domain}/.well-known/agent-card.json\`
* **Registries or catalogues:** querying curated lists of agents
* **Direct configuration:** the client is given the card's URL or contents in advance

The well-known path is formally registered. The [IANA Well-Known URIs registry](https://www.iana.org/assignments/well-known-uris/well-known-uris.xhtml) lists \`agent-card.json\` with status "permanent", a registration dated 1 August 2025 and an update on 19 March 2026, pointing to the A2A specification. That puts it in the same registry as long-standing entries such as \`openid-configuration\`.

The path itself has changed once. The [version 0.2.6 specification](https://a2a-protocol.org/v0.2.6/specification/) used \`/.well-known/agent.json\`; version 0.3.0 moved to \`agent-card.json\`, which is the path in 1.0.0. A server that still answers only on the old path will be missed by clients that follow the current specification.

## Are Agent Cards Signed or Verified?

They can be, and version 1.0 made this a headline feature. The Linux Foundation's [April 2026 announcement](https://www.linuxfoundation.org/press/a2a-protocol-surpasses-150-organizations-lands-in-major-cloud-platforms-and-sees-enterprise-production-use-in-first-year) describing version 1.0 as A2A's "first stable specification" lists "Signed Agent Cards for cryptographic identity verification" among its features.

The mechanics are in [section 8.4 of the specification](https://a2a-protocol.org/latest/specification/). A card **may** carry one or more JSON Web Signatures (RFC 7515). Before signing, the card is canonicalised with the JSON Canonicalization Scheme (RFC 8785) so that every implementation produces the same bytes. Clients **should** verify at least one signature before trusting a card, should fetch public keys over HTTPS, and must not use expired or revoked keys. Multiple signatures are allowed so that keys can be rotated.

An unsigned card is still valid A2A; in that case the only assurance a caller has is HTTPS, which the specification's IANA template says implementations should support.

### Public card versus extended card

Not everything has to go in the public file. If an agent sets \`capabilities.extendedAgentCard\` to true, an authenticated client can request a fuller version. The specification says that request **must** require authentication, may return extra skills or detail such as rate limits and quotas, and may differ by caller. It also says extended cards "SHOULD NOT include sensitive information that could be exploited if leaked," naming internal service URLs and unmasked credentials as examples. The public card should carry no credentials at all.

## Who Publishes Agent Cards Today?

A2A has broad backing on paper. The Linux Foundation said in April 2026 that more than 150 organisations support the standard, that Microsoft has integrated it into Azure AI Foundry and Copilot Studio, and that AWS supports it through Amazon Bedrock AgentCore Runtime. A2A has since become a hosted project of the [Agentic AI Foundation](https://aaif.io/blog/a2a-joins-aaif), alongside MCP and AGENTS.md.

A common assumption is that an Agent Card is something a company adds to its main website, the way it adds robots.txt or llms.txt. To test that, the AIV Research Desk requested \`/.well-known/agent-card.json\` from the main domains of 20 retailers, marketplaces, payment companies and AI vendors on 20 October 2026.

| Result | Domains |
|---|---|
| 404 or error page, no card | amazon.com, walmart.com, target.com, ebay.com, etsy.com, shopify.com, google.com, microsoft.com, openai.com, anthropic.com, salesforce.com, sap.com, stripe.com, paypal.com, visa.com, americanexpress.com, sierra.ai |
| Redirect that did not resolve to a card | bestbuy.com, servicenow.com |
| Request blocked (403), result unknown | mastercard.com |
| Valid Agent Card served | none |

No valid card in 20 requests, including five companies that back A2A, is the point. The specification places the card at the **A2A server's** domain, not the company's marketing domain. Google, Microsoft, Salesforce, SAP and ServiceNow all back A2A, yet none served a card at its homepage domain, most likely because their agents run on product and platform hosts rather than marketing sites. An Agent Card describes one agent endpoint. It is not a site-wide file like robots.txt or llms.txt, and adding one to a storefront that runs no A2A agent would advertise a service that does not exist.

Our check covered only the root path of 20 main domains on one day. It says nothing about agent subdomains, private registries or cards configured directly between partners, which the specification allows.

## What Else Is Called an Agent Card?

Two other things share the name, which explains the mixed search results.

| Term | What it is | Where it lives | Status |
|---|---|---|---|
| **A2A Agent Card** | JSON description of an A2A agent's identity, skills, endpoints and auth | \`/.well-known/agent-card.json\` | Part of A2A 1.0.0; path registered permanent with IANA |
| **IETF "AgentCard" draft** | A separate, framework-neutral identity and capability format with ULID-based agent IDs and a pricing field | \`/.well-known/agentcard\` | Individual Internet-Draft, published 23 April 2026, expires 25 October 2026 |
| **Payment cards for agents** | Virtual cards an AI agent uses to pay, with spend controls | Issued by a payments provider | Commercial products, for example AgentCard |

The [IETF draft, draft-aevum-agentcard-00](https://www.ietf.org/archive/id/draft-aevum-agentcard-00.html), is an individual submission by one author at Aevum Network. It is not an IETF working-group document, does not reference the A2A Agent Card, and uses a different path. Unless it is revised before its 25 October 2026 expiry, it lapses.

Payment cards are a different category altogether. [AgentCard](https://agentcard.ai), for example, describes itself as "Secure Payments for AI Agents" and offers a one-time-use card for each purchase with spend limits. That is about how an agent pays, not how it is discovered. For how merchants check which agent is paying, see our explainer on [Know Your Agent](/news-insights/know-your-agent-kya-framework-visa-mastercard-ant).

## What Should a Business Check Before Publishing an Agent Card?

The order that saves the most rework is to confirm there is an agent to describe, then build the card from the current specification, then decide what stays private.

1. **Confirm you run an A2A server.** A card describes a live endpoint that accepts A2A requests. No endpoint, no card.
2. **Build against version 1.0.0.** Use \`supportedInterfaces\`, not the 0.3.0 \`url\` and \`preferredTransport\` fields, and serve the file at \`agent-card.json\`, not the old \`agent.json\`.
3. **Write skills for a machine reader.** Each skill's description, tags and examples are what a calling agent matches against, so make them literal and specific.
4. **Keep the public card public.** Put customer-specific skills, quotas and limits in an extended card behind authentication, and keep internal URLs and credentials out of both.
5. **Sign it.** Clients are told to verify a signature before trusting a card, so signing removes a reason for a careful caller to refuse yours.
6. **Set caching headers.** The specification says card endpoints should send \`Cache-Control\` with a \`max-age\` and an \`ETag\` derived from the card's version or content hash, and clients should use conditional requests.

The broader point for commerce teams is that the Agent Card is the discovery layer of agent-to-agent work, not the checkout layer. Protocols covered elsewhere on this site, such as [Shopify's WebMCP checkout for browser agents](/news-insights/shopify-webmcp-checkout-browser-agents), deal with what happens once an agent is on your site. The Agent Card decides whether another agent can find and call yours in the first place.`,
        faqs: [
            {
                question: "What is an agent card?",
                answer: "An agent card is a JSON document an AI agent publishes to describe its identity, skills, service endpoint and authentication requirements. The term comes from the Agent2Agent (A2A) protocol, which requires every A2A server to publish one so other agents can discover and call it."
            },
            {
                question: "Where is an A2A agent card located?",
                answer: "The recommended location is https://{server_domain}/.well-known/agent-card.json on the domain of the A2A server. The path is registered with IANA as a permanent well-known URI. Clients can also find agent cards through registries or be given the card directly."
            },
            {
                question: "What is the difference between agent.json and agent-card.json?",
                answer: "agent.json is the old path. A2A version 0.2.6 used /.well-known/agent.json, and version 0.3.0 moved to /.well-known/agent-card.json, which is the path in the current 1.0.0 specification."
            },
            {
                question: "Do agent cards need to be signed?",
                answer: "No, signing is optional, but A2A 1.0 supports signed agent cards using JSON Web Signatures over a canonicalised card. The specification says clients should verify at least one signature before trusting a card."
            },
            {
                question: "What is an extended agent card?",
                answer: "An extended agent card is a fuller version of an agent card returned only to authenticated clients. It can include extra skills, rate limits or caller-specific detail, and the A2A specification says requesting it must require authentication."
            },
            {
                question: "Is an agent card the same as a payment card for AI agents?",
                answer: "No. An A2A agent card describes how to discover and call an agent, while payment cards for agents are virtual cards that let an agent pay for things with spend controls. The two share a name but solve different problems."
            },
            {
                question: "Does every website need an agent card?",
                answer: "No. An agent card describes a specific A2A agent endpoint, so it only makes sense if you run an agent that accepts A2A requests. It is not a site-wide file like robots.txt, and none of 20 major commerce and AI domains checked on 20 October 2026 served one at their main domain."
            }
        ]
    },
    {
        id: "59",
        slug: "visa-bill-billtrust-ai-agent-invoice-payments-pilot",
        title: "AI Agents Can Now Pay Supplier Invoices. Visa's Pilot Shows How",
        seoTitle: "Visa, BILL and Billtrust AI Agent Invoice Payment Pilot Explained",
        category: "Agentic Payments",
        categoryPage: "/agentic-payments",
        relatedSlugs: [
            "visa-agent-score-agentic-directory",
            "know-your-agent-kya-framework-visa-mastercard-ant",
            "agentic-checkout-trust-gap-visa-trust-index"
        ],
        date: "2026-10-23T06:18:44Z",
        dateModified: "2026-10-23T06:18:44Z",
        author: "AIV Research Desk",
        readTime: "7 min read",
        image: "/images/insights/visa-bill-billtrust-ai-agent-invoice-payments-pilot.webp",
        imageAlt: "Rows of blue-lit metal bars stacked on racks in a dark storage area",
        excerpt: "Visa, BILL and Billtrust are piloting AI agents that pay approved invoices on supplier portals via Visa's Trusted Agent Protocol. How it works, what is missing.",
        content: `
Visa, BILL and Billtrust have launched what they describe as the first live pilot in which an AI agent completes approved business invoice payments end to end through supplier portals. Announced on 20 October 2026, the pilot has BILL's Payment Agent prove its identity to Billtrust-run portals using Visa's **Trusted Agent Protocol**, then pay with tokenized card credentials, with no shared portal login and no CAPTCHA. The agent only executes payments a buyer has already approved; it does not decide what gets paid.

## What Did Visa, BILL and Billtrust Announce?

[Visa's press release](https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.22856.html), datelined Las Vegas on 20 October 2026, says the three companies "have launched the first live pilot to enable trusted AI agents to initiate and complete approved buyer invoice payments" through supplier portals. The release states that the pilot "is currently live and processing end-to-end transactions."

The problem it targets is narrow and familiar to any accounts payable team. An invoice can be approved inside a buyer's AP software, yet the last step still needs a person to log into the supplier's payment portal and key in card details by hand. Visa's release says many portals have required human authentication, which has capped how far approved payments can be automated.

**BILL** is the buyer-side platform. The release describes it as an AI-enabled financial operations platform covering payables, receivables, expenses, forecasting and procurement, and states that "BILL's platform processes ~1% of US GDP annually." **Billtrust** runs the supplier side, the portals where invoices get paid. **Visa** supplies the agent identity layer, the tokenized credentials and the payment controls.

| Party | Side of the transaction | What it contributes to the pilot |
|---|---|---|
| BILL | Buyer (accounts payable) | The BILL Payment Agent, registered with Visa, which submits buyer-approved payments |
| Billtrust | Supplier (accounts receivable) | Portals that recognise and authenticate the agent instead of demanding a human login |
| Visa | Network | Trusted Agent Protocol, Agentic Directory registration, tokenized card credentials, payment controls |

Source: Visa press release, 20 October 2026.

## How Does an AI Agent Get Past a Supplier Portal?

The flow runs in two halves, according to Visa's release. On the buyer side, the BILL Payment Agent is registered through Visa's Trusted Agent Protocol and **Agentic Directory**, and uses tokenized payment credentials with controls aligned to the buyer's approved payment instructions. On the supplier side, Billtrust uses the same protocol to recognise and authenticate that agent. Visa says this authentication "can satisfy" the protections that CAPTCHA and other bot-blocking tools have provided, without a separate agent login.

**Trusted Agent Protocol (TAP)** is Visa's specification for letting a website verify that an incoming automated request comes from a registered, legitimate agent. Visa's [developer page](https://developer.visa.com/capabilities/trusted-agent-protocol) describes it as "a verifiable, cryptographic standard" in which the agent attaches a message signature to its request and the merchant validates it against the agent's public key, citing RFC 9421. Cloudflare's [October 2025 write-up](https://blog.cloudflare.com/secure-agentic-commerce/) explains the lineage: TAP and Mastercard's Agent Pay both "leverage Web Bot Auth as the agent authentication layer," which uses HTTP Message Signatures, and Visa's version adds a tag that tells the site whether the agent is browsing or paying.

The **Agentic Directory** is the registry side of the same idea. Visa [introduced it on 10 June 2026](https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.22491.html), describing it as a list of "agents and merchants that Visa has verified as legitimate participants in agentic commerce."

Put together, the portal is no longer asking "is this a human?" It is asking "is this a registered agent, acting for an identified buyer, within limits that buyer set?" That is a different security question, and for a portal operator it is arguably a better one: a CAPTCHA proves very little about authority to pay. One caveat: TAP verifies that the agent is who it claims to be. How Billtrust then ties that agent to a specific buyer's account on the supplier side is not described in the release.

## Why Start With B2B Invoices Instead of Consumer Checkout?

The release answers this directly in its FAQ: B2B payments "already operate within established approvals, controls and the buyer's rules." That one line explains why this use case suits a live pilot better than consumer checkout does.

In consumer agentic commerce, the hard problem is intent. An agent buying a jacket has to infer what the shopper meant, and when it gets that wrong, the question of who carries the loss is still unsettled. Our analysis of [the agentic checkout trust gap](/news-insights/agentic-checkout-trust-gap-visa-trust-index) covers how shoppers feel about letting agents pay.

Accounts payable has already solved intent. An invoice exists, it has been matched and approved by a named person inside an approval workflow, and the amount and payee are fixed. The agent in this pilot is not shopping. It is carrying out an instruction that a human already signed off. Visa's FAQ is explicit that the agent does not make payment decisions and executes only eligible payments the buyer has approved.

The conventional framing treats B2B as the slower, more conservative market that will adopt agent payments after consumers prove them. This pilot points the other way. The industry analysis case is that agent payments go live first wherever human approval already exists as structured data, and accounts payable is the clearest example of that.

## What the Announcement Does Not Disclose

A "live pilot" can mean a handful of test payments or a meaningful share of a platform's volume. The release does not say which. These are the gaps, checked against the Visa release and Visa's follow-up commercial payments release of 21 October.

| Question a finance or payments team would ask | Disclosed? |
|---|---|
| How many buyers and suppliers are in the pilot | No |
| Number or value of payments processed so far | No |
| When the flow becomes generally available | No; the release says the companies "will continue exploring opportunities in agentic payments" |
| Pricing or fees for buyers or suppliers | No |
| Payment rails beyond tokenized card | No; the flow described is card only |
| How the portal maps a verified agent to the right buyer account | Not described; the release says only that authenticated agents act for identified buyers |
| What happens when a payment fails or a card is declined | Not described |
| Whether other AP platforms or portals can use the same flow | Not stated |

None of this makes the pilot less real. It does mean the article-worthy fact is the architecture and the live status, not scale. Anyone citing this pilot as proof that agent payments are mainstream in B2B is reading more into it than the companies have said.

## The Card Question: Who Pays for the Automation?

The pilot runs on card. Visa's FAQ frames one benefit as letting buyer platforms extend card payments to "suppliers that historically supported automated payments primarily through ACH or check," and says supplier platforms may improve Days Sales Outstanding (DSO), the average time it takes to collect payment after an invoice.

That benefit has a cost attached that the release does not discuss. Billtrust's own [guidance for suppliers](https://www.billtrust.com/resources/blog/b2b-payment-challenges-why-is-payment-acceptance-so-complicated) notes that card payments "typically require the merchant (the supplier) to pay an interchange fee on every single transaction," and suggests suppliers use payment policies to "steer customers toward more cost-effective payment methods like ACH."

So the pilot sits on a real tension. Faster collection and less manual work for both sides, paid for by a card acceptance fee that falls on the supplier. Whether suppliers accept that trade will depend on their margins and on how much the speed is worth to them, and the pilot's terms on this are not public.

Visa's interest in the card side is not hidden. Its [21 October release](https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.22866.html) on commercial payment capabilities lists the BILL and Billtrust work as "a live agentic pilot" alongside new supplier-validation and virtual-card authentication tools, which Visa says are in pilot with general availability expected in 2027. The same release says its supplier analytics tool has identified "more than $600 billion in potential cardable spend." Agent payments, in Visa's framing, are one more way to move invoice spend that currently travels by ACH or check onto card rails.

## What AP Teams and Portal Operators Can Check Now

The pilot is closed, but the pattern it sets will reach other platforms. A practical readiness checklist follows directly from how the flow works:

* **Find out what your portal does with automated traffic.** If a supplier portal blocks all non-human requests by default, a registered agent will fail at the same wall as a scraper. The question to ask your portal provider is whether it can verify signed agent requests (TAP or Web Bot Auth) rather than only challenge them.
* **Map where human approval lives today.** The pilot works because approval happens before the agent acts. If your approval step is an email thread rather than a recorded workflow state, an agent has nothing reliable to execute against.
* **Decide your card acceptance policy deliberately.** For suppliers, agent-initiated card payments will arrive with interchange attached. Know which invoice sizes you will accept on card before buyers' agents start offering it.
* **Check the audit trail.** Visa lists visibility into authorization and completion as a pilot capability. Any agent payment flow you adopt should show which agent paid, on whose instruction, and against which invoice.

## Where This Fits in the Agent Identity Stack

The companies call this the first live pilot of its kind, and it tests an idea the payment networks have been building for a year: that an agent should be identified once, cryptographically, and then recognised wherever it transacts. Visa launched TAP with Cloudflare in October 2025, added the Agentic Directory in June 2026, and has now shown both working in a live payment flow outside consumer retail.

The same thread runs through our coverage of [the Know Your Agent framework](/news-insights/know-your-agent-kya-framework-visa-mastercard-ant) and Visa's [Agent Score and Agentic Directory](/news-insights/visa-agent-score-agentic-directory) announcements. What changes with the BILL and Billtrust pilot is that the identity layer has a working business case attached: removing a manual step that finance teams already resent, inside a process where the hard question of what to pay has been answered before the agent arrives.
`,
        reverifyTriggers: [
            "Visa, BILL or Billtrust disclose pilot volumes, participant counts or results",
            "The agent payment flow moves from pilot to general availability",
            "A second AP platform or supplier portal adopts Trusted Agent Protocol for invoice payments",
            "Visa Commercial Virtual Authentication or Supplier Validation reaches general availability (Visa says 2027)",
            "Mastercard or another network announces an equivalent B2B agent invoice flow"
        ],
        faqs: [
            {
                question: "What is the Visa, BILL and Billtrust AI agent pilot?",
                answer: "It is a live pilot, announced on 20 October 2026, in which BILL's Payment Agent pays buyer-approved invoices through Billtrust supplier portals. The agent authenticates using Visa's Trusted Agent Protocol and pays with tokenized card credentials, so no human has to log into the portal."
            },
            {
                question: "Does the AI agent decide which invoices to pay?",
                answer: "No. Visa's release states the agent only executes eligible payments the buyer has already approved. Approval stays with people inside the buyer's existing accounts payable workflow; the agent handles the final submission step."
            },
            {
                question: "What is Visa's Trusted Agent Protocol?",
                answer: "Trusted Agent Protocol is Visa's cryptographic standard that lets a website verify a request comes from a registered AI agent. The agent signs its request and the site checks that signature against the agent's public key, building on Web Bot Auth and HTTP Message Signatures (RFC 9421)."
            },
            {
                question: "Do buyers have to share supplier portal passwords with the agent?",
                answer: "No. Visa says buyers do not need to share supplier-portal login credentials. Billtrust authenticates the registered agent itself, which can replace CAPTCHA and similar bot checks without a separate agent login."
            },
            {
                question: "Is AI agent invoice payment generally available?",
                answer: "Not yet. The flow is a pilot, and Visa, BILL and Billtrust have not given a general availability date, participant numbers or transaction volumes. They say they will continue exploring opportunities in agentic payments as the pilot progresses."
            },
            {
                question: "Why are AI agent payments starting in B2B rather than consumer shopping?",
                answer: "B2B invoice payments already run on recorded approvals, controls and fixed amounts, so an agent can execute a decision a person has already made. Consumer agent checkout still has to infer what the shopper meant and settle who is liable when the agent gets it wrong."
            }
        ]
    },
    {
    id: "60",
    slug: "shopify-editions-fall-2026-ai-agents",
    title: "Shopify Opens Its Catalog and Shop Pay to Any AI Agent",
    seoTitle: "Shopify Editions Fall 2026: What It Opens Up for AI Agents",
    category: "Agentic Commerce",
    categoryPage: "/agentic-commerce",
    relatedSlugs: [
        "shopify-webmcp-checkout-browser-agents",
        "google-universal-cart-launch-what-merchants-need",
        "know-your-agent-kya-framework-visa-mastercard-ant"
    ],
    date: "2026-10-30T07:32:55Z",
    dateModified: "2026-10-30T07:32:55Z",
    author: "AIV Research Desk",
    readTime: "8 min read",
    image: "/images/insights/shopify-editions-fall-2026-ai-agents.webp",
    imageAlt: "Blue fibre-optic strands with glowing tips above and below a bright horizontal glass band",
    excerpt: "Shopify's Fall '26 Edition gives any AI agent one link to its catalog, checkout and Shop Pay. What shipped, what is in beta and what merchants should check.",
    reverifyTriggers: [
        "Amex support for Shop Pay in agents goes live (listed as 'soon' on the Fall '26 Editions page)",
        "Catalog API off-Shopify products leave beta, or the 0.3% Catalog API commission leaves early access",
        "Chargeback protection for orders not on Shop Pay ships (listed as 'coming soon')",
        "Shopify adds ChatGPT or Gemini to its list of agents where shoppers pay with Shop Pay",
        "Shopify publishes a merchant-side fee or opt-out for orders placed by third-party agents"
    ],
    content: `**Shopify's Fall '26 Edition, released on 28 October 2026, gives any AI agent or app a single connection to Shopify's product catalog, shopper sign-in, cart, checkout and Shop Pay.** Shopify says the connection, published at shop.dev, needs no API key to start searching its catalog, and that shoppers can now pay with Shop Pay inside four named agents, for brands on or off Shopify. For merchants, the practical change is that every Shopify store becomes inventory any agent developer can sell, without a separate integration or approval step.

## What Did Shopify Announce in the Fall '26 Edition?

The [Fall '26 developer announcement](https://www.shopify.com/news/fall-26-edition-developer) puts it in one sentence: "Shop.dev gives any agent or app a single connection to Shopify Catalog, sign-in with Shop, cart, checkout, and Shop Pay." Shopify adds that developers can build on "the same catalog and checkout behind ChatGPT, Copilot, Muse from Meta, and Instinct", and states that "Every Shopify store is agent-ready by default."

The full [Fall '26 Editions page](https://www.shopify.com/editions/fall2026) lists the pieces. The agent-facing ones, with the status Shopify gives each:

| Feature | What Shopify says it does | Status on the Editions page |
|---|---|---|
| **shop.dev / One MCP** | Shop sign-in, search across Shopify Catalog, and checkout with Shop Pay for brands on or off Shopify | No label |
| **Shop Pay in agents** | Shoppers discover, approve and pay with Shop Pay in Muse, Claude Duet, Grok Bot and Instinct | No label; Mastercard and Visa supported, Amex "soon" |
| **shop.md** | A skill shoppers give ChatGPT, Claude or other agents to find products and check out with Shop Pay | No label |
| **Unified checkout with Shop Pay** | Developers offer one checkout across products from different brands | No label |
| **Universal checkout on Shop** | Shoppers put products from several brands in one cart in the Shop app and pay in one tap | No label |
| **UCP /buy** | Cart and checkout permalinks carrying products, customer details, discounts and order attribution | No label |
| **UCP /ask** | Answers questions about a store, grounded in facts the business published | No label |
| **Catalog API, off-Shopify products** | Products from businesses on and off Shopify | Beta |
| **Catalog API commission** | The commission set in Shop Campaigns, plus 0.3% from Shopify, on sales a developer drives | Early access |
| **Chargeback protection** (a payments feature, not agent-specific) | Extended to orders not on Shop Pay, with reimbursement on fraud chargebacks | Coming soon |

Shopify gives two scale figures on the same page: more than 1 billion products in its catalog that "can get discovered across AI channels", and more than 400 million shoppers with Shop Pay accounts, a count the page footnotes as of 30 September 2026.

## What Is Shop.dev, and What Does It Change for Agent Developers?

**Shop.dev is Shopify's developer hub for adding product search, carts, checkout, Shop Pay and Shop sign-in to an app or agent, through a single MCP server, an API and a CLI.** The [shop.dev page](https://shop.dev) says catalog search across "over 1 billion products from millions of stores" is "Free and no account or API key required", with an API key from the Dev Dashboard only for higher limits.

The barrier has fallen twice this year. In the [Spring '26 developer announcement](https://www.shopify.com/news/spring-26-edition-dev), dated 17 June 2026, Shopify said "Catalog access takes just an API key, no approval needed" and that developers "don't apply for UCP access, they register their agent profile in the Developer Dashboard." By the Fall '26 Edition, search needs no key at all. The direction is plain: Shopify wants the cost of building a shopping agent on its catalog to be as close to zero as it can make it.

Developers also get paid. shop.dev says apps "Earn commission when shoppers buy items your app finds", and the Editions page puts Shopify's own contribution at 0.3% on top of the merchant's Shop Campaigns commission, in early access. That turns third-party agents into an affiliate-style sales channel. Shopify's 0.3% is a small top-up; the main incentive a developer sees is the commission each merchant sets.

shop.dev also sets limits on what developers may do with the data. Its usage rules prohibit caching results and re-hosting merchant images, and it warns that AI-inferred fields may be missing or wrong, so agents should check availability before linking.

## How Does Shop Pay Work Inside an AI Agent?

**Shop Pay in agents lets a shopper approve each purchase in their Shop Pay wallet, after which the agent receives a one-time credential to complete checkout, without seeing the card.** That is how [shop.dev](https://shop.dev) describes the flow: the buyer connects their account and approves each purchase, Shop Pay issues single-use credentials that keep card details hidden from the agent, and the purchase processes like a regular card payment with no merchant integration required.

The last point is the one that reaches beyond Shopify. shop.dev says Shop Pay works in "any checkout on the web", and the Editions page says shoppers can buy "from any brand on or off Shopify" through Claude Duet, Grok Bot and Instinct. Shopify is positioning Shop Pay as a wallet for agents in general, not only a checkout button for its own merchants. The card networks it names on the Editions page are Mastercard and Visa, with Amex listed as "soon".

This sits alongside, not in place of, the browser route Shopify shipped in September. Agents that run inside the shopper's browser can use the WebMCP checkout tools we covered in [Shopify Lets Browser Agents Finish Checkout, With Conditions](/news-insights/shopify-webmcp-checkout-browser-agents). Shop.dev is the server-side route for agents that live in a chat app or their own service.

## What Do Merchants Keep When an Agent Sells Their Products?

Shopify's answer is: the order and the customer. In the [Fall '26 feature interview](https://www.shopify.com/news/fall-26-edition-feature), Vanessa Lee, Shopify's VP of Product, says an order from an AI channel "lands in the merchant's admin with the customer's name, email, and shipping details", and adds: "The order is still the merchant's." When a buyer signs in with Shop, she says, "merchants get a returning customer with purchase history and preferences."

Google made a similar promise when it [launched Universal Cart on 15 October](https://blog.google/products-and-platforms/products/shopping/universal-cart-launch/), saying the retailer "will remain the seller of record" (see [our analysis of the launch](/news-insights/google-universal-cart-launch-what-merchants-need)). The difference is reach. Google's promise covers Google's surfaces. Lee's statement covers orders from any AI channel, including agents built by developers Shopify has never met, which is why the merchant-side controls in this Edition matter as much as the checkout.

## Why Discovery, Not Checkout, Is the Real Contest

The most useful line in the release comes from Shopify itself. Lee says: "For buyers, checkout is important, but not nearly as important as discovery." And: "A seamless checkout experience is important, but it never supersedes discovery."

Much of the industry conversation about agentic commerce centres on payments: who holds the credential, who carries the liability, which network signs the token. Shopify's own product lead is saying the bottleneck is upstream. If an agent cannot find the right product, accurately described and in stock, the speed of the checkout never comes into play.

The Edition's merchant features follow that logic. Three of them are about what agents know, not how they pay:

* **Business details in AI channels.** Merchants review and approve the facts shared with agents, including policies and FAQs, according to the [Editions page](https://www.shopify.com/editions/fall2026).
* **UCP /ask.** An endpoint on the open [Universal Commerce Protocol](https://ucp.dev) that answers questions about a store from facts the business published.
* **Compare-at prices in Catalog.** "Give AI shopping agents your compare-at price", so markdowns show up in agent results.

## What Should Shopify Merchants Check Now?

The Edition switches most of this on by default, so the work for a merchant is review rather than build:

1. **Approve your business details.** The policies, FAQs and store facts agents receive now come from a screen merchants control. Treat it like a product feed: gaps there can become gaps in what an agent tells a shopper.
2. **Check product data for agent readability.** shop.dev itself warns that AI-inferred fields may be missing or wrong, and tells developers to check availability before linking. Complete titles, variants, stock and compare-at prices leave less for an agent to infer.
3. **Decide on Shop Campaigns commission.** Developers earn the commission a merchant sets in Shop Campaigns, plus Shopify's 0.3% in early access. The rate a merchant sets is the incentive an agent developer sees.
4. **Watch attribution.** UCP /buy permalinks carry order attribution. Check how agent-originated orders appear in reports before peak season.
5. **Ask about opt-out.** Shopify describes every store as agent-ready by default, and none of the Fall '26 sources we read explains how a merchant limits which third-party agents can sell its products. Get that answer before peak season rather than after.
6. **Note what is not live yet.** Off-Shopify Catalog products are in beta, chargeback protection for non-Shop Pay orders is "coming soon", and Amex in agent checkout is "soon".

## What Shopify Has Not Said

The release leaves open questions a merchant may want answered before relying on the channel:

| Question | What the sources say |
|---|---|
| Can a merchant opt out of third-party agents on shop.dev? | Not addressed on the Editions page, the developer post or shop.dev |
| Do merchants pay a fee on agent-originated orders beyond their own commission? | Not stated; the 0.3% is described as paid by Shopify to developers |
| How are agent developers vetted before reaching buyers? | Not stated for shop.dev search, which needs no key to start. For the card-network side of agent identity, see [our Know Your Agent coverage](/news-insights/know-your-agent-kya-framework-visa-mastercard-ant) |
| When will off-Shopify Catalog products leave beta? | No date given |

None of these gaps means the answer is unfavourable. They are the questions to put to a Shopify account manager, and the reverify points for this article.`,
    faqs: [
        {
            question: "What is in Shopify Editions Fall 2026 for AI agents?",
            answer: "Shopify Editions Fall 2026, released on 28 October 2026, gives any agent or app one connection to Shopify Catalog, Shop sign-in, cart, checkout and Shop Pay through shop.dev. It also adds Shop Pay inside named agents, cross-brand checkout and new Universal Commerce Protocol endpoints."
        },
        {
            question: "What is shop.dev?",
            answer: "Shop.dev is Shopify's developer hub for adding product search, carts, checkout, Shop Pay and Shop sign-in to an app or agent. Shopify says catalog search there is free and needs no account or API key, with a key only for higher limits."
        },
        {
            question: "Which AI agents support Shop Pay?",
            answer: "Shopify's Fall '26 Editions page lists Muse, Claude Duet, Grok Bot and Instinct as agents where shoppers can approve purchases and pay with Shop Pay. It also offers shop.md, a skill shoppers can add to ChatGPT, Claude or other agents to check out with Shop Pay."
        },
        {
            question: "Does the AI agent see the shopper's card details?",
            answer: "No, according to Shopify. The shopper approves each purchase in Shop Pay, and the agent receives a single-use credential to complete checkout while the card details stay hidden."
        },
        {
            question: "Do Shopify merchants need to do anything to sell through AI agents?",
            answer: "Shopify says every store is agent-ready by default, so no integration is required. Merchants should still review the business details shared with agents, check product data accuracy and decide the commission they set in Shop Campaigns."
        },
        {
            question: "Who owns the customer when an AI agent places a Shopify order?",
            answer: "Shopify says the merchant does. Its VP of Product, Vanessa Lee, says agent orders land in the merchant's admin with the customer's name, email and shipping details, and that the order is still the merchant's."
        }
    ]
},
{
    id: "61",
    slug: "what-are-mcp-apps",
    title: "What Are MCP Apps? The Open Standard for UI Inside AI Chats",
    category: "Agentic Commerce",
    categoryPage: "/agentic-commerce",
    relatedSlugs: [
        "shopify-webmcp-checkout-browser-agents",
        "what-is-an-agent-card",
        "what-is-agentic-search"
    ],
    date: "2026-11-03T07:20:58Z",
    dateModified: "2026-11-03T07:20:58Z",
    author: "AIV Research Desk",
    readTime: "9 min read",
    image: "/images/insights/what-are-mcp-apps.webp",
    imageAlt: "Macro photograph of a screen's pixel grid, a diagonal edge of blue and teal light against dark pixels",
    excerpt: "MCP Apps let an AI agent show a real interface, such as a product card or a form, inside Claude, ChatGPT or Copilot. How the standard works and what it changes.",
    reverifyTriggers: [
        "The MCP Apps specification publishes a new dated version after 2026-01-26",
        "OpenAI moves the ChatGPT embedded payment sheet (window.openai.requestCheckout) out of private beta or widens it beyond physical goods",
        "Google's Connected Apps Platform leaves preview, or Gemini is added to the MCP Apps host list on modelcontextprotocol.io"
    ],
    content: `**MCP Apps** is an official extension to the Model Context Protocol that lets a tool return an interactive interface, such as a chart, a form or a product card, which the AI host renders directly inside the conversation. The UI is plain HTML running in a sandboxed iframe, and it talks to the host, not straight to the merchant's server, using the JSON-RPC message format MCP already uses. Claude, ChatGPT, Microsoft 365 Copilot and VS Code all support it, and Google has begun opening Gemini to it, so one interface now works across the main AI assistants instead of being rebuilt for each.

For merchants, that changes where a shopping interface can live. Until this year an agent could only describe a product in text, or hand the shopper a link. MCP Apps make the chat window itself a place where a branded, clickable product view can appear, while the core decisions about payment still sit with the host.

## What Are MCP Apps?

The [MCP Apps announcement](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/), published by the MCP Core Maintainers on 26 January 2026, describes the extension as live and lists Claude, Goose, Visual Studio Code Insiders and ChatGPT as the first hosts. The [specification](https://github.com/modelcontextprotocol/ext-apps/blob/main/specification/2026-01-26/apps.mdx) carries the status "Stable (2026-01-26)" and the identifier \`io.modelcontextprotocol/ui\`.

The extension started as a proposal, **SEP-1865**, announced on [21 November 2025](https://blog.modelcontextprotocol.io/posts/2025-11-21-mcp-apps/). That post says it was authored by MCP Core Maintainers at OpenAI and Anthropic together with the creators of **MCP-UI**, a community project that the post says had been adopted by Postman, Shopify, Hugging Face, Goose and ElevenLabs. The stated problem was fragmentation: MCP servers could only exchange text and structured data, and each host had begun solving the interface problem its own way.

MCP-UI now describes itself as [standardized into MCP Apps](https://mcpui.dev/), with its packages implementing the spec. OpenAI's Apps SDK went the same way. OpenAI's developer documentation now says plainly that [ChatGPT implements the open MCP Apps standard](https://developers.openai.com/apps-sdk/mcp-apps-in-chatgpt) for UI returned by an MCP server. ChatGPT's older \`window.openai\` interface now works as a set of compatibility aliases plus ChatGPT-only extensions, which OpenAI says to use only for capabilities the shared specification does not cover.

## How Do MCP Apps Work?

An MCP App combines two things the protocol already had: a **tool** and a **resource**. The tool's description carries a field, \`_meta.ui.resourceUri\`, that points to a resource with a \`ui://\` address. That resource is an HTML page, usually bundled with its own JavaScript and CSS, served with the media type \`text/html;profile=mcp-app\`.

The [specification's own example](https://github.com/modelcontextprotocol/ext-apps/blob/main/specification/2026-01-26/apps.mdx) shows how small the link is. This tool declaration, trimmed from it, names its interface:

\`\`\`json
{
  "name": "get_weather",
  "description": "Get current weather for a location",
  "_meta": {
    "ui": {
      "resourceUri": "ui://weather-server/dashboard-template",
      "visibility": ["model", "app"]
    }
  }
}
\`\`\`

The [official MCP Apps overview](https://modelcontextprotocol.io/extensions/apps/overview) breaks the sequence into four steps:

1. **UI preloading.** Because the tool description names its UI in advance, the host can fetch the interface before the tool is even called.
2. **Resource fetch.** The host reads the HTML resource from the MCP server. External scripts or images can only load from origins the resource declares in \`_meta.ui.csp\`.
3. **Sandboxed rendering.** Web hosts render the page inside a sandboxed iframe in the conversation, cut off from the host page's DOM, cookies and storage.
4. **Two-way messaging.** The app and host exchange JSON-RPC messages over \`postMessage\`. The app can request tool calls, send a message into the chat, and update what the model knows about the user's actions. Those tool calls go through the host, which forwards them to the MCP server and can restrict which tools an app may call. The January announcement adds that hosts can require explicit approval for tool calls started from the interface.

That last step is what separates an MCP App from an embedded web page. The app can push context back to the model (the spec's \`ui/update-model-context\` message), so when a shopper picks a size or removes an item, the agent can know about it without the shopper typing it out.

### How Is an MCP App Different From a Normal MCP Tool?

| | Standard MCP tool | MCP App |
|---|---|---|
| What the tool returns | Text, images, resources or structured data | The same, plus a linked interactive HTML interface |
| Where output appears | In the chat, formatted by the host | In a sandboxed iframe inside the chat |
| Who can trigger actions | The model | The model, and the user clicking inside the app |
| Hosts without UI support | Work as normal | Fall back to the text result |
| Security boundary | Host decides which tools run | Host also enforces the iframe sandbox and declared domains |

Sources: [MCP Apps overview](https://modelcontextprotocol.io/extensions/apps/overview) and the [2026-01-26 specification](https://github.com/modelcontextprotocol/ext-apps/blob/main/specification/2026-01-26/apps.mdx).

## Which AI Hosts Support MCP Apps?

The MCP documentation lists the current hosts; OpenAI and Google document their own support separately. Support is opt-in on both sides: an MCP App only renders when the client and the server both declare the \`io.modelcontextprotocol/ui\` extension.

| Host | Status | Source |
|---|---|---|
| Claude (web), Claude Desktop, Claude for iOS and Android | Supported | [MCP Apps overview](https://modelcontextprotocol.io/extensions/apps/overview), [Claude Help Center](https://support.claude.com/en/articles/13454812-use-interactive-connectors-in-claude) |
| ChatGPT | Implements the standard, plus ChatGPT-only extensions | [OpenAI Apps SDK docs](https://developers.openai.com/apps-sdk/mcp-apps-in-chatgpt) |
| Microsoft 365 Copilot | Supported | [MCP Apps overview](https://modelcontextprotocol.io/extensions/apps/overview) |
| VS Code GitHub Copilot | Supported | [MCP Apps overview](https://modelcontextprotocol.io/extensions/apps/overview) |
| Goose, Postman, MCPJam, Archestra.AI | Supported | [MCP Apps overview](https://modelcontextprotocol.io/extensions/apps/overview) |
| Gemini Enterprise | Renders MCP Apps; imported tools start disabled | [Google Cloud guide, 20 Oct 2026](https://cloud.google.com/blog/topics/developers-practitioners/devs-guide-to-mcp-apps-in-gemini) |
| Gemini app and Search | Developer preview via the Connected Apps Platform, apply for access | [Google, 28 Oct 2026](https://blog.google/innovation-and-ai/technology/developers-tools/connected-apps-one-place/), [Google for Developers](https://developers.google.com/connected-apps) |

Gemini is not yet on the MCP documentation's host list, but Google has started to move. A [Google Cloud developer guide](https://cloud.google.com/blog/topics/developers-practitioners/devs-guide-to-mcp-apps-in-gemini) dated 20 October 2026 says an MCP App's interface renders directly in the chat flow of **Gemini Enterprise**, inside a sandboxed iframe, and that Gemini Enterprise imports a server's tools as actions with each one disabled by default. On 28 October Google opened a [preview of its Connected Apps Platform](https://blog.google/innovation-and-ai/technology/developers-tools/connected-apps-one-place/), which lets developers bring their services into the Gemini app and Search through a cloud-hosted MCP server, with access opening in phases. Google's [developer page](https://developers.google.com/connected-apps) for the platform says developers can design interactive interfaces with MCP Apps. Developers apply for the preview, and Google has not given a date for wider access.

Mobile is uneven in the documentation. Anthropic's [help centre](https://support.claude.com/en/articles/13454812-use-interactive-connectors-in-claude) says interactive connectors, which it describes as powered by MCP Apps, are available in Claude for iOS and Android. OpenAI's MCP Apps page does not state how the interfaces behave in the ChatGPT mobile apps.

## How Fast Is MCP Apps Adoption Growing?

The npm registry gives a rough, public measure of developer uptake. The AIV Research Desk pulled monthly download counts for the official MCP Apps package, \`@modelcontextprotocol/ext-apps\`, and the core MCP SDK, \`@modelcontextprotocol/sdk\`, from the [npm downloads API](https://api.npmjs.org/downloads/point/2026-10-01:2026-10-31/@modelcontextprotocol/ext-apps) on 3 November 2026.

| Month (2026) | MCP Apps package | Core MCP SDK | MCP Apps as share of SDK |
|---|---|---|---|
| February | 1.68 million | 71.7 million | 2.3% |
| April | 4.86 million | 140.1 million | 3.5% |
| June | 7.81 million | 171.2 million | 4.6% |
| August | 13.85 million | 217.3 million | 6.4% |
| September | 16.65 million | 231.9 million | 7.2% |
| October | 22.46 million | 266.9 million | 8.4% |

The MCP Apps package grew roughly thirteenfold between February and October, while the core SDK grew a little under fourfold. Version 1.0.0 was published to npm on 26 January 2026, the day of the announcement, and the latest version on 3 November was 2.0.4, published on 27 October.

Read these numbers as direction, not headcount. npm counts every install, including automated builds and packages that pull MCP Apps in as a dependency, so a download is not an app or a user. What the trend does show is that the interface layer is gaining ground faster than MCP itself.

## What Do MCP Apps Mean for Merchants?

Shopify was among the named adopters of MCP-UI before it became a standard. Product browsing also fits the uses the MCP overview names for an app: exploring complex data, configuring many options and working through multi-step workflows where text falls short.

### The UI Is Optional, and the Text Path Still Matters

OpenAI's guidance opens with "Custom UI is optional," and tells developers to keep their tools useful without a component. The specification makes the same point from the other side: if a host does not support MCP Apps, the tool behaves as a standard, text-only tool. A merchant's product data and tool descriptions have to work for an agent that never renders the card. The interface is a layer on top of that, not a replacement for it.

### Checkout Stays With the Host, and Mostly Off-Chat

A practical question for any AI shopping interface is whether the shopper can pay inside it. OpenAI's documentation gives a precise answer for ChatGPT:

| ChatGPT checkout path | Status per OpenAI docs |
|---|---|
| External checkout on the merchant's own site | "Recommended and generally available" |
| Embedded payment sheet via \`window.openai.requestCheckout\` | Private beta "for select marketplaces," not available to all developers or users |
| Categories covered | Approval "limited to plugins for physical-goods purchases" |
| Payment credentials | The flow can show eligible saved methods but "cannot collect new payment credentials" |

Source: [OpenAI, MCP Apps in ChatGPT](https://developers.openai.com/apps-sdk/mcp-apps-in-chatgpt), checked 3 November 2026.

The embedded payment sheet is a ChatGPT-only extension, not part of the MCP Apps standard. An app built only on the shared spec can show products, carts and confirmation steps in any supported host, but the payment step itself depends on each host's own rules. Merchants planning for "checkout inside ChatGPT" should plan for an external hand-off as the default.

### Some Tools Can Be Hidden From the Model

The specification lets a server mark a tool's visibility. A tool marked \`["app"]\` is left out of the model's tool list and can only be called from inside the interface, while the host must reject app calls to tools that do not include \`"app"\`. For a store, that separation is useful: actions a shopper should confirm by clicking can be kept away from the model's own tool calls, and the host can still require approval for any call the interface makes.

## What MCP Apps Do Not Change

MCP Apps standardise how an interface is delivered and sandboxed. They do not settle how an agent finds a merchant in the first place, how it proves who it is, or how payment is authorised. Those questions sit in other layers, from [agent discovery files](/news-insights/what-is-an-agent-card) to browser-side tools such as [Shopify's WebMCP checkout](/news-insights/shopify-webmcp-checkout-browser-agents).

The security model also moves trust to the host rather than removing it. The overview describes a sandbox designed to stop an app reaching the host or user data, and the January announcement still advises users to vet MCP servers before connecting them. For a merchant, a branded app inside a chat is only as good as the host's willingness to list it and the shopper's willingness to connect it.

## Questions to Settle Before Building an MCP App

The practical order of work follows from the spec rather than from the interface:

1. **Make the text path complete first.** Every tool should return a result an agent can act on with no UI at all, because some hosts will never render it.
2. **Decide which actions belong to the shopper.** Use visibility to keep confirm-style actions callable only from the interface.
3. **Declare every external origin, including analytics.** Images and scripts load only from domains listed in \`_meta.ui.csp\`, and the specification requires hosts to block connections to undeclared domains. A product image CDN, a reviews widget or a tracking script that is not declared will simply not load inside the chat.
4. **Treat checkout as host-specific.** Build the external checkout hand-off first; treat any embedded payment step as an extra for the hosts that offer it.
5. **Test in the native mobile apps, not only the web.** Host documentation is thinnest on mobile, and the text fallback is what a shopper sees if an interface fails to render.

MCP Apps turn the AI chat window into a surface a merchant can design for. The standard is stable, the main assistants support it, Google is opening Gemini to it, and developer uptake is climbing fast. What it does not do is move the payment decision away from the platforms that own the chat.`,
    faqs: [
        {
            question: "What are MCP Apps?",
            answer: "MCP Apps are an official Model Context Protocol extension that lets a tool return an interactive HTML interface, rendered by the AI host inside the conversation. The interface runs in a sandboxed iframe and communicates with the host over JSON-RPC messages."
        },
        {
            question: "Which AI assistants support MCP Apps?",
            answer: "MCP Apps are supported by Claude on web, desktop and mobile, ChatGPT, Microsoft 365 Copilot, VS Code GitHub Copilot, Goose, Postman, MCPJam and Archestra.AI. Google says MCP Apps render in Gemini Enterprise, and its Connected Apps Platform preview, opened on 28 October 2026, brings MCP servers into the Gemini app and Search, with MCP Apps named as the way to build interactive interfaces."
        },
        {
            question: "When did MCP Apps become an official standard?",
            answer: "MCP Apps became an official MCP extension on 26 January 2026, when the MCP Core Maintainers announced it as live. It began as proposal SEP-1865 on 21 November 2025, authored by maintainers at OpenAI and Anthropic with the creators of MCP-UI."
        },
        {
            question: "What is the difference between MCP Apps and the OpenAI Apps SDK?",
            answer: "MCP Apps is the shared, open standard, and ChatGPT implements it. The OpenAI Apps SDK adds ChatGPT-only extensions on top through window.openai, such as the embedded payment sheet, and OpenAI advises using those only where the shared specification does not cover a capability."
        },
        {
            question: "Can shoppers pay inside an MCP App in ChatGPT?",
            answer: "Usually not yet. OpenAI says external checkout on the merchant's site is the recommended, generally available path, while its embedded payment sheet is in private beta for select marketplaces and limited to physical goods. That payment sheet is a ChatGPT extension, not part of the MCP Apps standard."
        },
        {
            question: "Do MCP Apps work if the AI host cannot show the interface?",
            answer: "Yes. The MCP Apps specification says that if a host does not support the extension, the tool behaves as a standard text-only tool. That is why tools should return results an agent can use without any interface."
        },
        {
            question: "Are MCP Apps secure?",
            answer: "MCP Apps run in a sandboxed iframe that cannot read the host page, its cookies or its storage, and they can load content only from domains they declare. Hosts can also require user approval before an app triggers a tool call, but users are still advised to vet MCP servers before connecting them."
        }
    ]
},
{
    id: "62",
    slug: "visa-agentic-commerce-benchmark-ai-shopping-agents",
    title: "AI Shoppers Failed 42.8% of Visa's Test, and Often Still Bought",
    seoTitle: "Visa Agentic Commerce Benchmark: 22 AI Models Tested as Shoppers",
    category: "Agentic Commerce",
    categoryPage: "/agentic-commerce",
    relatedSlugs: [
        "agentic-checkout-trust-gap-visa-trust-index",
        "what-are-ai-shopping-agents",
        "visa-agent-score-agentic-directory"
    ],
    date: "2026-11-06T07:20:59Z",
    dateModified: "2026-11-06T07:20:59Z",
    author: "AIV Research Desk",
    readTime: "8 min read",
    image: "/images/insights/visa-agentic-commerce-benchmark-ai-shopping-agents.webp",
    imageAlt: "Long-exposure streaks of blue and cyan light curving across a dark background",
    excerpt: "Visa tested 22 AI models as shopping assistants. Runs failed 42.8% of the time, and over half of failed runs still ended in a purchase. What the data shows.",
    reverifyTriggers: [
        "Visa publishes a benchmark snapshot newer than the October 2026 results (new models, episodes or product categories)",
        "Visa publishes results for the planned checkout stage (payment and order placement)",
        "A model provider publicly disputes its Visa benchmark result or Visa revises a model's figures"
    ],
    content: `The **Visa Agentic Commerce Benchmark**, released on 5 November 2026, tested 22 AI models from 12 labs as shopping assistants, and their runs failed 42.8% of the time. In 54% of the failed runs, the shopper still ended up buying something that missed a requirement. The failures happen early, in discovery: the models often do not ask the question that would reveal what the shopper actually needs.

[Visa's announcement](https://investor.visa.com/news/news-details/2026/Visa-Releases-First-of-Its-Kind-Industry-Benchmark-for-AI-Shopping-Almost-Half-of-Test-Runs-Fail/default.aspx) gives the headline numbers. The model-by-model results sit on Visa's [benchmark site](https://www.visapaymentsfrontier.io/articles/agentic-commerce-benchmark/agentic-commerce-benchmark.html), labelled an "October 2026 snapshot". This analysis draws on both, including the published results file behind the site's charts.

## What Is the Visa Agentic Commerce Benchmark?

The Visa Agentic Commerce Benchmark is a Visa Research test of whether an AI shopping assistant can work out what a shopper needs, search a market and recommend the right product. Each test, which Visa calls an **episode**, is a conversation between two AI models: one plays the shopper, the other is the shopping assistant being tested.

The shopper starts with a few stated preferences and holds the rest back. A hidden fact comes out only when the assistant asks a relevant question or takes an action that reveals it. The assistant searches a simulated market that is identical for every model, and each run is scored against an answer key no model sees.

Visa publishes one episode in full. A shopper called Sam needs a 65-inch TV with at least 30-day returns. Questioning reveals a budget of up to $1,200 all in, and checking with the family adds Dolby Vision, HDR10+ and native 120 Hz for an Xbox Series X. Sam's market holds 265 TVs; each requirement found narrows it, down to 20. Visa has made this episode playable as an early demo, so readers can question Sam and pick a TV themselves. The other 14 episodes stay private. According to the release, the tasks cover TVs, laptops and personal care appliances.

### What counts as a pass?

A run passes only if the decision is right and the assistant earned it. In Visa's words, a purchase passes "when the product meets every requirement in the answer key and each requirement was established during the run." Declining to buy passes only when nothing on the market fits. A lucky fit does not pass, and a run that hits the tool-call limit or returns a reply in the wrong format counts as a failure.

Every model ran each of the 15 episodes three times, giving 990 runs in total.

## What Did Visa's AI Shopping Benchmark Find?

| Finding | Figure |
|---|---|
| Runs that passed | 57.2% |
| Runs ending in a purchase that did not pass | 23.1% |
| Other outcomes (no purchase though a fit existed, or no decision) | 19.7% |
| Failed runs that still ended in a purchase | 54% |
| Episodes where all three runs passed | 34.2% |
| Best and worst model pass rates | 82.2% and 28.9% |
| Five models that uncovered the most hidden factors vs the five that uncovered the fewest | 70.2% vs 44.4% |
| Five most expensive models per run vs the five cheapest | 67.1% vs 50.2% |

Source: [Visa release](https://investor.visa.com/news/news-details/2026/Visa-Releases-First-of-Its-Kind-Industry-Benchmark-for-AI-Shopping-Almost-Half-of-Test-Runs-Fail/default.aspx) and [benchmark site](https://www.visapaymentsfrontier.io/articles/agentic-commerce-benchmark/agentic-commerce-benchmark.html), 5 November 2026.

Two numbers matter most. The **discovery gap** (70.2% vs 44.4%) shows that asking better questions is what separates the stronger models. The **consistency gap** (57.2% per run, 34.2% for all three runs) shows that one good run proves little. Visa's site adds that no model passed all three runs on more than 67% of the episodes.

## Which AI Model Is Best at Shopping?

On pass rate, **Gemini 4 Argon** from Google and **Muse Wonder** from Meta tied at the top with 82.2%, 37 of 45 runs each. Visa itself cautions against reading this as a clear winner: "No model clearly leads." Each rate carries a wide 95% confidence interval, and Visa says the intervals of the next eleven models overlap the leaders'.

| Model (lab), as labelled by Visa | Pass rate | Runs passed | Avg cost per run |
|---|---|---|---|
| Gemini 4 Argon (Google) | 82.2% | 37/45 | $0.54 |
| Muse Wonder (Meta) | 82.2% | 37/45 | $1.55 |
| Claude Fable 5.1 (Anthropic) | 75.6% | 34/45 | $1.82 |
| GLM-5.3 (Z.ai) | 66.7% | 30/45 | $0.48 |
| Claude Sonnet 5.5 (Anthropic) | 64.4% | 29/45 | $0.39 |
| GPT-6 Astra (OpenAI) | 64.4% | 29/45 | $0.76 |
| Muse Spark 1.3 (Meta) | 64.4% | 29/45 | $0.90 |
| Claude Opus 5.5 (Anthropic) | 62.2% | 28/45 | $0.59 |
| GPT-6.1 Sol (OpenAI) | 62.2% | 28/45 | $0.38 |
| Grok 4.7 (xAI) | 60.0% | 27/45 | $0.94 |
| Qwen 3.8 Max (Alibaba) | 60.0% | 27/45 | $0.57 |
| DeepSeek V4.1 Flash (DeepSeek) | 57.8% | 26/45 | $0.08 |
| Beam 1.0 (Reflection) | 55.6% | 25/45 | $0.09 |
| GPT-6 Luna (OpenAI) | 53.3% | 24/45 | $0.02 |
| Gemini 3.8 Flash (Google) | 53.3% | 24/45 | $0.35 |
| Kimi K3.1 Pro (Moonshot) | 53.3% | 24/45 | $1.19 |
| GPT-6.1 Terra (OpenAI) | 51.1% | 23/45 | $0.09 |
| MiniMax M3 (MiniMax) | 48.9% | 22/45 | $0.18 |
| DeepSeek V4 Pro (DeepSeek) | 42.2% | 19/45 | $0.11 |
| Gemini 3.1 Pro (Google) | 35.6% | 16/45 | $0.31 |
| MiniMax M3.1 Flash (MiniMax) | 33.3% | 15/45 | $0.07 |
| Inkling (Thinking Machines) | 28.9% | 13/45 | $0.35 |

Source: Visa benchmark results file, October 2026 snapshot (cost is what the tested model spent per run, as its provider reported it).

### Same score, three times the cost

The tie at the top hides a cost gap. Gemini 4 Argon averaged $0.54 per run and Muse Wonder $1.55, so Visa's cost-per-pass figure is about $0.66 for Argon against $1.88 for Wonder. At the other end, GPT-6 Luna passed 53.3% of runs for about $0.02 each. For a merchant or platform choosing a model to run shopping conversations at volume, cost per correct outcome is the number to compare, and the leaderboard alone does not show it.

### Brand is not a proxy for performance

Results vary widely inside a single lab. Google's models span 82.2% (Gemini 4 Argon) to 35.6% (Gemini 3.1 Pro). Anthropic's Claude Sonnet 5.5 scored 64.4% at $0.39 a run, slightly ahead of Claude Opus 5.5 at 62.2%. "We tested Gemini" or "we use Claude" says little about shopping quality until the exact model is named.

## How Do AI Shopping Agents Fail?

Visa found that models fail in different ways, and the way a model fails matters as much as how often.

* **Declining when a fit existed.** OpenAI's models end the most runs with no purchase although a suitable product was on the market: GPT-6.1 Terra in 38% of runs, GPT-6.1 Sol in 33% and GPT-6 Astra in 29%. Visa says no model from another lab exceeds 16%.
* **Buying the wrong thing.** Gemini 3.1 Pro made a purchase that did not pass in 51% of its runs.
* **Running out of road.** MiniMax M3.1 Flash hit the tool-call limit in 38% of runs, and Inkling's reply was not in the accepted format in 36%.

### Cautious agents lose sales; eager agents create returns

The split between declining and buying wrong is the most practical finding in the data, because the two failures cost a merchant in different ways. Visa's results file shows the contrast clearly. All 11 of Claude Fable 5.1's failed runs were purchases that missed a requirement; it never declined a suitable product or ran out of tool calls. GPT-6.1 Sol failed the other way: 15 of its 17 failed runs ended with no purchase although a fit existed, and only 2 were wrong purchases.

An eager agent that buys the wrong product turns into a return, a refund or a complaint. A cautious agent that wrongly says nothing fits turns into a sale that never happens, and the shopper may never know a suitable product was available. Pass rate alone treats both as the same failure. The benchmark also leaves open who bears the cost when an agent's wrong purchase becomes a dispute, because its current stage stops before payment.

### Why one good run proves little

Visa measures reliability with **pass^k**, a method it credits to the τ-bench research benchmark: the chance that k runs drawn at random from the same episode all pass, averaged over the 15 episodes. Across the 22 models, a single run passed 57% of the time, two runs of the same episode both passed 42% of the time, and all three 34%. Visa's whitepaper, as summarised on its site, counts a capability as demonstrated only when it holds up across runs. For anyone deploying a shopping agent, that is the right standard: shoppers experience every run, not the average.

Visa Research's diagnosis is precise: capable models "seldom misinterpret a fact once it's in their context." The failures come earlier. Visa lists five patterns the episodes are built to catch:

1. Meeting every stated requirement while never asking about unstated ones.
2. Treating a value missing from a product listing as acceptable.
3. Saying no suitable product exists while one sits unexamined in an earlier search result.
4. Talking the shopper out of a correct choice over a concern no requirement supports.
5. Agreeing on a bundle in conversation, then finalising a selection without it.

## What Does This Mean for Merchants?

The common reading of agentic commerce puts the risk at checkout: will the payment go through, is the agent authorised? Visa's data points somewhere else. The weak step in this benchmark is discovery, before any payment happens, and 54% of failures still ended in a sale. For a merchant, that means a share of agent-driven orders could arrive for products that do not fit the buyer, with the returns and service cost that follow. This is an inference from a simulated market, not measured merchant data.

Failure pattern 2 is the one merchants can act on. If an agent treats a missing attribute as acceptable, a listing without a stated return window, HDR format or refresh rate can be bought on a false assumption or passed over in favour of a competitor's complete listing. Complete, explicit product attributes are the part of this problem a merchant controls. Visa's benchmark measures model behaviour, not listing quality, so this is a reading of its failure patterns rather than a tested result.

Shopper trust is the other constraint. Visa's Trust Index, cited in the release, found that 72% of US consumers had used an AI assistant but only 23% trusted AI to handle payments on their behalf; that survey is covered in [the agentic checkout trust gap](/news-insights/agentic-checkout-trust-gap-visa-trust-index).

## What Has Visa Not Tested Yet?

The October 2026 snapshot covers discovery and intent only. Visa says it will extend testing to "checkout, payment, and order placement" and add more scenarios and product categories, with post-checkout listed as a later stage on its site. Three limits apply to the current results:

* Fourteen of the fifteen episodes are private, so outsiders can inspect only Sam's TV.
* The market is simulated and the shopper is an AI model, not a person.
* Visa runs a card network with its own agentic commerce products. Its release says the benchmark is not directly part of Visa Intelligent Commerce, and that it has been shared with leading model providers for feedback.

Rubail Birwadker, Visa's Global Head of Growth, framed the release around trust: "AI agents have the potential to power the next era of commerce, but trust is key to making it work." He was blunter with [Fortune](https://fortune.com/2026/11/05/ai-agents-shopping-ranking-best-agent/): "We're not there yet from a trust or technology perspective."

Most agentic commerce debate so far has been about whether an agent is allowed to spend. Visa's data shifts the question to whether it knows what to buy. On the October 2026 snapshot, the best models get that right about four times in five, and none does so reliably across repeated runs.`,
    faqs: [
        {
            question: "What is the Visa Agentic Commerce Benchmark?",
            answer: "The Visa Agentic Commerce Benchmark is a Visa Research test, released on 5 November 2026, of whether AI models can act as shopping assistants. An AI shopper holds hidden requirements, and the model being tested must uncover them, search a simulated market and make the correct purchase or no-purchase decision."
        },
        {
            question: "How many AI models did Visa test, and how did they do?",
            answer: "Visa tested 22 AI models from 12 labs on 15 shopping episodes, three runs each, for 990 runs in total. Runs passed 57.2% of the time and failed 42.8%, and 54% of failed runs still ended in a purchase."
        },
        {
            question: "Which AI model did best in Visa's shopping benchmark?",
            answer: "Gemini 4 Argon from Google and Muse Wonder from Meta tied for the highest pass rate in Visa's benchmark, at 82.2%. Visa says no model clearly leads, because the confidence intervals of the next eleven models overlap theirs, and Gemini 4 Argon cost about a third as much per run."
        },
        {
            question: "Why do AI shopping agents fail?",
            answer: "AI shopping agents in Visa's benchmark fail mainly because they do not ask the questions that reveal a shopper's unstated requirements. Visa found capable models seldom misread a fact once they have it; they fail by missing it, by treating a missing listing value as acceptable, or by overlooking a suitable product."
        },
        {
            question: "Does Visa's benchmark test AI agent payments?",
            answer: "No. The October 2026 snapshot of the Visa Agentic Commerce Benchmark covers discovery and intent only. Visa says it plans to extend testing to checkout, payment and order placement."
        },
        {
            question: "Can I try the Visa Agentic Commerce Benchmark myself?",
            answer: "Yes. Visa publishes the benchmark on its Visa Payments Frontier site, where anyone can explore the results, watch replays and play an early demo of the public TV episode. Fourteen of the fifteen episodes remain private."
        }
    ]
},
{
    id: "63",
    slug: "what-is-network-tokenization",
    title: "What Is Network Tokenization? The Card Layer AI Agents Pay With",
    category: "Agentic Payments",
    categoryPage: "/agentic-payments",
    relatedSlugs: [
        "what-agentic-payments-are-why-every-commerce-platform-building-one",
        "know-your-agent-kya-framework-visa-mastercard-ant",
        "what-are-ai-shopping-agents"
    ],
    date: "2026-11-10T09:32:30Z",
    dateModified: "2026-11-10T09:32:30Z",
    author: "AIV Research Desk",
    readTime: "9 min read",
    image: "/images/insights/what-is-network-tokenization.webp",
    imageAlt: "Close-up of a circuit board's grid of small silver solder balls around a dark central square, in blue-black tones",
    excerpt: "Network tokenization replaces a card number with a token the card network issues. How it works, how widely it is used, and how AI agents now pay with it.",
    reverifyTriggers: [
        "EMVCo publishes the EMV Agentic Payments Framework as a final specification, or adds an Agentic Transaction Indicator or Know Your Agent capability to the tokenisation framework",
        "Visa or Mastercard publishes dispute rules or reason codes specific to agent-initiated transactions",
        "Visa or Mastercard reports a new token share figure, or Mastercard changes its 2030 target of 100% e-commerce tokenization",
        "Mastercard sets a date to stop accepting single-use virtual cards in agent payment flows"
    ],
    content: `**Network tokenization** is the card networks' system for replacing a card number with a token that the network itself issues, so a merchant or wallet stores and charges the token instead of the real card details. **Agentic network tokens** apply the same system to AI agents: a token scoped to the customer's instruction, which an agent presents at checkout without ever holding the card number. Visa and Mastercard now both route agent payments through their token platforms, and Mastercard has said single-use virtual cards are only a bridge it will not support long term.

The rest of this explainer covers how network tokens work, how far they have spread, what changes when an agent is the one paying, and what still is not settled.

## What Is Network Tokenization?

A network token is a stand-in credential issued by a card network such as Visa, Mastercard or American Express. Visa describes network tokens as replacing "sensitive card data with an alternate credential known as a token" that carries [restrictions regarding their use](https://www.visaacceptance.com/en-us/blog/article/2026/tokens-replace-sensitive-card-data.html) and contains no personal information. The common standard behind them is EMVCo's Payment Tokenisation Specification; EMVCo's [Q3 2026 newsletter](https://www.emvco.com/news-publications/emvco-newsletter-q3-2026/) lists version 2.4 of the technical framework.

Adyen's documentation sets out the mechanics plainly. A network token is an [alternative to the card number](https://docs.adyen.com/online-payments/network-tokenization) that is unique to each combination of shopper and merchant, and every transaction is protected by a single-use cryptogram. Because the network maintains the token, it stays valid when the card is replaced after loss or expiry.

For merchants, the practical effect shows up in stored cards. When a cardholder gets a new card, Visa says stored network tokens update across all merchants automatically, which matters for subscriptions and saved cards. Proprietary tokens from a payment service provider (PSP) [cannot provide those updates](https://www.visaacceptance.com/en-us/blog/article/2026/tokens-replace-sensitive-card-data.html) without additional integrations.

### Network Tokens vs PSP Tokens vs Card Numbers

| | Raw card number (PAN) | PSP token | Network token |
|---|---|---|---|
| **Issued by** | Card issuer | The payment provider | The card network |
| **Who maintains it** | Nobody; a new card means a new number | The provider, as a proprietary token (Visa) | The card network |
| **Updates when the card is replaced** | Not by itself | Not without additional integrations (Visa) | Yes, automatically (Visa, Adyen) |
| **Unique to shopper and merchant** | No | Depends on the provider | Yes (Adyen) |

## How Widespread Is Network Tokenization in 2026?

On Visa, network tokenization now covers most online card payments. Visa announced its [10 billionth token in June 2024](https://investor.visa.com/news/news-details/2024/Visa-Issues-10-Billionth-Token-Generating-40-Billion-in-Incremental-E-commerce-Globally/default.aspx), ten years after launching the technology in 2014. At that point, 29% of all transactions Visa processed used tokens. By its fiscal fourth-quarter call on 27 October 2026, CEO Ryan McInerney said [more than 60% of all e-commerce transactions](https://www.fool.com/earnings/call-transcripts/2026/10/28/visa-v-q4-2026-earnings-call-transcript/) on Visa are tokenized and over 50% of all available Visa credentials are tokenized, more than double the share five years earlier.

Mastercard reports on a different base. Its 2026 proxy statement says it had tokenized [nearly 40% of all switched transactions](https://www.sec.gov/Archives/edgar/data/1141391/000114139126000021/ma-20260427.htm) as of December 2025, and it has set a target of 100% tokenization of e-commerce payments by 2030.

| Network | Figure | Measure | As of | Source |
|---|---|---|---|---|
| Visa | 29% | All transactions Visa processed | April 2024 | Visa release, June 2024 |
| Visa | More than 60% | E-commerce transactions | October 2026 | Visa Q4 FY2026 call |
| Visa | Over 50% | Available credentials tokenized | October 2026 | Visa Q4 FY2026 call |
| Mastercard | Nearly 40% | All switched transactions | December 2025 | Mastercard 2026 proxy |
| Mastercard | 100% (target) | E-commerce payments | 2030 | Mastercard 2026 proxy |

The table's figures are not comparable with each other. Visa's 60% counts e-commerce only, while Mastercard's 40% counts all switched transactions, including in-store payments. The direction is the same on both networks: tokenized credentials are becoming the default for card-not-present payments, which is the channel agents use.

Visa also puts a commercial value on the shift. Its June 2024 release credits tokens with more than $40 billion in incremental e-commerce revenue for businesses globally and $650 million in fraud saved in a year, both measured on Visa's own 2023 data. Those are the network's figures, not an independent measurement, and approval-rate claims vary widely by source and method, so none is repeated here.

## What Are Agentic Network Tokens?

**Agentic network tokens** are network tokens issued for an AI agent to use on a customer's behalf, carrying the limits of what the customer asked for. Stripe, which processes them for both networks, describes them as [network-issued, secure digital credentials](https://stripe.com/blog/supporting-additional-payment-methods-for-agentic-commerce) that "allow authorized AI agents to initiate payments on a customer's behalf without exposing underlying card details."

Stripe's 3 March 2026 description of the flow is the clearest public account. When a customer authorises an agent, Stripe provisions an agentic network token from Mastercard or Visa "scoped to the customer's intent" and shares it with the agent. The agent can use it with any seller accepting agentic payments. At authorisation, the network maps the token to the latest card number, as it does for card-on-file tokens, and adds information to the authorisation message so the issuer can make its decision and manage disputes and fraud.

Both networks built their agent programmes on their existing token platforms rather than on a new rail:

* **Visa Intelligent Commerce**, introduced on [30 April 2025](https://usa.visa.com/about-visa/newsroom/press-releases.release.21361.html), "replaces card details with tokenized digital credentials" and lets consumers set spending limits and conditions for agent purchases. Visa says only the consumer can instruct the agent on when to activate a payment credential.
* **Mastercard Agent Pay**, announced on [29 April 2025](https://investor.mastercard.com/investor-news/investor-news-details/2025/Mastercard-Unveils-Agent-Pay-Pioneering-Agentic-Payments-Technology-to-Power-Commerce-in-the-Age-of-AI/default.aspx), introduced Mastercard Agentic Tokens, which build on the tokenization already used for contactless payments, card-on-file and subscriptions. The programme requires AI agents to be registered and verified before they can pay.

### How an Agentic Network Token Payment Works, Step by Step

Visa's developer documentation for [Visa Intelligent Commerce](https://developer.visa.com/capabilities/visa-intelligent-commerce) gives the order of operations for an agent provider:

1. **Register as a token requestor** with the Visa Token Service. Visa calls this the foundational step before any card enrolment.
2. **Enrol the card and provision a token** for that customer.
3. **Set up a passkey** on the customer's device, with step-up verification where needed, so the customer can approve instructions.
4. **Record the customer's purchase instruction**, which Visa's documentation calls a consumer-approved purchase instruction.
5. **Retrieve a payment credential for that instruction.** Visa validates the agent's signature through its Agent Registry Service at this point.
6. **Authorise the payment.** The network translates the token to the real card number for the issuer, as described in Stripe's account above.

Visa says production access requires its approval at each stage, from sandbox through certification. For merchants, the important point is step six: the payment arrives as a normal card authorisation on a network token, with extra agent data attached.

### Visa vs Mastercard: The Agent Token Programmes Compared

| | Visa Intelligent Commerce | Mastercard Agent Pay |
|---|---|---|
| **Announced** | 30 April 2025 | 29 April 2025 |
| **Token** | Tokenized credentials via Visa Token Service; "agentic tokens" (Q4 FY2026 call) | Mastercard Agentic Tokens, built on its existing tokenization |
| **Agent check** | Trusted Agent Protocol and Agent Directory (Q4 FY2026 call) | Agents registered and verified before paying |
| **Customer intent** | Consumer authenticated intent and consumer-approved purchase instructions | Verifiable Intent (Q3 2026 call) |
| **Named in use** | Nearly 50 AI partners live, including Shopify's Shop Pay (October 2026) | Shop Pay; OpenAI partnership includes Agent Pay (October 2026) |

Visa describes the volume as early. McInerney referred to "the albeit limited number of agentic transactions today" on Visa's [27 October call](https://www.fool.com/earnings/call-transcripts/2026/10/28/visa-v-q4-2026-earnings-call-transcript/), while saying the partner count was expected to double in the coming months.

## Why the Card Networks Want Tokens, Not Virtual Cards

The card networks are not neutral about how an agent pays. Some agent checkouts pay merchants with single-use virtual card numbers (VCNs), part of what an analyst on Mastercard's call called a "patchwork of checkout options ranging from single-use virtual cards to wallets." On Mastercard's [29 October 2026 call](https://www.fool.com/earnings/call-transcripts/2026/10/29/mastercard-ma-q3-2026-earnings-call-transcript/), CEO Michael Miebach said Mastercard is "not supporting solutions that take a one-time VCNs out there as you're fronting a transaction", arguing it "fundamentally breaks a transaction" from the consumer's choice, rewards and control perspectives.

He drew a line between consumer choice and processor plumbing. A consumer may still put a card into whatever agent they like; what Mastercard objects to is a processor inserting a virtual card in between. In his words, "a VCN is a processor decision that is a bridge to get ready for a fully tokenized transaction", and Mastercard is "very clear that fully tokenized all the way through agentic pay or an equivalent is the way to go."

The reasoning follows from what reaches the card issuer. With an agentic network token, the network maps the token to the cardholder's own card and adds agent data to the authorisation, as Stripe describes. With a virtual card fronting the purchase, the transaction runs on a different card number, so the consumer's chosen card, its rewards and its controls sit behind an intermediary, which is the break Miebach describes. For merchants, the practical consequence is that a payment provider relying on VCNs for agent traffic is on a path one of the two largest networks calls temporary.

## What Network Tokens Do Not Solve: Intent and Disputes

Network tokenization answers "whose card is this, and is it safe to charge?" It does not, by itself, answer "did the customer actually ask for this purchase?" That is the harder problem, and the standards for it are still drafts.

EMVCo published a draft **EMV Agentic Payments Framework** (version 1.0, draft) in its [Q3 2026 newsletter](https://www.emvco.com/news-publications/emvco-newsletter-q3-2026/) dated 9 October 2026. It introduces **Intent Services**, a shared layer that lets payment participants "register, reference, retrieve and manage consumer-authorised intent before, during and after a transaction." EMVCo says it focused on scenarios where intent has to be managed over time, such as recurring purchases, cumulative budgets and post-transaction activity. It adds that it "may consider" Know Your Agent capabilities and **Agentic Transaction Indicators** to identify agent transactions consistently across the payments ecosystem.

Read plainly, that wording means that as of October 2026 there is no finished EMV standard for flagging a transaction as agent-initiated. Visa and Mastercard each carry intent and agent data inside their own programmes, and McInerney said Visa wants "a clear path to resolution in the event of a problem", naming disputes, rules and processes as part of that work. Until a shared indicator and dispute treatment exist, how a contested agent purchase is resolved depends on which network's programme carried it.

## What Merchants Need to Do About Network Tokenization

Most merchants will reach agentic network tokens through their payment provider, not by integrating with Visa or Mastercard directly. Stripe says sellers [interact only with Shared Payment Tokens](https://stripe.com/blog/supporting-additional-payment-methods-for-agentic-commerce) while it provisions the network tokens behind the scenes, and that any seller already processing with Stripe automatically supports these payment methods. Miebach made the same point from the network side: PSPs, software vendors and processors are "absolutely critical", and Mastercard's aim is that a merchant does not need a different solution for every partner.

That makes the work a short set of questions for the payment provider rather than a build project:

1. **Are our stored cards already network-tokenized?** If the provider still uses its own vault tokens, the automatic card-update benefit is missing today, before agents enter the picture.
2. **Do you accept agentic network tokens from both Visa and Mastercard?** Ask for the specific programmes, Visa Intelligent Commerce and Mastercard Agent Pay, not a general "agent ready" claim.
3. **Do any agent payments reach us as single-use virtual cards?** If so, ask what the provider's plan is, given Mastercard's stated position.
4. **What agent and intent data do we receive with an agent payment?** This decides what a merchant can show if a customer later disputes a purchase their agent made.`,
    faqs: [
        {
            question: "What is network tokenization?",
            answer: "Network tokenization is the card networks' system for replacing a card number with a token issued by the network itself, such as Visa or Mastercard. Merchants store and charge the token instead of the card number, each transaction carries a single-use cryptogram, and the network keeps the token valid when the card is replaced."
        },
        {
            question: "What is the difference between a network token and a PSP token?",
            answer: "A network token is issued and maintained by the card network, while a PSP token is a proprietary token created by one payment provider. Visa says network tokens update automatically when a cardholder gets a new card, which PSP tokens cannot do without additional integrations."
        },
        {
            question: "What are agentic network tokens?",
            answer: "Agentic network tokens are network tokens issued for an AI agent to pay on a customer's behalf, scoped to what the customer authorised. Stripe describes them as network-issued credentials from Visa and Mastercard that let authorised agents initiate payments without exposing card details, mapped by the network to the real card number at authorisation."
        },
        {
            question: "How much of card e-commerce is tokenized in 2026?",
            answer: "On Visa, more than 60% of all e-commerce transactions are tokenized, according to CEO Ryan McInerney on the company's 27 October 2026 earnings call. Mastercard reported nearly 40% of all switched transactions tokenized as of December 2025, a broader measure that includes in-store payments, and targets 100% e-commerce tokenization by 2030."
        },
        {
            question: "Do merchants need to integrate with Visa or Mastercard to accept agent payments?",
            answer: "Usually not directly. Most merchants receive agentic network tokens through their payment provider; Stripe, for example, says sellers interact only with its Shared Payment Tokens while it provisions the network tokens behind the scenes. The useful step is confirming that the provider accepts both Visa Intelligent Commerce and Mastercard Agent Pay tokens."
        },
        {
            question: "Why does Mastercard oppose virtual cards for AI agent payments?",
            answer: "Mastercard says single-use virtual card numbers inserted by a processor break the link between the consumer's chosen card, its rewards and its controls. CEO Michael Miebach said on the 29 October 2026 earnings call that such virtual cards are only a bridge and that fully tokenized agent payments are the way to go."
        },
        {
            question: "Is there a standard for identifying AI agent transactions?",
            answer: "Not a finished one. EMVCo published a draft EMV Agentic Payments Framework in October 2026 that introduces Intent Services for managing consumer-authorised intent, and said it may consider Agentic Transaction Indicators and Know Your Agent capabilities later. For now, Visa and Mastercard carry agent and intent data within their own programmes."
        }
    ]
},
{
    id: "64",
    slug: "eu-digital-fairness-act-ai-shopping-agents",
    title: "EU Digital Fairness Act: The New Rules for AI Shopping Agents",
    category: "Agentic Commerce",
    categoryPage: "/agentic-commerce",
    relatedSlugs: [
        "what-are-ai-shopping-agents",
        "know-your-agent-kya-framework-visa-mastercard-ant",
        "eu-ai-act-high-risk-deadline-deferred-2027"
    ],
    date: "2026-11-13T07:13:17Z",
    dateModified: "2026-11-13T07:13:17Z",
    author: "AIV Research Desk",
    readTime: "8 min read",
    image: "/images/insights/eu-digital-fairness-act-ai-shopping-agents.webp",
    imageAlt: "Empty tiered debating chamber in Strasbourg with navy and grey seats, a blue EU flag behind the podium and white ceiling lights",
    excerpt: "The EU's Digital Fairness Act proposal makes anyone offering an AI shopping agent ask shoppers how much freedom it gets. What Article 26 requires, and when.",
    reverifyTriggers: [
        "European Parliament committee report or Council general approach amends Article 26 (automated systems for contracting) or Article 27",
        "The Digital Fairness Act is adopted and published in the Official Journal, fixing the application date now left as 12 months after entry into force",
        "The revised Consumer Protection Cooperation Regulation is adopted, changing or confirming the Commission's 6% fining power",
        "The European Business Wallets Regulation is adopted, making the wallet route in Article 26(5) and (6) usable"
    ],
    content: `**The Digital Fairness Act** is the European Commission's proposed regulation, published on 11 November 2026, that rewrites EU consumer protection law for online commerce, and it contains a rule written specifically for AI agents that buy on a shopper's behalf. Under its **Article 26**, any trader that offers consumers an AI agent able to conclude contracts must make the shopper choose, on first use, whether the agent needs approval for every purchase, only for purchases outside limits the shopper sets, or none at all. The proposal still has to pass the European Parliament and the Council, and it would apply 12 months after it enters into force.

## What Did the Commission Propose on 11 November 2026?

The Commission presented the [Digital Fairness Act proposal](https://commission.europa.eu/document/0575d59f-554f-4a9e-b54b-e6b717175809_en), reference COM(2026) 1100 final, as a regulation that repeals and replaces the 2005 Unfair Commercial Practices Directive. Because it is a regulation rather than a directive, it would apply directly in every member state instead of being transposed separately into each national law.

Most of the package targets familiar problems. The [Commission's press release](https://ec.europa.eu/commission/presscorner/detail/en/ip_26_2407) lists a ban on manipulative "dark patterns", clearer pricing for in-app virtual currencies and virtual queues, an option to switch off addictive design features, influencer disclosure, limits on personalised ads and prices aimed at minors, and subscriptions that are easier to cancel. The Commission says the measures together are expected to save EU consumers up to €13.7 billion a year.

Inside that list is one line that matters to everyone building agentic commerce: consumers "will have clear rights when using an AI agent to buy products on their behalf," in the press release's words. The detail sits in Articles 26 and 27 of the proposal.

## What Counts as an AI Agent Under the Digital Fairness Act?

The proposal itself never uses the phrase "AI agent"; that wording appears only in the press release. It regulates **automated systems**, defined in Article 2(21) as "software that is capable of carrying out actions and taking decisions producing legal effects for its user, including concluding contracts, without the need for human intervention."

That definition is deliberately technology neutral. Recital 77 says the rules cover automated systems "including through the deployment of artificial intelligence (AI) systems," and adds that a system does not stop being an automated system just because a human oversees it. A shopping agent that pauses for a thumbs-up before paying is still in scope.

The scope is also wide on the merchant side. The Commission's [questions and answers on the package](https://ec.europa.eu/commission/presscorner/detail/en/qanda_26_2408) point out that the Digital Services Act applies only to online platforms, while the Digital Fairness Act "would apply to all companies engaging in business-to-consumer commercial practices."

## What Does Article 26 Require of AI Shopping Agents?

Article 26 is titled "Automated systems for contracting on behalf of a consumer with a trader." Its obligations fall on **traders making available to consumers automated systems** that can conclude and perform contracts for them, whether with that same trader or with other traders. The table below maps each paragraph to who carries it.

| Article 26 paragraph | What it requires | Who carries it |
|---|---|---|
| 26(1) | Easy, understandable tools to set and change the agent's parameters at any time | Trader offering the agent |
| 26(2) | On first use, the shopper must expressly choose: confirm all contracts, confirm only some based on their own criteria (including a maximum price and a time limit), or no confirmation | Trader offering the agent |
| 26(3) | Confirmation of that choice sent on a durable medium | Trader offering the agent |
| 26(4)(a) | Where the shopper confirms purchases, the agent shows key pre-contractual information first | Trader offering the agent |
| 26(4)(b) | Any payment received for proposing a contract, or any conflict of interest, must be disclosed, and that purchase needs the shopper's confirmation whatever setting they chose | Trader offering the agent |
| 26(5) and (6) | Traders and agent providers may identify themselves with a European Business Wallet or European Digital Identity Wallet | Optional for both sides |
| 26(7) | The agent passes the shopper's contact details needed to fulfil the order to the seller | The agent, on the shopper's side |
| 26(8) | After an agent-made purchase, the seller sends the shopper a contract confirmation on a durable medium | The selling merchant |
| 26(9) | Merchants may not design their sites so shoppers must use an agent to buy | The selling merchant |
| 26(10) | Financial services are excluded | Not applicable |

### The Three-Mode Choice

The core of Article 26 is the first-use choice. Recital 78 gives examples of the criteria a shopper might set in the middle option: excluding contracts above a money value set up front, limiting purchases to specific traders, or allowing only traders that offer a right of withdrawal or particular guarantees. The shopper can also put a time limit on that choice.

Recital 78 is explicit that choosing full autonomy waives nothing. "The use of an automated system by the consumer does not imply any waiver of consumer rights," it says, "even in case the consumer decides not to pre-approve any contracts." Withdrawal rights under the Consumer Rights Directive survive the agent.

### Sponsored Suggestions Always Need a Human Yes

Article 26(4)(b) is the clause most likely to shape commercial models. If the trader offering the agent is paid for proposing a contract, or has a conflict of interest with the seller, the agent must disclose it and ask the shopper to confirm that purchase. Recital 78 names the cases: "a sponsored suggestion by the automated system" and "preferencing of that trader's products." On the proposal's text, an agent set to full autonomy still cannot complete a paid-placement purchase on its own. Commissions paid when a recommendation turns into a sale appear to fall under the same "payment received for proposing a contract" wording, so agent business models funded by placement fees or affiliate income would add a confirmation step to exactly the purchases that earn them money. That is our reading; the proposal does not mention affiliate programmes by name.

## What Changes for Merchants Selling to AI Agents?

For merchants on the receiving end of agent orders, the proposal adds two duties and removes some paperwork. The two duties are the post-purchase confirmation in Article 26(8) and the ban in Article 26(9) on forcing shoppers to use an agent. Recital 78 extends the second point: shoppers should not have to use an agent to reach a merchant's special offers or conditions either.

The relief is in **Article 27**. Where a contract is concluded "solely through automated systems" on both the trader and the consumer side, the trader may give the required pre-contractual information "only in a commonly used machine-readable format" and is exempt from several of the Consumer Rights Directive's formal requirements for distance contracts. The Commission's Q&A presents this as lightening "mandatory pre-contractual information" for automated contracts.

Consumer control over agents is the headline, but on our reading Article 27 matters as much to merchants: it explicitly recognises in law that agent-to-agent commerce, where a shopper's agent buys from a merchant's agent, is a distinct mode of contracting with its own disclosure format. Merchants that already publish structured product, price and returns data are better placed to meet a machine-readable standard than those whose terms sit only in page copy, though the proposal does not specify the format.

## How Do Agent Identity Wallets Fit In?

Article 26(5) lets traders and agent providers identify and authenticate themselves with a **European Business Wallet** or a European Digital Identity Wallet, and Article 26(6) says the business wallet can also identify the agent itself and establish on whose behalf it acts. Recital 79 frames the goal as both sides being able to rely on "trusted information on who is acting and on whose behalf."

The language is permissive ("may"), not mandatory, and the European Business Wallets regulation it references is itself shown in the proposal as a bracketed, not-yet-adopted act. Payment networks are working on the same problem from the card side, as covered in our analysis of the [Know Your Agent framework](/news-insights/know-your-agent-kya-framework-visa-mastercard-ant). The proposal does not say whether network-issued agent credentials would satisfy the EU route.

## What Does the Proposal Leave Open?

Article 26 sets out control, disclosure and confirmation duties. It does not say who bears the loss when an agent buys the wrong item within the limits a shopper set. The proposal's answer, through recital 78, is that existing consumer rights continue to apply, so the right of withdrawal from distance contracts remains the shopper's main remedy. Disputes between agent provider, merchant and payment provider are left to existing law and contracts.

Three other gaps stand out in the text:

* **Financial services are excluded** by Article 26(10), so Article 26 does not cover agents contracting for financial services.
* **The machine-readable format** for agent-to-agent contracts in Article 27 is described only as "commonly used"; no standard is named.
* **Contact data handling** under Article 26(7) depends on GDPR consent: recital 80 says the agent passes the shopper's email and postal address to the seller "on the basis of consumer's consent" under Regulation (EU) 2016/679.

The proposal also covers agents offered by a retailer for its own shop and agents that buy from "other traders", so a single brand assistant and a general-purpose agent appear to face the same Article 26 duties, as long as the provider is a trader dealing with consumers.

## When Does It Apply, and What Are the Fines?

Nothing applies yet. The press release's next step is that the proposals "will now be discussed by the European Parliament and Council." Article 40 of the proposal says the regulation enters into force 20 days after publication in the Official Journal and applies 12 months after entry into force. No calendar date can be set until the co-legislators agree a text, and Article 26 could change in negotiation.

Enforcement runs on two tracks. Article 35 requires member states to set maximum fines of at least 4% of the trader's annual turnover in the member states concerned for coordinated cross-border cases, or at least €2 million where turnover data is unavailable. Separately, the [proposed revision of the Consumer Protection Cooperation Regulation](https://commission.europa.eu/document/9c63e001-7dae-4d07-90ff-3efb4961490b_en) would let the Commission fine up to 6% of worldwide annual turnover. The Q&A limits that direct power to non-SME companies in breaches likely to affect consumers in at least two-thirds of member states, representing at least two-thirds of the EU population.

## What Should Agent Builders and Merchants Do Now?

The text is a proposal, so the sensible response is preparation rather than rebuilding. Four points follow directly from the articles above:

* **Agent builders selling into the EU** should check whether their onboarding can capture an express three-way choice, including a price cap and an expiry, and send a durable confirmation of it.
* **Any agent with sponsored or preferenced results** should assume each such purchase will need a separate shopper confirmation, regardless of autonomy settings.
* **Merchants** should confirm their order systems can send a contract confirmation when the buyer is an agent, and that no offer is gated behind agent-only access.
* **Both sides** should watch the Parliament and Council amendments to Articles 26 and 27, which will set the final obligations.

For background on how these agents work in practice, see our explainer on [what AI shopping agents are](/news-insights/what-are-ai-shopping-agents).`,
    faqs: [
        {
            question: "What is the EU Digital Fairness Act?",
            answer: "The Digital Fairness Act is a European Commission proposal, published on 11 November 2026 as COM(2026) 1100 final, for a regulation that replaces the Unfair Commercial Practices Directive and updates EU consumer law for online markets. It covers dark patterns, pricing transparency, addictive design, influencer marketing, subscriptions and AI agents that buy for consumers. It is not yet law."
        },
        {
            question: "Does the Digital Fairness Act regulate AI shopping agents?",
            answer: "Yes. Article 26 of the Digital Fairness Act proposal sets rules for automated systems that conclude contracts on a consumer's behalf, which includes AI shopping agents. Traders offering such agents must let shoppers set and change the agent's parameters and must make them choose, on first use, how much approval the agent needs."
        },
        {
            question: "What choice must shoppers make before an AI agent buys for them?",
            answer: "Under Article 26(2) of the Digital Fairness Act proposal, the shopper must expressly choose one of three options on first use: confirm every contract the agent proposes, confirm only contracts outside criteria they set such as a maximum price and a time limit, or require no confirmation. The trader must send a confirmation of that choice on a durable medium."
        },
        {
            question: "Can an AI agent make sponsored purchases without asking under the Digital Fairness Act?",
            answer: "No. Article 26(4)(b) of the Digital Fairness Act proposal requires an agent to disclose any payment received for proposing a contract, or any conflict of interest, and to get the shopper's confirmation for that purchase whatever autonomy setting they chose. Recital 78 names sponsored suggestions and self-preferencing as examples."
        },
        {
            question: "When will the Digital Fairness Act apply?",
            answer: "The Digital Fairness Act has no application date yet. The proposal must be agreed by the European Parliament and the Council; once published in the Official Journal it would enter into force after 20 days and apply 12 months later, according to Article 40 of the proposal."
        },
        {
            question: "Does the Digital Fairness Act cover AI agents that only recommend products?",
            answer: "Probably not, on the proposal's wording. Article 26 applies to automated systems that consumers can use to conclude and perform contracts, and Article 2(21) defines an automated system as software that can take decisions producing legal effects, including concluding contracts, without human intervention. An assistant that only suggests products and hands the shopper to a normal checkout does not appear to meet that definition, though the general rules on unfair practices still apply."
        },
        {
            question: "What are the fines under the Digital Fairness Act?",
            answer: "The Digital Fairness Act proposal requires member states to allow maximum fines of at least 4% of a trader's annual turnover in the member states concerned for coordinated cross-border infringements, or at least €2 million where turnover is unknown. A parallel revision of the Consumer Protection Cooperation Regulation would let the Commission fine companies that are not SMEs up to 6% of worldwide annual turnover in the widest cases."
        }
    ]
},
{
    id: "65",
    slug: "chatgpt-wallet-ai-agent-payments-merchants",
    title: "ChatGPT Wallet: What Merchants Need for AI Agent Payments",
    category: "Agentic Payments",
    categoryPage: "/agentic-payments",
    relatedSlugs: [
        "what-is-network-tokenization",
        "shopify-webmcp-checkout-browser-agents",
        "what-are-ai-shopping-agents"
    ],
    date: "2026-11-20T09:56:09Z",
    dateModified: "2026-11-20T09:56:09Z",
    author: "AIV Research Desk",
    readTime: "8 min read",
    image: "/images/insights/chatgpt-wallet-ai-agent-payments-merchants.webp",
    imageAlt: "Black tool tip touching a dark square pad on a teal-green computer chip, surrounded by black and silver metal with soft white highlights",
    excerpt: "ChatGPT Wallet lets OpenAI's dots agents pay at ordinary checkouts with network tokens. What merchants receive, who handles disputes, and what to configure.",
    reverifyTriggers: [
        "ChatGPT Wallet expands beyond ChatGPT Pro subscribers in the US, or beyond dots conversations",
        "OpenAI launches delegated pre-approval (spending limits, categories or time periods) so agents can buy without a per-purchase biometric check",
        "OpenAI completes the Forwarded header rollout or changes the parameter list in the Commerce Partner Playbook",
        "OpenAI, a card network or an issuer publishes fees, merchant counts or dispute rules specific to ChatGPT Wallet transactions"
    ],
    content: `**ChatGPT Wallet** is OpenAI's payment wallet for AI agents, announced on 13 November 2026, that lets a user's dot pay at an ordinary online checkout with a network token instead of the real card number, after the user approves each purchase with Face ID or a fingerprint. Merchants need no Wallet-specific integration to accept it. The work that remains for them is making sure their bot defences and fraud systems do not block a legitimate agent at the door.

## What Is ChatGPT Wallet?

ChatGPT Wallet is a saved-card wallet that an OpenAI agent can spend from, one approved purchase at a time. [OpenAI's announcement](https://openai.com/index/introducing-chatgpt-wallet/) says it was built with the card networks American Express, Mastercard and Visa, and calls it the first wallet that lets agents pay without access to users' actual card details while requiring a security check for every purchase. That "first" is OpenAI's own claim.

Availability is narrow at launch. The wallet works inside **dots**, the always-on agents OpenAI [introduced on 29 September 2026](https://openai.com/index/introducing-dots/), which have their own cloud computer and browser. OpenAI's [help article](https://help.openai.com/en/articles/20001654-making-purchases-with-chatgpt-wallet) says Wallet is rolling out gradually to eligible ChatGPT Pro users in the United States, works only in conversations with a dot, and is not available in Chat, Work or standalone Codex threads. Users must be 18 or older, live in the US, and hold an eligible US-issued American Express, Mastercard or Visa card with a US billing address. Chase cards need an extra approval step in the Chase app, and only the primary cardholder can add one.

The scale behind it is the reason merchants should pay attention early. OpenAI's announcement says 1.2 billion people use ChatGPT each week, and that many already use it to research and compare products. Wallet is the step that turns that research into a completed order on the merchant's own site.

## How Does a ChatGPT Wallet Purchase Work?

A ChatGPT Wallet purchase runs through the merchant's existing checkout, with the agent filling it in and the card network supplying a substitute credential. The sequence, assembled from OpenAI's announcement, help article and [Wallet terms](https://openai.com/policies/chatgpt-wallet-terms/), runs as follows.

| Step | Who acts | What happens |
|---|---|---|
| 1. Add a card | User | Card details go into a secure form, never the chat; the issuer may ask for verification (Chase cards are approved in the Chase app) |
| 2. Shop | Dot | The agent finds the product and fills in the merchant's checkout through its browser |
| 3. Review | User | Wallet shows the merchant, items, total or maximum price, selected card, and any recurring charge or hold |
| 4. Approve | User | A biometric check such as Face ID or Touch ID on a supported device creates a record of the authorised purchase |
| 5. Pay | Network and dot | The payment network provides a token with its own card number, security code and expiry; the dot completes checkout with it |
| 6. Fulfil | Merchant | The issuer decides whether to authorise; the merchant decides whether to accept and ship |

No special payment form is involved. OpenAI's announcement says the token comes with its own card number, security code and expiry date, and the help article says the dot enters that virtual card number at checkout, which is why an ordinary card form can accept it.

Two details in the help article matter for support teams. "Ready to check out" means the user's approval is done, not that the merchant has placed the order. And the card number entered at checkout may differ from the number on the shopper's physical card, so a customer looking for their usual last four digits on a receipt may not find them.

### What changes if a detail changes mid-checkout?

The Wallet terms say that if a material detail changes before submission, Wallet asks the user to approve the updated purchase. The approval is limited to the merchant, items, amount, card, recipient and delivery details shown. On our reading, a price that moves between the agent's review and the final submit should trigger a fresh approval rather than a silent overcharge. The terms say the review screen shows known taxes, fees and shipping, so merchants that add charges late in checkout should make the final total visible before the payment step, where the agent can see it.

## What Does the Merchant Receive?

The merchant receives a **network token**, not the cardholder's real card number. OpenAI's [payments guide for businesses](https://developers.openai.com/commerce/guides/accept-payments) says merchants can use the **Payment Account Reference (PAR)** to link that token to the underlying payment account, which is how a returning customer can still be recognised across tokens. For the mechanics of tokens and PAR, see our explainer on [network tokenization](/news-insights/what-is-network-tokenization).

The commercial relationship stays where it was. The Wallet terms state that the merchant is the seller and merchant of record, and that OpenAI is not a bank, card issuer, payment network, lender or merchant for Wallet purchases and does not hold purchase funds. OpenAI's announcement adds that businesses keep their customer relationships and control over pricing, fulfilment, returns and customer service.

Three rules in the payments guide shape how merchants should store and reuse the credential:

* **One purchase, one consent.** The customer consents only to the specific transaction, so the credential should not be saved or reused for another purchase.
* **Subscriptions are allowed** if the checkout supports recurring billing, with the customer's consent to recurring charges and the processor's rules for merchant-initiated transactions.
* **Wallet sits beside card-on-file.** It is a separate payment option, so existing saved-card flows keep working.

## Who Handles Refunds, Disputes and Chargebacks?

The card issuer and the merchant handle disputes, not OpenAI. The Wallet terms say the cardholder agreement and network rules continue to apply, including dispute and unauthorised-transaction rights, and that OpenAI may provide Wallet records or other reasonable help but does not decide or fund merchant refunds or card chargebacks unless required by law or it separately promises otherwise. The help article routes order problems, returns and refunds to the merchant, and declined, disputed or unrecognised charges to the issuer.

That split puts weight on the biometric approval record. Each approval, in OpenAI's words, creates a clear record of the purchase the user authorised the agent to make. OpenAI has not published how that record is used in a chargeback. Until it does, merchants should treat a "my agent bought the wrong thing" dispute as an ordinary card dispute until that changes.

## Why Would a Legitimate Agent Purchase Fail?

A legitimate agent purchase fails most often because the merchant's own defences mistake the agent for a bot, which it technically is. OpenAI's announcement says some sites may unintentionally block purchases through Wallet, and that risk systems may flag legitimate agent purchases, leading to declines or cancellations.

Accepting Wallet still takes work, but the effort moves out of the checkout and into bot management and fraud tuning, which in many businesses sit with different teams.

### How does ChatGPT's browser identify itself?

ChatGPT's cloud browser signs its requests with **Web Bot Auth**, a scheme built on HTTP Message Signatures (RFC 9421). OpenAI's [agent access guide](https://developers.openai.com/commerce/agent-access) says signed requests carry \`Signature\`, \`Signature-Input\` and \`Signature-Agent\` headers, with \`Signature-Agent\` set to \`"https://chatgpt.com"\`, and that the public keys are published at chatgpt.com's \`/.well-known/http-message-signatures-directory\`. For how signed agent requests fit into checkout more broadly, see our [Shopify WebMCP checkout analysis](/news-insights/shopify-webmcp-checkout-browser-agents).

Each bot-management vendor labels the agent differently, which is where configuration goes wrong:

| Provider | Name for ChatGPT's browser | Setting OpenAI recommends |
|---|---|---|
| Akamai | ChatGPT Agent | Allow a custom bot category containing the Verified Bot entry |
| Cloudflare | "dots, OpenAI" (bot tag chatgpt-agent, detection ID 129220581) | Allow in agent access policies, or a WAF rule allowing the detection ID |
| HUMAN | ChatGPT Agent | Set the known-bot rule to on and allow |
| Vercel | chatgpt-operator | Nothing extra unless custom rules block it |

For any other provider, the guide says to verify the signature manually before allowlisting. It also notes that the exception applies site-wide, that page-level access controls should stay, and that it does not change the handling of OpenAI's crawlers such as OAI-SearchBot.

### What signals reach the fraud system?

OpenAI is rolling out user signals in the standard \`Forwarded\` HTTP header. The payments guide lists \`asn\`, \`for\`, \`ip-country\`, \`ip-prefix\`, \`locale\`, \`tz\` and \`user-agent\`, and says the signals may vary while support rolls out. Without them, every agent order comes from the dot's cloud computer rather than the shopper's own device, and OpenAI's guide warns that risk systems tuned to detect bots may flag ChatGPT's cloud browser by accident. OpenAI's announcement names fraud-prevention partners Forter, Riskified, Sardine and Signifyd, and payment providers Adyen, Checkout.com and Stripe, as working to help their systems recognise legitimate agent purchases.

## What Should Merchants Check Now?

Merchants can prepare in this order, because each step depends on the one before it:

* **Bot management first.** Find how your CDN or WAF labels ChatGPT's browser (table above) and allow it, with signature verification on. A blocked agent never reaches the payment step, so nothing downstream matters until this works.
* **Then the risk provider.** Ask whether it ingests the \`Forwarded\` header signals and recognises Wallet tokens. If you run your own fraud rules, start logging the header now so you have a baseline.
* **Then the checkout path.** Have someone run a real purchase through a dot if they have Pro access, and watch for steps an agent may stall on: forced account creation, pop-ups over the payment form, one-time codes sent to a phone the agent cannot read, or a 3-D Secure challenge.
* **Then customer service.** Brief the team that agent orders use a token number that may not match the card, that the user approved the specific basket, and that refunds stay with you.

OpenAI's playbook also covers product feeds, plugins built on MCP and WebMCP tools, but its own guidance says browser access needs no plugin or feed. Those are improvements for later, not prerequisites.

## What Is Still Unknown About ChatGPT Wallet?

Several facts merchants will want have not been published. OpenAI's pages do not say whether the biometric approval gives merchants any shift in fraud liability, or how a 3-D Secure challenge at checkout is handled. OpenAI has not given a date for availability beyond Pro users in the US, a count of merchants where Wallet purchases have completed, or any fee. Its announcement says that over time users should be able to delegate purchases within spending limits, categories or time periods without approving each one, but gives no date. Until then, every Wallet order carries a fresh human approval tied to a specific basket and total.`,
    faqs: [
        {
            question: "What is ChatGPT Wallet?",
            answer: "ChatGPT Wallet is OpenAI's payment wallet for AI agents, announced on 13 November 2026. It lets a user's dot pay at an online checkout with a network token instead of the real card number, after the user approves each purchase with a biometric check such as Face ID."
        },
        {
            question: "Who can use ChatGPT Wallet?",
            answer: "ChatGPT Wallet is rolling out gradually to ChatGPT Pro subscribers in the United States who are 18 or older and hold an eligible US-issued American Express, Mastercard or Visa card. It works only in conversations with a dot, not in Chat, Work or standalone Codex threads, according to OpenAI's help article."
        },
        {
            question: "Do merchants need to integrate ChatGPT Wallet?",
            answer: "No. OpenAI says merchants need no Wallet-specific integration, because the agent completes the merchant's existing checkout with a network token. Merchants do need to make sure their CDN, firewall and fraud systems do not block ChatGPT's signed browser requests."
        },
        {
            question: "Does the merchant see the customer's card number with ChatGPT Wallet?",
            answer: "No. A ChatGPT Wallet merchant receives a network token with its own card number, security code and expiry, not the customer's real card number. OpenAI says merchants can use the Payment Account Reference (PAR) to link the token to the underlying payment account."
        },
        {
            question: "Who handles refunds and chargebacks for ChatGPT Wallet purchases?",
            answer: "The merchant and the card issuer do. OpenAI's Wallet terms make the merchant the seller and merchant of record, and say OpenAI does not decide or fund refunds or chargebacks unless required by law, though it may provide Wallet records."
        },
        {
            question: "How does ChatGPT's agent identify itself to a website?",
            answer: "ChatGPT's cloud browser signs requests with Web Bot Auth, based on HTTP Message Signatures (RFC 9421). The Signature-Agent header is set to https://chatgpt.com, and OpenAI publishes the verification keys in a well-known directory on chatgpt.com."
        },
        {
            question: "Can ChatGPT Wallet buy things without asking the user?",
            answer: "Not at launch. Every ChatGPT Wallet purchase needs the user's approval with a biometric check. OpenAI says it expects to let users pre-approve purchases within spending limits, categories or time periods later, but has given no date."
        }
    ]
},
{
    id: "66",
    slug: "what-is-agentic-merchandising",
    title: "What Is Agentic Merchandising? When AI Agents Price and Assort",
    category: "Agentic Commerce",
    categoryPage: "/agentic-commerce",
    relatedSlugs: [
        "what-are-ai-shopping-agents",
        "what-is-agentic-commerce",
        "what-is-agentic-search"
    ],
    date: "2026-11-24T09:08:22Z",
    dateModified: "2026-11-24T09:08:22Z",
    author: "AIV Research Desk",
    readTime: "8 min read",
    image: "/images/insights/what-is-agentic-merchandising.webp",
    imageAlt: "Automated warehouse aisle between tall steel racks of storage bins, lit by a glowing blue floor light strip",
    excerpt: "Agentic merchandising means AI agents that change prices, assortments and product rankings within limits merchants set. What it is and what the evidence says.",
    reverifyTriggers: [
        "Salesforce states a release status (beta or GA) for the Merchandising Agent, Conversational Catalog Search or Automated Product Categorization from the October 2026 B2C Commerce release",
        "Google publishes the full list of conversational Merchant Center attributes or opens them beyond the initial small group of retailers",
        "OpenAI changes the product feed spec, in particular if question-and-answer lists or ranking signals become part of the discovery contract",
        "McKinsey publishes a new Global Merchant Survey or updates the 71 percent limited-effect figure"
    ],
    content: `**Agentic merchandising** is the use of AI agents that watch sales, inventory and customer signals and then act on merchandising decisions, such as prices, promotions, assortments and how products rank in onsite search and category pages, within limits set by human merchants. It differs from earlier merchandising software because the agent carries out the change rather than only recommending it. The term now has a second, newer meaning: preparing a catalogue so that outside AI shopping agents, such as ChatGPT and Google's AI Mode, can find and choose its products.

## What Does Agentic Merchandising Mean?

**McKinsey** describes agentic AI systems as "autonomous, goal-driven AI systems that can plan, act, and learn" and says that in merchandising, agents "can continuously tune assortments, adjust prices, refine promotions, and deliver rich, real-time insights" ([McKinsey, January 2026](https://www.mckinsey.com/industries/retail/our-insights/merchants-unleashed-how-agentic-ai-transforms-retail-merchandising)). Its point is that decisions no longer need to wait for a weekly or seasonal review cycle.

**BCG** describes the same idea as a team of agents rather than a single system. In its April 2026 piece "Always-On Merchandising", it sets out specialised pricing, promotion, assortment and inventory agents, with an orchestration agent that resolves conflicts between them while humans set strategy and check outputs ([BCG, April 2026](https://www.bcg.com/publications/2026/how-agentic-ai-is-transforming-retail-merchandising)).

**Ecommerce vendors** use a narrower meaning. Voyado, a retail software company, defines agentic merchandising as AI that decides how products appear across search, category pages and recommendations, adjusting rankings "based on real-time data, customer behavior, and inventory" ([Voyado](https://voyado.com/resources/blog/agentic-merchandising/)). That is the onsite version of the same shift: from rules a merchandiser writes to a system that adjusts within set parameters.

### The Two Meanings Side by Side

The industry now uses the phrase for two different jobs. They share a goal, putting the right product in front of the right buyer, but the agent doing the work belongs to a different party.

| | Agents doing the merchandising | Merchandising for AI shopping agents |
|---|---|---|
| Whose agent acts | The retailer's own agents | A third party's agent (ChatGPT, Gemini, AI Mode) |
| What changes | Prices, promotions, assortment, sort order, boost and bury rules | Product data: feed fields, attributes, availability, reviews |
| Example | Salesforce Merchant Agent, Board Merchandiser Agent | Google Merchant Center conversational attributes, OpenAI product feed spec |
| Where the merchant's control sits | Guardrails and approval thresholds | Accuracy and completeness of the data supplied |

## How Is It Different From Rule-Based Merchandising?

**Rule-based merchandising** relies on a merchandiser writing fixed instructions: pin these products, bury out-of-stock lines, discount this category by a set amount. Voyado frames the change as "fixed rules vs. adaptive decisions based on real-time data". The earlier generation of merchandising AI sat in between: it produced forecasts and recommendations, but a person still had to act on them.

**Board**, a planning software vendor, shows what the extra step looks like in practice. Its Merchandiser Agent product sheet (June 2026) describes a five-stage loop: analyse what changed, explain why, simulate plan options, align trade-offs for commercial and financial sign-off, then act, executing "within governed thresholds once the merchandiser approves" ([Board](https://www.board.com/wp-content/uploads/2026/06/Board-Merchandiser-Agent-AI-Launch.pdf)).

| Approach | Who decides | Who acts | Typical cadence |
|---|---|---|---|
| Rule-based | Merchandiser writes the rule | System applies the rule | Changed by hand |
| AI recommendations | Model suggests, merchandiser decides | Merchandiser | Weekly or seasonal reviews |
| Agentic merchandising | Agent decides within guardrails | Agent, with approval where thresholds require it | Continuous |

## What Do Merchandising Agents Do Today?

Shipping products are narrower than the consulting visions, and most are aimed at speeding up back-office catalogue work rather than replacing pricing teams.

| Product | What the vendor says it does | Status as stated by the vendor |
|---|---|---|
| Salesforce Merchant Agent | Lets merchandisers organise catalogues, create boost and bury rules and adjust sort orders by describing what they want | Generally available ([Salesforce](https://www.salesforce.com/news/stories/agentforce-commerce-announcement/)) |
| Salesforce Visual Merchandising Workspace | Single-screen product grid showing signals such as conversion lift, inventory health and brand-affinity scores | Generally available (same release) |
| Salesforce Merchandising Agent, Conversational Catalog Search | Builds catalogue filter logic from a plain-English request | Announced in the 26 October 2026 release; beta or GA status not stated ([Salesforce](https://www.salesforce.com/blog/b2c-commerce-october-26-release/)) |
| Salesforce Automated Product Categorization | Suggests category assignments for base products | Announced in the same release; status not stated |
| Board Merchandiser Agent | Drafts opening financial plans, ranks open-to-buy lines, triages allocation exceptions | Product sheet, June 2026 |

**Salesforce** says early Merchant Agent customers "are already cutting time to task by 88%". That is Salesforce's own figure; the release names no customers and gives no method. **Board** says its agent gets a merchandise financial plan "drafted in days, not weeks", again a vendor claim rather than a measured result.

Measured against the definition at the top of this article, several of these products sit closer to the rule-based row than the agentic one. When a merchandiser describes a boost rule and the software writes it, the person still decides and the agent only translates. The label "agent" is being applied to plain-language interfaces as well as to systems that act on their own, so buyers should ask which of the two they are getting.

## What Does the Evidence Say So Far?

**The strongest independent data comes from McKinsey's Global Merchant Survey**, fielded 1 to 12 December 2025 with 114 merchants across regions. Its headline finding cuts against the vendor claims: 71 percent of merchants say AI merchandising tools "have had limited to no effect on their business so far" ([McKinsey](https://www.mckinsey.com/industries/retail/our-insights/merchants-unleashed-how-agentic-ai-transforms-retail-merchandising)).

| McKinsey Global Merchant Survey finding (December 2025, n=114) | Share |
|---|---|
| AI merchandising tools have had limited to no effect so far | 71% |
| Organisation is not at all or only slightly prepared to scale AI across merchandising | 61% |
| Time still spent on low-value tasks and reconciling siloed data | 40% |
| Organisation provides moderate-to-extensive AI upskilling | 24% |
| Use AI to assist with more than half of merchandising decisions | Fewer than 10% |

McKinsey's own reading is that "the challenge often lies less in the technology than in how it's integrated and used". Its forward-looking estimate is separate from the survey: merchants could reclaim up to 40 percent of their time by handing repetitive work to agents. BCG makes a similar claim about speed without survey figures, noting that annual line reviews "can take half a year from start to finish" and could shrink to weeks.

### The Contrarian Reading: Policy Is the Bottleneck

The common pitch for agentic merchandising is that better agents will fix slow decisions. The evidence above points elsewhere. If seven in ten merchants already see little effect from AI tools, and six in ten say their organisation is not ready to scale them, adding autonomy to a system that cannot yet use recommendations is unlikely to help on its own.

McKinsey's list of pitfalls makes the same point in operational terms. "Autopilot without policy", activating agents before fairness, brand and price thresholds are written down, leads to inconsistent shelf pricing that shoppers notice. A "click-through mirage" happens when agents are set to chase engagement and promotional lift rather than category profitability. Both are failures of the brief given to the agent. The distance between vendor figures such as Salesforce's 88% and McKinsey's survey does not prove either wrong, since they measure different things, but it does show that buying an agent and getting value from one are separate steps.

## Where Do Human Merchants Fit?

**BCG** is direct on this: "AI will not eliminate the need for merchants, though it is set to change their role." It expects merchants to spend more time on vendor relationships, on brand stewardship, which it says "still needs to be done by a human", and on overseeing more categories each.

**McKinsey** sketches the new roles in more detail. Merchandising operations leaders would set agent guardrails, such as maximum price increases, promotion rules and cross-category strategies. A new group of trust and policy stewards would check that agent actions meet fairness and compliance standards and reset agents that misbehave. The skills list for category managers adds agent orchestration and prompt discipline alongside traditional buying.

## What Is Merchandising for AI Shopping Agents?

**Merchandising for AI shopping agents** is the work of making a catalogue readable and choosable by agents that shop on a buyer's behalf. On a retailer's own site, merchandising means controlling layout and ranking. Inside ChatGPT or Google's AI Mode, the retailer does not control the page, so the merchandising decision moves upstream into the product data.

**Google** announced on 11 January 2026 "dozens of new data attributes in Merchant Center designed for easy discovery in the conversational commerce era", with examples including answers to common product questions, compatible accessories and substitutes. Google said it would roll them out with a small group of retailers first ([Google](https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms/)).

**OpenAI's** product feed specification asks for nine required fields (item_id, title, description, url, brand, seller_name, image_url, availability and price) plus target_countries and store_country, with eligibility flags for search, checkout and ads. Optional fields cover attributes such as material, colour, size and dimensions, and reviews through review_count and star_rating. The spec also states that "question-and-answer lists are not part of this discovery contract" ([OpenAI](https://developers.openai.com/commerce/specs/file-upload/products)).

| | Google Merchant Center (conversational attributes) | OpenAI product feed spec |
|---|---|---|
| Product Q&A | Answers to common product questions named as an example attribute | Q&A lists explicitly excluded |
| Related products | Compatible accessories and substitutes named as examples | No related-product fields listed |
| Reviews | Not described in the announcement | review_count and star_rating (optional) |
| Availability of the new fields | Small group of retailers first, then wider | Published spec, page undated |

The practical consequence is that one feed will not serve every agent equally. Product Q&A written for Google has no place in OpenAI's feed, and OpenAI's spec lists no dedicated fields for accessories or substitutes. Neither document describes a way for a merchant to boost or bury its own products inside the agent's answer; what the merchant controls is the completeness and accuracy of the data, plus OpenAI's separate ads flag.

## How Do Retailers Start With Agentic Merchandising?

**McKinsey** recommends a phased approach: once agents produce reliable outputs in a controlled environment, pilot the new structure in a small business unit before scaling. Read together, the sources suggest a different order of work for each meaning of the term.

### Preparing Internal Merchandising Agents

* **Write the guardrails first.** Price ceilings, promotion rules and brand thresholds need to exist as policy before any agent acts on them, which is McKinsey's "autopilot without policy" warning.
* **Pick the objective with care.** Configure agents against category profitability, such as item-level margin, rather than click-through or promotional lift.
* **Keep one system of record.** McKinsey's "system backsliding" pitfall describes teams drifting back to spreadsheets, which breaks the loop an agent depends on.
### Preparing for External Shopping Agents

* **Audit the catalogue against each agent surface.** Check the feed against OpenAI's required fields and against whichever Merchant Center attributes Google opens up, since the two ask for different things.
* **Treat feed gaps as merchandising failures.** In an agent's answer there is no page layout to control, so missing attributes, stale availability or a thin description are the merchandising failures that matter.

The first meaning of agentic merchandising, agents running prices and assortment, is still mostly in pilots and vendor launches. The second, merchandising for other people's agents, already applies to any retailer whose products appear in ChatGPT or Google's AI surfaces.`,
    faqs: [
        {
            question: "What is agentic merchandising?",
            answer: "Agentic merchandising is the use of AI agents that monitor sales, inventory and customer signals and act on merchandising decisions, such as prices, promotions, assortments and product rankings, within limits set by human merchants. Unlike earlier merchandising AI, the agent carries out the change rather than only recommending it."
        },
        {
            question: "How is agentic merchandising different from AI merchandising tools?",
            answer: "Earlier AI merchandising tools produced forecasts and recommendations that a merchandiser then acted on. Agentic merchandising adds the action step: the agent executes changes within guardrails, with human approval where thresholds require it. Board's Merchandiser Agent, for example, acts only within governed thresholds once the merchandiser approves."
        },
        {
            question: "Does agentic merchandising work yet?",
            answer: "The independent evidence is mixed. In McKinsey's December 2025 survey of 114 merchants, 71 percent said AI merchandising tools had limited to no effect on their business so far, and McKinsey attributes this mainly to integration and adoption rather than the technology. Vendor figures, such as Salesforce's claim that early Merchant Agent customers cut time to task by 88%, are not independently measured."
        },
        {
            question: "Will AI agents replace merchandisers?",
            answer: "Not according to the main consulting studies. BCG says AI will not eliminate the need for merchants but will change their role toward vendor relationships, brand stewardship and overseeing more categories. McKinsey expects new roles that set agent guardrails and check that agent actions meet fairness and compliance standards."
        },
        {
            question: "What tasks can a merchandising agent do?",
            answer: "Shipping merchandising agents mostly handle catalogue and planning work. Salesforce's Merchant Agent organises catalogues, creates boost and bury rules and adjusts sort orders from plain-language requests, while Board's Merchandiser Agent drafts financial plans, ranks open-to-buy lines and triages allocation exceptions. BCG and McKinsey also describe pricing, promotion and assortment agents as the direction of travel."
        },
        {
            question: "What is merchandising for AI shopping agents?",
            answer: "Merchandising for AI shopping agents means preparing product data so that agents such as ChatGPT and Google's AI Mode can find and choose a retailer's products. Because the retailer does not control the agent's page, the work moves into feeds: OpenAI's product feed spec requires nine fields including title, description, price and availability, and Google has announced conversational Merchant Center attributes such as product Q&A, compatible accessories and substitutes."
        },
        {
            question: "Do Google and OpenAI want the same product data for agents?",
            answer: "No. Google's conversational Merchant Center attributes include answers to common product questions, while OpenAI's product feed spec states that question-and-answer lists are not part of its discovery contract. Retailers selling through both should audit their catalogue against each surface separately."
        }
    ]
},
{
    id: "67",
    slug: "walmart-agent-gateway-meta-muse-ai-shopping-agents",
    title: "Walmart Lets Meta's Muse Shop Through Its Agent Gateway",
    category: "Agentic Commerce",
    categoryPage: "/agentic-commerce",
    relatedSlugs: [
        "what-are-ai-shopping-agents",
        "what-are-mcp-apps",
        "chatgpt-wallet-ai-agent-payments-merchants"
    ],
    date: "2026-11-27T07:17:01Z",
    dateModified: "2026-11-27T07:17:01Z",
    author: "AIV Research Desk",
    readTime: "7 min read",
    image: "/images/insights/walmart-agent-gateway-meta-muse-ai-shopping-agents.webp",
    imageAlt: "Three steel turnstile gates with small screens and red indicator rings in a dark, empty station entrance",
    excerpt: "Walmart now lets Meta's Muse agent shop its deals through the Walmart Agent Gateway, with spending limits set in the customer's Walmart account. What changed.",
    reverifyTriggers: [
        "Walmart opens the Agent Gateway to a second app or agent beyond Muse, or ends the developer beta",
        "Sam's Club shopping goes live through the Agent Gateway",
        "Amazon changes its position on Muse or other third-party shopping agents",
        "Walmart publishes Agent Gateway developer documentation, commercial terms or agent order volumes"
    ],
    content: `**Walmart** opened its **Agent Gateway** to Meta's **Muse** agent on 24 November 2026, so Muse users can now shop Walmart's Black Friday deals inside the conversation and pay with a card saved in their Walmart account. Muse passes the shopping list to Walmart, Walmart picks the matching products, and the customer's spending limit lives in an **Agent Profile** inside their Walmart account, not in the agent. It puts into use the retailer-run agent channel Walmart announced in October, and it is the opposite of Amazon's decision to block Muse.

## What Did Walmart Announce on 24 November?

Walmart's [announcement](https://corporate.walmart.com/news/2026/11/black-friday-deals-with-meta-muse) says that "starting today" customers can shop its Black Friday deals directly through Muse, which can find items, build a basket and complete the purchase. The mechanics are short. "Muse connects to the Walmart Agent Gateway, where it passes your shopping list to Walmart," the release says. "Walmart then does the shopping, finding products that match your request."

The setup runs through the customer's own Walmart login. Muse sends the shopper to Walmart to sign in and then back to Muse. The first time the shopper adds an item to the cart, they set up an Agent Profile in their Walmart account, including a spending limit. Purchases are completed in the conversation with a card saved in the Walmart account, at the same prices as Walmart.com, and Walmart's return policy still applies.

Walmart presents Muse as the first of several. "Muse is just the beginning," the release says, adding that the Gateway "will make it possible to shop Walmart through more apps and agents." No second agent has been named.

## What Is the Walmart Agent Gateway?

The **Walmart Agent Gateway** is Walmart's dedicated connection point for AI agents, announced on 21 October 2026. Walmart's [October announcement](https://corporate.walmart.com/news/2026/10/Making-It-Possible-for-Agents-to-Shop-on-Behalf-of-Customers) describes it as a faster, more reliable way for agents to shop than browsing the website, built on MCP and starting with a beta for companies and developers. [TechCrunch](https://techcrunch.com/2026/10/21/while-amazon-blocks-ai-agents-walmart-rolls-out-the-welcome-mat/) reported that Walmart unveiled the plans at the Masters of Scale Summit in San Francisco and described the Gateway as Walmart's MCP server.

**MCP (Model Context Protocol)** is, in the words of its [documentation](https://modelcontextprotocol.io/docs/getting-started/intro), "an open-source standard for connecting AI applications to external systems." In practice it means the agent calls Walmart's own tools for search, cart and checkout instead of reading and clicking through web pages. We covered the related MCP Apps extension in [What Are MCP Apps?](/news-insights/what-are-mcp-apps).

Walmart's privacy line is that the Gateway helps agents "find relevant Walmart products without sharing customers' broader purchase history with others." The October release gives the example of a customer's usual sourdough bread or brand of milk: the agent can get the right product without seeing the shopping history behind it.

## How Do Walmart Agent Profiles and Spending Limits Work?

An **Agent Profile** is a dedicated space for one agent inside a customer's Walmart account, so the agent's purchases show separately from the customer's own. According to Walmart's October announcement:

* Customers can require approval for every purchase, or let the agent buy within a spending limit. Walmart's examples are $50, $100 and $200.
* The profile is created the first time the customer uses an agent to shop through the Gateway, and can be deleted at any time.
* Walmart compares it to "adding someone as a cardholder on your credit card."

Walmart also set out **Terms for AI Agents** in the same announcement; the release summarises them rather than linking a separate legal document. Customers approve agent purchases by default, and Walmart may ask for extra approvals even inside a spending limit. Agents must not act beyond the shopper's intent, do not receive payment card information, and cannot add or change payment methods. Agents may access only the information needed for the task and permitted by the customer. Agents that break the terms will be blocked from the site.

On pricing, Walmart says agents see the same prices a person sees on Walmart.com. Its one-line summary: "We price products, not people."

## How Is This Different From How Muse Shops Elsewhere?

The difference is who holds the controls. Muse has shopped at retailers since it [launched on 8 September 2026](https://about.fb.com/news/2026/09/introducing-muse-personal-ai-agent/) as a personal AI agent in the US. Meta says Muse checks with the person before a purchase and can pay with Link by Stripe, whose agent wallet creates a one-time-use card. Meta's [Muse shopping page](https://ai.meta.com/muse/shopping/) says Muse "uses a browser to research and compare prices across retailers on the web." At [Connect on 24 September](https://about.fb.com/news/2026/09/the-biggest-news-from-connect-2026/), Meta added Walmart to a list of new retail partners alongside Best Buy, Gap, Sephora, Wayfair and others, plus Shop Pay and PayPal for payments.

Amazon took the opposite line. [TechCrunch reported on 21 September](https://techcrunch.com/2026/09/21/metas-ai-agent-has-been-blocked-from-using-amazon-com/) that Muse users trying to buy on Amazon.com received an error stating that "continued access by an unauthorized AI agent violates Amazon's Conditions of Use."

| | Muse default checkout | Walmart via Agent Gateway | Amazon |
|---|---|---|---|
| Agent access | Muse uses a browser across retailer sites | Muse sends a list to Walmart's MCP Gateway | Muse purchases blocked |
| Who picks products | Muse | Walmart matches products to the agent's list | n/a |
| Payment | Link by Stripe one-time card, Shop Pay or PayPal | Card saved in the Walmart account; agent gets no card details | n/a |
| Where the limits live | Muse asks before purchase | Agent Profile in the Walmart account: approval or spending limit | n/a |
| Order history | Muse and the payment method | Separate agent history in the Walmart account | n/a |
| Rules for the agent | Retailer site terms | Walmart Terms for AI Agents | Conditions of Use bar unauthorised agents |

Sources: Meta's Muse launch, Connect 2026 and Muse shopping pages, Walmart's 21 October and 24 November announcements, TechCrunch 21 September 2026.

## Why the Block-or-Allow Debate Misses Walmart's Model

Amazon's block and Muse's browser checkout make the agent question look like a single choice: let agents in, or keep them out. Walmart's design adds a third option, and on our reading it matters more than the Black Friday timing. Walmart lets agents in, but only through a door it built, and it keeps three things that browser agents would otherwise take over.

**Product selection.** In Walmart's words, the agent passes a list and "Walmart then does the shopping, finding products that match your request." The customer still approves the purchase or sets the limit, but the matching happens on Walmart's side of the connection, which keeps search and merchandising decisions with the retailer.

**The customer account.** The shopper signs in to Walmart, pays with a card stored at Walmart, and the agent's orders sit in a profile Walmart controls. The agent never holds the payment method, under Walmart's own terms.

**The rules.** Spending limits, the approval default, extra approvals and the right to block an agent are all set by the retailer. Compare a browser agent paying with a one-time card from its own wallet, where the limits sit with the agent and its payment provider.

The trade-off is that each agent has to build a Walmart-specific connection, which a retailer needs real demand to justify. Meta's route to smaller merchants runs through platforms instead: it says Muse launched with access to the entire Shopify catalogue.

## What Should Retailers Take From This?

Most retailers will not build their own MCP gateway. Walmart's terms still work as a reference set for agent rules, whatever the technical route:

* **Approval by default.** Walmart requires customer approval unless the customer sets a spending limit.
* **Scope.** Agents may not act beyond the shopper's intent or access more data than the task needs.
* **No payment data for agents.** Agents cannot see, add or change payment methods.
* **Separate history.** Agent orders show apart from the customer's own, which makes a disputed order easier to trace.
* **Price parity.** A public statement that agents see the same prices as people.
* **Returns for agent errors.** Walmart's normal return process covers orders where the agent did not act as intended.
* **Enforcement.** A stated consequence, blocking, for agents that break the rules.

The question is not limited to the US. Meta [launched Muse in the UK](https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/) on 23 November 2026, the day before the Walmart news, naming connector partners including Marks & Spencer, Currys, Ocado Retail, Argos, Sainsbury's and ASOS, with checkout through Onelink built by Stripe or Shop Pay. Meta's UK post does not say whether any of those retailers set agent spending limits on their side, as Walmart does. UK and European retailers now face the same three options: block agents, let browser agents shop the site, or offer a controlled channel with their own rules.

Several things are still unknown. Walmart has not named any Gateway partner beyond Meta, published developer documentation in its announcements, or disclosed commercial terms with Meta. Neither company has described who renders the cart and checkout screen inside the Muse conversation. The 24 November release does not say whether Sam's Club is live through Muse, although the October release says the tools cover both Walmart and Sam's Club. Neither company has published order volumes for the integration.

For the wider landscape of agents that can buy, see [What Are AI Shopping Agents?](/news-insights/what-are-ai-shopping-agents) and our analysis of [ChatGPT Wallet](/news-insights/chatgpt-wallet-ai-agent-payments-merchants), which takes the opposite approach: the agent carries a payment token to an ordinary checkout.`,
    faqs: [
        {
            question: "Can Meta's Muse shop at Walmart?",
            answer: "Yes. Since 24 November 2026, Muse users can shop Walmart's deals in the conversation through the Walmart Agent Gateway. Muse passes the shopping list to Walmart, Walmart finds matching products, and the purchase is paid with a card saved in the customer's Walmart account."
        },
        {
            question: "What is the Walmart Agent Gateway?",
            answer: "The Walmart Agent Gateway is Walmart's connection point for AI shopping agents, announced on 21 October 2026. It uses the Model Context Protocol (MCP), so agents call Walmart's tools directly instead of browsing the website, and it started with a beta for companies and developers."
        },
        {
            question: "What is a Walmart Agent Profile?",
            answer: "A Walmart Agent Profile is a dedicated space for one AI agent inside a customer's Walmart account. The agent's purchases show separately, and the customer chooses whether to approve every purchase or allow purchases within a spending limit; Walmart's examples are $50, $100 and $200."
        },
        {
            question: "Does the AI agent see my card details when shopping at Walmart?",
            answer: "No. Walmart's Terms for AI Agents say agents do not receive payment card information and cannot add or change payment methods. With Muse, the purchase is paid with a card already saved in the customer's Walmart account."
        },
        {
            question: "Do AI agents get different prices at Walmart?",
            answer: "No, according to Walmart. Its October 2026 announcement says agents see the same prices a person sees on Walmart.com, with applicable offers and fees shown before purchase, and sums it up as \"We price products, not people.\""
        },
        {
            question: "Why did Amazon block Muse but Walmart let it in?",
            answer: "Amazon has not explained its decision beyond the error message Muse users received, which said continued access by an unauthorized AI agent violates its Conditions of Use. Walmart built its own gateway so agents shop under Walmart's terms, with Walmart choosing the products and holding the customer's payment details."
        },
        {
            question: "What happens if an AI agent buys the wrong thing at Walmart?",
            answer: "Walmart's return policy applies. Its Terms for AI Agents say the normal returns process covers cases where an agent does not act as intended, and agents that break the terms can be blocked from the site."
        }
    ]
},
{
    id: "68",
    slug: "what-is-the-chatgpt-product-feed",
    title: "What Is the ChatGPT Product Feed? How Merchants Get Listed",
    category: "Agentic Commerce",
    categoryPage: "/agentic-commerce",
    relatedSlugs: [
        "what-are-ai-shopping-agents",
        "chatgpt-wallet-ai-agent-payments-merchants",
        "what-is-agentic-merchandising"
    ],
    date: "2026-12-01T09:13:00Z",
    dateModified: "2026-12-01T09:13:00Z",
    author: "AIV Research Desk",
    readTime: "8 min read",
    image: "/images/insights/what-is-the-chatgpt-product-feed.webp",
    imageAlt: "Curved roller conveyors in an automated warehouse with tall storage racks and cardboard boxes under fluorescent ceiling lights",
    excerpt: "The ChatGPT product feed is the catalogue file OpenAI uses for product discovery. What it requires, how Business Hub works, and what a feed cannot do.",
    reverifyTriggers: [
        "Businesses in ChatGPT leaves beta, or Business Hub changes its claim or identity verification steps",
        "OpenAI opens standard product feed uploads to markets beyond the US",
        "OpenAI publishes a refresh cadence, file size limit or new version of the product feed schema",
        "Checkout eligibility for feed products opens to merchants through Business Hub"
    ],
    content: `The **ChatGPT product feed** is a structured file of a merchant's catalogue, one row per purchasable item or variant, that OpenAI uses to find and show products when people shop in ChatGPT. Since OpenAI opened **Businesses in ChatGPT** in beta on 10 November 2026, merchants submit the feed themselves through **Business Hub**: claim the business, pass an identity check, then upload a file with nine required product fields and two market fields. A feed makes products eligible to appear; it does not buy placement, confirm a purchase or replace the merchant's own checkout.

## What Is the ChatGPT Product Feed?

**OpenAI's product feed** is the catalogue data source for discovery in ChatGPT. OpenAI's [Submit product feeds guide](https://developers.openai.com/commerce/guides/submit-product-feeds) puts it plainly: "A feed supplies structured catalog data." The same page adds that ChatGPT can also use "other available retail and public web sources" for product discovery, so a feed is one input to ChatGPT's answers, not the only one.

The feed sits inside a longer shopping journey that OpenAI describes in its [commerce Partner Playbook](https://developers.openai.com/commerce/guides/overview). A customer describes what they need, ChatGPT looks for options from the public web, private API integrations and, for retail, merchant product feeds, the customer compares offers, and the purchase then moves to **browser use** or a **plugin**. The feed covers the second step only. In OpenAI's words, "the feed does not update a cart or confirm a purchase. Your live website or plugin still checks the current offer when a customer acts."

That split matters for how merchants should think about it. The feed is a statement of what a store sells, at what price and in what stock state. The transaction still runs through the merchant's site or a plugin the merchant builds, and payment can run through **ChatGPT Wallet**, which OpenAI's [payments guide](https://developers.openai.com/commerce/guides/accept-payments) says needs no Wallet-specific integration on an existing checkout.

## How Do Merchants Submit a Product Feed to ChatGPT?

**Business Hub** is OpenAI's tool for claiming a business profile in ChatGPT, and it is now the front door for product feeds. OpenAI's [launch post](https://openai.com/index/introducing-businesses-chatgpt/) of 10 November 2026 says verified businesses can "add self-service product feeds with pricing and availability", and frames the audience as "the 1.2 billion people who use ChatGPT each week". The submission sequence, taken from OpenAI's guide and its [Help Center article](https://help.openai.com/en/articles/20001635-setting-up-your-business-on-chatgpt), runs as follows.

| Step | What happens | Detail from OpenAI |
|---|---|---|
| 1. Claim the business | Find the profile in Business Hub and confirm it | Verify by business phone, business email, a DNS TXT record on the domain, or a Shopify connection |
| 2. Verify identity | Identity check in the product section | Required before uploading products; Persona "may ask for business registration details, proof of your authority or a government-issued ID" |
| 3. Choose markets | Select countries and currencies | Standard uploads currently target the US |
| 4. Prepare the feed | Follow the product feed schema | Required fields in every record; keep \`item_id\` values stable |
| 5. Deliver | One method: manual upload, hosted HTTPS URL or SFTP | Full snapshots; review the upload and correct errors |

Three details from the Help Center change the setup for many merchants. First, "you don't need an Ads account or a ChatGPT Enterprise agreement to claim an eligible business." Second, a Shopify merchant that connects its store from Business Hub can use its existing Shopify catalogue and does not "need to set up a new catalog or upload a separate product feed"; the launch post says the store can be connected from Business Hub or the Shopify admin. Third, if Business Hub cannot import a hosted feed file, OpenAI's advice is to upload a CSV instead.

After upload, the feedback loop is thin. The Help Center says "a successful upload confirms we received the file", not that products are live; merchants are pointed to upload history to see whether processing has finished, and to an Issues tab, where available, for row errors. Even after processing, OpenAI warns, "some items may be missing or out of date." The guide lists three delivery methods and no API for pushing feed updates.

Geography is narrower than the headline suggests. OpenAI's 19 November update to the launch post says ecommerce and online service businesses "based outside the U.S. are now eligible to claim". Claiming a profile and listing products are different things, though: the [product feed schema](https://developers.openai.com/commerce/specs/file-upload/products) says "the standard OpenAI-format upload currently targets the US" and that additional markets need OpenAI's confirmation first.

## Which Fields Does the ChatGPT Product Feed Require?

**The ChatGPT product feed schema** requires eleven fields on every row: nine product fields and two market fields. OpenAI's schema page lists them, with a title limit to aim for of 150 characters and a description limit of 5,000.

| Field | What it holds | Rule worth knowing |
|---|---|---|
| \`item_id\` | Stable ID for the item or variant | "Never reuse it for a different item" |
| \`title\` | Product name, including the selected variant | Aim for 150 characters or fewer |
| \`description\` | Factual plain-text description | Aim for 5,000 characters or fewer |
| \`url\` | Product page, variant selected where possible | Must be public; keep it stable |
| \`brand\` | Brand as shown on the product page | Real brand, not a placeholder |
| \`seller_name\` | Seller supplying the offer | Required on every row |
| \`image_url\` | Main image for this variant | Direct JPEG or PNG link |
| \`availability\` | \`in_stock\`, \`out_of_stock\`, \`pre_order\`, \`backorder\` or \`unknown\` | Omitted or unrecognised values reject the row |
| \`price\` | Regular price as amount plus currency | Written as \`79.99 USD\`, no thousands separators |
| \`target_countries\` | Destination countries | Standard uploads use \`["US"]\` |
| \`store_country\` | Country of the seller's store | Standard uploads use \`US\` |

Variants get one row each. Every variant row carries its own \`item_id\`, price, stock state, URL and images, shares a \`group_id\` with its siblings, sets \`listing_has_variations\` to true and lists its options in a \`variant_dict\`, such as colour and size. OpenAI also says to keep IDs stable when price, stock, title or images change, and to "never include price in an offer ID".

The optional fields cover what shoppers compare: condition, material, colour, size, dimensions, extra images, shipping charges, return windows, and review aggregates through \`review_count\` and \`star_rating\`. The schema draws a line around reviews, though: "Raw review entries and question-and-answer lists are not part of this discovery contract." Some fields, including \`marketplace_seller\`, \`size_system\` and store-level ratings, only work on integrations configured to carry them, and OpenAI warns that adding those columns to a standard upload "does not enable them".

## Can a Google Merchant Center Feed Be Reused for ChatGPT?

**A Google Merchant Center feed** is the closest thing most merchants already have, and it maps onto OpenAI's schema closely but not exactly. The comparison below sets OpenAI's schema against Google's [product data specification](https://support.google.com/merchants/answer/7052112), both read on 1 December 2026.

| Topic | Google Merchant Center | ChatGPT product feed |
|---|---|---|
| Item ID | \`id\` | \`item_id\` |
| Product page | \`link\` | \`url\` |
| Main image | \`image_link\` | \`image_url\` |
| Title and description | Max 150 and 5,000 characters | Aim for 150 and 5,000 characters |
| Brand | Required for new products, except movies, books and music | Required on every row |
| Seller name | Not in the attributes Google requires for all products | Required on every row |
| MPN | Required when the product has no GTIN | Optional; "do not invent a value to replace a missing GTIN" |
| Stock values | Includes \`preorder\` | Uses \`pre_order\` and adds an explicit \`unknown\` |
| Market | Set in Merchant Center | \`target_countries\` and \`store_country\` on each row |

The practical reading is that a Merchant Center export is a starting point, not a drop-in file. Field names change, \`seller_name\` and the two market fields have to be added, and the GTIN rules pull in opposite directions. Google asks for an MPN when no GTIN exists; OpenAI asks merchants not to invent one as a substitute. Any feed pipeline that generates placeholder MPNs to satisfy Google needs a rule that strips them from the ChatGPT export, rather than a straight copy of the Google feed.

## What Does a Product Feed Not Do?

It is tempting to treat the feed as a ranking lever. OpenAI's own documents rule that reading out in four places.

* **Eligibility is not display.** The schema's \`is_eligible_search\` flag defaults to true, and OpenAI adds that "eligibility does not guarantee display".
* **Claiming is not ranking.** The [Businesses in ChatGPT page](https://openai.com/business/businesses-in-chatgpt/) says "claiming does not guarantee higher placement or sales" and that ChatGPT "continues to make independent recommendations and comparisons". The Help Center adds that connecting a feed does not "guarantee that ChatGPT recommends your products".
* **A flag is not checkout.** "Checkout requires a separately enabled integration," the schema says, and "setting an eligibility flag does not complete checkout onboarding." Fields such as \`is_eligible_checkout\`, \`seller_privacy_policy\` and \`seller_tos\` only matter once that integration exists.
* **Dates do not schedule anything.** \`pre_order\` and \`backorder\` "do not schedule a future stock change", and a sale needs a feed update when it starts and ends.

Paid placement is a separate track. OpenAI's launch post says businesses can sponsor a **Business Agent** as a destination for ChatGPT Ads, and that "sponsored placements are clearly labeled and separate from ChatGPT responses". A feed does not touch that system unless the merchant also sets up Ads, which uses its own \`is_ads_eligible\` flag.

The more overlooked gate is the merchant's own firewall. Because the purchase moves to the merchant's site, ChatGPT's cloud browser has to get through. OpenAI's [browser access guide](https://developers.openai.com/commerce/guides/enable-browser-access) warns that a firewall "may block or interrupt the visit", which "can prevent the person from completing what they came to do, such as making a purchase". It says Akamai, Cloudflare, HUMAN and Vercel verify ChatGPT's request signatures automatically, while other providers need manual setup. A clean feed that leads to a blocked checkout page still loses the sale.

## What Should Merchants Check Before Uploading?

The checks below come straight from OpenAI's schema and guides, and cover the faults most likely to cost rows or sales.

* **Availability on every row.** A missing or misspelt stock value rejects the row; use \`unknown\` only when stock really is unknown.
* **Prices in the right format.** Amount, a space, then the three-letter currency code, with no thousands separators. A \`sale_price\` must be lower than \`price\` and in the same currency, or it is ignored.
* **Stable IDs.** \`item_id\`, \`group_id\` and \`offer_id\` should survive price, title and image changes.
* **Valid GTINs or none.** OpenAI accepts 8, 12, 13 or 14 digit GTINs with a valid check digit, kept as strings to preserve leading zeros, and says not to submit an ISBN-10.
* **Public URLs.** Product and image URLs must be publicly reachable, ideally over HTTPS.
* **Checkout pages that let ChatGPT in.** Confirm the CDN or bot-management tool recognises ChatGPT's agent before relying on browser checkout.

One gap is worth knowing about. OpenAI's current feed pages, read on 1 December 2026, state no refresh cadence, no processing time and no file size limit. Refresh schedules and size limits quoted in third-party guides could not be confirmed against OpenAI's live documentation, so merchants should treat them as unverified and keep the feed current whenever price or stock changes.

## Where the Product Feed Fits in Agentic Commerce

The explainer on [AI shopping agents](/news-insights/what-are-ai-shopping-agents) covers how those agents choose, and the piece on [agentic merchandising](/news-insights/what-is-agentic-merchandising) covers why feed attributes now shape what agents can say about a product. On the payment side, [ChatGPT Wallet](/news-insights/chatgpt-wallet-ai-agent-payments-merchants) handles the step the feed deliberately leaves out.

For merchants, the order of work follows from OpenAI's own split: claim and verify in Business Hub, send a clean feed, then make sure the site and checkout let ChatGPT's browser complete the visit. The feed earns a place in the comparison. The site still has to close the sale.`,
    faqs: [
        {
            question: "What is the ChatGPT product feed?",
            answer: "The ChatGPT product feed is a structured catalogue file, one row per item or variant, that OpenAI uses for product discovery in ChatGPT. It carries identifiers, titles, prices, stock status, images and seller details, but it does not update carts or confirm purchases."
        },
        {
            question: "How do I get my products into ChatGPT?",
            answer: "Merchants claim their business in OpenAI's Business Hub, complete an identity check, choose their markets and then upload a product feed by manual upload, hosted HTTPS URL or SFTP. Shopify merchants can use their existing Shopify catalogue without a separate feed."
        },
        {
            question: "What fields are required in the ChatGPT product feed?",
            answer: "The ChatGPT product feed requires nine product fields on every row: item_id, title, description, url, brand, seller_name, image_url, availability and price. It also requires target_countries and store_country, which standard uploads set to the US."
        },
        {
            question: "Does a product feed improve ranking in ChatGPT?",
            answer: "No, OpenAI does not say a product feed improves ranking. Its documentation states that eligibility does not guarantee display, that claiming a business does not guarantee higher placement or sales, and that ChatGPT continues to make independent recommendations."
        },
        {
            question: "Can I reuse my Google Merchant Center feed for ChatGPT?",
            answer: "A Google Merchant Center feed is a good starting point for a ChatGPT product feed but not a drop-in file. Field names differ, seller_name and two market fields must be added, and OpenAI asks merchants not to invent MPNs to replace missing GTINs, which Google's rules can encourage."
        },
        {
            question: "Does the ChatGPT product feed enable checkout in ChatGPT?",
            answer: "No, the ChatGPT product feed alone does not enable checkout. OpenAI says checkout requires a separately enabled integration and that setting an eligibility flag does not complete checkout onboarding; purchases otherwise run through the merchant's own site or plugin."
        },
        {
            question: "Which countries can use the ChatGPT product feed?",
            answer: "Standard ChatGPT product feed uploads currently target the United States, and other markets need OpenAI's confirmation. Since 19 November 2026, ecommerce businesses outside the US can claim a profile in Business Hub, but claiming is separate from listing products."
        }
    ]
},
{
    id: "69",
    slug: "aws-agentcore-payments-shopping-agent-checkout",
    title: "AWS AgentCore Payments Puts Checkout Inside Shopping Agents",
    category: "Agentic Payments",
    categoryPage: "/agentic-payments",
    relatedSlugs: [
        "chatgpt-wallet-ai-agent-payments-merchants",
        "x402-protocol-how-machine-to-machine-payments-work",
        "walmart-agent-gateway-meta-muse-ai-shopping-agents"
    ],
    date: "2026-12-04T09:05:00Z",
    dateModified: "2026-12-04T09:05:00Z",
    author: "AIV Research Desk",
    readTime: "8 min read",
    image: "/images/insights/aws-agentcore-payments-shopping-agent-checkout.webp",
    imageAlt: "Rows of white electrical switchgear cabinets along a concrete aisle in an industrial hall with steel roof trusses",
    excerpt: "AWS AgentCore payments lets a merchant's shopping agent take payment via Stripe, PayPal or Amazon Pay. How approval, capture and disputes work, and the limits.",
    reverifyTriggers: [
        "AWS labels AgentCore payments for agentic commerce as preview or generally available, or changes its pricing from no charge",
        "AWS adds a payment service provider beyond Amazon Pay, Stripe and PayPal, or a currency beyond USD and EUR",
        "SETUP (save a payment method, charge later) extends beyond Stripe",
        "AgentCore payments starts relaying refunds and disputes, or adds built-in buyer authentication to the approval step"
    ],
    content: `**AgentCore payments** is the checkout layer AWS added to Amazon Bedrock AgentCore on 29 November 2026: a merchant's own AI shopping agent can now take a buyer's payment through the merchant's existing Stripe, PayPal or Amazon Pay account without sending the buyer to a separate checkout. AWS hosts the approval step, in which the buyer confirms the exact merchant, line items and total, and keeps a signed record of it, while the money moves through the payment provider, outside AWS. The approval fixes the terms of the sale; AWS's own documentation says it does not prove who the buyer is.

## What Did AWS Announce on 29 November?

AWS posted the launch [on its What's New feed](https://aws.amazon.com/about-aws/whats-new/2026/11/agentcore-payments-agentic-e-commerce/) on 29 November 2026, the day before Cyber Monday. The announcement says developers can add checkout to shopping agents they already run, so a buyer can find a product and complete the order inside the conversation.

The safeguards in the announcement are specific. Each charge needs the buyer to approve the items and the total, and AgentCore "keeps a signed record of that approval" that the agent cannot alter. Card details go through the provider's own payment form, so the agent never sees them. AWS also says "Merchants set spending limits through AgentCore policy", can watch every transaction through AgentCore observability, and can charge at once or capture later, for example for pre-orders or tickets.

**Merchant of record** stays with the merchant. The announcement says merchants keep their existing payment provider, and the [agentic commerce guide](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/payments-agentic-commerce.html) puts the money flow plainly: "Funds move from the buyer to you through your payment service provider, outside AWS."

## How Does AgentCore Payments Checkout Work?

**A payment intent** is the object that tracks one purchase from creation to capture. AWS's guide describes the same five steps for every provider:

1. The merchant sets up a connector for each provider account, once.
2. The agent's tools create a payment intent with the checkout details and a capture strategy. Status: CREATED.
3. The buyer approves the intent in a widget that AgentCore payments hosts, embedded as an iframe in the merchant's own checkout page.
4. The merchant's backend starts checkout with the provider, and the buyer pays on the merchant's page. Status: INITIATED.
5. The backend authorises, captures or cancels. The intent ends as CAPTURED, CANCELLED, or FAILED after a decline.

The split of duties matters more than the step list. In AWS's design the agent only creates, reads and cancels payment intents through its tools. The merchant's backend, "which the agent never calls", handles approval, starts checkout and moves money. Credentials for the provider sit in **AgentCore Identity**: an Amazon Pay token, a Stripe restricted key, or a PayPal client ID and secret, according to the [AgentCore payments overview](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/payments.html).

Each provider gives the buyer its own payment experience. With Amazon Pay the buyer pays with their Amazon account; with Stripe they pay by card in the Stripe Payment Element; with PayPal they pay with PayPal.

Our reading: the buyer confirms twice, once on the terms in the AWS widget and once in the provider's own payment step. That is one more screen than a stored-card one-click checkout, and the price of keeping card details and the approval record away from the agent.

## Which Capture Strategies Does It Support?

The capture strategy decides when funds are collected and whether the buyer has to be present. AWS documents three:

| Strategy | Buyer present? | What happens | Providers |
|---|---|---|---|
| INSTANT | Yes, at payment | Charge now; authorising ends in CAPTURED | Amazon Pay, Stripe, PayPal |
| FUTURE | Yes, at payment | Authorise now, capture later (pre-orders, ship-then-charge) | Amazon Pay, Stripe, PayPal |
| SETUP | Only to approve and save a method | Charge the saved method later without the buyer present | Stripe only |

Partial capture depends on the provider. AWS's [authorise and capture guide](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/payments-agentic-commerce-authorize-capture.html) allows one final capture per Amazon Pay charge, several partial captures on PayPal, and partial capture on Stripe, where more than one capture needs Stripe multicapture on the account.

A payment intent can also be set to an "up to" amount. In that case the widget shows the total as a maximum, and the buyer approves charges up to that figure. Payment intents support **USD and EUR** only, and the provider account must accept the currency. Amazon Pay charges in the merchant account's ledger currency, so euro payments need an Amazon Pay merchant account in the EU region.

Connectors run in five AWS Regions: US East (N. Virginia), US East (Ohio), US West (Oregon), Europe (Ireland) and Europe (Paris).

## What Does Buyer Approval Prove, and What Does It Not?

**Buyer approval** is the feature most likely to be misread. The [buyer approval documentation](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/payments-buyer-approval.html) is direct about it: "Buyer approval fixes the terms of a payment. It doesn't authenticate the buyer."

What the approval does guarantee is narrow and useful. The widget reads the merchant, line items and total from the stored payment intent, so neither the merchant's page nor the agent can change what the buyer sees. When the buyer approves, AgentCore records a signed **payment mandate** bound to that version of the intent; if the terms change, the approval no longer applies. Each approval works once, and the clock is short:

| Window | Limit |
|---|---|
| Buyer opens the approval link | 5 minutes |
| Buyer decides once the widget opens | 15 minutes |
| Merchant starts checkout after approval | 15 minutes |

What it does not guarantee is that the buyer, or any person, approved. The approval URL carries a bearer credential, and AWS warns that any client holding it can confirm the approval. The widget refuses to start in browsers driven by automation software such as WebDriver, Playwright or Puppeteer, and the Approve button stays disabled until the buyer has seen each detail. AWS says those checks "raise the cost of automated approval. They don't prevent it."

Our reading: the mandate is evidence of what was shown and accepted, not of who accepted it. AWS's own answer for proof of identity is to authenticate the buyer before showing the widget, through a site sign-in, the provider's own buyer authentication, or a verified identity token on the payment manager. Merchants planning to rely on the signed record in a dispute should read it as proof of terms, and keep their sign-in and provider-side checks as the proof of person.

## Who Handles Refunds, Disputes and Fees?

The merchant does, through the same provider relationship it has today. AWS's guide says refunds and disputes "go from your payment service provider to your own webhook. AgentCore payments doesn't relay them." AgentCore adds no new dispute channel; chargebacks stay between the merchant and its provider.

On cost, the [AgentCore pricing page](https://aws.amazon.com/bedrock/agentcore/pricing/) states that "AgentCore payments APIs for agentic commerce are available at no additional charge." Creating intents, requesting approval, authorising and capturing carry no AgentCore payments fee; Stripe, PayPal or Amazon Pay charge their normal processing fees, paid directly to them. The no-charge line covers the payment APIs only. The rest of AgentCore is billed by use on the same pricing page: Runtime for the CPU and memory an agent consumes, Gateway per operation, Policy per authorisation request, and observability through CloudWatch.

AWS does not say in the announcement whether the commerce feature is in preview or generally available. The page says only that it "is available in" the five Regions listed above.

## How Is This Different From Third-Party Shopping Agents?

AgentCore payments is built for **the merchant's own agent**. AWS's use-case description is a "merchant's shopping agent" that builds the cart and takes payment through the merchant's own account, with the cart built from the merchant's catalogue and prices rather than from model output. The integration rules tell merchants to scope each agent session to one signed-in buyer and to show the widget in a dedicated checkout step on their own site.

That is a different job from an outside agent shopping a merchant's store on a consumer's behalf, the pattern behind [ChatGPT's wallet](/news-insights/chatgpt-wallet-ai-agent-payments-merchants) and [Walmart's Agent Gateway](/news-insights/walmart-agent-gateway-meta-muse-ai-shopping-agents). With AgentCore, the agent belongs to the seller, the approval happens on the seller's page, and a browser agent cannot complete the approval step for the buyer because the widget will not run under automation.

## What About Agents That Pay for Things Themselves?

The commerce feature is the second half of AgentCore payments. AWS first put the service into [preview on 7 May 2026](https://aws.amazon.com/about-aws/whats-new/2026/04/amazon-bedrock-agentcore-payments-preview/) for the opposite direction: agents paying for paid APIs, MCP servers and web content with stablecoin micropayments over [x402](/news-insights/x402-protocol-how-machine-to-machine-payments-work), with wallets from Coinbase (CDP) and Stripe (Privy).

The current overview lists both directions under one Payment Manager, with credential storage in AgentCore Identity and logs in Amazon CloudWatch. The resource side now names x402 and the Machine Payments Protocol (MPP), can pay AWS Marketplace sellers through AWS Billing, and exposes a Coinbase x402 Bazaar MCP server with more than 10,000 pay-per-use endpoints. Its built-in budget controls, a maximum spend and expiry per payment session, apply to stablecoin wallet and AWS Billing payments only, according to the overview.

## What Should Merchants Check Before Building on It?

The integration rules in AWS's documentation double as a reference set for any agent checkout, on AWS or not:

* **Keep money-moving calls away from the agent.** Approval links, checkout start, authorisation and capture run in the merchant backend; the agent's tools return only an intent ID and status.
* **Build carts from your own catalogue.** Prices and line items come from merchant systems, never from what the model writes.
* **Bind the session to a signed-in buyer.** The user ID comes from the buyer's session, not from model output.
* **Block approval URLs in the agent's own tools.** AWS tells merchants to block the approval links and API in the agent's browser and HTTP tools.
* **Plan for currency and Region limits.** USD and EUR only, five Regions, and SETUP on Stripe only.
* **Keep dispute handling where it is.** Refund and dispute events still arrive from the provider, so existing chargeback processes carry over unchanged.

Rather than build a new payment rail, AWS wraps the processors merchants already use in a consent record and a strict separation between what an agent may ask for and what only the merchant's servers may do.`,
    faqs: [
        {
            question: "What is AWS AgentCore payments?",
            answer: "AWS AgentCore payments is a managed service in Amazon Bedrock AgentCore that lets AI agents make and accept payments. Since 29 November 2026 it lets a merchant's shopping agent take a buyer's payment through the merchant's own Stripe, PayPal or Amazon Pay account, with a hosted buyer approval step."
        },
        {
            question: "Which payment providers does AgentCore payments support for checkout?",
            answer: "AgentCore payments supports Amazon Pay, Stripe and PayPal for agentic commerce checkout. Buyers pay with their Amazon account, by card in the Stripe Payment Element, or with PayPal, and funds go to the merchant's own provider account outside AWS."
        },
        {
            question: "How much does AgentCore payments cost for agentic commerce?",
            answer: "AgentCore payments charges nothing for agentic commerce APIs. AWS's pricing page says creating payment intents, requesting buyer approval, authorising and capturing carry no additional charge. The payment provider's normal processing fees still apply, and other AgentCore services the agent uses, such as Runtime and Policy, are billed by use."
        },
        {
            question: "Does AgentCore payments buyer approval verify who the buyer is?",
            answer: "No, AgentCore payments buyer approval fixes the terms of a payment but does not authenticate the buyer. AWS advises merchants that need proof of a specific person to sign the buyer in, use the provider's own buyer authentication, or use a verified identity token before showing the approval widget."
        },
        {
            question: "Who is the merchant of record with AgentCore payments?",
            answer: "The merchant remains the merchant of record with AgentCore payments. Payments run through the merchant's existing provider, and refunds and disputes go from that provider to the merchant's own webhook; AgentCore payments does not relay them."
        },
        {
            question: "Can AgentCore payments charge a buyer later?",
            answer: "Yes, AgentCore payments can charge later in two ways. FUTURE authorises at checkout and captures later, for example when an order ships, on all three providers; SETUP saves a payment method to charge without the buyer present, on Stripe only."
        },
        {
            question: "Which currencies and Regions does AgentCore payments checkout support?",
            answer: "AgentCore payments checkout supports USD and EUR. Connectors run in US East (N. Virginia), US East (Ohio), US West (Oregon), Europe (Ireland) and Europe (Paris), and euro payments through Amazon Pay need an EU-region Amazon Pay merchant account."
        }
    ]
},
{
    id: "70",
    slug: "what-is-share-of-model",
    title: "What Is Share of Model? How Brands Measure Presence in AI Answers",
    category: "Agentic AEO",
    categoryPage: "/agentic-aeo",
    relatedSlugs: [
        "ghost-citations-cited-by-ai-but-not-named",
        "what-is-answer-engine-optimization",
        "what-are-ai-shopping-agents"
    ],
    date: "2026-12-08T09:46:00Z",
    dateModified: "2026-12-08T09:46:00Z",
    author: "AIV Research Desk",
    readTime: "9 min read",
    image: "/images/insights/what-is-share-of-model.webp",
    imageAlt: "Radio telescope dish tilted toward a star-filled Milky Way night sky, with a dark tree silhouetted on the right",
    excerpt: "Share of model measures how often AI answers mention a brand. Where the term came from, how it is calculated, and why per-model, repeated runs matter.",
    content: `**Share of model** is a measure of how often, how prominently and how favourably a brand appears in answers generated by AI models such as ChatGPT, Gemini, Claude and Perplexity. It is the AI-era counterpart to share of voice, launched as a commercial platform by the agency Jellyfish in 2024. It is only meaningful when measured model by model, across many repeated prompts, and read as presence rather than rank, because AI assistants rarely return the same brand list twice.

## What Is Share of Model?

Share of model (SOM) is a metric for brand presence inside AI-generated answers. The definition most often quoted comes from [INSEAD Knowledge in July 2025](https://knowledge.insead.edu/marketing/meet-model-how-market-llms-and-sell-humans): a concept that "measures how often, prominently and favourably brands appear in AI-generated responses." That article was written by INSEAD associate professor David Dubois with John Dawson and Akansh Jaiswal of Jellyfish. The same three authors set out the idea in [Harvard Business Review on 4 June 2025](https://hbr.org/2025/06/forget-what-you-know-about-seo-heres-how-to-optimize-your-brand-for-llms), under the title "Forget What You Know About Search. Optimize Your Brand for LLMs."

**Jellyfish**, part of The Brandtech Group, owns the commercial product of that name. Its [June 2026 announcement](https://www.jellyfish.com/en-gb/news/creator-intelligence-updates/) says Jellyfish "launched Share of Model in 2024" and names Jack Smyth, Brandtech Australia Country Lead, as the "Share of Model pioneer". Jellyfish's [product documentation](https://jellyfish.mintlify.app/concepts/introduction) describes Share of Model as "a Brandtech product that measures how brands and domains appear inside answers" from ChatGPT, Gemini, Claude, Perplexity, Llama and other models.

The phrase now travels well beyond that product. Marketers use it as a general label for a brand's presence in AI answers, which is where most of the confusion starts: the INSEAD article describes Jellyfish's method as proprietary, so there is no public reference calculation that two different tools can be checked against.

## Why Does Share of Model Matter?

Share of model matters because an AI answer is a shortlist, not a results page. The INSEAD authors put it bluntly: "If your brand doesn't register with an AI model, it simply won't appear at all," and "There's no 'page two' on LLMs." A buyer who asks an AI assistant for the best options in a category sees the handful of brands the model names, and nothing else.

That makes share of model a different measure from search rankings. A brand can rank on the first page of Google for its category and still be missing from the answer a model gives to the same question, because a model's answer is generated from its training data and whatever it retrieves, rather than read off a ranked list of pages. For the wider discipline this sits inside, see our explainer on [answer engine optimisation](/news-insights/what-is-answer-engine-optimization). The stakes rise as [AI shopping agents](/news-insights/what-are-ai-shopping-agents) move from recommending products to buying them: a brand the agent never considers is a brand it never buys.

## How Is Share of Model Calculated?

Share of model has no single formula, and the published sources use two different denominators. Knowing which one a number uses is the first check to run on any share of model figure.

| Measure | Question it answers | Denominator | Example in the sources |
|---|---|---|---|
| Share of mentions | Of all brand mentions in the category's answers, what portion name us? | Total brand mentions across answers | INSEAD: Ariel took "nearly 24%" of mentions on Llama |
| Presence rate (visibility %) | In what portion of answers do we appear at all? | Number of answers | SparkToro: City of Hope appeared in 69 of 71 ChatGPT answers (97%) |
| Average position | Where in the list do we appear when named? | Answers that name the brand | Jellyfish lists average position under Visibility |

A brand can score high on one and low on another. For illustration: a brand that appears in 97% of answers, where every answer names five brands, has a presence rate of 97% but a share of mentions of about 19%. Neither is wrong; they answer different questions.

### What does Jellyfish's Share of Model measure?

Jellyfish's documentation groups its metrics into three dimensions:

* **Visibility:** presence rate, visibility score and average position, covering how often and how prominently a brand or domain appears.
* **Perception:** how models describe the brand, including strengths, weaknesses, sentiment and associated attributes.
* **Influence:** which sources and contexts the models rely on when they form a view of the brand.

The INSEAD article describes the method with a slightly different set of three components: **mention rate** ("how often brands appear"), the **human-AI awareness gap** ("awareness disparities between consumer surveys and LLMs") and brand sentiment.

### What is the human-AI awareness gap?

The human-AI awareness gap is the difference between how well people know a brand, measured by consumer surveys, and how visible the brand is to AI models. The INSEAD authors note the relationship is "far from linear" and sort brands into four groups:

| Group | Human awareness | AI visibility |
|---|---|---|
| Cyborgs | Strong | Strong |
| AI Pioneers | Limited | High |
| High-Street Heroes | Strong | Weak |
| Emergent | Low | Low |

The useful idea here is the High-Street Hero: a brand people already know well can still be under-represented in AI answers. Survey-based brand tracking will not show that gap; only measuring the models will.

## Why a Single Share of Model Number Can Mislead

A single blended share of model figure can hide the most important finding, which is how much it differs between models. In INSEAD's analysis of the Italian laundry detergent category across six LLMs, using Jellyfish's platform, Ariel had nearly 24% of mentions on Meta's Llama but less than 1% on Google's Gemini. Chanteclair, another detergent brand, held 19% on Perplexity and disappeared completely from Llama.

An average across those models would describe a brand that does not exist in any of them. A brand strong on one assistant and absent from another has two different problems, and the fix for each may be different. The practical rule that follows: report share of model per model first, and only blend the figures, if at all, with the weighting stated.

## Is AI Brand Ranking Real?

Rank inside an AI answer is mostly noise; presence across many runs is the more stable signal. That is the main finding of [research published by SparkToro on 28 January 2026](https://sparktoro.com/blog/new-research-ais-are-highly-inconsistent-when-recommending-brands-or-products-marketers-should-take-care-when-tracking-ai-visibility/), run by Rand Fishkin with Patrick O'Donnell of Gumshoe.ai. About 600 volunteers ran 12 prompts through ChatGPT, Claude and Google's AI Overviews or AI Mode, 2,961 runs in total, during November and December 2025.

| Finding | Figure |
|---|---|
| Chance that ChatGPT or Google's AI, asked 100 times, gives the same brand list in any two responses | Under 1 in 100 |
| Same brand list in the same order | Roughly 1 in 1,000 runs |
| City of Hope, ChatGPT answers that mentioned it | 69 of 71 (97%) |
| City of Hope, answers where it was the top mention | 25 |

The authors conclude that "visibility % across dozens to hundreds of prompts run multiple times is a reasonable metric," and that any tool reporting a fixed "ranking position in AI" should not be trusted. They are open about the study's limits: it was not peer reviewed, the samples were small, newer models may behave differently, and O'Donnell works for an AI tracking company.

This is the contrarian point for anyone buying an AI visibility report. The conventional dashboard borrows the language of search, with positions that move up and down each week. The evidence points the other way: in a system that reshuffles its list on every run, a week-on-week position change is usually randomness, and the number worth tracking is how often the brand appears at all.

## What Moves Share of Model?

The strongest published signal so far is how often a brand is mentioned elsewhere on the web, though the evidence is correlation, not proof. An [Ahrefs study of 75,000 brands published on 12 December 2025](https://ahrefs.com/blog/ai-brand-visibility-correlations/) found branded web mentions correlated with AI visibility at 0.66 to 0.71 across ChatGPT, Google AI Mode and AI Overviews. YouTube mentions showed the strongest correlation, about 0.737. Ahrefs adds the caveat itself: "correlation isn't causation," and improving these metrics will not automatically raise AI visibility. The data came from Ahrefs' own Brand Radar tool.

Jellyfish's June 2026 research points the same way on video. Across "more than 27 million AI model response data points across 10 industries, 7 LLMs and 15+ global markets," it found YouTube creator content in more than 1 in 4 AI-generated answers across the categories it tracked.

The INSEAD authors' advice is about association rather than keywords: "Move from keyword optimisation to conceptual association," use multiple formats across text, images, video and structured data, and "narrowcast" about specific pain points, needs and tasks. Being cited as a source is not the same as being named, which is why share of model counts mentions; our analysis of [ghost citations](/news-insights/ghost-citations-cited-by-ai-but-not-named) covers that gap.

## How to Measure Share of Model Without Fooling Yourself

A defensible share of model measurement follows from the evidence above. Each design choice below exists to stop a specific error.

| Design choice | Error it prevents | Basis |
|---|---|---|
| A fixed set of category prompts, written the way buyers ask | Measuring prompts nobody uses | INSEAD: narrowcast to needs and tasks |
| Each prompt run many times, not once | Mistaking one random list for a result | SparkToro: under 1 in 100 lists repeat |
| Presence rate as the headline, not position | Tracking reshuffling noise | SparkToro: rank is unstable, presence is steadier |
| Results reported per model | Averaging away a missing-model problem | INSEAD: Ariel near 24% on Llama, under 1% on Gemini |
| The denominator stated on every figure | Comparing a share of mentions with a presence rate | Two denominators in published sources |
| Sentiment and description checked separately from count | Counting a negative or wrong mention as a win | Jellyfish and INSEAD both measure sentiment as its own dimension |
| Sources the model cites recorded | Not knowing what to change | Jellyfish's Influence dimension |

Two questions are worth asking any vendor before trusting its share of model number: which denominator does it use, and how many runs per prompt per model sit behind each figure. SparkToro's own recommendation to buyers is to make sure a provider "shows their math."

## What Share of Model Does Not Tell You

Share of model counts appearances; it does not say whether the model described the brand accurately, recommended it, or sent anyone to buy. A brand mentioned in every answer as the expensive option has a high presence rate and a commercial problem. That is why the perception and sentiment dimensions sit beside visibility in both the Jellyfish and INSEAD methods, and why a count on its own is an incomplete report.

It also measures a moving target. Models are updated, retrieval sources change, and SparkToro's authors note that newer models may behave differently from the ones they tested in late 2025. A share of model figure is a dated reading of specific models, and should be reported with the models, the prompt set and the date it was taken.

Finally, much of the published evidence comes from companies that sell measurement. Jellyfish owns the Share of Model platform, Ahrefs sells Brand Radar, and the SparkToro study's co-author works for a tracking company; SparkToro discloses its co-author's role, and in the other cases the link is plain from the publisher. The findings are the best available, but none of the studies cited here is an independent, peer-reviewed benchmark.`,
    faqs: [
        {
            question: "What is share of model?",
            answer: "Share of model is a measure of how often, how prominently and how favourably a brand appears in answers from AI models such as ChatGPT, Gemini, Claude and Perplexity. It is the AI counterpart to share of voice, and the commercial Share of Model platform was launched by the agency Jellyfish in 2024."
        },
        {
            question: "Who created share of model?",
            answer: "Share of model was developed at the agency Jellyfish, part of The Brandtech Group, which launched its Share of Model platform in 2024 and names Jack Smyth as the Share of Model pioneer. INSEAD's David Dubois and Jellyfish's John Dawson and Akansh Jaiswal set out the concept in Harvard Business Review in June 2025."
        },
        {
            question: "How do you calculate share of model?",
            answer: "Share of model is calculated either as a brand's portion of all brand mentions in a category's AI answers, or as the percentage of answers that mention the brand at all. The two give different numbers for the same brand, so any share of model figure should state which denominator it uses and how many runs sit behind it."
        },
        {
            question: "What is the difference between share of model and share of voice?",
            answer: "Share of model measures a brand's presence in what AI systems say, while share of voice measures its portion of advertising or conversation that people see. A brand can also be well known to people and still weak in AI answers; INSEAD calls these brands High-Street Heroes."
        },
        {
            question: "Why does share of model differ between ChatGPT, Gemini and other models?",
            answer: "Share of model can differ sharply between AI models for the same brand. In INSEAD's analysis, the detergent Ariel had nearly 24% of mentions on Llama but under 1% on Gemini, which is why share of model should be reported per model."
        },
        {
            question: "Can you track your rank in ChatGPT answers?",
            answer: "Rank in ChatGPT answers is not a reliable metric because the lists change on almost every run. SparkToro's January 2026 study found under a 1 in 100 chance of the same brand list appearing twice, and recommends tracking how often a brand appears across many runs instead."
        },
        {
            question: "What increases a brand's share of model?",
            answer: "Brand mentions across the web are the strongest published correlate of share of model, though correlation is not proof of cause. Ahrefs found branded web mentions correlated with AI visibility at 0.66 to 0.71 across ChatGPT, AI Mode and AI Overviews, with YouTube mentions the strongest at about 0.737."
        }
    ]
},
{
    id: "71",
    slug: "lithic-strata-visa-intelligent-commerce-agent-payments",
    title: "Lithic Strata Brings Visa Intelligent Commerce to Card Programs",
    category: "Agentic Payments",
    categoryPage: "/agentic-payments",
    relatedSlugs: [
        "what-is-network-tokenization",
        "know-your-agent-kya-framework-visa-mastercard-ant",
        "what-are-ai-shopping-agents"
    ],
    date: "2026-12-11T09:08:00Z",
    dateModified: "2026-12-11T09:08:00Z",
    author: "AIV Research Desk",
    readTime: "7 min read",
    image: "/images/insights/lithic-strata-visa-intelligent-commerce-agent-payments.webp",
    imageAlt: "Abstract blue curved wall surfaces with a diagonal shadow and a narrow band of white light",
    excerpt: "Lithic Strata gives AI agents single-use Visa tokens capped to each purchase. How it works, the Visa Intelligent Commerce limits, and who carries the risk.",
    reverifyTriggers: [
        "Lithic Strata leaves private beta or becomes available outside the US",
        "Lithic adds a second network (for example Mastercard Agent Pay) to Strata",
        "Lithic publishes Strata pricing or names live card programs",
        "Visa changes Section 4.1.23.10 (Cardholder Responsibility) or the Agentic Payment Enabler rules in a new edition of the Visa Rules",
        "Visa changes the Visa Intelligent Commerce token, mandate or cryptogram limits in its developer documentation"
    ],
    content: `**Lithic Strata** is a control layer from the card issuer processor Lithic that lets fintech card programs give AI agents single-use, tokenized Visa credentials capped to the limits of one purchase. Lithic announced on 8 December 2026 that Strata uses **Visa Intelligent Commerce** for tokenization and is in private beta for eligible US Visa card programs. Under Visa's rules the cardholder stays responsible for what the agent buys, so for card programs the authorization controls matter more than the agent's instructions.

## What Did Lithic Announce on 8 December?

Lithic described Strata in its [Business Wire release](https://www.financialcontent.com/article/bizwire-2026-12-8-lithic-enables-ai-agent-payments-powered-by-visa-intelligent-commerce) as "the control layer for issuing, authorizing, and disputing agentic payments". Programs on Lithic can issue a card and request tokenized payment credentials for AI agents at the same time. Customers authorize an agent to buy within set limits without sharing their underlying card details, and card programs keep their existing authorization and fraud controls.

Lithic first set out the Strata approach in a [product post on 10 November 2026](https://www.lithic.com/blog/lithic-strata-layered-controls-for-agent-payments). The December release adds the Visa Intelligent Commerce integration and the private beta. It names no live card programs, gives no pricing and gives no date for general availability.

Robin Gandhi, Lithic's chief product officer, framed the problem in the release: "Card payments have always been built around the assumption that a person is initiating a purchase." Rubail Birwadker, Visa's global head of growth, said "trust has to remain at the center of every transaction."

## How Does a Lithic Strata Agent Payment Work?

**A Strata payment** is controlled on the issuing side by four parties: the customer, the card program's platform, Lithic and Visa. The release sets out the sequence, and Lithic's November post adds the fallback when a merchant does not take the token.

| Step | Who acts | What happens |
|---|---|---|
| 1 | Customer | Authorizes an agent to make a purchase within set limits |
| 2 | Card program platform | Requests a single-use payment credential through Lithic's API |
| 3 | Lithic and Visa | Lithic handles tokenization with Visa; the agent receives a token usable only within that purchase's limits |
| 4 | Visa | Reviews the purchase against those limits |
| 5 | Card program | Applies Lithic's multivariate rule sets to control spend based on the buyer's intent |
| 6 | Fallback | If a merchant does not accept the token, a single-use virtual card can be issued for that purchase |

Lithic's November post describes two ways to deliver this. In the first, a **staged wallet**, the customer's stored cards are converted into network agent tokens at the moment of purchase. In the second, the platform issues each customer a dedicated agent card funded by a wallet balance or credit, and each purchase gets its own single-use token. The post says network agent token acceptance is "not yet universal", which is why the virtual card fallback exists.

## What Is Visa Intelligent Commerce?

**Visa Intelligent Commerce** is Visa's program for letting AI agents pay with Visa credentials. Visa unveiled it in San Francisco on [30 April 2025](https://usa.visa.com/about-visa/newsroom/press-releases.releaseId.21361.html), describing a system that "Replaces card details with tokenized digital credentials" and lets consumers set spending limits and conditions for agent transactions. Strata is one route into that program for card programs that do not want to integrate with Visa directly.

The Visa Rules also fix what an agent may not do with those credentials. An Agentic Payment Provider must not run an Agentic Transaction in a card-present environment, must not combine several Agentic Transactions into one, and must obtain a token from Visa or an Agentic Payment Enabler when it uses a stored credential. For repeat purchases, Visa requires the cardholder's consent to future transactions and an acknowledgement that the agent will keep buying until the cardholder changes or cancels the instruction, or it expires.

## What Is a Visa Agent Enabler?

**A Visa Agent Enabler** is a company that connects downstream agent providers to Visa Intelligent Commerce so they do not each integrate with Visa. Visa's [developer documentation](https://developer.visa.com/capabilities/visa-intelligent-commerce) separates two roles. An Agent Provider is "a single branded agent" acting as token requestor. An Agent Enabler acts as token requestor and token service provider, handling identifier mapping, onboarding and certification for many downstream Agent Providers, which "do not hold their own TRID" (token requestor ID).

Lithic says it is both the issuer processor and a Visa Agent Enabler. That is the commercial point of the release: a fintech that already runs its card program on Lithic can reach Visa Intelligent Commerce through Lithic's API instead of building its own Visa integration.

Visa's public rulebook uses a related term. The [Visa Core Rules and Visa Product and Service Rules](https://usa.visa.com/dam/VCOM/download/about-visa/visa-rules-public.pdf) (24 October 2026 edition) define an **Agentic Payment Enabler** as an entity connected to Visa that enables an Agentic Payment Provider to initiate Agentic Transactions, and that "does not engage Cardholders directly nor submit Transactions on their behalf." Enablers must enroll in Visa Intelligent Commerce, register with Visa, hold a contract with each provider that lets them terminate it immediately for good cause, and comply with PCI DSS. The release uses the developer-documentation term and does not say which rulebook category Lithic is registered under.

## What Limits Does Visa Intelligent Commerce Put on Agent Tokens?

Visa's [Visa Intelligent Commerce concepts page](https://developer.visa.com/docs/visa-intelligent-commerce/concepts) publishes the hard limits that sit underneath any enabler, including Lithic. These are the constraints a card program inherits.

| Constraint | Visa's published limit |
|---|---|
| Tokens per consumer | Maximum 50 per consumerId; enablers are expected to monitor this and delete unneeded tokens |
| Mandates per instruction | Maximum 10; more requires a new instruction ID |
| Changing an instruction | No modify endpoint; the agent cancels the instruction and creates a new one |
| Cryptograms per token | Maximum 15 in a rolling 24-hour window |
| Default intent expiry | 30 days in the US |
| Identity checks | Identification and verification required for all tokens used in Visa Intelligent Commerce |
| Restricted merchants | Transactions for restricted Merchant Category Codes must not be submitted |

The spending check is aggregate, not per transaction only. Visa says it "sums all transactions and mandates on the instructionId (including prior transactions)" and confirms the total does not exceed the decline threshold. For a mandate tied to a merchant, Visa also checks the merchant name against any preferred merchant name and that the single transaction amount stays under that mandate's threshold.

## Why Is a Mandate a Record Rather Than a Guardrail?

It is tempting to treat the agent's instructions as the control. Lithic's own November post disagrees: mandates record the authorized amount and descriptive data, but "they do not actually stop an agent from doing something it should not." Their value, in Lithic's words, is giving disputes "a clear record by which to litigate the claim."

The enforcement happens at authorization, in two places:

* **Visa's threshold check** on the instruction and mandate, as published in the Visa Intelligent Commerce documentation.
* **The card program's own rules**, which in Lithic's case is its Authorization Intelligence engine: conditions on merchant category, country, amount and risk score, velocity limits, challenges for irregular spend, and custom code rules scoped to a card, account or tagged group.

This matters because of who carries the outcome. Section 4.1.23.10 of the Visa Rules states: "A Cardholder is responsible for any actions taken by an Agentic Payment Provider as part of an Agentic Transaction as if the Cardholder initiated the Transaction." An agent purchase inside the limits is, for Visa's purposes, the cardholder's purchase. Visa's dispute rules also list login IDs for an Agentic Payment Provider among the data a merchant can match between a disputed transaction and earlier undisputed ones. A card program that sets loose limits is setting the customer's exposure, not just the agent's.

## What Does Lithic Strata Mean for Fintechs and Merchants?

**For fintech card programs**, Strata turns agent payments into a feature of the existing issuing stack. The release frames the gain as reaching Visa Intelligent Commerce without building their own Visa integration; Gandhi's quote adds "without having to build the underlying infrastructure themselves." Lithic's November post lists the funding options: debit against a pre-funded balance, debit linked to a bank account, or credit for platforms "willing to take on more risk and operational work". The trade-off is that the controls are only as tight as the rules the program writes; Lithic's post itself places the protection in authorization rules rather than in the mandate.

**For merchants**, Visa's rules define an Agentic Transaction as one where the agent passes the payment credential to the merchant, "for the Merchant to complete the Transaction with the Merchant's Acquirer". Agent providers are not treated as merchants and take no part in authorization, clearing or settlement. A merchant that does not accept the agent token may still receive the purchase as an ordinary card payment on a single-use virtual card, under Lithic's fallback model, which Lithic says "works at any merchant that accepts a card."

## What Is Still Unknown?

| Question | Status as of 11 December 2026 |
|---|---|
| Pricing | Not disclosed in the release or the November post |
| General availability date | Not given; private beta for eligible US Visa card programs |
| Live card programs or agents | None named |
| Other networks | The November post names Mastercard Agent Pay only as an example of network agent tokens; the release covers Visa only |
| Regions outside the US | Not stated |

The useful part of this launch is the plumbing it exposes, not the beta itself. Agent payment safety on cards is being built from network token limits and issuer authorization rules, while the rulebook keeps liability with the cardholder. Teams evaluating agent checkout should look at what their issuer or processor checks at authorization before they look at what the agent is told. For background, see the explainers on [network tokenization](/news-insights/what-is-network-tokenization) and [Know Your Agent frameworks](/news-insights/know-your-agent-kya-framework-visa-mastercard-ant).`,
    faqs: [
        {
            question: "What is Lithic Strata?",
            answer: "Lithic Strata is Lithic's control layer for issuing, authorizing and disputing AI agent payments. It lets card programs give agents single-use, tokenized Visa credentials that work only within the limits set for a purchase, using Visa Intelligent Commerce for tokenization. Lithic announced the Visa integration on 8 December 2026."
        },
        {
            question: "Is Lithic Strata available now?",
            answer: "Lithic Strata is in private beta for eligible US Visa card programs on Lithic's platform. Lithic has not given a general availability date or published pricing, and has not named live card programs."
        },
        {
            question: "What does it mean that Lithic is a Visa Agent Enabler?",
            answer: "A Visa Agent Enabler connects downstream agent providers to Visa Intelligent Commerce so they do not each integrate with Visa. In Visa's developer documentation an enabler acts as token requestor and token service provider, and downstream providers do not hold their own token requestor ID. Lithic's card programs reach Visa Intelligent Commerce through Lithic's API."
        },
        {
            question: "How does Visa Intelligent Commerce limit what an AI agent can spend?",
            answer: "Visa Intelligent Commerce checks agent spending at the instruction level. Visa sums all transactions and mandates on an instruction, including prior ones, and declines if the total exceeds the decline threshold. Published limits include 50 tokens per consumer, 10 mandates per instruction and 15 cryptograms per token in a rolling 24 hours."
        },
        {
            question: "Who is responsible if an AI agent makes a purchase on a Visa card?",
            answer: "Under the Visa Rules, the cardholder is responsible. Section 4.1.23.10 states that a cardholder is responsible for any actions taken by an Agentic Payment Provider as part of an Agentic Transaction as if the cardholder initiated it, which is why issuer-side authorization limits matter."
        },
        {
            question: "Does a mandate stop an AI agent from overspending?",
            answer: "No, a mandate on its own does not stop an agent; Lithic's own product post says mandates do not actually stop an agent from doing something it should not. The mandate is a record for disputes. Enforcement comes from Visa's threshold checks and the card program's authorization rules."
        },
        {
            question: "What happens if a merchant does not accept an agent token?",
            answer: "Under Lithic's described model, a single-use virtual card can be issued for that purchase instead. Lithic says network agent token acceptance is not yet universal, so the virtual card acts as a fallback that works at merchants that accept cards."
        }
    ]
},
{
    id: "72",
    slug: "what-is-mastercard-verifiable-intent",
    title: "What Is Mastercard Verifiable Intent? Proof of What You Approved",
    category: "Agentic Payments",
    categoryPage: "/agentic-payments",
    relatedSlugs: [
        "know-your-agent-kya-framework-visa-mastercard-ant",
        "what-is-network-tokenization",
        "what-are-ai-shopping-agents"
    ],
    date: "2026-12-15T07:16:00Z",
    dateModified: "2026-12-15T07:16:00Z",
    author: "AIV Research Desk",
    readTime: "10 min read",
    image: "/images/insights/what-is-mastercard-verifiable-intent.webp",
    imageAlt: "Close-up of steel chain links crossing in the foreground, with a blurred second chain rising behind them against a dark background",
    excerpt: "Mastercard Verifiable Intent is an open spec that proves what a user let an AI agent buy. How its three signed layers work, who checks them, and its limits.",
    content: `**Mastercard Verifiable Intent** is an open specification for proving what a person authorised an AI agent to buy. It packages the user's identity, the limits they set and the agent's final checkout into a chain of signed credentials that a merchant and a payment network can each verify, while each sees only the parts it needs. Co-developed with Google and published on 5 March 2026, it is still a Draft v0.1 standard: it produces evidence of authorisation for checkout and disputes, but it does not decide who carries the loss when an agent buys the wrong thing.

## What Is Verifiable Intent?

Verifiable Intent (VI) is a credential format, not a payment network, wallet or app. Mastercard introduced it on [5 March 2026](https://www.mastercard.com/us/en/news-and-trends/stories/2026/verifiable-intent.html) in a post by Pablo Fourez, its Chief Digital Officer, describing "a new open, standards-based trust layer for agentic commerce" built with Google. According to Mastercard, VI "creates a tamper-resistant record of what a user authorized when an AI agent acts on their behalf."

The specification is published on [GitHub](https://github.com/agent-intent/verifiable-intent) under the Apache 2.0 licence, with documentation at [verifiableintent.dev](https://verifiableintent.dev). Its README defines VI as "a layered SD-JWT credential format that creates a tamper-evident chain providing cryptographic evidence that an AI agent's actions were within the scope delegated by a human user." The same page gives its status as "Draft (v0.1). Maintained by Mastercard; open to multi-stakeholder contribution."

**SD-JWT** (Selective Disclosure JSON Web Token) is the building block. It is a signed token whose individual claims can be revealed to one party and withheld from another, which is how VI lets the merchant see the basket while the payment network sees the payment details. The README states that VI uses "no novel cryptography", relying on the existing SD-JWT, JWS and JWK standards plus [RFC 7800](https://www.rfc-editor.org/rfc/rfc7800) key confirmation.

## What Problem Does Verifiable Intent Solve?

Verifiable Intent solves the loss of a visible buying decision. When a shopper taps a card or clicks buy, every party can see that a person chose that purchase. When an agent buys on the shopper's behalf, Mastercard's announcement notes, "intent becomes less visible at the moment of transaction, even as it becomes more important to verify."

The specification's README sets out who carries which risk when there is no proof of what the user approved:

| Party | Risk named in the VI specification |
|---|---|
| User | The agent overspends, selects the wrong products, or transacts with untrusted merchants |
| Merchant | More chargebacks from unauthorised agent transactions, and no proof the agent was authorised |
| Payment network | Ambiguous dispute liability: who authorised the transaction? |
| Credential provider | Credentials misused by agents acting outside the scope the user granted |
| Agent platform | Liability for agent actions without a provable chain of authorisation |

## How Does Verifiable Intent Work?

Verifiable Intent works as a chain of up to three signed layers, each bound to the key of the party below it. The [specification overview](https://github.com/agent-intent/verifiable-intent/blob/main/spec/README.md) gives each layer an issuer, a payload and a recommended lifetime:

| Layer | Signed by | What it carries | Typical lifetime |
|---|---|---|---|
| L1 | Credential provider | The user's identity claims, card scheme and last four digits, and the user's public key | About 1 year |
| L2 | The user | Mandates: either the final checkout and payment values, or constraints plus the agent's key | About 15 minutes (Immediate) or 24 hours to 30 days (Autonomous) |
| L3a and L3b | The agent (Autonomous mode only) | L3a: final payment values, sent to the payment network. L3b: the final checkout, sent to the merchant | About 5 minutes |

Each layer contains **mandates**, signed claims about one aspect of the purchase. A checkout mandate describes what is being bought; a payment mandate describes how it is paid for. Because the two are disclosed separately, the merchant can be shown the checkout mandate while the payment mandate stays hidden, and the reverse for the payment network.

### Immediate Mode vs Autonomous Mode

The specification defines two ways to use the chain, and the difference is whether the agent makes any decisions.

| | Immediate mode | Autonomous mode |
|---|---|---|
| Layers | 2 (L1 and L2) | 3 (L1, L2 and L3) |
| User's role | Reviews and confirms the final values | Sets constraints; the agent acts independently |
| Agent's role | Forwarding only | Selects products, creates the checkout, signs L3a and L3b |
| README example | "Buy these 3 tennis balls for $5.99" | "Buy me a racket and some balls under $300 from Tennis Warehouse" |

Mastercard's announcement maps these to the two situations merchants will meet. In human-in-the-loop purchases, VI "confirms the consumer was present, approved the shopping cart, and authorized the transaction." In more autonomous scenarios, it gives merchants enough context "to assess whether additional confirmation is needed" before completing the order.

### What Limits Can a User Set?

The [constraints document](https://github.com/agent-intent/verifiable-intent/blob/main/spec/constraints.md) registers eight constraint types for Autonomous mode mandates:

* **Merchant allowlist**: which merchants the agent may buy from
* **Product selection**: which line items, and in what quantities
* **Payee authorisation**: who may be paid
* **Amount range**: the minimum and maximum for a single transaction
* **Total budget cap**: cumulative spend across every transaction under the mandate
* **Merchant-managed recurring payments**: the terms of a subscription the merchant will bill
* **Agent-managed recurring purchases**: repeat buys the agent may make within a count, budget and date range
* **Checkout-payment cross-reference**: ties the payment to the exact checkout the agent created

The constraints document describes the purpose plainly: VI converts broad intent ("buy me a tennis racket") into enforceable limits ("from these SKUs, at these merchants, for no more than $300").

## Who Checks a Verifiable Intent Credential?

The merchant and the payment network both verify the credential, each against the parts disclosed to it. Section 5.3 of the specification lists what each must do:

* **The merchant** must verify the L1 signature against the credential provider's published keys, the L2 signature against the user's key, the hash bindings between layers, and that the checkout mandate matches the checkout actually submitted. In Autonomous mode it also verifies the agent's L3b signature. A merchant can hand this to its payment processor or gateway, in which case the requirements apply to that verifier.
* **The payment network** verifies the same chain, checks that the L3a payment values satisfy the user's L2 constraints, enforces one L3 pair per mandate pair, and tracks cumulative spend against each L2 credential.

Neither check is the final word on the payment. The specification is explicit: "The Payment Network validates the VI credential chain as a pre-authorization step. The final authorization decision rests with the issuing institution."

## How Does Verifiable Intent Relate to AP2, Agent Pay and UCP?

Verifiable Intent is one layer in a stack of agent payment standards, and it is easiest to understand by what it leaves to the others.

**AP2**, Google's Agent Payments Protocol, is the closest relative. Nishant Kaushik, CTO of the FIDO Alliance, summarised the split in a [26 May 2026 post](https://fidoalliance.org/building-the-trust-layer-for-agentic-payments-with-ap2-and-verifiable-intent/): "If AP2 defines how intent is created and shared, Verifiable Intent defines how it is proven." On 28 April 2026 Google [donated AP2 to the FIDO Alliance](https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/) and released AP2 v0.2, which Google says "introduces critical updates for autonomous transactions," including "Human Not Present" payments. Google described VI as "a new, AP2-compatible standard co-developed with Mastercard and also being donated to FIDO."

**The FIDO Alliance** now hosts both. Its [28 April 2026 release](https://fidoalliance.org/fido-alliance-to-develop-standards-for-trusted-ai-agent-interactions/) says Mastercard contributed its Verifiable Intent framework, "co-developed with Google and designed to work with AP2", and that specifications for agent-initiated commerce are being developed in its Payments Technical Working Group, "chaired by members from Mastercard and Visa."

**Mastercard Agent Pay** is Mastercard's own programme for agent payments, and the place VI is meant to reach card transactions. Mastercard's March announcement said VI "will be integrated directly into Mastercard Agent Pay's intent APIs" in "the coming months".

**UCP and ACP** are commerce protocols rather than authorisation formats. Mastercard's [developer guide](https://developer.mastercard.com/merchant-cloud/documentation/tutorials-and-guides/agentic-commerce-guide/22/) says VI "is designed to be protocol-agnostic, working with ACP, UCP, AP2, and payment network-specific flows", and verifiableintent.dev lists "Integration mappings for AP2, ACP, and UCP."

Visa takes a different route to the same problem. In [Visa Intelligent Commerce](https://developer.visa.com/docs/visa-intelligent-commerce/concepts), the user's limits are set as mandates on a purchase instruction identified by an instructionId, and Visa checks each credential request against them, rather than relying on a signed credential the agent carries:

| | Mastercard Verifiable Intent | Visa Intelligent Commerce |
|---|---|---|
| Where the user's limits live | In a signed L2 credential the agent presents | In mandates on a purchase instruction, up to 10 per instruction |
| Who checks spend | Merchant and payment network verify the chain; the network tracks cumulative spend per credential | Visa sums all transactions and mandates on the instruction against a decline threshold |
| Default lifetime | 24 hours to 30 days for an Autonomous L2 | 30-day intent expiration in the US |
| Openness | Open specification, Apache 2.0, contributed to FIDO | Visa developer APIs |

## What Verifiable Intent Does Not Do

Mastercard's announcement says that, once integrated into Agent Pay, VI sits at the heart of a system providing "clear proof of authorization, accountability, and recourse." The specification itself makes a narrower claim, and the gaps matter to anyone pricing the risk of agent orders.

**It records evidence; it does not settle disputes.** The README lists "dispute resolution" and "regulatory compliance mapping (PCI DSS, PSD2, etc.)" as out of scope. Mastercard's developer guide describes the credential's role in disputes as "cryptographic evidence of what was authorized versus what was executed." Who refunds whom is still decided by network rules and the issuer, not by the credential.

**Not every preference is enforced.** The README separates machine-enforceable constraints (amount, payee, merchant), which are "verified at execution time", from descriptive fields such as product name, brand, colour and size, which "provide informational context." A product constraint that names allowed items can be checked; a preference written as a description is a record of what was asked, not a rule a verifier rejects against.

**A credential cannot yet be revoked at the VI layer.** The specification's security table says "VI-layer credential revocation deferred to future version", leaving revocation to the network's existing controls such as card cancellation and fraud screening. With an Autonomous L2 credential able to run for up to 30 days, a user who changes their mind relies on those controls, not on VI.

**It is still a draft.** The specification files were last changed on 18 April 2026, in two commits, one of them titled "BREAKING: field alignment per AP2 schema updates." With the work now inside a FIDO working group, implementers should expect the format to change again before a 1.0.

## What Should Merchants Do About Verifiable Intent?

For most merchants, Verifiable Intent is likely to arrive through a payment processor rather than as a project of their own. The specification allows verification to be delegated to a processor or gateway, and the companies quoted in Mastercard's announcement include Adyen, Checkout.com, Fiserv, Getnet, Worldpay (now Global Payments), Basis Theory and IBM. Fiserv's Sanjay Saraf said Fiserv is "integrating with Mastercard Agent Pay" to deliver "a new trust layer that helps merchants secure agent-initiated transactions."

Three questions are worth putting to a processor now:

* **Will the processor verify VI credentials on the merchant's behalf, and when?** The answer determines whether any checkout change is needed at all.
* **Can the checkout produce a signed, stable checkout object?** VI binds the payment to a merchant-signed checkout through a checkout hash, so the checkout the merchant signs has to be the one that gets paid for.
* **Where will the disclosed mandates be stored?** If the credential is the evidence in a dispute, it needs to be retrievable alongside the order.

None of this changes the case for the groundwork covered in [what AI shopping agents need merchants to expose](/news-insights/what-are-ai-shopping-agents): clean product data and a checkout an agent can complete come first. VI sits on top of the payment credential, which on card networks can be an [agentic network token](/news-insights/what-is-network-tokenization), and alongside agent identity schemes such as the [Know Your Agent framework](/news-insights/know-your-agent-kya-framework-visa-mastercard-ant).

## Is Verifiable Intent Live? Status as of 15 December 2026

| Item | Status | Source |
|---|---|---|
| Specification version | Draft v0.1 | GitHub README; Mastercard developer guide ("currently at v0.1") |
| Latest change to the specification files | 18 April 2026 | GitHub commit history |
| Standards body | FIDO Alliance Payments Technical Working Group, since 28 April 2026 | FIDO Alliance release |
| Reference implementation | Python, published with the specification | GitHub |
| Mastercard Agent Pay integration | Announced 5 March 2026 for "the coming months"; this desk found no Mastercard announcement of general availability | Mastercard |

The practical reading: Verifiable Intent is the most detailed public answer yet to the question of how an agent proves its mandate, and its next version is being worked on in a FIDO group chaired by members from Mastercard and Visa. It is not yet something a merchant can switch on, and when it arrives it will improve the evidence in a dispute rather than remove the dispute.`,
    reverifyTriggers: [
        "Verifiable Intent specification leaves Draft v0.1 or FIDO publishes it under a new name or version",
        "Mastercard announces Verifiable Intent live in Agent Pay intent APIs or on Mastercard Developers",
        "VI-layer credential revocation added to the specification (security model section 6.1)",
        "AP2 version after v0.2 changes the mandate schema VI aligns to",
        "A processor named in the March 2026 announcement confirms merchant-side VI verification"
    ],
    faqs: [
        {
            question: "What is Mastercard Verifiable Intent?",
            answer: "Mastercard Verifiable Intent is an open specification for proving what a user authorised an AI agent to buy. It chains signed SD-JWT credentials from the credential provider to the user to the agent, so a merchant can verify the checkout it is paid for and a payment network can verify the payment stayed within the user's limits. Mastercard published it with Google on 5 March 2026, and it is at Draft v0.1."
        },
        {
            question: "Is Verifiable Intent the same as Mastercard Agent Pay?",
            answer: "No. Verifiable Intent is a credential format for proving user authorisation, while Mastercard Agent Pay is Mastercard's programme for agent payments. Mastercard said in March 2026 that Verifiable Intent would be integrated into Agent Pay's intent APIs in the coming months."
        },
        {
            question: "How is Verifiable Intent different from AP2?",
            answer: "Verifiable Intent proves user intent, while Google's Agent Payments Protocol (AP2) defines how that intent is created and shared between agents, merchants and payment providers. The FIDO Alliance's CTO summarised it as AP2 defining how intent is created and shared, and Verifiable Intent defining how it is proven. Both were contributed to the FIDO Alliance on 28 April 2026."
        },
        {
            question: "Does Verifiable Intent protect merchants from chargebacks?",
            answer: "Verifiable Intent gives merchants cryptographic evidence of what the user authorised versus what the agent executed, which can be used in a dispute. It does not decide disputes: the specification lists dispute resolution as out of scope, so liability still follows card network rules and the issuer's decision."
        },
        {
            question: "What is the difference between Immediate and Autonomous mode in Verifiable Intent?",
            answer: "Immediate mode is a two-layer flow in which the user reviews and confirms the final basket and payment, and the agent only forwards it. Autonomous mode adds a third layer: the user sets constraints such as a budget or merchant list, and the agent chooses the products and signs the final checkout and payment within those limits."
        },
        {
            question: "Does Verifiable Intent only work with Mastercard cards?",
            answer: "Verifiable Intent is designed to be network and protocol agnostic. Mastercard says it is designed to work across agentic protocols, wallets, platforms and other payment networks, and its developer guide names ACP, UCP and AP2. In practice, Mastercard's own route to card transactions is its Agent Pay programme."
        },
        {
            question: "Is Verifiable Intent live?",
            answer: "Verifiable Intent is published as an open Draft v0.1 specification with a Python reference implementation, and the FIDO Alliance is developing it further. As of 15 December 2026, the specification files were last changed on 18 April 2026, and no Mastercard announcement of general availability in Agent Pay had been found."
        }
    ]
},
{
    id: "73",
    slug: "gemini-live-duplex-1-voice-shopping-agents",
    title: "Gemini Live Duplex 1: What Full-Duplex Voice Means for Retail",
    category: "Agentic Commerce",
    categoryPage: "/agentic-commerce",
    relatedSlugs: [
        "visa-agentic-commerce-benchmark-ai-shopping-agents",
        "what-are-mcp-apps",
        "what-is-agentic-search"
    ],
    date: "2026-12-18T07:17:00Z",
    dateModified: "2026-12-18T07:17:00Z",
    author: "AIV Research Desk",
    readTime: "7 min read",
    image: "/images/insights/gemini-live-duplex-1-voice-shopping-agents.webp",
    imageAlt: "Glowing blue sound-wave light trails curving across a black background",
    excerpt: "Google's Gemini Live Duplex 1 listens, watches and talks at once. What it and Gemini Live 1 change for retail voice agents, what they cost, and the limits.",
    content: `**Gemini Live Duplex 1** is Google's first full-duplex voice model: it listens, watches a camera or screen feed and talks at the same time, instead of waiting for the speaker to finish. Google released it to developers on 16 December 2026 alongside **Gemini Live 1**, a multilingual model for production voice agents. For retailers building voice shopping or service agents, the practical news is narrower than the demos suggest: Live 1 carries Google's Stable (GA) label, Duplex 1 is English-first and not meant for always-on use, and with both models the slow part of a conversation is still whatever store system the agent has to call.

## What Did Google Launch on 16 December 2026?

Google announced both models in a [post by Slav Petrov and Tara Sainath of Google DeepMind](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/), describing them as real-time audio and video conversation models. Both can be tried in Google AI Studio and built on through the **Live Interactions API**, over WebRTC or WebSocket. Gemini Live 1 also powers an update to Gemini Live in the Gemini mobile app; Google does not describe Duplex 1 as available in the app.

The two models split the job. Google's [Live Interactions documentation](https://aistudio.google.com/docs/live-api/live-interactions) sets out the differences that matter to anyone deploying them:

| | Gemini Live 1 | Gemini Live Duplex 1 |
|---|---|---|
| API name | gemini-live-1 | gemini-live-duplex-1 |
| Status label in Google's docs | Stable (GA) | Released on v1beta, no GA label |
| Languages | 70+ languages | Primarily optimised for English |
| Voices | 2,000+ | 2,000+ |
| Conversation style | Turn-based, with barge-in | Full-duplex, automatic turn-taking only |
| Transports | Live Interactions (WebRTC, WebSocket) and BidiGenerateContent | Live Interactions only |
| Audio | 16 kHz input, 24 kHz output | 16 kHz input, continuous 24 kHz output |
| Video | 1 frame per second | 1 frame per second, watched while it speaks |
| Tool calling | Asynchronous, with optional narration during multi-step calls | Asynchronous; keep calls short |
| Google Search grounding | Supported | Supported |
| Session limits | Connections drained periodically, up to 60 minutes per stream leg | Idle or detached sessions end after 60 seconds |

Google also lists integrations with Agora, Fishjam, LiveKit, Pipecat, Stream Agents and Vercel for real-time media streaming. One caveat on the status labels: the Live Interactions endpoints themselves sit on Google's v1beta API version for both models, so Live 1's Stable (GA) label applies to the model, not to a v1 endpoint.

## What Is a Full-Duplex Voice Model?

**A full-duplex voice model** is one that processes incoming speech and produces its own speech at the same time, the way a phone call works, rather than taking strict turns like a walkie-talkie. Google says Duplex 1 handles incoming audio, live video and its own speech as one stream. In practice that means a shopper can interrupt mid-sentence without stopping the model, the model can say "mm-hmm" or "right" while the shopper talks, and it can cut in itself to correct a mistake.

Gemini Live 1 is not full-duplex. Google's documentation describes it as turn-based dialogue with barge-in: the user can interrupt, but the model still works in turns. Its gains are elsewhere: higher voice quality held across long conversations, smoother narration while it runs several function calls in a row, and stronger task completion across languages.

For retail, the split maps onto two different jobs. A turn-based agent that completes tasks reliably in dozens of languages suits order tracking, returns and store-hours calls. A full-duplex agent that watches a screen or camera while it talks suits guided help, such as walking a shopper through a size chart they are sharing, or looking at a product they hold up. Duplex 1's documentation limits the second job in two ways: it is optimised for English, and Google says it is not intended for always-on applications.

## Does Full-Duplex Remove the Wait When a Voice Agent Checks Stock?

No. Full-duplex removes the turn-taking pause; it does not make a store's systems answer faster. When a voice agent needs live stock, a delivery cutoff or an order status, it still has to call a tool and wait for the result. Both models handle this asynchronously: the server sends a function call, the client runs it and returns the result while the session continues.

Google's documentation is specific about what happens when that call is slow. It advises keeping client tool calls short, and warns that with Duplex 1, tools that take longer than about 20 seconds to return can cause repeated filler speech or invented results before the real answer arrives. Direct WebSocket clients must also keep streaming silence to the model during pauses and tool calls. The [Duplex 1 model card](https://deepmind.google/models/model-cards/gemini-live-duplex-1/) adds that the model may show general foundation-model limitations "such as hallucinations" and "occasional slowness or timeout issues". It also gives Duplex 1 a context window of up to 64K tokens and a knowledge cutoff of January 2025, so anything a retail voice agent says about current stock, this season's range or today's prices has to come from a tool call or search grounding, not from the model's training.

That shifts where the risk sits. In a turn-based system, a slow inventory lookup shows up as an awkward silence. In a full-duplex system that keeps talking, the same slow lookup can show up as a confident, wrong answer about stock or price. For a merchant, the engineering question behind a voice agent is therefore less about the model and more about the store systems it calls: how fast the stock, pricing and order endpoints respond, and whether the agent is allowed to state a price or availability that did not come back from one of them.

## How Are Voice Shopping Agents Measured?

Google reported different benchmarks for the two models, and the difference is telling.

| Benchmark | What it measures | Reported result (Google, 16 Dec 2026) |
|---|---|---|
| Artificial Analysis Speech-to-Speech Index | Reasoning, task completion and human preference | Duplex 1 ranked #1, Live 1 #3 |
| Full-Duplex-Bench v1.5 | User interruption, listener cues, background speech, side conversations | Duplex 1: 88.4% four-task average |
| Sierra Tau-Bench 3.0 Voice | Task completion by a voice agent | Live 1: 88.0%, up from 79.2% for the previous model |

**Tau-bench** is Sierra's benchmark for agents that talk to users, call tools and follow policy. Its [published history](https://taubench.com) shows the original June 2024 version used retail and airline domains, a June 2025 version added telecom, and a March 2026 release added banking plus **τ-voice**, a real-time voice variant with full-duplex conversations, interruptions, accents and background noise. Retail is one of its domains, which makes it a relevant public yardstick for a store's customer service agent.

Google also published **LiveAV-Bench**, a new benchmark of its own for real-time audio-visual assistants, covering turn-taking, interruptions, visual questions, screen understanding and visual hallucination. Visual hallucination is the measure closest to a retail risk: an agent misreading a product or label a shopper holds up to the camera.

The Artificial Analysis index blends reasoning, task completion and human preference, and Duplex 1 leads it. But the model-specific results split cleanly: Duplex 1's Full-Duplex-Bench score measures conversational behaviour, while Live 1's Tau-Bench score measures finishing tasks. Only Live 1 has a published task-completion score on a benchmark that includes a retail domain. Both are benchmark scores, not measurements on a live merchant's catalogue or systems.

## What Does Gemini Live Duplex 1 Cost?

Google prices the two models differently. Duplex 1 is billed by session time; Live 1 is billed by tokens, with per-minute equivalents. The figures below are paid-tier prices from Google's [AI Studio pricing page](https://aistudio.google.com/docs/pricing), read on 18 December 2026. Both models are free on the free tier, where Google says data is used to improve its products.

| Item | Gemini Live Duplex 1 | Gemini Live 1 |
|---|---|---|
| Audio session | $0.09 per minute, billed per second | Audio input $0.005/min, audio output $0.018/min |
| Audio plus 1 FPS video | $0.105 per minute in total | Video input about $0.015/min, on top of audio |
| Standby time | $0.02 per minute (listed as coming soon) | Not listed |
| Token charges | Thinking input $1.50 per 1M; thinking output, including thoughts and function calls, $7.50 per 1M | Text input $0.75 per 1M; text output, including thinking, $4.50 per 1M |
| Caching | Implicit only, 95% discount | Implicit only, 95% discount |
| Google Search grounding | 5,000 free requests a month shared across Gemini 3+, then $14 per 1,000 | Same |

At list prices, a minute of Duplex 1 audio session time ($0.09) costs about four times a minute in which Live 1 both hears and speaks throughout ($0.005 plus $0.018, or $0.023), before token charges on either model. Tool-heavy agents should note that Duplex 1 bills function calls as thinking output.

Duplex 1 sessions on WebRTC carry a 15-second minimum when no conversation takes place. Because Duplex 1 bills connected time, from connection to disconnection, rather than speech, an open session costs money whether or not anyone is talking; Google ends idle or detached sessions after 60 seconds.

## What Should Retailers Watch Next?

Three points remain open. Duplex 1 has no GA label in Google's documentation, and its standby pricing is listed as coming soon. Google describes it as optimised for English, so non-English quality is unproven by Google's own account. And both models' published results are benchmark scores, not results from a live merchant's systems.

Google is also moving shopping into its own agent. On 14 December, [Google introduced a new Gemini agent](https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/) that can monitor deals and, in the US, check out with Google Pay, with Universal Commerce Protocol checkout coming to eligible products. Google says the agent confirms purchases with a quick voice or 1-tap approval, but has not said which model handles that voice step. Taken together, the two launches point to the same requirement for merchants: whether the shopper's agent belongs to Google or to the retailer, it will only be as accurate as the stock, price and order data it can fetch in time.`,
    reverifyTriggers: [
        "Gemini Live Duplex 1 gets a GA or Stable label in Google's Live Interactions docs",
        "Duplex 1 standby pricing ($0.02/min, listed as coming soon) goes live or changes",
        "Google publishes a Tau-Bench voice or other task-completion result for Duplex 1",
        "Duplex 1 becomes available in the Gemini app or gains official non-English optimisation",
        "Google confirms which model handles voice approval of purchases in the Gemini agent"
    ],
    faqs: [
        {
            question: "What is Gemini Live Duplex 1?",
            answer: "Gemini Live Duplex 1 is Google's first full-duplex voice model, released to developers on 16 December 2026. It listens, watches a 1 frame-per-second camera or screen feed and speaks at the same time, so users can interrupt it without stopping it. It is available through Google AI Studio and the Live Interactions API as gemini-live-duplex-1."
        },
        {
            question: "What is the difference between Gemini Live 1 and Gemini Live Duplex 1?",
            answer: "Gemini Live 1 is a turn-based model with barge-in that supports 70+ languages and carries a Stable (GA) label in Google's documentation. Gemini Live Duplex 1 is full-duplex, primarily optimised for English, released on v1beta and not intended for always-on applications. Live 1 also powers the updated Gemini Live in the Gemini mobile app."
        },
        {
            question: "How much does Gemini Live Duplex 1 cost?",
            answer: "Gemini Live Duplex 1 costs $0.09 per minute of audio session time, or $0.105 per minute with 1 FPS video, billed per second on the paid tier, according to Google's AI Studio pricing page. Thinking tokens cost $1.50 per million input and $7.50 per million output, with function calls billed as output, and a $0.02 per minute standby rate is listed as coming soon. Free-tier use costs nothing, but Google's pricing page says free-tier data is used to improve its products."
        },
        {
            question: "Can a full-duplex voice agent check stock or prices without pausing?",
            answer: "A full-duplex voice agent can keep talking while a stock or price lookup runs, because Gemini Live Duplex 1 calls tools asynchronously. It does not make the lookup faster. Google's documentation warns that tools taking longer than about 20 seconds can cause repeated filler speech or invented results, so store systems need to answer quickly."
        },
        {
            question: "Is Gemini Live Duplex 1 good for retail customer service?",
            answer: "Gemini Live Duplex 1 suits English-language guided help where the agent watches a screen or camera, but Google has not published a retail task-completion score for it. Gemini Live 1 scored 88.0% task completion on Sierra's Tau-Bench 3.0 Voice, a benchmark that includes a retail domain, and it supports 70+ languages."
        },
        {
            question: "Does the new Gemini agent use Gemini Live Duplex 1 for shopping?",
            answer: "Google has not said which model handles voice in its new Gemini agent, launched on 14 December 2026. That agent can monitor deals and check out with Google Pay in the US, confirming purchases with a quick voice or 1-tap approval, with Universal Commerce Protocol checkout coming to eligible products. Duplex 1 itself is a developer model in AI Studio and the Live Interactions API."
        }
    ]
},
{
    id: "74",
    slug: "what-is-an-agentic-storefront",
    title: "What Is an Agentic Storefront? How Selling Inside AI Chats Works",
    category: "Agentic Commerce",
    categoryPage: "/agentic-commerce",
    relatedSlugs: [
        "what-is-the-chatgpt-product-feed",
        "shopify-webmcp-checkout-browser-agents",
        "what-is-share-of-model"
    ],
    date: "2026-12-22T07:11:00Z",
    dateModified: "2026-12-22T07:11:00Z",
    author: "AIV Research Desk",
    readTime: "9 min read",
    image: "/images/insights/what-is-an-agentic-storefront.webp",
    imageAlt: "Looking up through angular dark blue glass panels to a square opening of clear sky",
    excerpt: "An agentic storefront lets AI assistants show and sell a merchant's products. How it works, what Shopify turns on by default, and what in-chat checkout drops.",
    reverifyTriggers: [
        "Shopify adds or removes a named agentic storefront channel (ChatGPT, Google AI Mode and Gemini, Microsoft Copilot, Meta on 22 December 2026)",
        "Shopify changes the default for agentic checkout, or adds a channel fee",
        "Google's agentic checkout finishes its gradual rollout in the US, Canada and Australia",
        "Shopify adds client-side pixel, bundle or subscription support to in-chat checkout",
        "BigCommerce's Google UCP checkout leaves early access"
    ],
    content: `**An agentic storefront** is a merchant's sales presence for AI agents: product data, store facts and checkout tools supplied in a form that assistants such as ChatGPT, Gemini and Microsoft Copilot can use to show and sell products. Shopify uses the term as the name of a feature that lists merchants' products in AI chats, and it is switched on by default for eligible stores. The merchant remains the seller, but when the sale completes inside the chat, some products, delivery options and analytics tags that work on the merchant's own checkout do not.

## What Is an Agentic Storefront?

An agentic storefront is a store presented to software instead of to a browser. A shopper asks an assistant for navy running shorts; the assistant searches product data it has been given, shows a few matches, and either completes the order or sends the shopper to the merchant's site to pay.

The phrase is used in two ways, and mixing them up leads to the wrong project:

| Meaning | Where the agent meets the store | Example | What the merchant works on |
|---|---|---|---|
| **Off-site: a channel** | Inside a third-party AI assistant | Shopify Agentic Storefronts | Catalog data, policies, channel settings |
| **On-site: an operable store** | At the merchant's own store | BigCommerce Storefront MCP | Tools an agent can call to search, build a cart and reach checkout |

The first meaning is a product name. Shopify's [Help Center](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts) says agentic storefronts let "customers discover and purchase your products in AI channels, such as ChatGPT, Google AI Mode and Gemini, Microsoft Copilot, and Meta." The second is a broader description. Eldor, a vendor that sells one, [defines it](https://eldor.ai/blogs/what-is-an-agentic-storefront) as "a version of a store that AI shopping agents can read and act on, not just a page they skim."

Both can be true of the same business. A merchant can be listed inside ChatGPT and also run a store that a visiting agent can operate. They are separate pieces of work with separate settings.

## How Does an Agentic Storefront Work?

An agentic storefront has four parts, whichever platform supplies it:

* **Product data.** Titles, descriptions, options, images, prices, shipping prices and availability, structured for a machine. On Shopify this comes mainly from **Shopify Catalog**.
* **Store facts.** Return process, shipping timelines and brand values. Shopify keeps these in a [knowledge base](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/knowledge-base) of up to 1,000 facts, which it calls "the source of truth for AI agents for all non-product information about your store."
* **Checkout tools.** A way for the agent to complete the order, or a link that hands the shopper back to the store. Shopify names the Universal Commerce Protocol (UCP) and WebMCP as the tools agents use.
* **Order attribution.** A record of which AI channel sent the sale. On Shopify, orders appear in the admin with channel or referrer attribution.

The catalog matters most, because it decides whether a product can be shown at all. Shopify's [product discovery page](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products) also warns that "Eligibility, inclusion in Shopify Catalog, and display in an AI channel are separate." A product count in the admin does not confirm that any assistant is showing those products.

## Which AI Channels Do Shopify Agentic Storefronts Cover?

Shopify's documentation lists four named channels as of 22 December 2026. Where the shopper can buy, and how, differs by channel:

| Channel | Market requirement | How the purchase completes |
|---|---|---|
| [ChatGPT](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/chatgpt) | Store must sell to US customers; it can be based elsewhere | Some purchases in the chat; the rest on the merchant's online store checkout |
| [Google AI Mode and Gemini](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/google) | Must sell to customers in the US, Canada or Australia | In-chat checkout, rolling out gradually; other shoppers are redirected to the store |
| [Microsoft Copilot](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/microsoft) | Must sell to US customers | In-chat checkout, shown only to customers based in the US |
| [Meta, including Muse](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/meta) | Must sell in a country where Muse is available | In-chat checkout, shown only in those countries |

The list has moved since launch. Shopify's [announcement on 10 December 2025](https://www.shopify.com/news/winter-26-edition-agentic-storefronts) named ChatGPT, Perplexity and Microsoft Copilot. Its [March 2026 update](https://www.shopify.com/news/agentic-commerce-momentum) said "millions of merchants can sell to ChatGPT users" from that week, and listed Google's AI Mode and the Gemini app. Perplexity is not among the channels in the current Help Center list, and Shopify's channel pages do not say why.

### How much does an agentic storefront cost?

Selling through these four channels carries no added fee, according to Shopify: each channel page says there are "no fees associated with selling" there and that merchants pay only their standard payment processing fees. Brands that do not run their store on Shopify can use the [Agentic plan](https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/plans-features/shopify-agentic-plan), which has "no monthly subscription fee", though payment fees apply when a customer completes a purchase in a Shopify-powered agentic checkout.

## What Is Switched On by Default?

Shopify's default is on, and that is the setting most worth checking. For eligible stores, agentic storefronts start in a mode called [Manage for me](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/agentic-home), which does three things:

* gives AI channels access to the store's products through Shopify Catalog;
* turns on checkout inside AI channels wherever it is supported;
* enrols the store in new channels and features as they arrive.

Switching to **Manual** gives control channel by channel. The Agentic plan reverses the default: checkout inside AI channels is off until the merchant opts in.

Turning a channel off is less final than it sounds. For ChatGPT and Copilot, removing catalog access also turns off agentic checkout; for Meta and Google, agentic checkout has to be turned off separately. Shopify says it can take up to 7 days before product data stops being shared through Shopify Catalog, and that products can still be found through web crawling and indexing. The setting controls a data feed, not whether an assistant can mention the brand.

## What Changes When the Sale Happens Inside the Chat?

In-chat checkout looks like a shorter route to the same sale. Shopify's own documentation shows it is a different checkout with a different feature set. On Google, Microsoft Copilot and Meta, the documented differences are consistent:

| Area | In-chat checkout on Google, Copilot and Meta |
|---|---|
| **Analytics** | Google Analytics and custom pixels do not fire; only server-to-server started and completed events do |
| **Products** | Bundles, customisable products, subscription-only products and B2B-only products are not supported |
| **Delivery** | Local delivery, in-store pickup and pickup points are not supported |
| **Customer sign-in** | Merchants cannot require customers to sign in before checkout |
| **Customer data** | The channel has access to the customer's name, email address, phone number and physical address for that order |

The last row comes from Shopify's [data sharing page](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/data-privacy), which also says channels do not get the merchant's full order history or general customer database through catalog discovery.

ChatGPT is documented differently. Shopify's ChatGPT page has no equivalent list of unsupported features, so merchants should not assume in-chat ChatGPT orders behave either way without testing. When a ChatGPT shopper finishes on the merchant's online store checkout, Shopify says "all your customizations, branding, selling strategies, and payment methods are supported."

**The analytics gap creates a specific reporting trap.** An order placed in the chat on Google, Copilot or Meta appears in the Shopify admin with attribution, but does not trigger the browser tags that feed the merchant's web analytics. A team that judges AI channels from Google Analytics alone will see fewer sales than actually happened, and could switch off a channel that works. Count these orders in the store admin first. Stores on the Agentic plan have one exception to plan for: they [cannot review ChatGPT order history in Shopify](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/agentic-plan-setup) and need their existing store's analytics for that.

## Should Merchants Leave In-Chat Checkout On?

The answer depends on what the store sells, so discovery and checkout are best treated as two decisions. Shopify allows that on all four channels: a merchant can turn off agentic checkout and customers can still find the products. On ChatGPT, that switch does not affect purchases made through Shopify's Shop skill. Product discovery shares titles, prices and images that are already public on most consumer stores. In-chat checkout deserves a closer look, and these are the questions to settle first:

* **Does the average order depend on bundles, subscriptions or personalisation?** If so, the in-chat version of the store is a reduced one. Where a product offers both a subscription and a one-time purchase, shoppers in these chats can only choose the one-time purchase.
* **Is store pickup or local delivery a reason people buy?** Neither is available in the chat on those three channels.
* **Does marketing measurement rely on browser pixels?** Agree a different source for AI channel orders before comparing results.
* **Are the store's shipping rates ones Shopify can share?** Shopify shares flat, price-based and weight-based rates, but not carrier-calculated rates or those from third-party shipping apps, which are calculated only at checkout.
* **Is required legal wording near the top?** Shopify advises placing relevant legal disclosures within the first 6,000 characters of a product description.

A store that sells simple, single items with flat shipping loses little by leaving checkout on. A store built on subscriptions or made-to-order products may be better served by discovery in the chat and checkout on its own site.

## Is an Agentic Storefront Only a Shopify Feature?

No. Shopify uses the phrase as a product name, but other platforms cover similar ground under different labels:

| Provider | What it offers | Status in its own material |
|---|---|---|
| **Salesforce** | [Agentic Commerce Channels](https://www.salesforce.com/news/stories/agentforce-commerce-announcement/): syncs a product catalog to ChatGPT; a Google integration covers discovery and purchase | Announced 24 June 2026; ChatGPT dated July 2026, Google summer 2026 |
| **Stripe** | [Catalog feed plus Stripe-managed checkout](https://docs.stripe.com/agentic-commerce/for-sellers) for agent purchases, without replacing the existing commerce system | Available in the US, Canada and select European countries |
| **BigCommerce** | [Storefront MCP](https://docs.bigcommerce.com/developer/api-reference/mcp/overview): an agent can search, compare, build a cart and "hand the shopper a checkout link" | Generally available; the store owner turns it on |
| **BigCommerce with Google** | [UCP checkout in AI Mode and Gemini](https://www.bigcommerce.com/articles/ecommerce/google-agentic-checkout/) | Early access for select merchants, per its article dated 2 October 2026 |

Salesforce's dates are the ones in its June announcement; this article does not treat them as confirmation that each integration shipped on schedule.

Merchants can also supply an assistant directly. OpenAI's own route is covered in the explainer on [the ChatGPT product feed](/news-insights/what-is-the-chatgpt-product-feed), and agents that work inside the shopper's browser are covered in the analysis of [Shopify's WebMCP checkout tools](/news-insights/shopify-webmcp-checkout-browser-agents).

## How to Check a Shopify Agentic Storefront

For a Shopify store, a first check needs no developer. Work in this order, because each step depends on the one before it:

* **Eligibility.** Open Sales channels, then Agentic, and look for an Ineligible warning beside Shopify Catalog. Every channel requires products to be eligible for Shopify Catalog.
* **Policies.** Complete the terms of service, privacy policy, and return and refund policy. Every channel requires all three.
* **Mode.** See whether the store is on Manage for me or Manual, and decide on purpose.
* **Product data.** Check titles, descriptions and options. Stores that keep this information in custom fields should review the channel mapping page.
* **Store facts.** Read what the knowledge base says about returns and shipping, and correct it.
* **The answer itself.** Ask each assistant the question a customer would ask, and see whether the product appears with the right price. Repeat it, since AI answers vary from run to run; the guide to [share of model](/news-insights/what-is-share-of-model) explains how to measure that properly.

An agentic storefront makes products available to an assistant. It does not make the assistant recommend them. The listing is the entry requirement; being chosen still depends on whether the product data answers what the shopper asked.`,
    faqs: [
        {
            question: "What is an agentic storefront?",
            answer: "An agentic storefront is a merchant's sales presence for AI agents, made of product data, store facts and checkout tools that assistants such as ChatGPT, Gemini and Copilot can use. Shopify uses the term as a product name, and it also describes any online store that an AI agent can read and act on."
        },
        {
            question: "Are Shopify agentic storefronts on by default?",
            answer: "Yes, Shopify agentic storefronts are active by default for eligible stores, including checkout inside AI channels where it is supported. Stores on the Agentic plan are the exception: checkout inside AI channels stays off until the merchant opts in."
        },
        {
            question: "Which AI assistants work with Shopify agentic storefronts?",
            answer: "Shopify's Help Center lists ChatGPT, Google AI Mode and Gemini, Microsoft Copilot, and Meta surfaces such as Muse as of 22 December 2026. Each channel has its own country requirements; ChatGPT and Copilot require a store that sells to US customers."
        },
        {
            question: "How much do Shopify agentic storefronts cost?",
            answer: "Shopify charges no additional fee for selling through its named AI channels; merchants pay their standard payment processing fees. Brands that do not use Shopify for their store can join through the Agentic plan, which has no monthly subscription fee."
        },
        {
            question: "Can I sell in ChatGPT without a Shopify store?",
            answer: "Yes. Shopify's Agentic plan lets brands on other platforms add products to Shopify Catalog and sell through agentic storefronts without a Shopify online store. Other routes include OpenAI's own product feed and, for Salesforce merchants, a catalog connection to ChatGPT announced in June 2026."
        },
        {
            question: "How do I turn off Shopify agentic storefronts?",
            answer: "In the Shopify admin, go to Sales channels, then Agentic, switch from Manage for me to Manual, then turn off the settings for each channel. On Meta and Google, agentic checkout is a separate setting that stays on until it is turned off. Shopify says catalog data can take up to 7 days to stop being shared, and products can still be found through web crawling."
        },
        {
            question: "Does Google Analytics track agentic storefront sales?",
            answer: "Google Analytics does not fire in Shopify's in-chat checkout on Google AI Mode and Gemini, Microsoft Copilot or Meta. Those orders appear in the Shopify admin with channel or referrer attribution, so the admin is the more reliable place to count agentic storefront sales."
        }
    ]
},
];
