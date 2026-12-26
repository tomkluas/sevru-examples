# 拾趣集 · 迷宫与数据处理实验

用五笔模拟事件和三张小地图，验证数据去重和最短路径。这里仅提供独立教学样例，不包含线上工具源码。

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
