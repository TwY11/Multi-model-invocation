// 聊天数据模型
const mongoose = require('mongoose')

// 定义聊天记录的Schema
const chatSchema = new mongoose.Schema({
  // 用户问题
  question: {
    type: String,
    required: true,
    trim: true
  },
  // AI答案
  answer: {
    type: String,
    required: true,
    trim: true
  },
  // 选择的大模型
  model: {
    type: String,
    required: true,
    enum: ['gpt-4o-mini', 'gemini-2.0-flash', 'deepseek-v3.2'],
    default: 'gpt-4o-mini'
  },
  // 用户IP地址
  userIp: {
    type: String,
    trim: true
  },
  // 请求时间戳
  requestTime: {
    type: Date,
    default: Date.now
  },
  // 响应时间戳
  responseTime: {
    type: Date,
    default: Date.now
  },
  // API调用状态
  status: {
    type: String,
    enum: ['success', 'error'],
    default: 'success'
  },
  // 错误信息（如果有）
  errorMessage: {
    type: String,
    trim: true
  }
}, {
  timestamps: true // 自动添加createdAt和updatedAt字段
})

// 创建并导出模型
const Chat = mongoose.model('Chat', chatSchema)

module.exports = Chat
