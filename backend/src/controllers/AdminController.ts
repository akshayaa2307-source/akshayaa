import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/AuthMiddleware';
import { prisma } from '../config/db';

export class AdminController {
  async getAnalytics(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const totalUsers = await prisma.user.count();
      const totalConversations = await prisma.conversation.count({
        where: { isDeleted: false },
      });
      const totalMessages = await prisma.message.count();

      // Aggregate tokens used
      const aggregateResult = await prisma.apiUsage.aggregate({
        _sum: {
          tokensUsed: true,
        },
      });

      const totalTokens = aggregateResult._sum.tokensUsed || 0;

      // Group analytics by date (last 7 days)
      const usages = await prisma.apiUsage.findMany({
        take: 100,
        orderBy: { timestamp: 'desc' },
        include: {
          user: {
            select: { name: true, email: true }
          }
        }
      });

      return res.json({
        totalUsers,
        totalConversations,
        totalMessages,
        totalTokens,
        recentUsages: usages,
      });
    } catch (error) {
      next(error);
    }
  }

  async getUsers(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const users = await prisma.user.findMany({
        select: {
          id: true,
          email: true,
          name: true,
          role: true,
          isVerified: true,
          createdAt: true,
        },
        orderBy: { createdAt: 'desc' },
      });
      return res.json(users);
    } catch (error) {
      next(error);
    }
  }

  async getUsage(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const usage = await prisma.apiUsage.groupBy({
        by: ['userId'],
        _sum: {
          tokensUsed: true,
        },
      });
      return res.json(usage);
    } catch (error) {
      next(error);
    }
  }
}

export const adminController = new AdminController();
