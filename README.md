# JSONL examples and printable mazes · 拾趣集实践教程

Try an exercise in your browser or reproduce it locally with Node.js. All data is synthetic. The links below open my own tools with fixed examples.

| Practice · 练习 | English | 中文 |
| --- | --- | --- |
| Keep the first event per order · 按嵌套字段去重 | [Try five orders](https://jsonl.sevru.com/dedupe/?utm_source=github#orders) | [载入 5 条订单](https://jsonl.sevru.com/zh/dedupe/?utm_source=github#orders) |
| Repair three JSON Lines errors · 逐行排错 | [Check ten records](https://jsonl.sevru.com/jsonl-validator/?utm_source=github#route) | [载入 10 行路径](https://jsonl.sevru.com/zh/jsonl-validator/?utm_source=github#route) |
| Solve a 6×6 maze · 逐步提示 | [Try the first maze](https://maze.sevru.com/en/mazes/preschool?utm_source=github) | [试走第一题](https://maze.sevru.com/zh/mazes/preschool?utm_source=github) |

## [Five easy printable mazes · 五道入门迷宫](easy-mazes/)

Download the A4 worksheets and answer keys. A short script reads the two SVG previews and checks the shortest routes in 12 and 13 moves.

下载练习纸和答案，或用脚本验证两张预览题的最短路线。无需安装第三方库。

## [JSONL deduplication by nested key · 按订单号去重](orders.jsonl)

Run the first exercise with the field set to **order.id**. Rows 1, 2, 4 and 5 survive. The first A wins even though the later event contains the payment. Now clear the field and run again. All five lines are distinct. Which rule would you use for a payment history?

第一遍按订单号去重会丢掉 A 的付款状态。第二遍清空字段，按整行比较，五条都保留。若要排除消息重发，应使用稳定的事件编号，不能把订单号当作每次操作的唯一编号。


## [Printable maze + JSONL debugging lab · 迷宫打印与数据排错](maze-lab/)

下载题目和答案，把 54 步路线还原成坐标，再找出十行记录中的三处错误。附中英文说明和 Node.js 校验脚本。

## 教程与讨论

- [按订单号去重 JSONL，为什么会把付款状态丢掉？](https://github.com/tomkluas/sevru-examples/discussions/1)
- [迷宫走通就够了吗？用三张小地图验证最短路径](https://github.com/tomkluas/sevru-examples/discussions/2)

## 本地复现

安装 Node.js 22 或更新版本，下载并解压仓库，在含有 demo.mjs 和 orders.jsonl 的目录运行以下命令，无需安装依赖。

```sh
node demo.mjs
```

预期保留序号 1、2、4、5，迷宫最短距离为 8。脚本也检查了捷径与无解场景。如果修改输入，记得根据手算结果调整对应断言。

## 在线对照

- [JSONL 指定字段去重](https://jsonl.sevru.com/zh/dedupe/) · 使用 order.id 比较样例。
- [迷宫生成器](https://maze.sevru.com/zh/generator) · 生成新题，在纸上尝试逐层搜索。

[拾趣集](https://www.sevru.com/) · [tomkluas](https://github.com/tomkluas)
