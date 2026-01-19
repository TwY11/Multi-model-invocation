# GitHub上传项目指南

## 1. 准备工作

### 1.1 检查项目中的Git状态

首先检查项目是否已经初始化了Git：

```bash
# 在项目根目录执行
cd d:\AGENT_SX\web
git status
```

- 如果提示 `fatal: not a git repository`，说明项目还没有初始化Git
- 如果显示分支信息和文件状态，说明已经初始化了Git

### 1.2 创建GitHub仓库

1. 登录GitHub账号 (https://github.com)
2. 点击右上角的 `+` 号，选择 `New repository`
3. 填写仓库信息：
   - **Repository name**: 输入仓库名称（如 `ai-chat`）
   - **Description**: （可选）输入仓库描述
   - **Visibility**: 选择 `Public` 或 `Private`
   - 不要勾选 `Initialize this repository with a README`（因为我们已经有项目文件了）
4. 点击 `Create repository`

## 2. 配置Git环境

### 2.1 设置Git用户名和邮箱

```bash
# 设置全局Git配置（仅需执行一次）
git config --global user.name "TwY11"
git config --global user.email "2758303648@qq.com"
```

### 2.2 配置SSH密钥（推荐）

SSH密钥可以让你无需每次推送都输入密码：

```bash
# 生成SSH密钥（按回车默认设置即可）
ssh-keygen -t ed25519 -C "2758303648@qq.com"

# 查看生成的公钥
cat ~/.ssh/id_ed25519.pub
```
# ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAINfzWJ5l5ysrihjxU6uTW87HL11xi12odS+l5q1zgc87 twy@LAPTOP-L98JKU76
将输出的公钥复制到GitHub：
1. 登录GitHub，点击右上角头像 → `Settings`
2. 点击左侧 `SSH and GPG keys` → `New SSH key`
3. 粘贴公钥，点击 `Add SSH key`

## 3. 初始化项目Git

### 3.1 如果项目还没有初始化Git

```bash
# 进入项目目录
cd d:\AGENT_SX\web

# 初始化Git仓库
git init
```

### 3.2 创建.gitignore文件

确保不提交不必要的文件（如node_modules、环境变量等）：

```bash
# 创建.gitignore文件
nano .gitignore
```

在文件中添加：
```
# 依赖目录
node_modules/

# 构建输出
frontend/build/

# 环境变量文件
.env
.env.local
.env.development.local
.env.test.local
.env.production.local

# 日志文件
logs/
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
lerna-debug.log*

# IDE配置
.idea/
.vscode/
*.swp
*.swo
*~
.DS_Store

# 测试覆盖率
coverage/
.nyc_output/
```

## 4. 提交项目到GitHub

### 4.1 添加文件到暂存区

```bash
# 添加所有文件到暂存区
git add .

# 或只添加特定文件
git add <filename>
```

### 4.2 提交更改

```bash
git commit -m "Initial commit - AI聊天项目"
```

### 4.3 关联远程仓库

从GitHub仓库页面复制SSH或HTTPS地址：

```bash
# 使用SSH地址（推荐）
git remote add origin git@github.com:<your-username>/<repository-name>.git

# 或使用HTTPS地址
git remote add origin https://github.com/<your-username>/<repository-name>.git
```

### 4.4 推送代码到GitHub

```bash
# 推送主分支到GitHub
git push -u origin main
```

如果遇到分支名称问题（如使用的是master而非main）：

```bash
# 查看当前分支名称
git branch

# 如果是master分支，需要重命名为main（GitHub默认分支）
git branch -M main

# 然后推送
git push -u origin main
```

## 5. 常见问题解决

### 5.1 推送时提示需要输入密码

- 如果使用HTTPS地址，需要输入GitHub用户名和密码
- 推荐使用SSH地址和SSH密钥认证

### 5.2 推送失败 - 远程仓库非空

如果GitHub仓库已经有文件（如README.md）：

```bash
# 先拉取远程仓库内容
git pull origin main --allow-unrelated-histories

# 解决冲突后再推送
git push -u origin main
```

### 5.3 文件过大导致推送失败

如果项目中有大文件，可以使用Git LFS：

```bash
# 安装Git LFS
git lfs install

# 跟踪大文件类型
git lfs track "*.pdf"
git lfs track "*.zip"

# 提交.gitattributes文件
git add .gitattributes
git commit -m "Add Git LFS tracking"
```

## 6. 后续操作

### 6.1 推送后续更改

```bash
# 添加更改的文件
git add .

# 提交
git commit -m "描述你的更改"

# 推送
git push
```

### 6.2 创建分支

```bash
# 创建并切换到新分支
git checkout -b <branch-name>

# 推送新分支到GitHub
git push -u origin <branch-name>
```

## 7. 验证上传

在GitHub仓库页面检查：
1. 项目文件是否已经上传
2. .gitignore是否生效（node_modules等文件不应该显示）
3. 提交记录是否正确

## 注意事项

1. 不要提交敏感信息（如API密钥、密码等）
2. 确保.gitignore文件包含了所有不应该提交的文件和目录
3. 定期提交更改，保持提交信息清晰明了
4. 推送前先拉取最新代码，避免冲突