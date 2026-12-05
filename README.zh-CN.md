# three-infinite-grid

![alt text](image.png)

[English](README.md) | [中文](README.zh-CN.md)

> 一个基于 three.js 的无限网格辅助对象。

在 `y = 0` 平面上以屏幕空间方式渲染的无限网格，支持次线 / 主线 / 坐标轴三级、抗锯齿、抗摩尔纹淡出、DPI 自适应线宽。

## 目录

- [three-infinite-grid](#three-infinite-grid)
  - [目录](#目录)
  - [安装](#安装)
  - [使用](#使用)
  - [API](#api)
  - [License](#license)

## 安装

```bash
npm install three three-infinite-grid
```

依赖 `three >= 0.180.0`。

## 使用

```js
import * as THREE from 'three';
import { InfiniteGrid } from 'three-infinite-grid';

const grid = new InfiniteGrid({
  minorLineColor: '#888888',
  majorLineColor: '#bbbbbb',
  minorGridSize: [1, 1],
  majorGridDivisions: [5, 5]
});

scene.add(grid);
```

所有属性均可在运行时修改：

```js
grid.minorLineColor = '#ff0000';
grid.fadeStart = 0.5;
```

## API

`new InfiniteGrid(options)` —— 所有选项均为可选。

| 选项                  | 类型               | 默认值      | 说明                          |
| --------------------- | ------------------ | ----------- | ----------------------------- |
| `minorLineColor`      | `string`           | `'#888888'` | 次线颜色                      |
| `majorLineColor`      | `string`           | `'#bbbbbb'` | 主线颜色                      |
| `minorLineBackColor`  | `string`           | `'#97baa4'` | 从下方（背面）看时次线的颜色  |
| `majorLineBackColor`  | `string`           | `'#91d4c2'` | 从下方（背面）看时主线的颜色  |
| `horizontalAxisColor` | `string`           | `'#4466ff'` | X 轴颜色                      |
| `verticalAxisColor`   | `string`           | `'#ff4466'` | Z 轴颜色                      |
| `minorLineWidth`      | `number`           | `1.0`       | 次线宽（CSS 像素）            |
| `majorLineWidth`      | `number`           | `2.0`       | 主线宽（CSS 像素）            |
| `axisLineWidth`       | `number`           | `2.0`       | 坐标轴线宽（CSS 像素）        |
| `minorGridSize`       | `[number, number]` | `[1, 1]`    | 次线单元大小（世界单位），X/Z |
| `majorGridDivisions`  | `[number, number]` | `[5, 5]`    | 每条主线之间的次线单元数，X/Z |
| `fadeStart`           | `number`           | `0.8`       | 淡出开始比例（0~1）           |
| `minGridPixel`        | `number`           | `2.0`       | 抗摩尔纹淡出阈值（像素）      |

## License

MIT
