import { prisma } from '../config/db';
import { Message, Prisma } from '@prisma/client';

export class MessageRepository {
  async listByConversation(conversationId: string): Promise<Message[]> {
    return prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: 'asc' },
    });
  }

  async create(conversationId: string, role: string, content: string, tokensUsed = 0): Promise<Message> {
    return prisma.message.create({
      data: {
        conversationId,
        role,
        content,
        tokensUsed,
      },
    });
  }
}
