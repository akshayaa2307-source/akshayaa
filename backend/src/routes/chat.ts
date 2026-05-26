import { Router } from 'express';
import { chatController } from '../controllers/ChatController';
import { authenticate } from '../middleware/AuthMiddleware';

const router = Router();

router.use(authenticate);

router.get('/conversations', chatController.getConversations.bind(chatController));
router.post('/conversations', chatController.createConversation.bind(chatController));
router.get('/messages/:id', chatController.getMessages.bind(chatController));
router.put('/conversations/:id', chatController.renameConversation.bind(chatController));
router.delete('/conversations/:id', chatController.deleteConversation.bind(chatController));
router.post('/chat/send', chatController.streamChat.bind(chatController));

export default router;
