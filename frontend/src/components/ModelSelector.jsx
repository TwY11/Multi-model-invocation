import React from 'react'
import { Select } from 'antd'

const { Option } = Select

function ModelSelector({ selectedModel, onModelChange }) {
  // 可用的大模型列表 - 根据测试结果更新
  const models = [
    { value: 'gpt-4o-mini', label: 'OpenAI GPT-4o-mini' },
    { value: 'gemini-3-flash-preview', label: 'Gemini 3 Flash Preview' },
    { value: 'deepseek-v3.2-exp', label: 'DeepSeek V3.2 EXP' }
  ]

  // 处理模型选择变化
  const handleChange = (value) => {
    onModelChange(value)
  }

  return (
    <div>
      <label style={{ marginRight: '8px', fontWeight: '500', color: '#666' }}>
        选择模型：
      </label>
      <Select
        value={selectedModel}
        onChange={handleChange}
        style={{ width: 200 }}
        size="middle"
      >
        {models.map(model => (
          <Option key={model.value} value={model.value}>
            {model.label}
          </Option>
        ))}
      </Select>
    </div>
  )
}

export default ModelSelector