# How do I independently verify what you just built?

Ask for the last thing a customer could actually do. On our own site a shopper could choose a plan, enter an email and follow the link. They still couldn't tell when the first report would arrive. Reading only the findings would have missed it.

[See the verification walkthrough](https://www.drcanary.com/mcp/independent-verification/) · [Watch the shopper reach setup](https://www.drcanary.com/capabilities/birdfooding/#founder)

## Connect your agent

[Codex](https://www.drcanary.com/mcp/codex/) · [Claude Code](https://www.drcanary.com/mcp/claude-code/) · [Claude](https://www.drcanary.com/mcp/claude/) · [ChatGPT](https://www.drcanary.com/mcp/chatgpt/)

Sign in with access to the site. Reading existing reports uses no check allowance. If you're evaluating Dr. Canary without a connected site, [start with the public case](https://www.drcanary.com/mcp/check-your-work/).

## Paste this into your coding conversation

```text
Independently verify what we shipped to [site and environment] at
[date, time and zone]. A customer should be able to [outcome].
The change they should see is [visible change or release marker].

Use existing Dr. Canary evidence only. Match the site, goal and visit
start time. Check which version the visitor saw. If you can't establish
that, say "Release unconfirmed" and report observations separately.

Read the journey even if there are zero findings. What did we overlook?
For each step say Verified, Still broken or Untested. Link the action
and screen or message behind each verdict. Where did the shopper stop?
If access or evidence is missing, tell me what's missing and stop.
Propose any fresh visit separately with scope, stopping point, possible
submissions and allowance use. Wait for approval. Make no changes.
```

For the pricing case, the outcome could be “choose a plan and know when the first report arrives before paying.” A visible change could be a new delivery estimate on the setup screen.

## Which visit counts?

Suppose the release went live at 14:00 UTC. Here is how to read three possible results.

| Visit | What the agent can conclude |
| --- | --- |
| Started at 13:55, published at 14:05 | Set it aside. The shopper started before release. |
| Started at 14:10, reached setup, no estimate or version marker | Release unconfirmed. The shopper saw no estimate. They may have received the old page. |
| Started at 14:20, selected monthly and saw the new estimate in production | Estimate verified for that path. Actual delivery remains untested. |

If the shopper saw the confirmed new version and reached setup without the promised estimate, mark that step **Still broken**. If they stopped at the email link, mark setup **Untested**.

## Read the evidence through MCP

1. Call `list_sites` and match the environment. Ask if the site is ambiguous. Use `list_runs` and `list_reports` to match the visit and its start time.
2. Open `get_report` and use the same check reference with `get_journey_assessment`. Pair the action with the next capture. A screenshot alone may tell you where someone landed without telling you how they got there.
3. If there is no matching visit, stop with a concrete answer such as “Untested. The only production visit since release ended at pricing. I need a shopper that can open the setup email.” If access is missing, ask for the correct connection.

[Tool reference](https://www.drcanary.com/mcp/tools/) · [Agent instructions](https://www.drcanary.com/mcp/independent-verification.md)

## Choose the next check

| What happened | What to do next |
| --- | --- |
| An eligible finding has a fix | [Preview a focused guest recheck](https://www.drcanary.com/mcp/verify-a-fix/). Show the preview and wait for explicit approval before requesting the visit. |
| The clue is in journey notes, or the fix spans setup and email | [Review the saved shopper](https://www.drcanary.com/mcp/check-your-work/) with `list_assignments`. Propose the whole journey with a clear stopping point. |
| The same question matters after a redesign | Review the monitoring schedule. Keep the customer goal and access current. Dr. Canary navigates the current site and records each visit. |
| Consent behavior changed | [Compare requests and storage](https://www.drcanary.com/capabilities/consent-testing/) before a choice, after rejection, acceptance and withdrawal, and on return. Give the reviewer observations for their compliance review. |

Monitoring checks may submit test inquiries and use allowance. Confirm the site, shopper, permitted actions, stopping point and cost before execution. A queued check proves only that a request was made. Follow the run to its published report before calling a fix verified.

## Give your agent a standing rule

```text
When asked to verify a release, separate local tests from live evidence.
If Dr. Canary is connected, read the matching report and journey. Check
environment, goal, visit start time and visible release evidence. Flag
uncertain release attribution. Link the last verified step and first gap.
Mark missing evidence Untested. Never start a visit, submit an inquiry
or change a shopper or schedule without explicit approval for that action.
```
