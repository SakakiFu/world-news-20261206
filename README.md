# The World in One Image — 6 December 2026

> One image that sums up the world's news of Sunday 6 December 2026.

Live demo: https://SakakiFu.github.io/world-news-20261206/

![News image](image.png)

Built for the [make.fun bounty](https://make.fun/bounty/news-image-20261206).

[![make.fun bounty](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/SakakiFu/world-news-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/SakakiFu/world-news-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

## The image

19 stories from 6 December 2026 (8 first reported that day; the rest the strongest 5 December news, flagged honestly on the image's date-check strip). Lead: the US investigates whether its own fire downed an F-16 near Iran. Also inside: five tankers ablaze in the Strait of Hormuz, the Gambia election count, Zaporizhzhia back on the grid, Australia's 43°C heatwave, Bitcoin below $42,000, and more.

`main.ts` is a self-contained Node entrypoint: it reads `entry.png` from its own directory, validates it (PNG, 1024×1024, ≤1 MiB), and copies it to `$MAKEFUN_OUTPUT_DIR`. It runs offline with the standard library only.
