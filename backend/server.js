// 服务器入口文件
const express = require('express')
const dotenv = require('dotenv')
const connectDB = require('./config/db')
const chatRoutes = require('./routes/chat')
const logger = require('./services/logger')

// 加载环境变量
const result = dotenv.config()
if (result.error) {
  console.error('dotenv加载失败:', result.error)
} else {
  console.log('环境变量加载成功:', result.parsed)
}

// 初始化Express应用
const app = express()

// 中间件
app.use(express.json()) // 解析JSON请求体
app.use(express.urlencoded({ extended: true })) // 解析URL编码请求体

// 启用CORS
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization')
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  next()
})

// 路由配置
app.use('/api/chat', chatRoutes)

// 健康检查路由
app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Server is running' })
})

// 错误处理中间件
app.use((err, req, res, next) => {
  logger.error('服务器错误:', err)
  res.status(500).json({ error: '服务器内部错误' })
})

// 获取端口号
const PORT = process.env.PORT || 5000

// 启动服务器和数据库连接
const startServer = async () => {
  try {
    // 尝试连接数据库
    await connectDB()
    
    // 启动服务器
    app.listen(PORT, () => {
      logger.info(`服务器运行在端口 ${PORT}`)
      console.log(`服务器运行在端口 ${PORT}`)
    })
  } catch (error) {
    logger.error('启动服务器失败:', error)
    console.error('启动服务器失败:', error)
    process.exit(1)
  }
}

// 启动服务器
startServer()
