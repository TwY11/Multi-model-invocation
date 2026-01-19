// 聊天记录服务
const Chat = require('../models/Chat')
const logger = require('./logger')

// 检查数据库连接状态
const isDBConnected = () => {
  return Chat.db.readyState === 1 // 1表示已连接
}

// 保存聊天记录
const saveChatRecord = async (chatData) => {
  // 检查数据库连接状态
  if (!isDBConnected()) {
    logger.warn('数据库未连接，聊天记录未保存')
    // 不抛出错误，允许服务器继续运行
    return { _id: 'temp_' + Date.now(), ...chatData }
  }
  
  try {
    const chat = new Chat(chatData)
    await chat.save()
    logger.info('聊天记录保存成功', { chatId: chat._id })
    return chat
  } catch (error) {
    logger.error('聊天记录保存失败', { error: error.message })
    // 不抛出错误，允许服务器继续运行
    return { _id: 'temp_' + Date.now(), ...chatData }
  }
}

// 获取聊天历史记录
const getChatHistory = async (options = {}) => {
  // 检查数据库连接状态
  if (!isDBConnected()) {
    logger.warn('数据库未连接，无法获取聊天历史')
    return {
      chats: [],
      pagination: {
        total: 0,
        page: options.page || 1,
        limit: options.limit || 50,
        pages: 0
      }
    }
  }
  
  try {
    const { limit = 50, page = 1 } = options
    
    const chats = await Chat.find()
      .sort({ createdAt: -1 }) // 按创建时间倒序排列
      .limit(limit)
      .skip((page - 1) * limit)
    
    const total = await Chat.countDocuments()
    
    return {
      chats,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit)
      }
    }
  } catch (error) {
    logger.error('获取聊天历史失败', { error: error.message })
    return {
      chats: [],
      pagination: {
        total: 0,
        page: options.page || 1,
        limit: options.limit || 50,
        pages: 0
      }
    }
  }
}

// 根据ID获取聊天记录
const getChatById = async (id) => {
  // 检查数据库连接状态
  if (!isDBConnected()) {
    logger.warn('数据库未连接，无法根据ID获取聊天记录')
    throw new Error('数据库未连接')
  }
  
  try {
    const chat = await Chat.findById(id)
    if (!chat) {
      throw new Error('聊天记录不存在')
    }
    return chat
  } catch (error) {
    logger.error('根据ID获取聊天记录失败', { id, error: error.message })
    throw error
  }
}

// 删除聊天记录
const deleteChat = async (id) => {
  // 检查数据库连接状态
  if (!isDBConnected()) {
    logger.warn('数据库未连接，无法删除聊天记录')
    throw new Error('数据库未连接')
  }
  
  try {
    const result = await Chat.findByIdAndDelete(id)
    if (!result) {
      throw new Error('聊天记录不存在')
    }
    logger.info('聊天记录删除成功', { id })
    return result
  } catch (error) {
    logger.error('删除聊天记录失败', { id, error: error.message })
    throw error
  }
}

module.exports = {
  saveChatRecord,
  getChatHistory,
  getChatById,
  deleteChat
}
