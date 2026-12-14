# All three prices were right. Would you buy?

**When will I get my first report?** Our shopper reached setup without an answer. We found the question in the journey notes, even though the visit had zero new findings.

[Watch the shopper](https://www.drcanary.com/capabilities/birdfooding/#founder) · [Connect your agent](../../guides/verify-a-release.md#connect-your-agent)

## Three visits to our own site

| Dr. Canary visit | What the shopper learned | What stayed open |
| --- | --- | --- |
| [Dec 10 · Pricing](https://www.drcanary.com/capabilities/birdfooding/#founder) | All three prices matched the right schedules. Pricing earned an A. | How long does the buyer wait for the first result? |
| [Dec 11 · Setup](https://www.drcanary.com/capabilities/birdfooding/#founder) | The shopper followed the offer into setup. The journey earned a B with zero new findings. | The journey notes flagged the missing delivery estimate. |
| [Dec 12 · Email link](https://www.drcanary.com/mcp/check-your-work/) | The shopper followed the email link. The estimate was still missing. | The visit stopped before checkout. Actual delivery was untested. |

The first two links open the same two-visit recap. The third opens our published email walkthrough. These summaries leave out the private reports and captures. The Playwright exercise below came later.

## Bring the journey into your coding chat

[Connect Codex](https://www.drcanary.com/mcp/codex/) · [Claude Code](https://www.drcanary.com/mcp/claude-code/) · [Claude](https://www.drcanary.com/mcp/claude/) · [ChatGPT](https://www.drcanary.com/mcp/chatgpt/)

```text
Read the latest Dr. Canary pricing journey for [site]. Use existing
evidence only. What could a buyer decide before paying? What was
still unclear? Link the last action and screen that support your answer.
Read the notes even if there are no findings. Mark gaps Untested.
If no matching report is accessible, stop and explain why. Don't run
a check or change settings.
```

Reading reports uses no allowance. [Verify a specific release](../../guides/verify-a-release.md) to distinguish what a shopper saw from what a particular deployment changed.

## What happens when setup moves?

Imagine the next redesign moves plan selection behind an email link. A test that clicks “Choose monthly” first now needs a different sequence, access to an inbox and a way back to the browser. Keep the price assertion in CI. It gives fast feedback on every build.

With Monitoring, keep the buyer's goal and access current. Dr. Canary finds a route through the live site on each scheduled visit, handles the shopper's inbox and records the steps. Your agent can bring the latest captures back into the same conversation. If the link stalls, you can see where the visit ended. No selector or inbox script to maintain for that visit.

After a fix, ask for a [focused recheck](https://www.drcanary.com/mcp/verify-a-fix/) for an eligible finding. For a question buried in the notes, propose another full journey. Get approval before starting either. You can also [compare analytics requests after consent choices](https://www.drcanary.com/capabilities/consent-testing/) and on a return visit.

[Monitoring starts at $20 a month for one site](https://www.drcanary.com/pricing/). The entry plan schedules one monthly visit. If that visit and nine on-demand rechecks run in the same month, the average is **$2 per run**. That example assumes eligible rechecks and enough remaining test inquiries. [Check the allowance before planning repeat visits](https://www.drcanary.com/mcp/check-your-work/).

## Try the offline reconstruction

Open [pricing.html](pricing.html) locally. Choose monthly, switch to **After**, then move the plan choice behind email. Try the old route again. The store, email step and proposed fix are simulations. The exercise makes no service calls and sends no email.

## Run the same exercise in Playwright

Use a project that already has Playwright Test and its Chromium browser. Copy [pricing.html](pricing.html) and [pricing.spec.cjs](pricing.spec.cjs) together into its test directory. In a project with a Chromium project named `chromium`, run the existing local binary from the project root.

```sh
./node_modules/.bin/playwright test pricing.spec.cjs --project=chromium
```

If your project uses a different name, substitute that name. The spec loads the fixture from disk. It exercises both versions and checks the expected difference, so all five tests should pass.

| Question | Before | After |
| --- | --- | --- |
| Does each plan show the expected price? | Yes | Yes |
| Can the buyer reach setup? | Yes | Yes |
| Can the buyer see the delivery estimate there? | No | Yes |
| Did anyone actually receive a report on time? | Untested | Untested |

The first two tests check prices and navigation in each version. The third checks the example estimate on monthly setup. The fourth shows that the old first step is unavailable until the shopper opens the simulated email link. In your own regression suite, keep the positive assertion against your actual promise. The fifth checks that you can copy the prompt manually if the browser blocks clipboard access. Change the estimate in the HTML alone to see the assertion fail.

Playwright Test can also cover email and run on a schedule when you supply the infrastructure and assertions. Playwright MCP lets an agent drive a browser interactively. This exercise uses Playwright Test.

[See both tools in one workflow](https://www.drcanary.com/mcp/playwright/) · [Connect your agent and verify a release](../../guides/verify-a-release.md#connect-your-agent)
