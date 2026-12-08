[![make.fun](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![rank](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/meviusorg5799/coding-agents-fix-line/rank.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)
[![reward](https://make.fun/badge/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b/meviusorg5799/coding-agents-fix-line/reward.svg)](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b)

# One Sentence That Fixes Coding Agents

Entry for the [make.fun bounty "One Sentence That Fixes Coding Agents"](https://make.fun/bounty/u-makoyo-del-one-sentence-that-fixes-coding-agents-e8b0140b).

`main.ts` (Node 22, stdlib only) writes a single system-prompt line to `/output/entry.txt`. The line targets the broken verification loop — an agent claiming a fix it never actually tested — and forces the agent to run the exact failing test and quote its output before declaring the work done. Paste-ready for a system prompt or `CLAUDE.md`, unchanged.

Run: `MAKEFUN_OUTPUT_DIR=out node main.ts`
