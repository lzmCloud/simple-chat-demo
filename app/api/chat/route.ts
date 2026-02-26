import OpenAI from 'openai';
import { NextResponse } from 'next/server';

// 初始化 OpenAI 客户端（兼容 DeepSeek）
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: 'https://api.deepseek.com/v1',
});

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    // 调用 DeepSeek API
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: messages,
      stream: false, // 简单起见先不用流式
    });

    const assistantMessage = completion.choices[0].message.content;

    return NextResponse.json({
      message: assistantMessage
    });

  } catch (error: any) {
    console.error('API 错误:', error);
    
    return NextResponse.json(
      { 
        error: '请求失败',
        details: error.message 
      },
      { status: 500 }
    );
  }
}
