// 聊天API路由
const express = require('express')
const router = express.Router()
const llmService = require('../services/llmService')
const chatService = require('../services/chatService')
const logger = require('../services/logger')

// POST /api/chat - 发送聊天消息
router.post('/', async (req, res) => {
  try {
    const { message, model } = req.body
    
    // 验证请求参数
    if (!message || !model) {
      return res.status(400).json({ error: '缺少必要参数' })
    }
    
    // 检查模型是否可用
    const isAvailable = await llmService.checkModelAvailability(model)
    if (!isAvailable) {
      return res.status(400).json({ error: '不支持的模型' })
    }
    
    // 记录用户请求
    logger.info('收到用户请求', {
      model,
      messageLength: message.length,
      userIp: req.ip
    })
    
    // 获取AI回答
    const answer = await llmService.generateAnswer(message, model)
    
    // 保存聊天记录
    const chatRecord = await chatService.saveChatRecord({
      question: message,
      answer: answer,
      model: model,
      userIp: req.ip,
      status: 'success'
    })
    
    // 返回响应
    res.status(200).json({
      success: true,
      answer: answer,
      chatId: chatRecord._id
    })
  } catch (error) {
    logger.error('处理聊天请求失败', {
      error: error.message,
      userIp: req.ip
    })
    
    // 保存错误记录
    if (req.body.message && req.body.model) {
      try {
        await chatService.saveChatRecord({
          question: req.body.message,
          answer: '',
          model: req.body.model,
          userIp: req.ip,
          status: 'error',
          errorMessage: error.message
        })
      } catch (saveError) {
        logger.error('保存错误记录失败', { error: saveError.message })
      }
    }
    
    res.status(500).json({
      success: false,
      error: '处理请求失败，请稍后重试'
    })
  }
})

// GET /api/history - 获取聊天历史记录
router.get('/history', async (req, res) => {
  try {
    const { limit, page } = req.query
    
    // 获取聊天历史
    const result = await chatService.getChatHistory({
      limit: limit ? parseInt(limit) : 50,
      page: page ? parseInt(page) : 1
    })
    
    res.status(200).json({
      success: true,
      data: result
    })
  } catch (error) {
    logger.error('获取聊天历史失败', { error: error.message })
    res.status(500).json({
      success: false,
      error: '获取聊天历史失败'
    })
  }
})

// GET /api/chat/:id - 根据ID获取聊天记录
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params
    const chat = await chatService.getChatById(id)
    
    res.status(200).json({
      success: true,
      data: chat
    })
  } catch (error) {
    logger.error('根据ID获取聊天记录失败', { id: req.params.id, error: error.message })
    res.status(404).json({
      success: false,
      error: '聊天记录不存在'
    })
  }
})

module.exports = router
