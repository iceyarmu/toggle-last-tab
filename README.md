# Toggle Last Active Tab

一个轻量的 Chrome 扩展，用快捷键在「当前标签页」和「上一个激活的标签页」之间快速切换。

## 功能

- 记录每个窗口最近的两个激活标签页
- 通过快捷键一键回到上一个标签页，再按一次回来
- 状态保存在 `chrome.storage.session`，浏览器关闭后自动清理
- 自动处理标签页被关闭的情况

## 安装

1. 克隆或下载本仓库
2. 打开 Chrome，访问 `chrome://extensions`
3. 开启右上角的「开发者模式」
4. 点击「加载已解压的扩展程序」，选择本项目目录

## 快捷键

| 平台 | 默认快捷键 |
| --- | --- |
| macOS | `Command + Shift + E` |
| Windows / Linux | `Alt + Shift + E` |

可在 `chrome://extensions/shortcuts` 自定义。

## 项目结构

```
.
├── manifest.json       # 扩展清单（Manifest V3）
└── service_worker.js   # 后台 Service Worker，监听标签切换与快捷键
```

## 许可证

MIT
