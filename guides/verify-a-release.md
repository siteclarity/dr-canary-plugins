# How do I independently verify what you just built?

Ask the agent that made the change to bring back evidence from a separate visitor. Start with one thing a customer needs to finish. Decide what would count as proof before looking at the result.

For example, a signup form can accept an email address even if the verification link sends customers back to the homepage. A useful check follows that link, saves a first project and opens it again.

## Paste this into your coding conversation

Replace the three bracketed fields. If you have no connected site, [try the local pricing exercise](../examples/pricing/README.md) first.

```text
We released [change] to [site] at [date, time and time zone].
Use Dr. Canary to independently verify the following customer task.
A new visitor should be able to sign up, open the verification email,
save a first project and see it again after reloading.

Use existing evidence only. Match the site and the visit start time to
the release. Read the journey even if the findings list is empty.
For each step, say Verified, Still broken or Untested. Link the screen
or message that supports each conclusion. State the first gap.

If a new visit would help, propose its exact scope, side effects and
allowance use. Wait for my approval. Do not change settings or run a check.
```

Connect an assistant with [Codex](https://www.drcanary.com/mcp/codex/), [Claude Code](https://www.drcanary.com/mcp/claude-code/), [Claude](https://www.drcanary.com/mcp/claude/) or [ChatGPT](https://www.drcanary.com/mcp/chatgpt/). Reading private reports requires access to the connected site.

## What a useful answer looks like

Suppose the release went live at 14:00 UTC. A report published at 14:05 covers a visit that started at 13:55. Set it aside. A second visit began at 14:10. Here is an illustrative reading of that second visit.

| Customer step | Verdict | What the visitor saw |
| --- | --- | --- |
| Submit signup | Verified | The site asked the visitor to check their inbox. |
| Receive verification email | Verified | A message arrived with a verification link. |
| Open the project workspace | Still broken | The link opened the homepage. The visitor had to sign in again. |
| Save and reopen the project | Untested | The visitor never reached the editor. |

A real answer should link to the matching report and its available captures. A screenshot of the homepage alone cannot prove which link the visitor clicked. Ask for the action that led there.

## Choose the next check

| Situation | Ask your agent to do this |
| --- | --- |
| The report contains an eligible finding | [Preview a guest recheck](https://www.drcanary.com/mcp/verify-a-fix/) of the step that failed. Compare the same action before and after the fix. |
| The change spans email, login and the editor | [Check the whole journey](https://www.drcanary.com/mcp/check-your-work/) with a shopper that can reach the final save. A guest visit alone may miss it. |
| The same problem could return | Review the saved shopper and its schedule. Propose a recurring visit with the same goal. Get approval before changing anything. |
| The change affects consent | [Compare requests and storage](https://www.drcanary.com/capabilities/consent-testing/) before a choice, after rejection, acceptance and withdrawal, and on return. Report observed behavior. Leave legal conclusions to the reviewer. |

Monitoring supports scheduled visits and eligible rechecks. A check may consume an allowance or send test inquiries. Confirm the site, shopper, permitted actions and stopping point first. A queued request only establishes that a check was requested.

## Give your agent a standing rule

Copy the following into your project instructions if it fits your release process.

```text
When asked to verify a live customer-facing change, state the customer goal
and release time. Keep local test results separate from live evidence.
If Dr. Canary is connected, look for a matching visit after release.
Report the last verified step and the first failure or gap. If evidence is
missing, say Untested. Never start a visit, submit an inquiry or change a
shopper without explicit approval for that action.
```

For exact MCP calls, see the [agent instructions](https://www.drcanary.com/mcp/independent-verification.md) and [tool reference](https://www.drcanary.com/mcp/tools/). For the worked pricing example, see [Playwright and Dr. Canary](../examples/pricing/README.md).
