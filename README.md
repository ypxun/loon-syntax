# Loon Configuration Language Support - VS Code 插件

为 Loon 配置文件提供语法高亮、代码片段和格式化的 VS Code 插件。

## ✨ 功能特性

- **语法高亮** - 为 Loon 配置文件提供完整的语法高亮支持
- **代码片段** - 快速插入常用配置模板
- **自动格式化** - 对齐配置项中的等号，保持代码整洁
- **智能提示** - 支持括号匹配和自动补全
- **节识别** - 自动识别 `[General]`、`[Proxy]`、`[Rule]` 等配置节

## 🚀 安装方法

### 从 VSIX 文件安装

1. 打包插件：
```bash
vsce package
```

2. 安装生成的 `.vsix` 文件：
```bash
code --install-extension loon-syntax-0.0.1.vsix
```

### 从源码安装（开发模式）

1. 克隆仓库：
```bash
git clone https://github.com/your-username/loon-syntax.git
cd loon-syntax
```

2. 安装依赖：
```bash
npm install
```

3. 在 VS Code 中调试：
   - 按 `F5` 启动调试模式
   - 在新窗口中打开 Loon 配置文件测试功能

## 📖 使用方法

### 语法高亮

插件会自动识别以下文件扩展名：
- `.conf`
- `.lcf`

### 代码格式化

使用以下方式格式化 Loon 配置文件：

- **快捷键**: `Shift + Alt + F` (Windows) 或 `Shift + Option + F` (Mac)
- **右键菜单**: 选择 "格式化文档"
- **命令面板**: `Ctrl+Shift+P` 输入 "Format Document"

格式化功能会自动对齐配置项中的等号：
```ini
# 格式化前
dns-server = system,119.29.29.29,223.5.5.5
allow-udp-proxy = false
test-timeout=3

# 格式化后
dns-server     = system,119.29.29.29,223.5.5.5
allow-udp-proxy = false
test-timeout    = 3
```

### 代码片段

输入以下前缀快速插入代码片段：

- `general` - 插入 General 节基础配置
- `proxy` - 插入代理配置模板
- `rule` - 插入规则配置模板

## 🛠️ 支持的配置节

- `[General]` - 通用配置
- `[Proxy]` - 代理服务器配置
- `[Remote Proxy]` - 远程订阅配置
- `[Remote Filter]` - 节点筛选配置
- `[Proxy Group]` - 策略组配置
- `[Rule]` - 规则配置
- `[Remote Rule]` - 远程规则订阅
- `[Rewrite]` - 重写配置
- `[Remote Rewrite]` - 远程重写订阅
- `[Host]` - 主机配置
- `[Script]` - 脚本配置
- `[Remote Script]` - 远程脚本订阅
- `[Plugin]` - 插件配置
- `[MITM]` - 中间人攻击配置

## 📋 支持的代理类型

- Shadowsocks (`ss1 = Shadowsocks,...`)
- ShadowsocksR (`ssr1 = ShadowsocksR,...`)
- HTTP/HTTPS 代理 (`http1 = http,...`)
- VMESS (`vmess1 = vmess,...`)
- VLESS (`vless1 = VLESS,...`)
- Trojan (`trojan1 = trojan,...`)

## 🔧 开发

### 项目结构
```
loon-syntax/
├── package.json              # 插件清单
├── extension.js              # 格式化功能实现
├── syntaxes/
│   └── loon.tmLanguage.json  # 语法高亮规则
├── language-configuration.json # 语言配置
├── snippets/
│   └── loon.json            # 代码片段定义
└── README.md
```

### 构建插件
```bash
# 安装依赖
npm install

# 打包插件
vsce package

# 使用跳过仓库检查（如果未设置repository字段）
vsce package --allow-missing-repository
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

1. Fork 本仓库
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 🙏 致谢

感谢 Loon 项目提供的配置规范参考。

---

**注意**: 本插件是社区开发项目，与 Loon 官方无直接关联。