// 大模型服务 - 调用云雾API
const axios = require('axios')
const logger = require('./logger')

// 配置云雾API - 直接设置正确的URL，避免环境变量格式问题
const YUNWU_CONFIG = {
  BASE_URL: 'https://yunwu.ai/v1',
  API_KEY: process.env.YUNWU_API_KEY || 'sk-1msUEwBEnmcH5DHuOdzwop5miWuSitsxfiDv3cogBLi60xlQ'
}

// 调用云雾API的通用方法
const callYunwuAPI = async (endpoint, data) => {
  try {
    const response = await axios.post(
      `${YUNWU_CONFIG.BASE_URL}${endpoint}`,
      data,
      {
        headers: {
          'Authorization': `Bearer ${YUNWU_CONFIG.API_KEY}`,
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        timeout: 60000 // 60秒超时
      }
    )
    
    // 检查响应是否为HTML
    if (typeof response.data === 'string' && response.data.includes('<html')) {
      console.error('云雾API返回了HTML页面，可能是API端点错误或网络问题')
      console.error('HTML响应内容:', response.data.substring(0, 200) + '...') // 只显示前200个字符
      throw new Error('云雾API返回格式错误 - 收到HTML页面而不是JSON响应')
    }
    
    return response.data
  } catch (error) {
    // 检查错误响应是否为HTML
    if (error.response?.data && typeof error.response.data === 'string' && error.response.data.includes('<html')) {
      console.error('云雾API返回了HTML页面，API端点可能错误')
      console.error('HTML错误响应:', error.response.data.substring(0, 200) + '...')
      throw new Error('云雾API端点错误 - 请检查API URL是否正确')
    }
    
    console.log('云雾API调用详细错误信息:', {
      endpoint,
      error: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      headers: error.response?.headers
    })
    logger.error('调用云雾API失败', {
      endpoint,
      error: error.message,
      status: error.response?.status,
      data: error.response?.data
    })
    throw error
  }
}

// 调用大模型生成回答
const generateAnswer = async (message, model) => {
  try {
    console.log('当前API配置:', {
      base_url: YUNWU_CONFIG.BASE_URL,
      api_key: YUNWU_CONFIG.API_KEY ? '已配置' : '未配置',
      api_key_length: YUNWU_CONFIG.API_KEY ? YUNWU_CONFIG.API_KEY.length : 0,
      model: model
    })
    
    logger.info('调用大模型API', { model, messageLength: message.length })
    
    // 根据模型选择不同的API端点
    const endpoint = '/chat/completions'
    
    // 构建请求数据 - 使用用户选择的模型
    const requestData = {
      model: model, // 使用用户选择的模型
      messages: [
        {
          role: 'user',
          content: message
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    }
    
    // 调用API
    console.log('云雾API请求数据:', JSON.stringify(requestData))
    console.log('云雾API请求地址:', YUNWU_CONFIG.BASE_URL + endpoint)
    const response = await callYunwuAPI(endpoint, requestData)
    
    // 检查响应是否为HTML
    if (typeof response === 'string' && response.includes('<html')) {
      console.error('云雾API返回了HTML页面而不是JSON响应')
      throw new Error('云雾API返回格式错误')
    }
    
    console.log('云雾API响应数据:', JSON.stringify(response))
    logger.info('大模型API调用成功', { model, responseLength: response.choices?.[0]?.message?.content?.length })
    
    // 解析响应
    return response.choices?.[0]?.message?.content || '抱歉，我无法生成回答。'
  } catch (error) {
    logger.error('大模型API调用失败', { model, error: error.message })
    throw error
  }
}

// 检查模型是否可用
const checkModelAvailability = async (model) => {
  try {
    // 支持用户提到的可用模型
    const supportedModels = ['gpt-4o-mini', 'gemini-3-flash-preview', 'deepseek-v3.2-exp']
    const isAvailable = supportedModels.includes(model)
    console.log('模型可用性检查:', { model, isAvailable, supportedModels })
    return isAvailable
  } catch (error) {
    logger.error('检查模型可用性失败', { model, error: error.message })
    return false
  }
}

module.exports = {
  generateAnswer,
  checkModelAvailability,
  callYunwuAPI
}
