# Playwright passed. Could the buyer decide?

On December 10, Dr. Canary matched each of our three prices to the right schedule. Pricing earned an A. On December 11, we asked a shopper to decide whether to buy. The shopper reached setup without learning when the first report would arrive. The journey earned a B with zero new findings.

[Watch the recorded lesson](https://www.drcanary.com/capabilities/birdfooding/#founder) · [Read the verification guide](../../guides/verify-a-release.md)

## Try it in a browser

Open [pricing.html](pricing.html) locally. Choose the monthly plan. Can a buyer say when the first report will arrive before deciding to pay? Switch to **After** and try again.

This is a fictional, offline reconstruction of the question. The delivery estimate is invented for the exercise. The demo never contacts Dr. Canary, creates an account, sends an inquiry or starts a paid visit.

## Run the same exercise in Playwright

Use a project that already has Playwright Test and its Chromium browser. Copy [pricing.html](pricing.html) and [pricing.spec.cjs](pricing.spec.cjs) together into its test directory. In a project with a Chromium project named `chromium`, run the existing local binary from the project root.

```sh
./node_modules/.bin/playwright test pricing.spec.cjs --project=chromium
```

If your project uses a different name, substitute that name. The spec loads the fixture from disk. It exercises both versions and checks the expected difference, so all three tests should pass.

| Question | Before | After |
| --- | --- | --- |
| Does each plan show the expected price? | Yes | Yes |
| Can the buyer reach setup? | Yes | Yes |
| Can the buyer see the delivery estimate there? | No | Yes |
| Did anyone actually receive a report on time? | Untested | Untested |

The first two tests check prices and navigation in each version. The third shows the missing estimate and verifies the change. In your own regression suite, keep the positive assertion against your actual promise. Change the estimate in the HTML alone to see the assertion fail.

## Give the independent shopper a goal

In the same conversation where your agent ran Playwright, try this with a connected Dr. Canary site.

```text
Look for a Dr. Canary visit that started after our pricing release.
Could a new buyer choose a plan and tell what they would pay, how often
the service runs and when the first result would arrive before paying?
Read the journey notes alongside the findings. Show the last screen
that answers each question. Mark gaps Untested. Use existing evidence
only. Propose any new check separately and wait for my approval.
```

Playwright can run on a schedule, start with a clean browser and test email flows if you supply the setup and assertions. For known requirements, those tests give fast, repeatable feedback in CI. Playwright MCP also lets an agent drive a browser interactively. This example uses Playwright Test.

Dr. Canary supplies a separate visitor, a saved customer goal, scheduled visits on Monitoring and a dated report your agent can read. Your team maintains the goal and access. Dr. Canary handles the browser path, captures and report. When a visitor exposes an unanswered question, turn it into a regression assertion and check the next live visit.

[See both tools in one workflow](https://www.drcanary.com/mcp/playwright/) · [Compare monitoring plans](https://www.drcanary.com/pricing/)
