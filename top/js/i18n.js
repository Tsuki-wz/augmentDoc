/**
 * i18n for Tiny Buddy API docs (https://doc.augmentproxy.com)
 * English is the default display language; Chinese is restored from the
 * original DOM text snapshot, so no separate Chinese dictionary is needed.
 * Keys are the exact original Chinese text (trimmed).
 * Persists the choice in localStorage("tb-doc-lang") and syncs <html lang>.
 */
(function () {
    'use strict';

    var LANG_KEY = 'tb-doc-lang';
    var CJK = /[\u3400-\u9fff]/;
    var SKIP = 'script,style,pre,code,textarea,noscript';

    var EN = {
    "QQ群二维码": "QQ group QR code",
    "Node.js 官网": "Node.js official website",
    "Node.js 下载": "Downloading Node.js",
    "Node.js 安装": "Installing Node.js",
    "验证 Node.js 安装": "Verifying the Node.js installation",
    "Git 下载": "Downloading Git",
    "Git 安装": "Installing Git",
    "Git 安装完成": "Git installation complete",
    "npm 安装 Claude Code": "Installing Claude Code with npm",
    "Windows 环境变量配置": "Configuring Windows environment variables",
    "启动 Claude Code": "Launch Claude Code",
    "Claude Code 运行": "Claude Code running",
    "选择模型": "Choose a model",
    "打开终端": "Open the terminal",
    "安装 Claude Code": "Install Claude Code",
    "macOS 环境变量配置": "Configuring macOS environment variables",
    "Linux 终端": "Linux terminal",
    "环境变量配置": "Configuring environment variables",
    "添加提供商截图": "Add-provider screenshot",
    "Claude Code插件选项截图": "Claude Code plugin option screenshot",
    "启用配置截图": "Enable-configuration screenshot",
    "连接API截图1": "Connect API screenshot 1",
    "连接API截图2": "Connect API screenshot 2",
    "CC Switch 设置 - 应用到 Claude Code 插件": "CC Switch settings - apply to Claude Code plugin",
    "在 ~/.claude/config.json 中设置 primaryApiKey": "Set primaryApiKey in ~/.claude/config.json",
    "在 VS Code 设置中勾选 Claude Code: Disable Login Prompt": "Tick Claude Code: Disable Login Prompt in VS Code settings",
    ".claude.json 文件位置": "Location of the .claude.json file",
    "AI 编程工具安装教程": "AI Coding Tools Installation Guide",
    "售后技术支持 QQ群：1127268168": "After-sales support QQ group: 1127268168",
    "点击放大": "Click to enlarge",
    "不知道选哪个？30 秒帮你决定": "Not sure which to choose? Decide in 30 seconds",
    "我是程序员，想用 AI 写代码": "I'm a programmer and want AI to write code",
    "→ 推荐 Claude Code": "→ Recommended: Claude Code",
    "我想要一个全能 AI 助手": "I want an all-purpose AI assistant",
    "→ 推荐 OpenClawd": "→ Recommended: OpenClawd",
    "我想图形化管理多个 API": "I want a GUI to manage multiple APIs",
    "→ 推荐 CC-Switch": "→ Recommended: CC-Switch",
    "我用 VS Code / Cursor": "I use VS Code / Cursor",
    "→ 推荐 VS Code / Cursor": "→ Recommended: VS Code / Cursor",
    "安装 Node.js 环境": "Install the Node.js environment",
    "Claude Code 需要 Node.js 环境才能运行。请按照以下步骤安装 Node.js：": "Claude Code requires Node.js to run. Install Node.js following these steps:",
    "下载 Node.js": "Download Node.js",
    "打开浏览器访问": "Open your browser and visit",
    "，点击": ", then click the",
    "版本进行下载。": "release to download.",
    "安装 Node.js": "Install Node.js",
    "下载完成后双击": "When the download completes, double-click the",
    "文件，按照安装向导完成安装。": "file and follow the installation wizard.",
    "验证安装": "Verify the installation",
    "打开 PowerShell，运行以下命令验证安装是否成功：": "Open PowerShell and run the following command to verify the installation:",
    "✅ 验证成功：": "✅ Verification succeeded:",
    "如果显示版本号（如 v22.x.x），说明 Node.js 安装成功！": "If a version number is shown (e.g. v22.x.x), Node.js was installed successfully!",
    "注意事项：": "Notes:",
    "建议使用 PowerShell 而不是 CMD": "Use PowerShell instead of CMD",
    "如果遇到权限问题，尝试以管理员身份运行": "If you run into permission issues, try running as administrator",
    "某些杀毒软件可能会误报，请添加信任": "Some antivirus software may report false positives; add it to the trust list",
    "安装 Git Bash": "Install Git Bash",
    "Windows 环境下需要使用 Git Bash 安装 Claude Code。安装完成后，环境变量设置和使用仍在 PowerShell 或 CMD 中。": "On Windows, Claude Code must be installed with Git Bash. Environment variables are still set and used in PowerShell or CMD.",
    "下载 Git": "Download Git",
    "访问": "Visit",
    "下载 Git for Windows。": "to download Git for Windows.",
    "安装 Git": "Install Git",
    "下载完成后运行安装程序，按照默认设置完成安装即可。": "After downloading, run the installer and just keep the default settings.",
    "打开 PowerShell，运行以下命令安装 Claude Code：": "Open PowerShell and run the following command to install Claude Code:",
    "如果安装过程中提示需要将": "If the install prompts you to add",
    "加入 PATH，请运行：": "to PATH, run:",
    "如果显示版本号，说明 Claude Code 安装成功！": "If a version number is shown, Claude Code was installed successfully!",
    "获取 API Key": "Get an API Key",
    "在设置环境变量之前，你需要先获取一个 API Key。这是连接中转服务的\"通行证\"。": "Before setting environment variables, you need an API Key — the \"passport\" for connecting to the relay service.",
    "1. 打开浏览器访问 api.augmentproxy.top": "1. Open your browser and visit api.augmentproxy.top",
    "📸 截图占位：api.augmentproxy.top 首页": "📸 Screenshot placeholder: api.augmentproxy.top homepage",
    "2. 点击\"注册\"创建账号": "2. Click \"Sign up\" to create an account",
    "如果还没有账号，点击页面上的\"注册\"按钮创建一个新账号。": "If you don't have an account yet, click the \"Sign up\" button on the page to create one.",
    "📸 截图占位：注册页面": "📸 Screenshot placeholder: sign-up page",
    "3. 登录后，在左侧菜单找到\"令牌\"": "3. After logging in, find \"Tokens\" in the left menu",
    "登录成功后，在左侧导航菜单中找到并点击\"令牌\"选项。": "After logging in, find and click \"Tokens\" in the left navigation menu.",
    "📸 截图占位：左侧菜单 - 令牌入口": "📸 Screenshot placeholder: left menu - Tokens entry",
    "4. 点击\"添加新的令牌\"，填写名称，点击提交": "4. Click \"Add new token\", enter a name, and submit",
    "点击\"添加新的令牌\"按钮，输入一个便于识别的名称（如\"Claude Code\"），然后点击提交。": "Click \"Add new token\", enter a recognizable name (e.g. \"Claude Code\"), then submit.",
    "📸 截图占位：添加新令牌对话框": "📸 Screenshot placeholder: add-new-token dialog",
    "5. 复制生成的 API Key（以 sk- 开头）": "5. Copy the generated API Key (starts with sk-)",
    "令牌创建成功后，页面会显示一个以": "After the token is created, the page shows a key that starts with",
    "开头的密钥，点击复制按钮将其保存。": "— click the copy button to save it.",
    "📸 截图占位：复制 API Key": "📸 Screenshot placeholder: copy API Key",
    "⚠️ 重要提醒：": "⚠️ Important:",
    "API Key 只显示一次，请立即复制保存！如果丢失，需要重新创建新的令牌。": "The API Key is shown only once — copy and save it immediately! If lost, you must create a new token.",
    "设置环境变量": "Set environment variables",
    "为了让 Claude Code 连接到中转服务，需要将": "To connect Claude Code to the relay service, set",
    "设置为：": "to:",
    "方式一：一键设置": "Method 1: one-click setup",
    "推荐": "recommended",
    "运行以下命令，按提示输入上述地址和你的 API Key 即可自动完成配置：": "Run the command below and follow the prompts to enter the address above and your API Key:",
    "方式二：手动设置（点击展开）": "Method 2: manual setup (click to expand)",
    "临时设置（仅当前会话有效）": "Temporary (current session only)",
    "永久设置（推荐）": "Permanent (recommended)",
    "获取 API Key：": "Get an API Key:",
    "请参考上方第 4 步获取你的 API Key。": "See step 4 above to get your API Key.",
    "提示：": "Tip:",
    "设置永久环境变量后，需要重新打开 PowerShell 窗口才能生效。": "After setting a permanent environment variable, reopen the PowerShell window for it to take effect.",
    "✅ 验证方法：": "✅ How to verify:",
    "重新打开 PowerShell，运行": "Reopen PowerShell and run",
    "，如果输出": "; if it prints",
    "，说明环境变量设置成功！": ", the environment variable is set correctly!",
    "开始使用 Claude Code": "Start using Claude Code",
    "✅ 成功：": "✅ Success:",
    "如果看到 Claude Code 的交互界面，恭喜你已经配置成功！": "If you see the Claude Code interactive UI, congratulations — your setup works!",
    "在项目中使用": "Use it in your project",
    "在 Claude Code 中输入": "In Claude Code, enter the",
    "命令来选择不同的模型：": "command to switch between models:",
    "注意：": "Note:",
    "设置环境变量修改后，使用所有模型均调用自定义接入点。": "After the environment variable is set, all models are called through the custom endpoint.",
    "常见问题": "FAQ",
    "什么是终端/PowerShell？怎么打开？": "What is a terminal / PowerShell? How do I open it?",
    "终端（Terminal）和 PowerShell 是电脑上的命令行工具，可以通过输入文字命令来操作电脑。你可以把它想象成\"用打字代替点击\"的操作方式。": "The terminal and PowerShell are command-line tools for controlling your computer by typing commands — think of it as \"typing instead of clicking\".",
    "Windows 打开方式：": "How to open on Windows:",
    "按": "Press",
    "，选择\"Windows PowerShell\"或\"终端\"；或在开始菜单搜索\"PowerShell\"。": ", then choose \"Windows PowerShell\" or \"Terminal\"; or search \"PowerShell\" in the Start menu.",
    "macOS 打开方式：": "How to open on macOS:",
    "Cmd + 空格": "Cmd + Space",
    "，输入\"终端\"或\"Terminal\"，回车打开。": ", type \"终端\" or \"Terminal\", and press Enter.",
    "📸 截图占位：Windows 打开 PowerShell 的方式": "📸 Screenshot placeholder: opening PowerShell on Windows",
    "API Key 是什么？": "What is an API Key?",
    "API Key 就像是你的\"通行证\"或\"门禁卡\"。当你使用 Claude Code 等工具时，需要用 API Key 来证明你的身份，这样服务器才知道是你在使用服务，并从你的账户扣费。每个人的 API Key 都是唯一的，以": "An API Key is like your \"passport\" or \"access card\". Tools such as Claude Code use it to prove your identity, so the server knows who is using the service and which account to bill. Everyone's API Key is unique and starts with",
    "开头。": ".",
    "中转服务安全吗？": "Is the relay service safe?",
    "中转服务只做请求转发，不存储你的对话数据和代码内容。你的请求通过中转服务器转发到 AI 模型提供商（如 Anthropic），响应结果直接返回给你。整个过程使用 HTTPS 加密传输，确保数据安全。": "The relay only forwards requests; it does not store your conversations or code. Your requests are forwarded to AI model providers (e.g. Anthropic) and responses return directly to you. The whole process uses HTTPS encryption to keep data safe.",
    "额度用完了怎么充值？": "Used up your credits? How do I top up?",
    "，登录后在左侧菜单找到\"钱包\"或\"充值\"页面，按照提示完成充值即可。充值后额度实时到账，无需重启工具。": ", log in, open \"Wallet\" or \"Top up\" in the left menu, and follow the prompts. Credits arrive in real time; no need to restart your tools.",
    "npm install 报错 permission denied": "npm install fails with permission denied",
    "以管理员身份运行 PowerShell，或者修改 npm 全局安装路径：": "Run PowerShell as administrator, or change the npm global install path:",
    "PowerShell 脚本执行策略限制": "PowerShell script execution policy restrictions",
    "如果遇到脚本执行策略限制，以管理员身份运行：": "If scripts are blocked by the execution policy, run as administrator:",
    "环境变量设置后不生效": "Environment variable not taking effect",
    "确保使用": "Make sure you used",
    "设置永久变量": "to set a permanent variable",
    "关闭并重新打开终端窗口": "Close and reopen the terminal window",
    "验证设置：": "Verify the setting:",
    "如仍不生效，尝试注销并重新登录 Windows": "If it still doesn't take effect, sign out of Windows and sign back in",
    "首次启动跳过 settings.json 强制连接 Anthropic": "First launch: settings.json forces a connection to Anthropic",
    "在": "In the",
    "同级目录下的": ", add one line to the",
    "文件里加一行：": "file:",
    "安装 Claude Code CLI": "Install Claude Code CLI",
    "在 macOS 中打开\"终端\"应用程序。": "Open the \"Terminal\" app on macOS.",
    "在终端中运行以下命令：": "Run the following command in the terminal:",
    "如果需要将 Claude Code 添加到 PATH，可以运行：": "If Claude Code needs to be added to PATH, run:",
    "请参考上方第 2 步获取你的 API Key。": "See step 2 above to get your API Key.",
    "运行": "Run",
    "设置环境变量修改 ANTHROPIC_BASE_URL 后，使用所有模型均调用自定义接入点。": "After setting the ANTHROPIC_BASE_URL environment variable, all models are called through the custom endpoint.",
    "终端（Terminal）是 macOS 上的命令行工具。按": "The Terminal is the command-line tool on macOS. Press",
    "，输入\"终端\"或\"Terminal\"，回车即可打开。": ", type \"终端\" or \"Terminal\", and press Enter to open it.",
    "📸 截图占位：macOS 打开终端的方式": "📸 Screenshot placeholder: opening Terminal on macOS",
    "API Key 就像是你的\"通行证\"。使用 Claude Code 时需要用它来验证身份，以": "An API Key is like your \"passport\". Claude Code uses it to verify your identity; it starts with",
    "开头，每个人的都是唯一的。": "and everyone's is unique.",
    "中转服务只做请求转发，不存储你的对话数据和代码内容。整个过程使用 HTTPS 加密传输。": "The relay only forwards requests and does not store your conversations or code. The whole process uses HTTPS encryption.",
    "，登录后在左侧菜单找到\"钱包\"或\"充值\"页面完成充值即可。": ", log in, open \"Wallet\" or \"Top up\" in the left menu and top up.",
    "macOS 安全设置阻止运行": "macOS security settings block the app",
    "如果 macOS 安全设置阻止运行 Claude Code，可以尝试以下方法：": "If macOS security settings block Claude Code, try these options:",
    "打开\"系统偏好设置\" → \"安全性与隐私\"": "Open \"System Preferences\" → \"Security & Privacy\"",
    "点击\"仍要打开\"或\"允许\"": "Click \"Open Anyway\" or \"Allow\"",
    "或者在终端中运行以下命令：": "Or run the following command in the terminal:",
    "打开终端，运行以下命令安装 Claude Code：": "Open the terminal and run the following command to install Claude Code:",
    "如果遇到权限问题，可以使用 sudo：": "If you hit permission issues, use sudo:",
    "终端（Terminal）是 Linux 上的命令行工具。大多数 Linux 桌面环境可以通过": "The Terminal is the command-line tool on Linux. Most Linux desktop environments open it with the",
    "快捷键打开终端。": "shortcut.",
    "📸 截图占位：Linux 打开终端的方式": "📸 Screenshot placeholder: opening Terminal on Linux",
    "缺少依赖库": "Missing dependencies",
    "根据你的 Linux 发行版安装必要的开发工具：": "Install the required development tools for your Linux distro:",
    "环境变量不生效": "Environment variable not effective",
    "请检查以下几点：": "Check the following:",
    "确认修改了正确的配置文件（": "Confirm you edited the right config file (",
    "或": "or",
    "重新启动终端或运行": "Restart the terminal or run",
    "验证设置是否生效：": "Verify the setting took effect:",
    "关于 OpenClawd": "About OpenClawd",
    "OpenClaw 是一个强大的 AI 助理框架，支持多渠道接入（WhatsApp、Telegram、Discord 等），可以帮你处理日常任务、编程、文件管理等。": "OpenClaw is a powerful AI assistant framework with multi-channel access (WhatsApp, Telegram, Discord, etc.) that handles daily tasks, coding, file management and more.",
    "多渠道消息": "Multi-channel messaging",
    "工具调用": "Tool calling",
    "文件操作": "File operations",
    "网页浏览": "Web browsing",
    "定时任务": "Scheduled tasks",
    "插件扩展": "Plugin extensions",
    "安装 WSL2": "Install WSL2",
    "OpenClaw 在 Windows 上需要通过 WSL2 (Windows Subsystem for Linux) 运行。": "On Windows, OpenClaw needs to run inside WSL2 (Windows Subsystem for Linux).",
    "以管理员身份打开 PowerShell，执行：": "Open PowerShell as administrator and run:",
    "安装完成后重启电脑，然后打开 Ubuntu 终端设置用户名和密码。": "Reboot after the installation, then open the Ubuntu terminal to set a username and password.",
    "如果已安装 WSL2，可跳过此步骤。运行": "If WSL2 is already installed, skip this step. Run",
    "检查。": "to check.",
    "在 WSL2 Ubuntu 终端中执行：": "In the WSL2 Ubuntu terminal, run:",
    "安装 OpenClaw": "Install OpenClaw",
    "方式一：一键安装（推荐）": "Method 1: one-click install (recommended)",
    "方式二：npm 安装": "Method 2: install via npm",
    "配置 OpenClaw": "Configure OpenClaw",
    "打开你的 OpenClaw 配置文件": "Open your OpenClaw config file",
    "，将其中的": "and replace the",
    "和": "and",
    "字段替换为以下内容：": "fields with the following:",
    "⚠️ 注意：": "⚠️ Note:",
    "只需替换": "Replace only the",
    "两个字段，配置文件中的其他字段（如": "fields; keep the other fields in the config (such as",
    "等）保持不变。": ") unchanged.",
    "替换以下字段内容": "Replace the following fields",
    "占位符说明：": "Placeholder notes:",
    "：替换为你在": ": replace with the API token you got on the",
    "网站上获取的 API 令牌（两个 provider 需分别使用各自的 Key）": "site (each provider must use its own Key)",
    "：保持你原有配置中的": ": keep the",
    "路径不变（如": "path from your original config (e.g.",
    "💡 配置亮点：": "💡 Configuration highlights:",
    "：主力模型，200K 上下文窗口，最大输出 128K tokens": ": primary model, 200K context window, up to 128K output tokens",
    "：备用模型，400K 上下文窗口，主模型不可用时自动切换": ": fallback model, 400K context window, switched to automatically when the primary is unavailable",
    "：自动故障转移，主模型挂了无缝切到备用模型": ": automatic failover — seamlessly switches to the fallback model",
    "上下文压缩，自动管理长对话，避免 502 错误": "context compaction manages long conversations automatically and avoids 502 errors",
    "：保留 20K tokens 给模型回复，防止上下文撑满": ": reserves 20K tokens for model replies so the context never overflows",
    "验证配置": "Verify the configuration",
    "连接消息渠道": "Connect a messaging channel",
    "WhatsApp（扫码登录）": "WhatsApp (QR-code login)",
    "用 WhatsApp 扫描终端显示的二维码即可。": "Just scan the QR code shown in the terminal with WhatsApp.",
    "启动使用": "Launch and use",
    "常用命令": "Common commands",
    "服务管理": "Service management",
    "现在可以通过 WhatsApp 或 Telegram 给你的 Bot 发消息了！": "You can now message your Bot through WhatsApp or Telegram!",
    "openclaw 命令找不到": "openclaw command not found",
    "npm 全局安装的 bin 目录不在 PATH 中。运行：": "The npm global bin directory is not in PATH. Run:",
    "如何配置使用中转 API？": "How do I configure the relay API?",
    "编辑配置文件": "Edit the config file",
    "或在 onboard 向导中选择自定义 Base URL。": "or choose a custom Base URL in the onboard wizard.",
    "WhatsApp 扫码后无法连接": "WhatsApp can't connect after scanning",
    "确保手机和服务器网络通畅": "Make sure both the phone and the server have network access",
    "尝试重新登录：": "Try logging in again:",
    "检查日志：": "Check the logs:",
    "如果是 Docker，确保端口映射正确": "If using Docker, make sure the port mapping is correct",
    "如何更新 OpenClaw？": "How do I update OpenClaw?",
    "支持哪些 AI 模型？": "Which AI models are supported?",
    "OpenClaw 支持多种模型提供商：": "OpenClaw supports many model providers:",
    "Claude 3.5/4 系列": "Claude 3.5/4 series",
    "GPT-4o, o1, o3 系列": "GPT-4o, o1, o3 series",
    "Gemini 系列": "Gemini series",
    "本地模型:": "Local models:",
    "Ollama, LM Studio 等": "Ollama, LM Studio, etc.",
    "中转服务:": "Relay services:",
    "支持 OpenAI 兼容 API": "OpenAI-compatible APIs supported",
    "相关资源": "Related resources",
    "官方文档": "Official docs",
    "GitHub 仓库": "GitHub repository",
    "Discord 社区": "Discord community",
    "ClawdHub 插件市场": "ClawdHub plugin marketplace",
    "方式一：使用 Homebrew（推荐）": "Method 1: via Homebrew (recommended)",
    "方式二：使用 nvm": "Method 2: via nvm",
    "macOS 桌面应用（可选）": "macOS desktop app (optional)",
    "OpenClaw 提供 macOS 原生应用，支持菜单栏快捷操作和语音唤醒。": "OpenClaw offers a native macOS app with menu-bar shortcuts and voice wake-up.",
    "通用方式：nvm": "Universal method: nvm",
    "权限问题？": "Permission issues?",
    "避免使用 sudo，改用用户目录：": "Avoid sudo; use your user directory instead:",
    "服务管理（systemd）": "Service management (systemd)",
    "关于 CC-Switch": "About CC-Switch",
    "CC-Switch 是一款跨平台桌面应用，帮助你轻松管理多个 AI API 提供商的配置，支持系统托盘快速切换。": "CC-Switch is a cross-platform desktop app that makes it easy to manage configs for multiple AI API providers, with quick switching from the system tray.",
    "系统托盘一键切换提供商": "One-click provider switching from the system tray",
    "SQLite + JSON 双层安全存储": "Two-layer secure storage (SQLite + JSON)",
    "预设提供商 + 自定义 System Prompt": "Preset providers + custom System Prompts",
    "MCP 服务器管理 + Skills 发现": "MCP server management + Skills discovery",
    "支持 Windows / macOS / Linux": "Supports Windows / macOS / Linux",
    "下载安装": "Download & install",
    "从官方发布页下载软件：": "Download the app from the official releases page:",
    "Windows 安装程序（推荐）": "Windows installer (recommended)",
    "便携版（免安装）": "Portable edition (no install needed)",
    "或访问": "Or visit the",
    "页面下载最新版": "page to download the latest release",
    "快速开始": "Quick start",
    "添加提供商": "Add a provider",
    "打开 CC-Switch，点击「添加提供商」，填写名称、API 端点和密钥": "Open CC-Switch, click \"Add provider\", and fill in the name, API endpoint and key",
    "如需应用到claude code 插件，请勾选该选项：": "To apply it to the Claude Code plugin, tick this option:",
    "启用配置": "Enable the configuration",
    "在提供商列表中，点击你想使用的提供商旁的「启用」按钮": "In the provider list, click the \"Enable\" button next to the provider you want to use",
    "重启终端": "Restart the terminal",
    "关闭并重新打开终端，环境变量将自动生效": "Close and reopen the terminal, and the environment variables take effect automatically",
    "CC-Switch 会自动设置": "CC-Switch automatically sets the",
    "环境变量。": "environment variables.",
    "使用文档": "Documentation",
    "问题反馈": "Feedback",
    "方式一：Homebrew（推荐）": "Method 1: Homebrew (recommended)",
    "方式二：手动下载": "Method 2: manual download",
    "macOS 安装包": "macOS package",
    "点击「添加提供商」配置 API": "Click \"Add provider\" to configure the API",
    "选择并启用你的提供商": "Select and enable your provider",
    "新开终端窗口生效": "Open a new terminal window to apply",
    "Arch Linux（推荐）": "Arch Linux (recommended)",
    "其他发行版": "Other distros",
    "配置你的 API 提供商": "Configure your API provider",
    "选择并启用提供商": "Select and enable the provider",
    "关于 Opencode": "About Opencode",
    "Opencode 是一个开源的 AI 编程助手，支持多种 AI 模型和自定义配置。": "Opencode is an open-source AI coding assistant that supports many AI models and custom configuration.",
    "完全开源，自由定制": "Fully open source, freely customizable",
    "支持多种 AI 模型": "Supports many AI models",
    "丰富的插件生态": "Rich plugin ecosystem",
    "安装 Opencode": "Install Opencode",
    "选择以下任一方式安装 Opencode：": "Install Opencode using any of these methods:",
    "方式一：curl 一键安装（推荐）": "Method 1: one-click curl install (recommended)",
    "方式三：bun 安装": "Method 3: install via bun",
    "前置条件（方式二、三需要）：": "Prerequisites (needed for methods 2 and 3):",
    "需要先安装 Node.js 18+ 版本。": "Node.js 18+ must be installed first.",
    "官网下载：访问": "Download from the official site: visit",
    "下载 LTS 版本": "to download the LTS release",
    "或使用 winget：": "Or use winget:",
    "配置模型": "Configure models",
    "在C:/User/xxx/.config/opencode目录创建": "Create the",
    "配置文件：": "config file in the C:/User/xxx/.config/opencode directory:",
    "💡 快捷方式：": "💡 Shortcut:",
    "可使用": "Use the",
    "工具一键配置模型，无需手动编辑配置文件。": "tool to configure models in one click, without editing config files by hand.",
    "使用": "Using the",
    "扩展名可以添加注释，便于理解配置项。": "extension lets you add comments to explain config items.",
    "连接 API": "Connect the API",
    "在 Opencode 中使用 /connect 命令验证连接：": "In Opencode, use the /connect command to verify the connection:",
    "成功后会显示模型信息和可用功能。": "On success it shows model info and available features.",
    "Oh-my-opencode 插件": "Oh-my-opencode plugin",
    "安装插件": "Install the plugin",
    "复制以下提示并粘贴到你的 LLM 智能体（Claude Code、AmpCode、Cursor 等）：": "Copy the prompt below and paste it into your LLM agent (Claude Code, AmpCode, Cursor, etc.):",
    "配置子代理模型": "Configure sub-agent models",
    "目录创建": "Create the directory",
    "可用模型": "Available models",
    "方式一：curl（推荐）": "Method 1: curl (recommended)",
    "方式二：Homebrew": "Method 2: Homebrew",
    "安装 Node.js（npm 方式需要）": "Install Node.js (needed for the npm method)",
    "Opencode 需要 Node.js 18+ 版本。使用 Homebrew 安装：": "Opencode needs Node.js 18+. Install it with Homebrew:",
    "方式三：npm": "Method 3: npm",
    "安装 Node.js（npm/bun 方式需要）": "Install Node.js (needed for npm/bun)",
    "Opencode 需要 Node.js 18+ 版本。选择以下任一方式安装：": "Opencode needs Node.js 18+. Install it using any of these methods:",
    "方式二：npm": "Method 2: npm",
    "方式三：bun": "Method 3: bun",
    "方式四：Arch Linux（AUR）": "Method 4: Arch Linux (AUR)",
    "在 VS Code / Cursor 等支持 Claude Code 插件的 IDE 中使用 Claude Code": "Use Claude Code in IDEs that support the Claude Code plugin (VS Code / Cursor)",
    "VS Code 和 Cursor 的配置方式完全一致，按以下步骤配置即可通过 API 中转使用 Claude Code 插件。": "VS Code and Cursor are configured identically; follow the steps below to use the Claude Code plugin through the API relay.",
    "Claude Code 官方插件": "Official Claude Code plugin",
    "CC Switch 一键配置": "One-click configuration with CC Switch",
    "无需官方账号登录": "No official account login required",
    "VS Code / Cursor 通用": "Works with VS Code / Cursor",
    "安装 Claude Code 插件": "Install the Claude Code plugin",
    "在 VS Code 或 Cursor 的扩展商店中搜索": "In the VS Code or Cursor extension marketplace, search for",
    "（由 Anthropic 官方发布），点击安装。": "(published officially by Anthropic) and click Install.",
    "💡 提示：": "💡 Tip:",
    "VS Code 和 Cursor 的配置方式完全一致，以下步骤通用。": "VS Code and Cursor are configured identically; the steps below apply to both.",
    "安装 CC Switch 配置工具": "Install the CC Switch configuration tool",
    "是一个开源桌面应用，可以一键配置 Claude Code 的 API 中转地址和密钥。": "is an open-source desktop app that configures the Claude Code API relay address and key in one click.",
    "前往": "Go to",
    "下载对应平台的安装包：": "to download the installer for your platform:",
    "Windows：下载": "Windows: download the",
    "安装包": "package",
    "macOS：下载": "macOS: download the",
    "Linux：下载": "Linux: download the",
    "⚠️ 安装时遇到安全提示？": "⚠️ Security warnings during installation?",
    "弹出 SmartScreen 提示时，点击「更多信息」→「仍要运行」。": "When SmartScreen appears, click \"More info\" → \"Run anyway\".",
    "提示\"无法验证开发者\"时，前往「系统设置 → 隐私与安全性」，找到 CC Switch 点击「仍要打开」。": "For \"cannot verify developer\", go to \"System Settings → Privacy & Security\", find CC Switch and click \"Open Anyway\".",
    "AppImage 需要先赋予执行权限：": "AppImage needs execute permission first:",
    "配置 API 中转": "Configure the API relay",
    "打开 CC Switch，添加一个新的 Provider：": "Open CC Switch and add a new Provider:",
    "API Base URL 填写：": "Set the API Base URL to:",
    "API Key 填写你在控制台获取的密钥": "For the API Key, paste the key you got in the console",
    "在设置中开启「应用到 Claude Code 插件」选项": "In settings, enable \"Apply to Claude Code plugin\"",
    "配置完成后，CC Switch 会自动将中转地址写入 Claude Code 的配置中。": "Once configured, CC Switch automatically writes the relay address into Claude Code's config.",
    "跳过官方登录页面": "Skip the official login page",
    "使用 API 中转时，需要跳过 Claude 官方的登录验证。通常 CC Switch 配置后即可自动跳过，如果仍然弹出登录页面，请按顺序尝试以下方法：": "When using an API relay you need to skip Claude's official login. Usually CC Switch handles this automatically; if the login page still appears, try these methods in order:",
    "方法一：修改 config.json": "Method 1: edit config.json",
    "创建或编辑": "Create or edit",
    "，写入以下内容后重启插件：": ", add the content below, then restart the plugin:",
    "方法二：禁用登录提示": "Method 2: disable the login prompt",
    "在 VS Code / Cursor 设置中搜索": "In VS Code / Cursor settings, search for",
    "，勾选": "and tick the",
    "选项。": "option.",
    "方法三：跳过初次安装引导": "Method 3: skip first-run onboarding",
    "（与": "(next to the",
    "文件夹同级）中添加以下字段：": "folder): add these fields:",
    "配置完成后，在 VS Code / Cursor 中打开 Claude Code 面板，如果能正常对话则说明配置成功。如果仍无法使用，请检查控制台钱包余额是否充足。": "After configuring, open the Claude Code panel in VS Code / Cursor; if chat works, the setup succeeded. If it still doesn't work, check that your console wallet balance is sufficient.",
    "服务条款": "Terms of Service",
    "隐私政策": "Privacy Policy",
    "售后技术支持 QQ群：": "After-sales support QQ group:",
    "网址变更通知": "URL change notice",
    "请将配置中的": "Please replace the",
    "旧网址": "old URL",
    "替换为": "in your config with",
    "本网址": "this URL",
    "旧的不用了，懒得改了 🤷": "The old one is retired — too lazy to update it 🤷",
    "我知道了": "Got it",
    "代码已复制到剪贴板": "Code copied to clipboard",
    "复制失败，请手动选择复制": "Copy failed — please select and copy manually"
    };

    // Explicit bilingual page title (static <title> is now English,
    // so the DOM snapshot alone cannot restore the Chinese title).
    var DOC_TITLE = {
        en: 'AI Coding Tools Installation Guide',
        zh: 'AI 编程工具安装教程'
    };

    var lang = 'en';
    try { lang = localStorage.getItem(LANG_KEY) || 'en'; } catch (e) {}
    if (lang !== 'en' && lang !== 'zh') lang = 'en';

    var textUnits = [];
    var attrUnits = [];
    var titleOrig = document.title;
    var switcher = null;

    function collect() {
        var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
        while (walker.nextNode()) {
            var node = walker.currentNode;
            var v = node.nodeValue;
            if (!v || !CJK.test(v)) continue;
            if (node.parentElement && node.parentElement.closest(SKIP)) continue;
            textUnits.push({ node: node, orig: v, key: v.trim() });
        }
        var names = ['alt', 'title', 'placeholder'];
        var els = document.querySelectorAll('img[alt], [title], input[placeholder]');
        for (var i = 0; i < els.length; i++) {
            for (var j = 0; j < names.length; j++) {
                var val = els[i].getAttribute(names[j]);
                if (val && CJK.test(val)) {
                    attrUnits.push({ el: els[i], attr: names[j], orig: val, key: val.trim() });
                }
            }
        }
    }

    function tr(key) {
        return Object.prototype.hasOwnProperty.call(EN, key) ? EN[key] : null;
    }

    function apply() {
        var en = (lang === 'en');
        for (var i = 0; i < textUnits.length; i++) {
            var u = textUnits[i];
            var t = en ? tr(u.key) : null;
            if (t === null) { u.node.nodeValue = u.orig; continue; }
            var lead = /^\s*/.exec(u.orig)[0];
            var tail = /\s*$/.exec(u.orig)[0];
            u.node.nodeValue = lead + t + tail;
        }
        for (i = 0; i < attrUnits.length; i++) {
            var a = attrUnits[i];
            var at = en ? tr(a.key) : null;
            a.el.setAttribute(a.attr, at === null ? a.orig : at);
        }
        var title = DOC_TITLE[lang];
        if (title === undefined) {
            title = en ? tr(titleOrig) : null;
            if (title === null) title = titleOrig;
        }
        document.title = title;
        document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : 'zh-CN');
        updateSwitcher();
    }

    // Translate a dynamically generated Chinese string (used by main.js).
    window.t = function (zh) {
        if (lang !== 'en') return zh;
        var v = tr(zh);
        return v === null ? zh : v;
    };
    window.getLang = function () { return lang; };
    window.setLang = function (next) {
        if (next !== 'en' && next !== 'zh') return;
        lang = next;
        try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
        apply();
    };

    function injectStyles() {
        var css = [
            '.lang-switch{display:inline-flex;border:1px solid var(--border-primary,#444);border-radius:8px;overflow:hidden}',
            '.lang-switch button{background:transparent;color:var(--text-secondary,#aaa);border:0;padding:6px 14px;cursor:pointer;font-size:13px}',
            '.lang-switch button.active{background:var(--accent,#2563eb);color:#fff}',
            '.site-footer{border-top:1px solid var(--border-primary,#333);margin-top:48px;padding:24px 16px}',
            '.footer-content{max-width:1100px;margin:0 auto;display:flex;flex-wrap:wrap;gap:16px;align-items:center;justify-content:center;color:var(--text-secondary,#888);font-size:14px}',
            '.footer-logo{height:28px;width:auto}',
            '.footer-brand{font-weight:600;color:var(--text-primary,#ddd)}',
            '.footer-link{color:var(--text-secondary,#888);text-decoration:none}',
            '.footer-link:hover{color:var(--accent,#2563eb)}'
        ].join('\n');
        var s = document.createElement('style');
        s.textContent = css;
        document.head.appendChild(s);
    }

    function buildSwitcher() {
        var host = document.querySelector('.header-content');
        if (!host) return;
        var box = document.createElement('div');
        box.className = 'lang-switch';
        box.setAttribute('role', 'group');
        box.setAttribute('aria-label', 'Language / 语言');
        var enBtn = document.createElement('button');
        enBtn.type = 'button';
        enBtn.textContent = 'EN';
        enBtn.dataset.lang = 'en';
        var zhBtn = document.createElement('button');
        zhBtn.type = 'button';
        zhBtn.textContent = '中文';
        zhBtn.dataset.lang = 'zh';
        enBtn.addEventListener('click', function () { window.setLang('en'); });
        zhBtn.addEventListener('click', function () { window.setLang('zh'); });
        box.appendChild(enBtn);
        box.appendChild(zhBtn);
        host.appendChild(box);
        switcher = box;
    }

    function updateSwitcher() {
        if (!switcher) return;
        var btns = switcher.querySelectorAll('button');
        for (var i = 0; i < btns.length; i++) {
            btns[i].classList.toggle('active', btns[i].dataset.lang === lang);
        }
    }

    collect();
    injectStyles();
    buildSwitcher();
    apply();
})();
