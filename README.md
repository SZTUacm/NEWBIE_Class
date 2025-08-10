# ACM集训队训练平台

专为ACM集训队新生设计的训练比赛展示和题解集合平台，助力算法学习和竞赛训练。

## 🌟 功能特色

- 🏆 **训练比赛系统**：展示训练比赛信息，包含状态追踪和题目列表
- 📚 **算法题库**：丰富的算法题目，支持搜索和筛选功能
- 💡 **题解集合**：Hexo风格的题解文章，详细的解题思路和代码实现
- 🏷️ **标签系统**：题目分类标签，便于查找相关题目
- 📱 **响应式设计**：支持移动端、平板和桌面设备

## 🚀 快速开始

### 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建项目
npm run build

# 代码检查
npm run lint
```

### GitHub Pages 部署

```bash
# 构建静态文件
npm run export

# 静态文件将生成在 out 目录
```

## 📁 项目结构

```
src/
├── app/                    # Next.js App Router 页面
│   ├── page.tsx           # 首页
│   ├── contests/          # 比赛相关页面
│   ├── problems/          # 题库相关页面
│   ├── solutions/         # 题解相关页面
│   └── layout.tsx         # 根布局
├── components/            # React 组件
│   ├── ui/               # shadcn/ui 组件
│   └── navbar.tsx        # 导航栏组件
├── data/                  # 静态数据
│   └── static-data.ts     # 比赛题目题解数据
└── app/globals.css        # 全局样式
```

## 🎨 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS + shadcn/ui
- **图标**: Lucide React
- **部署**: GitHub Pages

## 📝 数据结构

### 比赛数据
- 比赛标题、描述、时间信息
- 比赛状态（即将开始/进行中/已结束）
- 关联题目列表

### 题目数据
- 题目描述、难度等级
- 时间限制、内存限制
- 输入输出格式、样例
- 标签分类

### 题解数据
- 题解标题、内容
- 代码实现、编程语言
- 解题思路、复杂度分析
- 关联题目和比赛

## 🔧 配置说明

### 环境要求
- Node.js 18.0+
- npm 或 yarn

### 开发环境
项目使用 Next.js 15 和 TypeScript，支持热重载和类型检查。

### 部署环境
项目配置为静态站点，可部署到 GitHub Pages 等静态托管平台。

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📧 联系方式

如有问题，请通过 GitHub Issues 联系。