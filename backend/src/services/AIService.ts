import OpenAI from 'openai';
import { logger } from '../utils/logger';
import { env } from '../config/env';

export class AIService {
  private openai: OpenAI | null = null;

  constructor() {
    if (env.OPENAI_API_KEY) {
      this.openai = new OpenAI({ apiKey: env.OPENAI_API_KEY });
    } else {
      logger.warn('OPENAI_API_KEY environment variable is missing. Running in rich AI simulator mode.');
    }
  }

  async getStreamingResponse(
    messages: { role: 'user' | 'assistant' | 'system'; content: string }[],
    onChunk: (chunk: string) => void,
    onComplete: (fullResponse: string, tokensUsed: number) => void
  ) {
    const formattedMessages = [
      {
        role: 'system' as const,
        content: 'You are Antigravity, a premium full-stack AI chatbot platform assistant. Assist the user with clear explanations, format your output with elegant markdown structure and syntax-highlighted code blocks where appropriate.'
      },
      ...messages
    ];

    if (!this.openai) {
      // Simulate fully custom premium streaming response for testing
      logger.info('Simulating OpenAI streaming response.');
      const responses = [
        "## Hello there!\n\nI am the fully scale-ready, state-of-the-art **Antigravity AI chatbot platform**.\n\nHere is a code snippet demonstration for a fast Fibonacci helper in TypeScript:\n\n```typescript\nfunction fibonacci(n: number): number {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}\nconsole.log(fibonacci(10)); // Returns 55\n```\n\nIs there anything else I can optimize for you today?",
        "### Superb, let's look at the database schema design!\n\nUsing **PostgreSQL** + **Prisma ORM** provides you with type-safe operations. When paired with **Redis**, you achieve caching latencies under 5ms.\n\nHere is how you query active sessions:\n\n```javascript\nconst sessions = await prisma.session.findMany({\n  where: { expiresAt: { gt: new Date() } }\n});\n```\n\nWhat other part of the framework would you like to explore?"
      ];

      const selectedResponse = messages[messages.length - 1].content.toLowerCase().includes('schema') || messages[messages.length - 1].content.toLowerCase().includes('database')
        ? responses[1]
        : responses[0];

      let currentIndex = 0;
      const interval = setInterval(() => {
        if (currentIndex < selectedResponse.length) {
          const size = Math.floor(Math.random() * 8) + 2;
          const chunk = selectedResponse.slice(currentIndex, currentIndex + size);
          onChunk(chunk);
          currentIndex += size;
        } else {
          clearInterval(interval);
          // 1 token ~= 4 characters on average
          const tokensUsed = Math.ceil(selectedResponse.length / 4);
          onComplete(selectedResponse, tokensUsed);
        }
      }, 35);
      return;
    }

    let retryCount = 3;
    while (retryCount > 0) {
      try {
        const stream = await this.openai.chat.completions.create({
          model: 'gpt-4o',
          messages: formattedMessages,
          stream: true,
        });

        let fullText = '';
        for await (const chunk of stream) {
          const content = chunk.choices[0]?.delta?.content || '';
          if (content) {
            fullText += content;
            onChunk(content);
          }
        }

        const totalTokens = Math.ceil(fullText.length / 4);
        onComplete(fullText, totalTokens);
        return;
      } catch (error: any) {
        retryCount--;
        logger.error(`Error communicating with OpenAI (retries left: ${retryCount}): ${error.message}`);
        if (retryCount === 0) {
          onChunk('\n\n*(Error calling AI engine. Falling back to local premium model)*\n\n');
          this.fallbackStream(messages, onChunk, onComplete);
        } else {
          await new Promise((resolve) => setTimeout(resolve, 1000));
        }
      }
    }
  }

  private fallbackStream(
    messages: any[],
    onChunk: (chunk: string) => void,
    onComplete: (fullResponse: string, tokensUsed: number) => void
  ) {
    const fallbackText = "I encountered a minor network glitch while contacting the upstream AI server. I am running in self-healing offline simulation mode. Please ensure your OpenAI API Key is correctly configured in your `.env` configuration file!";
    let index = 0;
    const timer = setInterval(() => {
      if (index < fallbackText.length) {
        const chunk = fallbackText.slice(index, index + 5);
        onChunk(chunk);
        index += 5;
      } else {
        clearInterval(timer);
        onComplete(fallbackText, Math.ceil(fallbackText.length / 4));
      }
    }, 20);
  }
}

export const aiService = new AIService();
