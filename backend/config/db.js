// 数据库连接配置
const mongoose = require('mongoose')
const logger = require('../services/logger')

// 连接MongoDB数据库
const connectDB = async () => {
  try {
    // 从环境变量获取MongoDB连接字符串
    let mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/ai-chat'
    
    // 连接数据库 - MongoDB Atlas配置
    const conn = await mongoose.connect(mongoURI, {
      serverApi: {
        version: '1',
        strict: true,
        deprecationErrors: true,
      },
      // 添加超时和重试设置
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000
    })
    
    logger.info(`MongoDB 连接成功: ${conn.connection.host}`)
    console.log(`MongoDB 连接成功: ${conn.connection.host}`)
    
    return conn
  } catch (error) {
    logger.error(`MongoDB 连接失败: ${error.message}`)
    console.error(`MongoDB 连接失败: ${error.message}`)
    console.warn('警告: 数据库连接失败，部分功能可能不可用')
    console.warn('建议：1.检查DNS设置 2.验证MongoDB Atlas IP白名单 3.检查网络连接')
    // 不退出进程，允许服务器在没有数据库的情况下运行
    return null
  }
}

module.exports = connectDB
