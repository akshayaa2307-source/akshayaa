import { prisma } from '../config/db';
import { Conversation, Prisma } from '@prisma/client';

export class ConversationRepository {
  async findById(id: string): Promise<Conversation | null> {
    return prisma.conversation.findFirst({
      where: { id, isDeleted: false }
    });
  }

  async listByUser(userId: string): Promise<Conversation[]> {
    return prisma.conversation.findMany({
      where: { userId, isDeleted: false },
      orderBy: { updatedAt: 'desc' },
    });
  }

  async create(userId: string, title: string): Promise<Conversation> {
    return prisma.conversation.create({
      data: {
        title,
        userId,
      },
    });
  }

  async update(id: string, data: Prisma.ConversationUpdateInput): Promise<Conversation> {
    return prisma.conversation.update({
      where: { id },
      data,
    });
  }

  async softDelete(id: string): Promise<Conversation> {
    return prisma.conversation.update({
      where: { id },
      data: { isDeleted: true },
    });
  }
}
