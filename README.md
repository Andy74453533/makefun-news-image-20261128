# The World Today — 28 November 2026

[![make.fun · news-image-20261128](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![rank](https://make.fun/badge/news-image-20261128/Andy74453533/makefun-news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)
[![reward](https://make.fun/badge/news-image-20261128/Andy74453533/makefun-news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261128)

Entry for the [make.fun bounty "Sum up 28 November's world news in one image"](https://make.fun/bounty/news-image-20261128) — a $100 prize pool shared by the top 50 entries.

## The image

One editorial front-page poster that sums up Saturday 28 November 2026 in five
real, reported stories, with the date named in the image:

- **School blast in Afghanistan** — an explosion beside a middle school in
  Asadabad, Kunar province, killed several students and injured around 100.
- **Record drone night over Ukraine** — Russia said it shot down 1,246
  Ukrainian drones overnight, a record claim, while nine civilians were
  killed across Ukraine.
- **Taiwan votes as China jets fly** — Taiwan held local elections across 22
  cities and counties, with a referendum on nuclear power, as China sent 33
  warplanes and eight warships around the island.
- **Victoria votes out 12-year government** — Australia's conservatives won a
  landslide in Victoria's state election, ending 12 years of Labor rule.
- **Black Friday: record $13.1 billion online** — US online spending rose 11%
  to $13.1 billion on Black Friday, a new high.
- Footer: Saudi air defences intercepted a missile aimed at Riyadh; Germany
  passed a record €556 billion budget; a Kenyan cult leader was found guilty
  over the deaths of 123 followers.

## How it runs

`main.ts` (Node 22, standard library only) copies `entry.png` to the output
directory and checks it is a whole PNG within the limits (≤ 1 MiB,
≤ 1024×1024):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Output: `out/entry.png` — 1024×1024 PNG, 396,594 bytes.

## License

MIT — see [LICENSE](LICENSE).
