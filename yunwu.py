key='sk-1msUEwBEnmcH5DHuOdzwop5miWuSitsxfiDv3cogBLi60xlQ'


from openai import OpenAI

client = OpenAI(
    base_url="https://yunwu.ai/v1",
    api_key=key
)

response = client.chat.completions.create(
  model="gemini-3-flash-preview",
  messages=[
    {"role": "user", "content": "你好？请介绍下你现在使用的模型"},

  ],
  timeout=100,

)
print(response)