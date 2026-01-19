import React, { useState } from 'react'
import { ConfigProvider, Layout, Menu, Button } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import { MessageOutlined, SettingOutlined, UserOutlined, PlusOutlined } from '@ant-design/icons'
import Chat from './components/Chat'
import ModelSelector from './components/ModelSelector'

const { Header, Sider, Content } = Layout

function App() {
  // 存储当前选择的大模型
  const [selectedModel, setSelectedModel] = useState('gpt-4o-mini')
  // 存储聊天历史记录
  const [messages, setMessages] = useState([])
  // 加载状态
  const [loading, setLoading] = useState(false)
  // 侧边栏折叠状态
  const [collapsed, setCollapsed] = useState(false)

  // 更新选择的模型
  const handleModelChange = (model) => {
    setSelectedModel(model)
  }

  // 添加消息到聊天记录
  const addMessage = (message) => {
    setMessages(prev => [...prev, message])
  }

  // 清空聊天记录
  const handleClearChat = () => {
    setMessages([])
  }

  return (
    <ConfigProvider locale={zhCN}>
      <Layout style={{ height: '100vh' }}>
        {/* 左侧边栏 */}
        <Sider 
          width={250} 
          theme="light" 
          collapsible 
          collapsed={collapsed}
          onCollapse={setCollapsed}
          style={{ 
            borderRight: '1px solid #f0f0f0',
            backgroundColor: '#ffffff'
          }}
        >
          <div style={{ 
            height: '64px', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            fontSize: '18px',
            fontWeight: 'bold',
            color: '#1890ff',
            borderBottom: '1px solid #f0f0f0'
          }}>
            {collapsed ? 'AI助手' : 'AI聊天助手'}
          </div>
          <Menu
            mode="inline"
            defaultSelectedKeys={['1']}
            style={{ 
              height: 'calc(100% - 64px)',
              borderRight: 0,
              overflowY: 'auto'
            }}
            items={[
              {
                key: '1',
                icon: <MessageOutlined />,
                label: '新聊天',
                onClick: handleClearChat
              },
              {
                key: '2',
                icon: <SettingOutlined />,
                label: '设置'
              },
              {
                key: '3',
                icon: <UserOutlined />,
                label: '关于'
              }
            ]}
          />
        </Sider>

        <Layout style={{ backgroundColor: '#f5f7fa' }}>
          {/* 顶部导航栏 */}
          <Header style={{ 
            padding: '0 24px', 
            background: '#ffffff',
            borderBottom: '1px solid #f0f0f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', margin: 0 }}>
                新聊天
              </h1>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <ModelSelector 
                selectedModel={selectedModel} 
                onModelChange={handleModelChange} 
              />
              <Button 
                type="primary" 
                icon={<PlusOutlined />} 
                onClick={handleClearChat}
                size="middle"
              >
                新对话
              </Button>
            </div>
          </Header>

          {/* 聊天内容区域 */}
          <Content style={{ 
            padding: '24px',
            overflowY: 'auto'
          }}>
            <div style={{ 
              maxWidth: '800px',
              margin: '0 auto',
              height: 'calc(100vh - 112px)',
              display: 'flex',
              flexDirection: 'column',
              backgroundColor: '#ffffff',
              borderRadius: '8px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
            }}>
              <Chat 
                messages={messages} 
                addMessage={addMessage} 
                selectedModel={selectedModel} 
                loading={loading}
                setLoading={setLoading}
              />
            </div>
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  )
}

export default App