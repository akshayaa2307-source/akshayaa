import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/AuthMiddleware';
import { ConversationRepository } from '../repositories/ConversationRepository';
import { MessageRepository } from '../repositories/MessageRepository';
import { aiService } from '../services/AIService';
import { prisma } from '../config/db';

const conversationRepo = new ConversationRepository();
const messageRepo = new MessageRepository();

export class ChatController {
  async getConversations(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user!.userId;
      const conversations = await conversationRepo.listByUser(userId);
      return res.json(conversations);
    } catch (error) {
      next(error);
    }
  }

  async getMessages(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const messages = await messageRepo.listByConversation(id);
      return res.json(messages);
    } catch (error) {
      next(error);
    }
  }

  async createConversation(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user!.userId;
      const { title } = req.body;
      const conversation = await conversationRepo.create(userId, title || 'New Chat');
      return res.status(201).json(conversation);
    } catch (error) {
      next(error);
    }
  }

  async renameConversation(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const { title } = req.body;
      const conversation = await conversationRepo.update(id, { title });
      return res.json(conversation);
    } catch (error) {
      next(error);
    }
  }

  async deleteConversation(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      await conversationRepo.softDelete(id);
      return res.json({ success: true, message: 'Conversation deleted' });
    } catch (error) {
      next(error);
    }
  }

  async streamChat(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const userId = req.user!.userId;
      const { conversationId, content } = req.body;

      if (!content) {
        return res.status(400).json({ error: 'Message content is required' });
      }

      let activeConvId = conversationId;
      if (!activeConvId) {
        const title = content.length > 30 ? content.slice(0, 27) + '...' : content;
        const newConv = await conversationRepo.create(userId, title);
        activeConvId = newConv.id;
      }

      // 1. Store User Message
      const userMsg = await messageRepo.create(activeConvId, 'user', content);

      // Set headers for Server-Sent Events (SSE)
      res.setHeader('Content-Type', 'text/event-stream');
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('Connection', 'keep-alive');

      // Send metadata first
      res.write(`data: ${JSON.stringify({ type: 'meta', conversationId: activeConvId, userMessage: userMsg })}\n\n`);

      // 2. Fetch last historical messages for context
      const history = await messageRepo.listByConversation(activeConvId);
      const formattedHistory = history.map(msg => ({
        role: msg.role as 'user' | 'assistant' | 'system',
        content: msg.content
      }));

      // 3. Trigger streaming
      await aiService.getStreamingResponse(
        formattedHistory,
        (chunk) => {
          res.write(`data: ${JSON.stringify({ type: 'chunk', text: chunk })}\n\n`);
        },
        async (fullResponse, tokensUsed) => {
          // Store Assistant Message
          const assistantMsg = await messageRepo.create(activeConvId, 'assistant', fullResponse, tokensUsed);
          
          // Log Token Usage in API Usage tracker
          await prisma.apiUsage.create({
            data: {
              userId,
              endpoint: '/chat/stream',
              tokensUsed,
            }
          });

          res.write(`data: ${JSON.stringify({ type: 'done', assistantMessage: assistantMsg })}\n\n`);
          res.end();
        }
      );
    } catch (error) {
      next(error);
    }
  }
}

export const chatController = new ChatController();
