# Dr. Canary Customer Journey QA

![Dr. Canary, a yellow bird in a white coat holding a tablet](assets/dr-canary.png)

## A little bird told Claude where your customers get stuck.

Dr. Canary is a secret shopper for websites and web products. It arrives like a new customer: no saved login, no script, no idea how you meant it to work. It signs up, reads the verification email, works through setup and tries the first task. Then Claude reads its report and helps you fix what it found.

## Ask Claude

- **After a release:** "I just shipped a new signup. Send Dr. Canary through it and tell me where it gets stuck."
- **Before you fix:** "What got in customers' way in my latest report? Show me the screens and write a fix brief."
- **After you fix:** "Recheck the signup problem and compare it with the original finding."
- **When a lead comes in:** "What did we send back to the test inquiry? Did it answer the question?"
- **On your cookie banner:** "What did my site still load after the shopper pressed Reject all?"

## What comes back

- **The moment it went wrong:** what the shopper tried, what it saw and the page it was on.
- **A brief your coding agent can use:** the expected result, the actual result and the screen.
- **Your replies, read like a customer:** the emails and texts your business sent, checked against the question that was asked.
- **A second visit:** new evidence to put beside the first, so you know the fix worked.

## Get started

1. Add the plugin and connect Dr. Canary.
2. Sign in to your Dr. Canary account. New here? [Start with a checkup](https://www.drcanary.com/pricing/).
3. Ask: "What did Dr. Canary find on my site?"

In Claude Code, install with:

```
/plugin marketplace add siteclarity/dr-canary-plugins
/plugin install dr-canary@dr-canary-plugins
```

Then run `/mcp` and sign in.

## Your account and data

- **Access:** Claude sees the sites and reports your Dr. Canary account can open. Monitoring lets owners and admins save shoppers and request checks.
- **Checks:** a check can use your plan's allowance and send test inquiries when the shopper is set to.
- **Sent:** your requests and any shopper settings you save go to `https://www.drcanary.com/api/mcp/`.
- **Returned:** reports, evidence and inquiry conversations, which can include names and contact details from your business's replies.
- **In the plugin:** two skills, a connector and an icon. No scripts, hooks or local servers.

[Examples](https://www.drcanary.com/mcp/examples/) · [Permissions](https://www.drcanary.com/mcp/permissions/) · [Help](https://www.drcanary.com/mcp/troubleshooting/) · [Privacy](https://www.drcanary.com/legal/privacy/) · [Terms](https://www.drcanary.com/legal/terms/)

Published by SCAI LLC under the Apache License 2.0. The license does not cover the Dr. Canary name or logo.
