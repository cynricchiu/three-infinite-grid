# three-infinite-grid

![alt text](image.png)

[English](README.md) | [中文](README.zh-CN.md)

> An infinite grid helper for three.js.

A screen-space rendered infinite grid on the `y = 0` plane, with minor / major / axis line levels, anti-aliasing, anti-moiré fading, and DPI-aware line widths.

## Table of Contents

- [three-infinite-grid](#three-infinite-grid)
  - [Table of Contents](#table-of-contents)
  - [Install](#install)
  - [Usage](#usage)
  - [API](#api)
  - [License](#license)

## Install

```bash
npm install three three-infinite-grid
```

Requires `three >= 0.180.0`.

## Usage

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

All properties are mutable at runtime:

```js
grid.minorLineColor = '#ff0000';
grid.fadeStart = 0.5;
```

## API

`new InfiniteGrid(options)` — all options are optional.

| Option                | Type               | Default     | Description                             |
| --------------------- | ------------------ | ----------- | --------------------------------------- |
| `minorLineColor`      | `string`           | `'#888888'` | Minor line color                        |
| `majorLineColor`      | `string`           | `'#bbbbbb'` | Major line color                        |
| `minorLineBackColor`  | `string`           | `'#4e69e1'` | Minor line color from below (back face) |
| `majorLineBackColor`  | `string`           | `'#1E90FF'` | Major line color from below (back face) |
| `horizontalAxisColor` | `string`           | `'#4466ff'` | X axis color                            |
| `verticalAxisColor`   | `string`           | `'#ff4466'` | Z axis color                            |
| `minorLineWidth`      | `number`           | `1.0`       | Minor line width (CSS px)               |
| `majorLineWidth`      | `number`           | `2.0`       | Major line width (CSS px)               |
| `axisLineWidth`       | `number`           | `2.0`       | Axis line width (CSS px)                |
| `minorGridSize`       | `[number, number]` | `[1, 1]`    | Minor cell size (world units), X/Z      |
| `majorGridDivisions`  | `[number, number]` | `[5, 5]`    | Minor cells per major cell, X/Z         |
| `fadeStart`           | `number`           | `0.8`       | Fade start fraction (0~1)               |
| `minGridPixel`        | `number`           | `2.0`       | Anti-moiré fade threshold (px)          |

## License

MIT
