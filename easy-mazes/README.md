# Five printable mazes with answers · 五道入门迷宫和答案

Print only the puzzle pages first. Start at green, finish at red and move one square at a time. A turn in place does not count as a move. If a child gets stuck, reveal just the next step on the first puzzle of either set.

| Set · 练习 | Print · 打印 | Hints · 第一道题逐步提示 |
| --- | --- | --- |
| [Four preschool mazes · 4 道 6×6 迷宫](preschool.pdf) | Puzzles 1–4, answers 5–8 · 前四页为题目 | [English](https://maze.sevru.com/en/mazes/preschool?utm_source=github) · [中文](https://maze.sevru.com/zh/mazes/preschool?utm_source=github) |
| [One 7×7 maze · 1 道儿童迷宫](kids.pdf) | Puzzle 1, answer 2 · 第一页为题目 | [English](https://maze.sevru.com/en/mazes/kids?utm_source=github) · [中文](https://maze.sevru.com/zh/mazes/kids?utm_source=github) |

先只打印题目。请孩子从绿点开始，走到分岔口时先说出下一步想往哪里走，再试一试。卡住时在屏幕上逐步展示路线。走到相邻格才算一步，原地转身不计步数。

![First preschool puzzle](preschool.svg)

## Check the shortest route · 用程序核对最短路

Run the following from the repository root with Node.js 22 or later. No packages or network connection are required.

```sh
node easy-mazes/solve.mjs
```

The script reads the walls of the two included SVG previews. Each cell is 20 units wide. A move from (10,10) to (10,30) crosses (10,20), so the program checks for a wall at that midpoint. It searches one step farther at a time until it reaches the red dot.

程序只读取两张预览图，按距离从近到远搜索。比如从 (10,10) 到 (10,30)，先检查中点 (10,20) 是否有墙。第一次抵达终点时，得到的就是最短步数。下面的答案只对应两份 PDF 各自的第一题。

<details><summary>Answer key · 方向序列</summary>

U ↑ · D ↓ · L ← · R →

- 6×6 · 12 moves · DRDDDRURURUR
- 7×7 · 13 moves · DDDRURURURRRD

</details>
