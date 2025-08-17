#!/bin/bash

echo "🚀 启动 Instagram Hashtag App..."
echo "📱 基于 Next.js 的现代化应用"
echo ""

# 检查 Node.js 是否安装
if ! command -v node &> /dev/null; then
    echo "❌ 错误: 未找到 Node.js，请先安装 Node.js"
    exit 1
fi

# 检查 npm 是否安装
if ! command -v npm &> /dev/null; then
    echo "❌ 错误: 未找到 npm，请先安装 npm"
    exit 1
fi

echo "✅ Node.js 版本: $(node --version)"
echo "✅ npm 版本: $(npm --version)"
echo ""

# 检查依赖是否已安装
if [ ! -d "node_modules" ]; then
    echo "📦 安装依赖..."
    npm install
    echo ""
fi

# 启动开发服务器
echo "🔥 启动开发服务器..."
echo "🌐 应用将在 http://localhost:3000 运行"
echo "📝 按 Ctrl+C 停止服务器"
echo ""

npm run dev 