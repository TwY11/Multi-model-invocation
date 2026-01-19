import axios from 'axios'

// 创建axios实例，配置基础URL
const apiClient = axios.create({
  baseURL: 'http://localhost:5000/api', // 后端API的基础URL
  timeout: 60000, // 请求超时时间
  headers: {
    'Content-Type': 'application/json'
  }
})

// 发送聊天消息到后端API
export const sendChatMessage = async (message, model) => {
  try {
    const response = await apiClient.post('/chat', {
      message: message,
      model: model
    })
    return response.data
  } catch (error) {
    console.error('发送消息失败:', error)
    throw error
  }
}

// 获取聊天历史记录
export const getChatHistory = async () => {
  try {
    const response = await apiClient.get('/history')
    return response.data
  } catch (error) {
    console.error('获取聊天历史失败:', error)
    throw error
  }
}