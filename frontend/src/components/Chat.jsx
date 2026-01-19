import React, { useState, useEffect, useRef } from 'react'
import { Input, Button, message, Spin, Avatar } from 'antd'
import { SendOutlined, UserOutlined, RobotOutlined } from '@ant-design/icons'
import { sendChatMessage } from '../services/api'

const { TextArea } = Input

function Chat({ messages, addMessage, selectedModel, loading, setLoading }) {
  // 存储用户输入的消息
  const [inputMessage, setInputMessage] = useState('')
  // 聊天内容区域的引用，用于自动滚动到底部
  const messagesEndRef = useRef(null)

  // 自动滚动到底部
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  // 当消息列表更新时，自动滚动到底部
  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // 处理输入变化
  const handleInputChange = (e) => {
    setInputMessage(e.target.value)
  }

  // 处理发送消息
  const handleSendMessage = async () => {
    // 验证输入内容
    if (!inputMessage.trim()) {
      message.warning('请输入消息内容')
      return
    }

    // 验证选择了模型
    if (!selectedModel) {
      message.warning('请选择大模型')
      return
    }

    // 创建用户消息对象
    const userMessage = {
      id: Date.now(),
      content: inputMessage,
      role: 'user',
      model: selectedModel,
      timestamp: new Date()
    }

    // 添加用户消息到聊天记录
    addMessage(userMessage)

    // 清空输入框
    setInputMessage('')

    // 设置加载状态
    setLoading(true)

    try {
      // 调用后端API发送消息
      const response = await sendChatMessage(inputMessage, selectedModel)

      // 创建AI回复消息对象
      const aiMessage = {
        id: Date.now() + 1,
        content: response.answer,
        role: 'assistant',
        model: selectedModel,
        timestamp: new Date()
      }

      // 添加AI回复到聊天记录
      addMessage(aiMessage)

      message.success('消息发送成功')
    } catch (error) {
      message.error('消息发送失败，请重试')
      console.error('发送消息失败:', error)
    } finally {
      // 取消加载状态
      setLoading(false)
    }
  }

  // 处理回车键发送消息
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div style={{ 
      flex: 1, 
      display: 'flex', 
      flexDirection: 'column',
      padding: '24px'
    }}>
      {/* 聊天消息列表 */}
      <div style={{ 
        flex: 1, 
        overflowY: 'auto', 
        marginBottom: '24px',
        paddingRight: '8px'
      }}>
        {messages.length === 0 ? (
          <div style={{ 
            textAlign: 'center', 
            color: '#999', 
            padding: '60px 0',
            fontSize: '16px'
          }}>
            开始与AI聊天吧！
          </div>
        ) : (
          messages.map(message => (
            <div 
              key={message.id} 
              style={{ 
                marginBottom: '24px', 
                display: 'flex',
                flexDirection: message.role === 'user' ? 'row-reverse' : 'row'
              }}
            >
              {/* 头像 */}
              <Avatar 
                icon={message.role === 'user' ? <UserOutlined /> : <RobotOutlined />} 
                style={{ 
                  margin: message.role === 'user' ? '0 0 0 16px' : '0 16px 0 0',
                  backgroundColor: message.role === 'user' ? '#1890ff' : '#52c41a'
                }}
              />
              
              {/* 消息内容 */}
              <div style={{ 
                maxWidth: '70%',
                padding: '12px 16px',
                borderRadius: '16px',
                backgroundColor: message.role === 'user' ? '#1890ff' : '#f5f5f5',
                color: message.role === 'user' ? '#ffffff' : '#333333',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}>
                {message.content}
              </div>
            </div>
          ))
        )}
        
        {/* 加载状态指示器 */}
        {loading && (
          <div style={{ 
            display: 'flex', 
            marginBottom: '24px',
            alignItems: 'center'
          }}>
            <Avatar icon={<RobotOutlined />} style={{ marginRight: '16px', backgroundColor: '#52c41a' }} />
            <div style={{ 
              padding: '12px 16px',
              borderRadius: '16px',
              backgroundColor: '#f5f5f5',
              display: 'flex',
              alignItems: 'center'
            }}>
              <Spin size="small" style={{ marginRight: '8px' }} />
              <span style={{ color: '#999' }}>AI正在思考...</span>
            </div>
          </div>
        )}
        
        {/* 用于自动滚动到底部的元素 */}
        <div ref={messagesEndRef} />
      </div>

      {/* 输入区域 */}
      <div style={{ 
        borderTop: '1px solid #f0f0f0', 
        paddingTop: '16px'
      }}>
        <TextArea
          value={inputMessage}
          onChange={handleInputChange}
          onKeyPress={handleKeyPress}
          placeholder="请输入您的问题..."
          rows={4}
          maxLength={2000}
          showCount
          style={{ 
            marginBottom: '12px',
            borderRadius: '8px',
            resize: 'none'
          }}
        />
        <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
          <span style={{ marginRight: '16px', color: '#999', fontSize: '14px' }}>
            当前模型：{selectedModel}
          </span>
          <Button
            type="primary"
            icon={<SendOutlined />}
            onClick={handleSendMessage}
            loading={loading}
            disabled={!inputMessage.trim() || loading}
            size="large"
          >
            发送
          </Button>
        </div>
      </div>
    </div>
  )
}

export default Chat