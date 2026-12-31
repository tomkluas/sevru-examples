# One maze, two experiments · 迷宫与 JSONL 实验

[Printable puzzle / 打印题目](puzzle.png) · [Answer key / 查看答案](solution.png) · [Route / 路径数据](route.jsonl) · [Broken sample / 故障样本](broken.jsonl)

## Can you trace the route in 54 moves?

Print the [15 × 17 puzzle](puzzle.png) at fit-to-page size. Move one square at a time, horizontally or vertically. Count **moves**, starting at zero in the top-left cell. The correct route visits 55 cells, including the start. Check your turns against the [orange line](solution.png).

For a second round, [generate a fresh worksheet](https://maze.sevru.com/en/mazes). Compare how many wrong turns you made before you reached the exit. The answer key above applies only to the puzzle in this folder.

打印题目时选择适应纸张。起点记为第 0 步，每次上下左右走一格，沿正确路线到终点共走 54 步。对照答案找出第一次走错的位置。想自己出题，可以用[迷宫生成器](https://maze.sevru.com/zh/generator)更换算法和网格大小。

## Find three damaged lines

[Load the ten lines directly in the validator](https://jsonl.sevru.com/jsonl-validator/?utm_source=github#route) and click Validate. To reproduce locally, download the raw [broken.jsonl](broken.jsonl) file. Keep its blank line intact. Open it in the [JSONL validator](https://jsonl.sevru.com/jsonl-validator/) or run the local check below. The sample was derived from the first ten positions in [route.jsonl](route.jsonl). Coordinates are zero-based. X grows to the right and Y grows downwards.

| Line | Fault | Repair |
| --- | --- | --- |
| 3 | Empty record | Restore step 2 from the complete file |
| 6 | Trailing comma | Remove the comma before the closing brace |
| 9 | Unquoted key | Put double quotes around x |

[直接载入故障样本](https://jsonl.sevru.com/zh/jsonl-validator/?utm_source=github#route)并点击校验，先记录第 3、6、9 行的错误，再逐条修复。第 3 行如果直接删除，语法校验也能通过，但第 1 步之后会跳到第 3 步。对照完整路径补回缺失的记录，再检查步号和坐标。更多示例见[空行与尾逗号排查](https://jsonl.sevru.com/zh/jsonl-errors/)。

### Local check / 本地验证

Run `node check.mjs` from this directory with Node.js 22 or newer. The test checks the expected syntax errors, sequence numbers, endpoints, unique cells and movement distances. It does not read walls from the image. Use the illustrated answer to check those.

![Sevru worksheet with entrance in the top left and exit in the bottom right](puzzle.png)
