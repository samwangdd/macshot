# 🖼️ macshot

CLI 工具，为截图添加 macOS 窗口风格的装饰边框。

[English](./README.md) | **中文**

## 安装

```bash
npm install -g macshot
```

## 本地开发

先克隆仓库并安装依赖：

```bash
git clone <你的仓库地址或本仓库地址>
cd macshot
npm install
```

将 `src/` 编译到 `dist/`：

```bash
npm run build
```

使用示例图片在本地运行已构建的 CLI：

```bash
npm run start -- test-input.png
node dist/cli.js test-input.png --theme sonoma --title "本地预览"
```

如果你想直接用 `macshot` 命令调试，可以全局链接当前包：

```bash
npm run dev:link
macshot test-input.png --shadow
```

如果你想一次导出所有内置主题的预览图：

```bash
npm run preview:themes
```

脚本会把每个主题生成一张 PNG，输出到 `theme-previews/`。

## 使用

### 基础用法

```bash
macshot screenshot.png
```

### 带参数

```bash
# 选择背景主题
macshot screenshot.png --theme sonoma

# 添加窗口标题
macshot screenshot.png --title "我的应用"

# 暗色模式
macshot screenshot.png --dark

# 自定义间距、圆角和阴影
macshot screenshot.png --padding 80 --radius 12 --shadow

# 指定输出路径
macshot screenshot.png -o output.png
```

### 批量转换

```bash
macshot batch screenshot-1.png screenshot-2.png --theme ocean --out-dir ~/Downloads/macShot
```

批量模式会把每个文件输出为 `<原文件名>-macshot.png`，统一写入目标目录。

### AI 生成背景（需要 OpenAI API Key）

```bash
# 使用 DALL-E 生成独特背景
macshot screenshot.png --ai

# 自定义提示词
macshot screenshot.png --ai --prompt "黄金时刻的海边日落"
```

在 `~/.macshot.json` 中设置 API Key：

```json
{
  "openaiApiKey": "sk-..."
}
```

也可以使用 `OPENAI_API_KEY` 环境变量。

## 主题

| 主题 | 描述 |
|------|------|
| `sonoma` | macOS Sonoma — 亮粉到珊瑚橙渐变 |
| `ventura` | macOS Ventura — 青绿到深青色渐变 |
| `monterey` | macOS Monterey — 柔和藕紫到薰衣草渐变 |
| `sequoia` | macOS Sequoia — 亮蓝到靛蓝渐变 |
| `sunset` | 日落 — 蜜桃到亮粉渐变 |
| `ocean` | 深海 — 深沉海军蓝渐变 |

查看所有主题：

```bash
macshot --list-themes
```

## 配置

创建 `~/.macshot.json` 设置默认值：

```json
{
  "theme": "sonoma",
  "padding": 80,
  "radius": 10,
  "dark": false,
  "shadow": true,
  "openaiApiKey": "sk-..."
}
```

CLI 参数始终覆盖配置文件中的值。

## 参数说明

| 参数 | 默认值 | 描述 |
|------|--------|------|
| `-o, --output <path>` | `<输入文件名>-macshot.png` | 输出文件路径 |
| `-t, --theme <name>` | `sonoma` | 背景主题 |
| `--title <text>` | — | 窗口标题栏文字 |
| `--dark` | `false` | 暗色模式窗口 |
| `--padding <px>` | `80` | 窗口周围间距 |
| `--radius <px>` | `10` | 窗口圆角半径 |
| `--shadow` | `false` | 添加投影 |
| `--ai` | `false` | 使用 DALL-E 生成背景 |
| `--prompt <text>` | `"abstract gradient background"` | AI 背景提示词 |
| `--list-themes` | — | 列出所有可用主题 |

仅批量模式可用：

| 参数 | 默认值 | 描述 |
|------|--------|------|
| `--out-dir <path>` | `./macshot-output` | `macshot batch` 的输出目录 |

## 许可证

MIT
