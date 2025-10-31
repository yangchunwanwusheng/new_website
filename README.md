# 🌸 我们的日记小站 - Git 学习项目

这是一个特别的项目，旨在通过一个温柔可爱的小网站，帮助你逐步掌握 Git 和 GitHub 的核心操作。

## 📁 项目结构

```
our-little-web/
│── README.md          # 项目说明文档（你正在阅读的文件）
│── index.html         # 网站主页
│── style.css          # 网站样式
│── script.js          # 交互功能
└── assets/
      └── images/      # 存放图片的目录
```

## 🎯 学习目标

通过这个项目，你将学会：
- Git 基础操作（clone, commit, push, pull）
- 分支管理（创建、切换、合并分支）
- 解决冲突
- GitHub 协作（Pull Request, Code Review）
- 项目部署（GitHub Pages）

## 📚 学习任务清单

### 🔥 Phase 1: Git 基础操作
**学习点：** clone, commit & push

**任务1：克隆项目**
```bash
# 克隆项目到本地
git clone [项目地址]
cd our-little-web
```

**任务2：修改首页文案和样式**
- 打开 `index.html`，修改欢迎文字，让它更符合你的风格
- 打开 `style.css`，调整颜色、字体或布局，让页面更好看
- 可以尝试修改渐变色、按钮样式等

**任务3：提交并推送**
```bash
# 查看修改了哪些文件
git status

# 添加修改到暂存区
git add .

# 提交修改
git commit -m "feat: 美化页面样式和文案"

# 推送到远程仓库
git push
```

**💡 小贴士：**
- commit 信息要用中文，描述清楚做了什么
- 每次完成一个小功能就提交一次
- 记得经常 push，避免代码丢失

---

### 🌟 Phase 2: 分支管理与 Pull Request
**学习点：** branch & pull request

**任务1：创建新分支**
```bash
# 创建并切换到新分支
git checkout -b feature-daily-quote
# 或者
git switch -c feature-daily-quote
```

**任务2：添加"每日一句"模块**
- 在 `index.html` 中添加一个新的区块
- 在 `script.js` 中实现每日一句功能
- 在 `style.css` 中为新模块添加样式

**任务3：提交分支**
```bash
git add .
git commit -m "feat: 添加每日一句功能模块"
git push origin feature-daily-quote
```

**任务4：创建 Pull Request**
- 在 GitHub 网站上点击 "New Pull Request"
- 选择从 `feature-daily-quote` 分支合并到 `main`
- 写清楚 PR 描述，说明你做了什么改动
- 等待 Code Review

---

### 🖼️ Phase 3: 图片管理
**学习点：** 添加和管理图片资源

**任务1：添加旅行照片**
- 将你们的旅行照片放入 `assets/images/` 目录
- 在 `index.html` 中添加图片展示区域
- 在 `style.css` 中为图片添加样式

**任务2：优化图片展示**
```bash
git add .
git commit -m "feat: 添加旅行照片展示功能"
git push
```

---

### 💭 Phase 4: JavaScript 进阶
**学习点：** 增加交互功能

**任务1：添加"每日情绪小按钮"**
- 在 `script.js` 中添加随机情绪词条
- 实现点击按钮显示不同心情的功能
- 添加动画效果让交互更流畅

**任务2：功能测试**
```bash
git add .
git commit -m "feat: 增加每日情绪记录功能"
git push
```

---

### ⚔️ Phase 5: 冲突解决
**学习点：** merge conflict resolution

**任务1：制造冲突**
- 我会同时修改 `index.html` 文件
- 你也会修改同一个文件
- 当你尝试 push 时会遇到冲突

**任务2：解决冲突**
```bash
# 先拉取最新代码
git pull origin main

# 如果有冲突，Git 会提示
# 打开冲突文件，手动解决冲突
# 冲突标记如下：
# <<<<<<< HEAD
# 你的修改
# =======
# 我的修改
# >>>>>>> main

# 解决后：
git add .
git commit -m "resolve: 解决首页内容冲突"
git push
```

**💡 冲突解决技巧：**
- 保持冷静，冲突很正常
- 仔细阅读冲突内容，理解双方意图
- 选择最好的方案，或者结合两者的优点
- 解决后记得测试功能是否正常

---

### 🚀 Phase 6: 项目部署
**学习点：** GitHub Pages

**任务1：启用 GitHub Pages**
- 进入 GitHub 仓库设置
- 找到 Pages 选项
- 选择从 main 分支部署
- 等待部署完成

**任务2：访问网站**
- 几分钟后，你就能在网上访问你们的小站了
- 分享链接给朋友，展示你们的成果！

---

## 🎁 里程碑奖励

| 完成任务 | 奖励 | 🎯 |
|---------|------|-----|
| 第一次 commit & push | 🥤 奶茶一杯 | ✅ |
| 完成 Pull Request | 🍰 小蛋糕一块 | ✅ |
| 解决 merge conflict | 🌸 小花一束 | ✅ |
| GitHub Pages 上线 | 🎁 小摆件一个 | ✅ |

## 💝 温柔提示

- **慢慢来**：学习编程和 Git 需要时间，不要着急
- **多练习**：每个操作多练习几遍，形成肌肉记忆
- **不怕错**：犯错是学习的一部分，每次错误都是成长机会
- **多提问**：遇到问题随时问我，我们一起解决

## 🌟 项目特色

这个项目包含了一些温柔的小设计：

- **随机鼓励语句**：点击按钮获得今日份的鼓励
- **心情记录**：记录每天的学习心情
- **渐变色设计**：温柔的视觉体验
- **响应式布局**：手机和电脑都能完美显示
- **动画效果**：流畅的交互体验

## 🔧 技术栈

- **HTML5**：语义化标签，结构清晰
- **CSS3**：现代样式，渐变背景，响应式设计
- **JavaScript**：DOM 操作，事件处理，动画效果
- **Git**：版本控制，协作开发
- **GitHub**：代码托管，项目管理

## 📖 学习资源

如果遇到问题，可以参考：

- [Git 官方文档](https://git-scm.com/doc)
- [GitHub 官方教程](https://docs.github.com/zh)
- [MDN Web 文档](https://developer.mozilla.org/zh-CN/)
- 当然，还有我！👋

## 💌 写在最后

这个项目不仅仅是一个技术练习，更是我们共同成长的见证。

每一行代码都承载着温暖，每一次提交都是进步的标记。希望在这个过程中，你不仅能掌握实用的技术，更能感受到编程的乐趣和成就感。

记住：**你写的代码里有光！** ✨

---

🌟 **为正在学习变厉害的你准备** 🌟

让我们一起在代码的世界里慢慢成长～ 💕

*最后更新：2025年10月31日*
