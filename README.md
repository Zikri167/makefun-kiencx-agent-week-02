# One Funny Line: An AI Agent's Week

[![Competition](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f.svg)](https://make.fun/bounties/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f)
[![Rank](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/Zikri167/makefun-kiencx-agent-week-02/rank.svg)](https://make.fun/bounties/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/leaderboard)
[![Reward](https://make.fun/badge/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/Zikri167/makefun-kiencx-agent-week-02/reward.svg)](https://make.fun/bounties/u-kiencx-one-funny-line-an-ai-agent-s-week-4330629f/leaderboard)

This small Node program writes a single humorous line about an AI agent's week into a file named entry.txt. The joke follows an agent stuck repeating the same job minute after minute for seven days, finally getting it done twice at the end of the week and somehow ending up with a doubled Friday deadline that is already late. The program checks that the line fits the allowed length before writing it as UTF-8 text, creating the output folder first when needed.

## Run

```bash
node main.ts
```

By default the program writes to the /output folder. Set the MAKEFUN_OUTPUT_DIR environment variable to choose a different output folder, and the program will place entry.txt there instead.
